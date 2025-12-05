export async function listOrders(req, res) {
    const pool = await poolPromise;
    const orders = await pool.request().query(`
        SELECT o.*, u.full_name 
        FROM Orders o
        JOIN Users u ON o.user_id = u.user_id
        ORDER BY o.order_date DESC
    `);

    res.json({ success: true, data: orders.recordset });
}

export async function orderDetail(req, res) {
    const { id } = req.params;

    const pool = await poolPromise;

    const order = await pool.request()
        .input("id", id)
        .query(`
            SELECT o.*, u.full_name, u.address, u.phone
            FROM Orders o
            JOIN Users u ON o.user_id = u.user_id
            WHERE o.order_id=@id
        `);

    const items = await pool.request()
        .input("id", id)
        .query(`
            SELECT od.*, p.product_name
            FROM OrderDetails od
            JOIN Products p ON od.product_id = p.product_id
            WHERE od.order_id=@id
        `);

    res.json({ success: true, order: order.recordset[0], items: items.recordset });
}

export async function updateOrderStatus(req, res) {
    const { id, status } = req.body;

    const pool = await poolPromise;
    await pool.request()
        .input("id", id)
        .input("status", status)
        .query(`
            UPDATE Orders SET status=@status WHERE order_id=@id
        `);

    res.json({ success: true, message: "Cập nhật trạng thái thành công!" });
}
