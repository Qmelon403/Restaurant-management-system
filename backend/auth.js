const jwt = require("jsonwebtoken");

const roles = new Set(["Admin", "Employee"]);

function createAccessToken(user) {
    return jwt.sign(
        { status: user.status },
        process.env.JWT_SECRET,
        {
            algorithm: "HS256",
            expiresIn: "8h",
            subject: String(user.user_id)
        }
    );
}

function authenticateToken(req, res, next) {
    const authorization = req.get("authorization");
    const [scheme, token, extra] = authorization ? authorization.split(" ") : [];

    if (scheme !== "Bearer" || !token || extra) {
        return res.status(401).json({ success: false, message: "Authentication required" });
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ["HS256"]
        });
        if (!payload || typeof payload !== "object") {
            return res.status(401).json({ success: false, message: "Invalid authentication token" });
        }

        const userId = Number(payload.sub);

        if (!Number.isSafeInteger(userId) || userId < 1 || !roles.has(payload.status)) {
            return res.status(401).json({ success: false, message: "Invalid authentication token" });
        }

        req.user = { userId, status: payload.status };
        return next();
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError || error instanceof jwt.NotBeforeError) {
            return res.status(401).json({ success: false, message: "Invalid or expired authentication token" });
        }

        return next(error);
    }
}

function requireRole(role) {
    return (req, res, next) => {
        if (req.user.status !== role) {
            return res.status(403).json({ success: false, message: "You are not authorized to perform this action" });
        }

        return next();
    };
}

module.exports = { authenticateToken, createAccessToken, requireRole };
