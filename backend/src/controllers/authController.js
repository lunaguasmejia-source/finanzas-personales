const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const AppError = require('../utils/AppError');

const generarToken = (user) =>
  jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });

const sinPassword = (user) => {
  const { password, ...datos } = user.toJSON();
  return datos;
};

exports.register = async (req, res) => {
  const { name, email, password, currency, baseBudget } = req.body;

  const existe = await User.findOne({ where: { email } });
  if (existe) throw new AppError('El email ya está registrado', 409);

  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email,
    password: hash,
    currency,
    baseBudget,
  });

  res.status(201).json({ token: generarToken(user), user: sinPassword(user) });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ where: { email } });
  const valida = user && (await bcrypt.compare(password, user.password));
  if (!valida) throw new AppError('Credenciales incorrectas', 401);

  res.json({ token: generarToken(user), user: sinPassword(user) });
};