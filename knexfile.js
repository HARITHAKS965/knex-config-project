module.exports = {
  development: {
    client: 'mysql2',
    connection: {
      host: '127.0.0.1',
      user: 'root',
      password: 'Intern_965',
      database: 'knex-demo'   // 👈 THIS is your DB name
    },
    migrations: {
      directory: './migrations'
    }
  }
};

