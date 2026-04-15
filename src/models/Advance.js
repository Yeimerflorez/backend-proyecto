const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Advance = sequelize.define('Advance', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  descripcion: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  archivos: {
    type: DataTypes.JSONB,
    defaultValue: []
  }
}, {
  timestamps: true
});

module.exports = Advance;