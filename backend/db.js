const mysql = require("mysql2");
require("dotenv").config();

// ✅ Connection Pool
const pool = mysql.createPool({
  connectionLimit: 10,
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "0082",
  database: process.env.DB_NAME || "movie_insights",
  port: process.env.DB_PORT || 3306
});

// ✅ Promise wrapper for async/await
const db = pool.promise();

module.exports = db;
