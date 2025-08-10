const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Nilesh@mysql2005", // change if you set a password
  database: "project_vt", // 🔁 replace with your DB name
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err.message);
    return;
  }
  console.log("Connected to MySQL database");
});

module.exports = db;
