const db = require("../config/db");

const getProfileService = async (userId) => {
    const [rows] = await db.query(
        `
        SELECT
            id,
            name,
            email,
            phone,
            role
        FROM users
        WHERE id = ?
        `,
        [userId]
    );

    return rows[0];
};
const updateProfileService = async (userId, name, phone) => {
    await db.query(
        `
        UPDATE users
        SET
            name = ?,
            phone = ?
        WHERE id = ?
        `,
        [name, phone, userId]
    );

    const [rows] = await db.query(
        `
        SELECT
            id,
            name,
            email,
            phone,
            role
        FROM users
        WHERE id = ?
        `,
        [userId]
    );

    return rows[0];
};

module.exports = {
    getProfileService,
    updateProfileService,
};