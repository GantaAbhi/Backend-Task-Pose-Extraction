const mysql = require("mysql2");

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "Abhishek@4946",
    database: "poseDB"
});

module.exports = db;
