const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  String(process.env.DB_PASSWORD),
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    logging: false
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('PostgreSQL conectado correctamente ✅');
    await sequelize.sync({ alter: true });
    console.log('Tablas sincronizadas correctamente ✅');
  } catch (error) {
    console.error('Error al conectar PostgreSQL ❌', error);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };