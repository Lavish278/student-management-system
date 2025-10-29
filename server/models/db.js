// server/models/db.js
const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',        // Change to your MySQL username
  password: '1234',        // Change to your MySQL password
  database: 'campus_connect' // Change to your DB name
});

db.connect((err) => {
  if (err) throw err;
  console.log('MySQL Connected!');
});

module.exports = db;
