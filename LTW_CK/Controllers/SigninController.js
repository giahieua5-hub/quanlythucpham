// Controllers/SigninController.js
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("signinForm");
    const errorBox = document.getElementById("errorMessage");
    const successBox = document.getElementById("successMessage");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        errorBox.style.display = "none";
        successBox.style.display = "none";

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const confirmPassword = document.getElementById("confirmPassword").value.trim();
        const acceptTerms = document.getElementById("acceptTerms").checked;

        if (!acceptTerms) {
            errorBox.innerText = "Bạn cần đồng ý với điều khoản sử dụng.";
            errorBox.style.display = "block";
            return;
        }

        if (password !== confirmPassword) {
            errorBox.innerText = "Mật khẩu xác nhận không khớp.";
            errorBox.style.display = "block";
            return;
        }

        try {
            const response = await fetch("http://localhost:3000/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username: email.split("@")[0],
                    email,
                    password,
                    full_name: fullName
                })
            });

            const data = await response.json();

            if (response.ok) {
                successBox.innerText = "✅ Đăng ký thành công! Hãy đăng nhập.";
                successBox.style.display = "block";
                form.reset();

                setTimeout(() => {
                    window.location.href = "login.html";
                }, 1000);
            } else {
                errorBox.innerText = data.message || "❌ Đăng ký thất bại.";
                errorBox.style.display = "block";
            }
        } catch (err) {
            console.error(err);
            errorBox.innerText = "Lỗi kết nối tới server!";
            errorBox.style.display = "block";
        }
    });
});
