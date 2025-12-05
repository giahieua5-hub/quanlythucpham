import { poolPromise } from "../db.js";

export async function listProducts(req, res) {
    const pool = await poolPromise;
    const result = await pool.request().query(`
        SELECT p.*, c.category_name
        FROM Products p
        JOIN Categories c ON p.category_id = c.category_id
    `);

    res.json({ success: true, data: result.recordset });
}


export async function addProduct(req, res) {
    const { name, price, category_id, image_url, description } = req.body;

    const pool = await poolPromise;
    await pool.request()
        .input("name", name)
        .input("price", price)
        .input("category_id", category_id)
        .input("image_url", image_url)
        .input("description", description)
        .query(`
            INSERT INTO Products(product_name, price, category_id, image_url, description)
            VALUES (@name, @price, @category_id, @image_url, @description)
        `);

    res.json({ success: true, message: "Thêm sản phẩm thành công!" });
}


export async function updateProduct(req, res) {
    const { product_id, name, price, category_id, image_url, description } = req.body;

    const pool = await poolPromise;
    await pool.request()
        .input("product_id", product_id)
        .input("name", name)
        .input("price", price)
        .input("category_id", category_id)
        .input("image_url", image_url)
        .input("description", description)
        .query(`
            UPDATE Products 
            SET product_name=@name, price=@price, category_id=@category_id,
                image_url=@image_url, description=@description
            WHERE product_id=@product_id
        `);

    res.json({ success: true, message: "Cập nhật sản phẩm thành công!" });
}


export async function deleteProduct(req, res) {
    const { id } = req.params;

    const pool = await poolPromise;
    await pool.request()
        .input("id", id)
        .query("DELETE FROM Products WHERE product_id=@id");

    res.json({ success: true, message: "Xóa sản phẩm thành công!" });
}
