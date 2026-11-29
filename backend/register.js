const bcrypt = require("bcryptjs");
const db = require("./db");
const { createAccessToken } = require("./auth");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const bcryptRounds = 12;

async function register(req, res) {
    const { email, password } = req.body || {};
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

    if (
        normalizedEmail.length > 255 ||
        !emailPattern.test(normalizedEmail) ||
        typeof password !== "string" ||
        password.length < 8 ||
        Buffer.byteLength(password, "utf8") > 72
    ) {
        return res.status(400).json({
            success: false,
            message: "Enter a valid email and a password between 8 and 72 bytes"
        });
    }

    try {
        const [existingUsers] = await db.promise().execute(
            "SELECT user_id FROM users WHERE email = ? LIMIT 1",
            [normalizedEmail]
        );

        if (existingUsers.length > 0) {
            return res.status(409).json({
                success: false,
                message: "An account with that email already exists"
            });
        }

        const passwordHash = await bcrypt.hash(password, bcryptRounds);
        const [result] = await db.promise().execute(
            "INSERT INTO users (email, password, status) VALUES (?, ?, ?)",
            [normalizedEmail, passwordHash, "Employee"]
        );

        const user = {
            user_id: result.insertId,
            email: normalizedEmail,
            status: "Employee"
        };

        return res.status(201).json({
            success: true,
            message: "Registration successful",
            token: createAccessToken(user),
            user
        });
    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                success: false,
                message: "An account with that email already exists"
            });
        }

        console.error("Registration failed:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to register account"
        });
    }
}

module.exports = register;
