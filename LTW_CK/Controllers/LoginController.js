// Controllers/LoginController.js 
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("loginForm");
    const errorBox = document.getElementById("errorMessage");
    const successBox = document.getElementById("successMessage");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        errorBox.style.display = "none";
        successBox.style.display = "none";

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if (!email || !password) {
            errorBox.innerText = "Vui lòng nhập đầy đủ thông tin.";
            errorBox.style.display = "block";
            return;
        }

        try {
            const response = await fetch("http://localhost:3000/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                successBox.innerText = "✅ Đăng nhập thành công!";
                successBox.style.display = "block";

                // Lưu thông tin user vào localStorage
                localStorage.setItem("user", JSON.stringify(data.user));

                // 🟥 KIỂM TRA ROLE Ở ĐÂY
                setTimeout(() => {
                    if (data.user.role === "Admin") {
                        // Chuyển vào admin dashboard
                        window.location.href = "admin/dashboard.html";
                    } else {
                        // Chuyển vào trang user mua sắm
                        window.location.href = "index.html";
                    }
                }, 800);

            } else {
                errorBox.innerText = data.message || "❌ Sai thông tin đăng nhập!";
                errorBox.style.display = "block";
            }
        } catch (err) {
            console.error(err);
            errorBox.innerText = "Lỗi kết nối tới server!";
            errorBox.style.display = "block";
        }
    });
});
