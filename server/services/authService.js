const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const pool = require("../config/db");

const registerUser = async (userData) => {

    const { name, email, phone, password } = userData;

    if (!name || !email || !phone || !password) {
        throw new Error("All fields are required.");
    }

    // Check if email already exists
    const [existingUsers] = await pool.execute(
        "SELECT id FROM users WHERE email = ?",
        [email]
    );

    if (existingUsers.length > 0) {
        throw new Error("User already exists.");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    const [result] = await pool.execute(
        `INSERT INTO users
        (name, email, phone, password, role)
        VALUES (?, ?, ?, ?, ?)`,
        [name, email, phone, hashedPassword, "student"]
    );

    return {
        success: true,
        message: "User registered successfully",
        userId: result.insertId
    };
};

const loginUser = async (userData) => {

    const { email, password } = userData;

    if (!email || !password) {
        throw new Error("Email and password are required.");
    }

    const [rows] = await pool.execute(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );

    if (rows.length === 0) {
        throw new Error("Invalid credentials.");
    }

    const user = rows[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new Error("Invalid credentials.");
    }

    const token = jwt.sign(
        {
            userId: user.id,
            email: user.email,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d"
        }
    );

    return {
        success: true,
        message: "Login Successful",
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role
        }
    };
};
module.exports = {
    registerUser,
    loginUser
};
