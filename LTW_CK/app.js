const express = require("express");
const path = require("path");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "Views")));

require("./db");

const ProductController = require("./Controllers/ProductController");
const UserController = require("./Controllers/UserController");

app.get("/", (req, res) => {
    res.send("Server is running ✅");
});

app.get("/products", ProductController.getProducts);
app.post("/api/register", UserController.register);
app.post("/api/login", UserController.login);

app.listen(3000, () => {
    console.log("🚀 Server is running at http://localhost:3000");
});
