const db = require("./db");

function selectingredients(req, res) {
    const sql = "SELECT * FROM infredients";

    db.execute(sql, (err, rows) => {
        if (err) {
            console.error("Database error:", err);
            return res.status(500).json({
                error: "Query failed"
            });
        }

        return res.status(200).json(rows);
    });
}


function selectproducts(req, res) {
    const sql = "SELECT * FROM products"

    db.execute(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "database error"
            });
        }
        const products = results;

        return res.status(200).json({
            products: products
        })
    });

};
function dashboard(req, res) {
    const { range } = req.query
    let sql;
    if (range === "Today") {
        sql = `
            SELECT
                DATE_FORMAT(create_at, '%H:00') AS label,
                SUM(total_amount) AS revenue
            FROM orders
            WHERE create_at >= NOW() - INTERVAL 1 DAY
            GROUP BY HOUR(create_at)
            ORDER BY HOUR(create_at)
        `;
    }
    else if (range === "Weekly") {
        sql = `
            SELECT
                DATE_FORMAT(create_at, '%a') AS label,
                SUM(total_amount) AS revenue
            FROM orders
            WHERE create_at >= NOW() - INTERVAL 7 DAY
            GROUP BY DATE(create_at)
            ORDER BY DATE(create_at)
        `;
    }
    else if (range === "Monthly") {
        sql = `
            SELECT
                DATE_FORMAT(create_at, '%d %b') AS label,
                SUM(total_amount) AS revenue
            FROM orders
            WHERE create_at >= NOW() - INTERVAL 30 DAY
            GROUP BY DATE(create_at)
            ORDER BY DATE(create_at)
        `;
    }
    else if (range === "Yearly") {
        sql = `
            SELECT
                DATE_FORMAT(create_at, '%b %Y') AS label,
                SUM(total_amount) AS revenue
            FROM orders
            WHERE create_at >= NOW() - INTERVAL 1 YEAR
            GROUP BY YEAR(create_at), MONTH(create_at)
            ORDER BY YEAR(create_at), MONTH(create_at)
        `;
    }
    else {
        return res.status(400).json({
            message: "Invalid range"
        });
    }

    db.execute(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "database error"
            });
        }
        const revenue = results;
        return res.status(200).json({
            revenue
        });
    });

}
function kpis(req, res) {

    const sql = `
        SELECT
            SUM(CASE
            WHEN create_at >= NOW() - INTERVAL 1 MONTH
            THEN total_amount ELSE 0
            END) AS currentRevenue,

            SUM(CASE
            WHEN create_at >= NOW() - INTERVAL 2 MONTH
            AND create_at < NOW() - INTERVAL 1 MONTH
            THEN total_amount ELSE 0
            END) AS previousRevenue,

            SUM(CASE
            WHEN create_at >= NOW() - INTERVAL 1 MONTH
                THEN quantity ELSE 0
            END) AS currentSold,

            SUM(CASE
            WHEN create_at >= NOW() - INTERVAL 2 MONTH
            AND create_at < NOW() - INTERVAL 1 MONTH
                THEN quantity ELSE 0
            END) AS previousSold

        FROM orders
        WHERE create_at >= NOW() - INTERVAL 2 MONTH
    `;

    db.execute(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Database error"
            });
        }

        const data = results[0];

        const currentRevenue = Number(data.currentRevenue) || 0;
        const previousRevenue = Number(data.previousRevenue) || 0;

        const currentSold = Number(data.currentSold) || 0;
        const previousSold = Number(data.previousSold) || 0;

        // Calculate percentage changes
        const revenueChange = previousRevenue > 0
            ? ((currentRevenue - previousRevenue) / previousRevenue) * 100
            : currentRevenue > 0 ? null : 0;

        const soldChange = previousSold > 0
            ? ((currentSold - previousSold) / previousSold) * 100
            : currentSold > 0 ? null : 0;

        return res.status(200).json({
            kpirevenue: currentRevenue,
            totalsold: currentSold,
            revenueChange,
            soldChange
        });
    });

}
module.exports = { selectingredients, selectproducts, dashboard, kpis };

