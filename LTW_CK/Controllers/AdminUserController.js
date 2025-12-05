export async function listUsers(req, res) {
    const pool = await poolPromise;

    const result = await pool.request().query(`
        SELECT user_id, username, email, full_name, phone, role, is_active
        FROM Users
    `);

    res.json({ success: true, data: result.recordset });
}

export async function toggleUserStatus(req, res) {
    const { id, status } = req.body;

    const pool = await poolPromise;

    await pool.request()
        .input("id", id)
        .input("status", status)
        .query("UPDATE Users SET is_active=@status WHERE user_id=@id");

    res.json({ success: true, message: "Cập nhật trạng thái user thành công!" });
}
