document.addEventListener("DOMContentLoaded", async () => {
    const res = await fetch("http://localhost:3000/api/admin/dashboard");
    const data = await res.json();

    if (data.success) {
        document.getElementById("statOrders").innerText = data.orders;
        document.getElementById("statRevenue").innerText = data.revenue + "₫";
        document.getElementById("statUsers").innerText = data.users;
    }
});
