const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const bcrypt = require('bcryptjs');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  correo: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  contraseña: {
    type: DataTypes.STRING,
    allowNull: false
  },
  rol: {
    type: DataTypes.ENUM('coordinador', 'investigador'),
    defaultValue: 'investigador'
  }
}, {
  timestamps: true
});

// Encriptar contraseña antes de guardar
User.beforeCreate(async (user) => {
  user.contraseña = await bcrypt.hash(user.contraseña, 10);
});

// Comparar contraseña
User.prototype.compararContraseña = async function(contraseña) {
  return await bcrypt.compare(contraseña, this.contraseña);
};

module.exports = User;