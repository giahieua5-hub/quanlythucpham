// Controllers/ProductController.js
const { poolPromise } = require("../db");

module.exports = {
  async getProducts(req, res) {
    try {
      const pool = await poolPromise;
      const result = await pool.request().query(`
        SELECT p.product_id, p.product_name, p.price,
               c.category_name, p.image_url, p.description
        FROM Products p
        JOIN Categories c ON p.category_id = c.category_id
        ORDER BY p.product_id DESC
      `);

      res.json({ success: true, data: result.recordset });
    } catch (err) {
      console.error("Product Query Error:", err);
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async getProductById(req, res) {
    try {
      const id = parseInt(req.params.id, 10);
      const pool = await poolPromise;
      const result = await pool.request()
        .input("id", id)
        .query(`SELECT * FROM Products WHERE product_id = @id`);
      res.json({ success: true, data: result.recordset[0] || null });
    } catch (err) {
      console.error("getProductById Error:", err);
      res.status(500).json({ success: false, message: err.message });
    }
  }
};
