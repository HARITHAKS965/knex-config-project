const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: '127.0.0.1',          // use 127.0.0.1 on Windows
  user: 'root',               // your MySQL username
  password: 'Intern_965',  // your MySQL password
  database: 'configdb',       // your existing database
  port: 3306                  // default MySQL port
});

connection.connect(err => {
  if (err) {
    console.error('Connection failed:', err.message);
  } else {
    console.log('Connected successfully!');
    connection.end();
  }
});
