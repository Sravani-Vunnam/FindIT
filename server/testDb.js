require("dotenv").config();
console.log(process.env.DB_HOST);
console.log(process.env.DB_USER);
console.log(process.env.DB_NAME);
const pool = require("./config/db");


async function testConnection() {
    try {
        const connection = await pool.getConnection();
        console.log("✅ Connected to MySQL successfully!");
        connection.release();
    } catch (err) {
        console.error("❌ Connection failed:", err.message);
    }
}

testConnection();