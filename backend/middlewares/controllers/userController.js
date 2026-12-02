const { User } = require('../models');
const AppError = require('../utils/AppError');

exports.getMe = async (req, res) => {
  const user = await User.findByPk(req.user.id, {
    attributes: { exclude: ['password'] },
  });
  if (!user) throw new AppError('Usuario no encontrado', 404);
  res.json(user);
};

exports.updateMe = async (req, res) => {
  const user = await User.findByPk(req.user.id);
  if (!user) throw new AppError('Usuario no encontrado', 404);

  const { name, currency, baseBudget } = req.body;
  await user.update({ name, currency, baseBudget });

  const { password, ...datos } = user.toJSON();
  res.json(datos);
};