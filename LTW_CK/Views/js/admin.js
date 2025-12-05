// Views/js/admin.js

async function loadProducts() {
  try {
    const res = await fetch("/api/products");
    const body = await res.json();
    if (!body.success) throw new Error(body.message || "Failed to load");
    const table = document.getElementById("product-table-body");
    table.innerHTML = "";
    body.data.forEach(p => {
      table.innerHTML += `
        <tr>
          <td>${p.product_id}</td>
          <td>${p.product_name}</td>
          <td>${p.category_name}</td>
          <td>${p.price}</td>
          <td><img src="${p.image_url || ''}" alt=""></td>
        </tr>
      `;
    });
  } catch (err) {
    console.error("Load products error:", err);
  }
}

async function loadOrders() {
  try {
    const res = await fetch("/api/orders");
    const body = await res.json();
    if (!body.success) throw new Error(body.message || "Failed to load");
    const table = document.getElementById("order-table-body");
    table.innerHTML = "";
    body.data.forEach(o => {
      table.innerHTML += `
        <tr>
          <td>${o.order_id}</td>
          <td>${o.username} (${o.email})</td>
          <td>${new Date(o.order_date).toLocaleString()}</td>
          <td>${o.total_amount}</td>
          <td>${o.status}</td>
        </tr>
      `;
    });
  } catch (err) {
    console.error("Load orders error:", err);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  loadProducts();
  loadOrders();
});
