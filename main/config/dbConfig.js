// config/dbConfig.js
module.exports = {
    host: process.env.POSTGRES_HOST,
    port: 5432,
    database: 'walletxpress',
    user: process.env.POSTGRES_USER || 'admin',
    password: process.env.POSTGRES_PASSWORD || 'password'
  };
  