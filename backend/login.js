const bcrypt = require("bcryptjs");
const db = require("./db");
const { createAccessToken } = require("./auth");

const roles = new Set(["Admin", "Employee"]);
const bcryptHashPattern = /^\$2[aby]\$\d{2}\$/;

async function login(req, res) {
    const { email, password, status } = req.body || {};

    if (
        typeof email !== "string" ||
        typeof password !== "string" ||
        !password ||
        Buffer.byteLength(password, "utf8") > 72 ||
        !roles.has(status)
    ) {
        return res.status(400).json({
            success: false,
            message: "Email, a password of at most 72 bytes, and a valid account type are required"
        });
    }

    try {
        const [users] = await db.promise().execute(
            "SELECT user_id, email, password, status FROM users WHERE email = ? AND status = ? LIMIT 1",
            [email.trim().toLowerCase(), status]
        );

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid email, password, or account type"
            });
        }

        const user = users[0];
        const passwordIsHashed = bcryptHashPattern.test(user.password);
        const passwordMatches = passwordIsHashed
            ? await bcrypt.compare(password, user.password)
            : password === user.password;

        if (!passwordMatches) {
            return res.status(401).json({
                success: false,
                message: "Invalid email, password, or account type"
            });
        }

        if (!passwordIsHashed) {
            const passwordHash = await bcrypt.hash(password, 12);
            await db.promise().execute(
                "UPDATE users SET password = ? WHERE user_id = ? AND password = ?",
                [passwordHash, user.user_id, user.password]
            );
        }

        const safeUser = {
            user_id: user.user_id,
            email: user.email,
            status: user.status
        };

        return res.json({
            success: true,
            message: "Login successful",
            token: createAccessToken(safeUser),
            user: safeUser
        });
    } catch (error) {
        console.error("Login failed:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to log in"
        });
    }
}

module.exports = login;