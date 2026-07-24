const pool = require("../config/db");
const createClaimService = async (data, user) => {

    const {
    itemId,
    message,
    contactNumber,
    preferredMeetingLocation
} = data;

    if (!itemId || !message || !contactNumber) {
    throw new Error(
        "Item ID, message and contact number are required."
    );
}

    const [items] = await pool.execute(
        "SELECT * FROM items WHERE id = ?",
        [itemId]
    );

    if (items.length === 0) {
        throw new Error("Item not found.");
    }

    const item = items[0];

    if (item.status === "Closed") {
        throw new Error("This item is no longer available.");
    }

    if (item.owner_id == user.userId) {
        throw new Error("You cannot claim your own item.");
    }

    const [existing] = await pool.execute(
        `SELECT id
         FROM claims
         WHERE item_id = ?
         AND requester_id = ?`,
        [itemId, user.userId]
    );

    if (existing.length > 0) {
        throw new Error("You have already submitted a claim for this item.");
    }

   const [result] = await pool.execute(
    `INSERT INTO claims
    (
        item_id,
        requester_id,
        message,
        contact_number,
        preferred_meeting_location,
        status
    )
    VALUES (?, ?, ?, ?, ?, ?)`,
    [
        itemId,
        user.userId,
        message,
        contactNumber,
        preferredMeetingLocation || null,
        "Pending"
    ]
);

    return {
    id: result.insertId,
    itemId,
    requesterId: user.userId,
    message,
    contactNumber,
    preferredMeetingLocation,
    status: "Pending"
};
};
const getClaimsForMyItemsService = async (ownerId) => {

    const [rows] = await pool.execute(
        `
       SELECT
    c.*,
    u.name,
    u.email,
    i.title,
    i.type AS item_type
FROM claims c
JOIN items i
    ON c.item_id = i.id
JOIN users u
    ON c.requester_id = u.id
WHERE i.owner_id = ?
ORDER BY c.created_at DESC
        `,
        [ownerId]
    );

    return rows;
};

const approveClaimService = async (
    claimId,
    ownerId,
    meetingLocation,
    handoverMessage
) => {

    const connection = await pool.getConnection();

    try {

        await connection.beginTransaction();

        const [claims] = await connection.execute(
            `
            SELECT c.*, i.owner_id, i.status AS item_status
            FROM claims c
            JOIN items i
            ON c.item_id = i.id
            WHERE c.id = ?
            `,
            [claimId]
        );

        if (claims.length === 0) {
            throw new Error("Claim not found.");
        }

        const claim = claims[0];

        if (claim.owner_id != ownerId) {
            throw new Error("Unauthorized.");
        }

        if (claim.item_status === "Closed") {
            throw new Error("Item is already closed.");
        }

        await connection.execute(
            `
            UPDATE claims
            SET status='Approved',
                approved_at=NOW()
            WHERE id=?
            `,
            [claimId]
        );

        await connection.execute(
            `
            UPDATE claims
SET
    status='Approved',
    approved_at=NOW(),
    meeting_location=?,
    handover_message=?
WHERE id=?
            `,
            [
    meetingLocation,
    handoverMessage || null,
    claimId
]
        
        );

        await connection.commit();

        const [updated] = await connection.execute(
            "SELECT * FROM claims WHERE id=?",
            [claimId]
        );

        return updated[0];

    } catch (error) {

        await connection.rollback();
        throw error;

    } finally {

        connection.release();

    }
};
const rejectClaimService = async (claimId, ownerId) => {

    const [rows] = await pool.execute(
        `
        SELECT
            c.*,
            i.owner_id
        FROM claims c
        JOIN items i
        ON c.item_id=i.id
        WHERE c.id=?
        `,
        [claimId]
    );

    if (rows.length === 0)
        throw new Error("Claim not found.");

    const claim = rows[0];

    if (claim.owner_id != ownerId)
        throw new Error("Unauthorized.");

    if (claim.status === "Approved")
        throw new Error("Approved claim cannot be rejected.");

    if (claim.status === "Rejected")
        throw new Error("Claim is already rejected.");

    await pool.execute(
        `
        UPDATE claims
        SET status='Rejected',
            rejected_at=NOW()
        WHERE id=?
        `,
        [claimId]
    );

    const [updated] = await pool.execute(
        "SELECT * FROM claims WHERE id=?",
        [claimId]
    );

    return updated[0];
};
const getMyRequestsService = async (requesterId) => {

    const [rows] = await pool.execute(
        `
        SELECT
            c.*,
            i.title
        FROM claims c
        JOIN items i
        ON c.item_id=i.id
        WHERE c.requester_id=?
        ORDER BY c.created_at DESC
        `,
        [requesterId]
    );

    return rows;
};
const markAsReturnedService = async (claimId, userId) => {

    const connection = await pool.getConnection();

    try {

        await connection.beginTransaction();

        const [claims] = await connection.execute(
            `
            SELECT
                c.*,
                i.owner_id,
                i.id AS item_id
            FROM claims c
            JOIN items i
            ON c.item_id = i.id
            WHERE c.id = ?
            `,
            [claimId]
        );

        if (claims.length === 0) {
            throw new Error("Claim not found.");
        }

        const claim = claims[0];

        // Only the item owner or the approved requester can mark it as returned
        if (
            claim.owner_id != userId &&
            claim.requester_id != userId
        ) {
            throw new Error("Unauthorized.");
        }

        if (claim.status !== "Approved") {
            throw new Error("Only approved claims can be marked as returned.");
        }

        if (claim.returned_at) {
            throw new Error("This item has already been marked as returned.");
        }

        await connection.execute(
            `
            UPDATE claims
            SET returned_at = NOW()
            WHERE id = ?
            `,
            [claimId]
        );

        await connection.execute(
            `
            UPDATE items
            SET status = 'Closed'
            WHERE id = ?
            `,
            [claim.item_id]
        );

        await connection.commit();

        const [updated] = await connection.execute(
            "SELECT * FROM claims WHERE id = ?",
            [claimId]
        );

        return updated[0];

    } catch (error) {

        await connection.rollback();
        throw error;

    } finally {

        connection.release();

    }
};
module.exports = {
    createClaimService,
    getClaimsForMyItemsService,
    approveClaimService,
    rejectClaimService,
    getMyRequestsService,
    markAsReturnedService
};