const mysql = require('mysql2');

const DB = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Root@1234', // Change to your MySQL password
  database: 'employedb'
});

DB.connect((err) => {
  if (err) {
    console.error('MySQL connection failed:', err);
  } else {
    console.log('MySQL connected');
  }
});

module.exports = DB;