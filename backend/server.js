require("dotenv").config();

const express = require("express");
const cors = require("cors");

const login = require("./login");
const register = require("./register");
const insert = require("./insert");
const select = require("./select");
const { authenticateToken, requireRole } = require("./auth");

if (!process.env.JWT_SECRET || Buffer.byteLength(process.env.JWT_SECRET, "utf8") < 32) {
    throw new Error("Set JWT_SECRET to a random value of at least 32 bytes in backend/.env");
}

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());

app.post("/api/login", login);
app.post("/api/register", register);
app.post("/api/insert", authenticateToken, requireRole("Admin"), insert.insertingredients);
app.post("/api/insertproducts", authenticateToken, requireRole("Admin"), insert.insertproducts);

app.get("/api/select", authenticateToken, select.selectingredients);
app.get("/api/selectproducts", authenticateToken, select.selectproducts);
app.get("/api/revenue", authenticateToken, select.dashboard);
app.get("/api/kpi", authenticateToken, select.kpis);






app.listen(5000, () => {
    console.log("server running")
});