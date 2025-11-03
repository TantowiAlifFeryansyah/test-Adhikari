const knex = require('knex');

const db = knex({
  client: 'pg',
  connection: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'mydb',
    user: process.env.DB_USER || 'myuser',
    password: process.env.DB_PASS || 'secret'
  },
  pool: { min: 0, max: 10 }
});

module.exports = db;
