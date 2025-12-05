// Controllers/UserController.js
const { poolPromise } = require("../db");

module.exports = {
  // simple register (stores password as given)
  async register(req, res) {
    try {
      const { username, email, password, full_name } = req.body;
      if (!username || !email || !password) {
        return res.status(400).json({ success: false, message: "Missing fields" });
      }

      const pool = await poolPromise;
      // check existing
      const existed = await pool.request()
        .input("username", username)
        .input("email", email)
        .query("SELECT user_id FROM Users WHERE username=@username OR email=@email");

      if (existed.recordset.length > 0) {
        return res.status(400).json({ success: false, message: "User or email exists" });
      }

      await pool.request()
        .input("username", username)
        .input("email", email)
        .input("password", password) // NOTE: plain text; change to hashed in production
        .input("full_name", full_name || null)
        .query(`
          INSERT INTO Users (username, email, password_hash, full_name)
          VALUES (@username, @email, @password, @full_name)
        `);

      res.json({ success: true, message: "Registered" });
    } catch (err) {
      console.error("Register Error:", err);
      res.status(500).json({ success: false, message: err.message });
    }
  },

  // simple login (compare plain)
  async login(req, res) {
    try {
      const { username, password } = req.body;
      if (!username || !password) {
        return res.status(400).json({ success: false, message: "Missing fields" });
      }

      const pool = await poolPromise;
      const result = await pool.request()
        .input("username", username)
        .query("SELECT user_id, username, password_hash, role FROM Users WHERE username = @username");

      if (result.recordset.length === 0) {
        return res.status(401).json({ success: false, message: "Invalid credentials" });
      }

      const user = result.recordset[0];

      // Plain comparison — change to hashed compare if you store hashes
      if (user.password_hash !== password) {
        return res.status(401).json({ success: false, message: "Invalid credentials" });
      }

      // return basic user info (no token here)
      res.json({ success: true, data: { user_id: user.user_id, username: user.username, role: user.role } });
    } catch (err) {
      console.error("Login Error:", err);
      res.status(500).json({ success: false, message: err.message });
    }
  }
};
