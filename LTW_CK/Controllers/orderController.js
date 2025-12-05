// Controllers/OrderController.js
const { poolPromise } = require("../db");

module.exports = {
  async getOrders(req, res) {
    try {
      const pool = await poolPromise;
      const result = await pool.request().query(`
        SELECT o.order_id, o.order_date, o.total_amount, o.status,
               u.username, u.email
        FROM Orders o
        JOIN Users u ON o.user_id = u.user_id
        ORDER BY o.order_id DESC
      `);
      res.json({ success: true, data: result.recordset });
    } catch (err) {
      console.error("Order Query Error:", err);
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async getOrderDetails(req, res) {
    try {
      const orderId = parseInt(req.params.id, 10);
      const pool = await poolPromise;
      const result = await pool.request()
        .input("orderId", orderId)
        .query(`
          SELECT od.order_detail_id, od.order_id, od.product_id, od.quantity, od.price,
                 p.product_name
          FROM OrderDetails od
          JOIN Products p ON od.product_id = p.product_id
          WHERE od.order_id = @orderId
        `);
      res.json({ success: true, data: result.recordset });
    } catch (err) {
      console.error("getOrderDetails Error:", err);
      res.status(500).json({ success: false, message: err.message });
    }
  }
};
