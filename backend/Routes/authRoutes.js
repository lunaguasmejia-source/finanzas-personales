const router = require('express').Router();
const asyncHandler = require('../middlewares/asyncHandler');
const validate = require('../middlewares/validate');
const { registerRules, loginRules } = require('../middlewares/validators');
const { register, login } = require('../controllers/authController');

/**
 * @openapi
 * /api/auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Registrar un usuario
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, password]
 *             properties:
 *               name: { type: string, example: Luna Aguas }
 *               email: { type: string, example: luna@correo.com }
 *               password: { type: string, example: "123456" }
 *               currency: { type: string, example: COP }
 *               baseBudget: { type: number, example: 2000000 }
 *     responses:
 *       201: { description: Usuario creado, devuelve token y usuario }
 *       400: { description: Datos inválidos }
 *       409: { description: El email ya está registrado }
 */
router.post('/register', registerRules, validate, asyncHandler(register));

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Iniciar sesión
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string, example: luna@correo.com }
 *               password: { type: string, example: "123456" }
 *     responses:
 *       200: { description: Login correcto, devuelve token y usuario }
 *       401: { description: Credenciales incorrectas }
 */
router.post('/login', loginRules, validate, asyncHandler(login));

module.exports = router;