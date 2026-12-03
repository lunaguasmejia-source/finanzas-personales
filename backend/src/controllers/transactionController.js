const { Op } = require('sequelize');
const { Transaction, Category } = require('../models');
const AppError = require('../utils/AppError');

const verificarCategoria = async (categoryId, userId) => {
  const category = await Category.findOne({ where: { id: categoryId, userId } });
  if (!category) throw new AppError('La categoría no existe', 400);
};

const buscarPropia = async (id, userId) => {
  const transaction = await Transaction.findOne({ where: { id, userId } });
  if (!transaction) throw new AppError('Transacción no encontrada', 404);
  return transaction;
};

exports.list = async (req, res) => {
  const { from, to, type, categoryId, search } = req.query;
  const where = { userId: req.user.id };

  if (from || to) {
    where.date = {};
    if (from) where.date[Op.gte] = from;
    if (to) where.date[Op.lte] = to;
  }
  if (type) where.type = type;
  if (categoryId) where.categoryId = categoryId;
  if (search) where.description = { [Op.iLike]: `%${search}%` };

  const transactions = await Transaction.findAll({
    where,
    include: [{ model: Category, attributes: ['id', 'name', 'type'] }],
    order: [['date', 'DESC'], ['id', 'DESC']],
  });
  res.json(transactions);
};

exports.create = async (req, res) => {
  const { amount, description, date, type, categoryId } = req.body;
  await verificarCategoria(categoryId, req.user.id);

  const transaction = await Transaction.create({
    amount,
    description,
    date,
    type,
    categoryId,
    userId: req.user.id,
  });
  res.status(201).json(transaction);
};

exports.update = async (req, res) => {
  const transaction = await buscarPropia(req.params.id, req.user.id);
  const { amount, description, date, type, categoryId } = req.body;
  await verificarCategoria(categoryId, req.user.id);

  await transaction.update({ amount, description, date, type, categoryId });
  res.json(transaction);
};

exports.remove = async (req, res) => {
  const transaction = await buscarPropia(req.params.id, req.user.id);
  await transaction.destroy();
  res.status(204).send();
};