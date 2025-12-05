// db.js
const sql = require("mssql/msnodesqlv8");

const config = {
    server: "localhost\\SQLEXPRESS",
    database: "fruitables_db",
    driver: "msnodesqlv8",
    options: {
        trustedConnection: true
    }
};

const poolPromise = new sql.ConnectionPool(config)
    .connect()
    .then(pool => {
        console.log("✅ Database Connected Successfully");
        return pool;
    })
    .catch(err => {
        console.error("❌ DB Connection Error:", err);
    });

module.exports = { sql, poolPromise };
