import { poolPromise } from "../db.js";

export async function dashboardStats(req, res) {
    const pool = await poolPromise;

    const orders = await pool.request().query("SELECT COUNT(*) AS total FROM Orders");
    const revenue = await pool.request().query("SELECT SUM(total_amount) AS revenue FROM Orders");
    const users = await pool.request().query("SELECT COUNT(*) AS total FROM Users");

    res.json({
        success: true,
        orders: orders.recordset[0].total,
        revenue: revenue.recordset[0].revenue,
        users: users.recordset[0].total
    });
}
