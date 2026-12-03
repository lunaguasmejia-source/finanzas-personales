const { body } = require('express-validator');

const TIPOS = ['ingreso', 'gasto'];

exports.registerRules = [
  body('name').trim().notEmpty().withMessage('El nombre es obligatorio'),
  body('email').isEmail().withMessage('Email inválido').normalizeEmail(),
  body('password')
    .isLength({ min: 6 })
    .withMessage('La contraseña debe tener mínimo 6 caracteres'),
  body('currency').optional().isLength({ min: 1, max: 10 }),
];

exports.loginRules = [
  body('email').isEmail().withMessage('Email inválido').normalizeEmail(),
  body('password').notEmpty().withMessage('La contraseña es obligatoria'),
];

exports.updateUserRules = [
  body('name').optional().trim().notEmpty().withMessage('El nombre no puede estar vacío'),
  body('currency').optional().isLength({ min: 1, max: 10 }),
  body('baseBudget').optional().isFloat({ min: 0 }).withMessage('El presupuesto base debe ser un número mayor o igual a 0'),
];

exports.categoryRules = [
  body('name').trim().notEmpty().withMessage('El nombre es obligatorio'),
  body('type').isIn(TIPOS).withMessage('El tipo debe ser ingreso o gasto'),
  body('monthlyLimit')
    .optional({ nullable: true })
    .isFloat({ min: 0 })
    .withMessage('El límite mensual debe ser un número mayor o igual a 0'),
];

exports.transactionRules = [
  body('amount').isFloat({ gt: 0 }).withMessage('El monto debe ser un número mayor que 0'),
  body('date').isISO8601().withMessage('Fecha inválida (usa formato AAAA-MM-DD)'),
  body('type').isIn(TIPOS).withMessage('El tipo debe ser ingreso o gasto'),
  body('categoryId').isInt({ min: 1 }).withMessage('La categoría es obligatoria'),
  body('description').optional({ nullable: true }).isLength({ max: 255 }),
];