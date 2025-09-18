module.exports = {
  development: {
    client: 'mysql2',
    connection: {
      host: '127.0.0.1',    // use 127.0.0.1 on Windows
      user: 'root',          // your MySQL username
      password: 'Intern_965', // your MySQL password
      database: 'configdb',  // <--- your database name
      port: 3306             // default MySQL port
    },
    migrations: {
      directory: './migrations'
    },
    seeds: {
      directory: './seeds'
    }
  }
};
