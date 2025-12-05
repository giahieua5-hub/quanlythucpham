class User {
    static async login(email, password) {
        try {
            const res = await fetch("http://localhost:3000/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            return await res.json();
        } catch (err) {
            console.error("Lỗi login:", err);
            return { success: false, message: "Không thể kết nối server" };
        }
    }

    static async register(username, email, password, fullName) {
        try {
            const res = await fetch("http://localhost:3000/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, email, password, fullName }),
            });

            return await res.json();
        } catch (err) {
            console.error("Lỗi register:", err);
            return { success: false, message: "Không thể kết nối server" };
        }
    }
}

export default User;
