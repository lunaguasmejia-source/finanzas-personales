const sequelize = require('../config/db');

const User = require('./User')(sequelize);
const Category = require('./Category')(sequelize);
const Transaction = require('./Transaction')(sequelize);
const Budget = require('./Budget')(sequelize);

// Usuario -> Categorías
User.hasMany(Category, { foreignKey: 'userId', onDelete: 'CASCADE' });
Category.belongsTo(User, { foreignKey: 'userId' });

// Usuario -> Transacciones
User.hasMany(Transaction, { foreignKey: 'userId', onDelete: 'CASCADE' });
Transaction.belongsTo(User, { foreignKey: 'userId' });

// Usuario -> Presupuestos
User.hasMany(Budget, { foreignKey: 'userId', onDelete: 'CASCADE' });
Budget.belongsTo(User, { foreignKey: 'userId' });

// Categoría -> Transacciones
// RESTRICT: no deja borrar una categoría que ya tiene movimientos
Category.hasMany(Transaction, { foreignKey: 'categoryId', onDelete: 'RESTRICT' });
Transaction.belongsTo(Category, { foreignKey: 'categoryId' });

// Categoría -> Presupuestos
Category.hasMany(Budget, { foreignKey: 'categoryId', onDelete: 'CASCADE' });
Budget.belongsTo(Category, { foreignKey: 'categoryId' });

module.exports = { sequelize, User, Category, Transaction, Budget };