const pool = require("../config/db");
const createItemService = async (data, user) => {

    const {
        title,
        description,
        category,
        location,
        type,
        item_date,
        contact_number
    } = data;

    if (!title || !description || !category || !location || !type) {
        throw new Error("All fields are required.");
    }

    const [result] = await pool.execute(
        `INSERT INTO items
        (title, description, category, location, type, status, owner_id,item_date,contact_number)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            title,
            description,
            category,
            location,
            type,
            "Open",
            user.userId,
            item_date,
            contact_number
        ]
    );

    const itemId = result.insertId;

    if (data.imageUrls && data.imageUrls.length > 0) {
        for (const imageUrl of data.imageUrls) {
            await pool.execute(
                `INSERT INTO item_images (item_id, image_url)
                 VALUES (?, ?)`,
                [itemId, imageUrl]
            );
        }
    }

    return {
        id: itemId,
        title,
        description,
        category,
        location,
        type,
        status: "Open",
        ownerId: user.userId,
        item_date,
        contact_number,
        imageUrls: data.imageUrls || []
    };
};

const getAllItemsService = async (queryParams) => {

    const {
        search,
        category,
        location,
        type,
        status,
        sort = "newest",
        page = 1,
        limit = 10
    } = queryParams;

    const pageNumber = parseInt(page);
    const limitNumber = parseInt(limit);
    const offset = (pageNumber - 1) * limitNumber;

    let whereClause = "WHERE 1=1";
    const values = [];

    // Search
    if (search) {
        whereClause += `
            AND (
                i.title LIKE ?
                OR i.description LIKE ?
            )
        `;
        values.push(`%${search}%`, `%${search}%`);
    }

    // Filters
    if (category) {
        whereClause += ` AND i.category = ?`;
        values.push(category);
    }

    if (location) {
        whereClause += ` AND i.location = ?`;
        values.push(location);
    }

    if (type) {
        whereClause += ` AND i.type = ?`;
        values.push(type);
    }

    if (status) {
    whereClause += ` AND i.status = ?`;
    values.push(status);
} else {
    // By default, only show open items
    whereClause += ` AND i.status = ?`;
    values.push("Open");
}

    // Count query
    const countSql = `
        SELECT COUNT(*) AS totalItems
        FROM items i
        ${whereClause}
    `;

    const [countResult] = await pool.execute(countSql, values);
    const totalItems = countResult[0].totalItems;
    const totalPages = Math.ceil(totalItems / limitNumber);

    // Main query
    let sql = `
        SELECT
    i.*,
    u.name AS owner_name,
    GROUP_CONCAT(img.image_url) AS images
FROM items i
LEFT JOIN users u
ON i.owner_id = u.id
LEFT JOIN item_images img
ON i.id = img.item_id
${whereClause}
GROUP BY i.id, u.name
    `;

    // Sorting
    switch (sort) {
        case "oldest":
            sql += ` ORDER BY i.created_at ASC`;
            break;

        case "title":
            sql += ` ORDER BY i.title ASC`;
            break;

        case "newest":
        default:
            sql += ` ORDER BY i.created_at DESC`;
            break;
    }

    // Pagination
sql += ` LIMIT ${limitNumber} OFFSET ${offset}`;

const [rows] = await pool.execute(sql, values);
    return {
        page: pageNumber,
        limit: limitNumber,
        totalItems,
        totalPages,
        items: rows.map(item => ({
            id: item.id,
            title: item.title,
            description: item.description,
            category: item.category,
            location: item.location,
            type: item.type,
            status: item.status,
            ownerId: item.owner_id,
            owner_name: item.owner_name,
            item_date: item.item_date,
            contact_number: item.contact_number,
            imageUrls: item.images ? item.images.split(",") : []
               
        }))
    };
    
};

const getMyItemsService = async (userId) => {

    const [rows] = await pool.execute(
        `
        SELECT
            i.*,
            GROUP_CONCAT(img.image_url) AS images
        FROM items i
        LEFT JOIN item_images img
        ON i.id = img.item_id
        WHERE i.owner_id = ?
        GROUP BY i.id
        ORDER BY i.created_at DESC
        `,
        [userId]
    );

    return rows.map(item => ({
        id: item.id,
        title: item.title,
        description: item.description,
        category: item.category,
        location: item.location,
        type: item.type,
        status: item.status,
        ownerId: item.owner_id,
        item_date: item.item_date,
        contact_number: item.contact_number,
        imageUrls: item.images ? item.images.split(",") : []
    }));
};

const getItemByIdService = async (itemId) => {

const [rows] = await pool.execute(
    `
    SELECT
        i.*,
        u.name AS owner_name,
        GROUP_CONCAT(img.image_url) AS images
    FROM items i

    LEFT JOIN users u
    ON i.owner_id = u.id

    LEFT JOIN item_images img
    ON i.id = img.item_id

    WHERE i.id = ?

    GROUP BY i.id, u.name
    `,
    [itemId]
);

    if (rows.length === 0) {
        throw new Error("Item not found.");
    }

    const item = rows[0];

    return {
        id: item.id,
        title: item.title,
        description: item.description,
        category: item.category,
        location: item.location,
        type: item.type,
        status: item.status,
        ownerId: item.owner_id,
        owner_name: item.owner_name,
        item_date: item.item_date,
        contact_number: item.contact_number,
        imageUrls: item.images ? item.images.split(",") : []
    };
};

const updateItemService = async (itemId, data, userId) => {

    const [rows] = await pool.execute(
        "SELECT * FROM items WHERE id = ?",
        [itemId]
    );

    if (rows.length === 0) {
        throw new Error("Item not found.");
    }

    if (rows[0].owner_id != userId) {
        throw new Error("Unauthorized.");
    }

    await pool.execute(
        `
        UPDATE items
        SET
            title=?,
            description=?,
            category=?,
            location=?,
            type=?,
            item_date=?,
            contact_number=?,
            updated_at=NOW()
        WHERE id=?
        `,
        [
            data.title,
            data.description,
            data.category,
            data.location,
            data.type,
            data.item_date,
            data.contact_number,
            itemId
        ]
    );

    return await getItemByIdService(itemId);
};

const deleteItemService = async (itemId, userId) => {

    const [rows] = await pool.execute(
        "SELECT owner_id FROM items WHERE id = ?",
        [itemId]
    );

    if (rows.length === 0) {
        throw new Error("Item not found.");
    }

    if (rows[0].owner_id != userId) {
        throw new Error("Unauthorized.");
    }

    await pool.execute(
        "DELETE FROM items WHERE id = ?",
        [itemId]
    );
};

module.exports = {
    createItemService,
    getAllItemsService,
    getMyItemsService,
    getItemByIdService,
    updateItemService,
    deleteItemService
};