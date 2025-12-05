import { poolPromise } from "../db.js";

export const getDashboardStats = async (req, res) => {
    try {
        const pool = await poolPromise;

        const totalRevenue = await pool.request().query(`
            SELECT SUM(total_amount) AS revenue FROM Orders
        `);

        const totalOrders = await pool.request().query(`
            SELECT COUNT(*) AS total FROM Orders
        `);

        const totalUsers = await pool.request().query(`
            SELECT COUNT(*) AS users FROM Users WHERE role='Customer'
        `);

        res.json({
            success: true,
            revenue: totalRevenue.recordset[0].revenue || 0,
            orders: totalOrders.recordset[0].total,
            customers: totalUsers.recordset[0].users
        });

    } catch (error) {
        console.error(error);
        res.json({ success: false, error });
    }
};
