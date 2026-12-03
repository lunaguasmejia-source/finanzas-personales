const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Category', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM('ingreso', 'gasto'),
      allowNull: false,
    },
    monthlyLimit: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true, // solo tiene sentido en categorías de gasto
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  }, {
    tableName: 'categories',
    timestamps: true,
  });
};