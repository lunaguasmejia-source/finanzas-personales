const { Category } = require('../models');
const AppError = require('../utils/AppError');

const buscarPropia = async (id, userId) => {
  const category = await Category.findOne({ where: { id, userId } });
  if (!category) throw new AppError('Categoría no encontrada', 404);
  return category;
};

exports.list = async (req, res) => {
  const categories = await Category.findAll({
    where: { userId: req.user.id },
    order: [['name', 'ASC']],
  });
  res.json(categories);
};

exports.create = async (req, res) => {
  const { name, type, monthlyLimit } = req.body;
  const category = await Category.create({
    name,
    type,
    monthlyLimit,
    userId: req.user.id,
  });
  res.status(201).json(category);
};

exports.update = async (req, res) => {
  const category = await buscarPropia(req.params.id, req.user.id);
  const { name, type, monthlyLimit } = req.body;
  await category.update({ name, type, monthlyLimit });
  res.json(category);
};

exports.remove = async (req, res) => {
  const category = await buscarPropia(req.params.id, req.user.id);
  await category.destroy(); // si tiene transacciones, errorHandler responde 409
  res.status(204).send();
};