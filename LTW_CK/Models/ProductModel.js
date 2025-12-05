// Models/ProductModel.js
const { sql, poolPromise } = require("../db");

const ProductModel = {
  async findAll({ q, category, minPrice, maxPrice, page = 1, limit = 20 }) {
    const pool = await poolPromise;
    let where = [];
    const request = pool.request();

    if (q) {
      where.push("product_name LIKE @q");
      request.input("q", sql.NVarChar, `%${q}%`);
    }
    if (category) {
      where.push("category_id = @category");
      request.input("category", sql.Int, category);
    }
    if (minPrice !== undefined) {
      where.push("price >= @minPrice");
      request.input("minPrice", sql.Decimal(18,2), minPrice);
    }
    if (maxPrice !== undefined) {
      where.push("price <= @maxPrice");
      request.input("maxPrice", sql.Decimal(18,2), maxPrice);
    }

    const whereClause = where.length ? "WHERE " + where.join(" AND ") : "";
    const offset = (page - 1) * limit;
    const query = `
      SELECT * FROM Products
      ${whereClause}
      ORDER BY created_at DESC
      OFFSET ${offset} ROWS FETCH NEXT ${limit} ROWS ONLY;

      SELECT COUNT(*) AS total FROM Products ${whereClause};
    `;

    const result = await request.query(query);
    // result.recordsets: [rows, [{ total }]]
    const rows = result.recordsets[0];
    const total = result.recordsets[1][0].total;
    return { rows, total };
  },

  async findById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input("id", sql.Int, id)
      .query("SELECT * FROM Products WHERE product_id = @id");
    return result.recordset[0];
  },

  async create({ product_name, price, category_id, image_url, description }) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input("product_name", sql.NVarChar, product_name)
      .input("price", sql.Decimal(18,2), price)
      .input("category_id", sql.Int, category_id)
      .input("image_url", sql.NVarChar, image_url)
      .input("description", sql.NVarChar, description)
      .query(`
        INSERT INTO Products (product_name, price, category_id, image_url, description)
        OUTPUT INSERTED.*
        VALUES (@product_name, @price, @category_id, @image_url, @description)
      `);
    return result.recordset[0];
  },

  async update(id, { product_name, price, category_id, image_url, description }) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input("id", sql.Int, id)
      .input("product_name", sql.NVarChar, product_name)
      .input("price", sql.Decimal(18,2), price)
      .input("category_id", sql.Int, category_id)
      .input("image_url", sql.NVarChar, image_url)
      .input("description", sql.NVarChar, description)
      .query(`
        UPDATE Products SET
          product_name = @product_name,
          price = @price,
          category_id = @category_id,
          image_url = @image_url,
          description = @description,
          created_at = created_at
        WHERE product_id = @id;

        SELECT * FROM Products WHERE product_id = @id;
      `);
    return result.recordset[0];
  },

  async delete(id) {
    const pool = await poolPromise;
    await pool.request()
      .input("id", sql.Int, id)
      .query("DELETE FROM Products WHERE product_id = @id");
    return true;
  }
};

module.exports = ProductModel;
