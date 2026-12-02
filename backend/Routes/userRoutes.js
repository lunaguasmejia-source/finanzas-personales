const router = require('express').Router();
const auth = require('../middlewares/auth');
const asyncHandler = require('../middlewares/asyncHandler');
const validate = require('../middlewares/validate');
const { updateUserRules } = require('../middlewares/validators');
const { getMe, updateMe } = require('../controllers/userController');

router.use(auth);

/**
 * @openapi
 * /api/users/me:
 *   get:
 *     tags: [Usuario]
 *     summary: Ver mi perfil
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Datos del usuario autenticado }
 *       401: { description: Token requerido o inválido }
 *   put:
 *     tags: [Usuario]
 *     summary: Actualizar mi perfil (nombre, moneda, presupuesto base)
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               currency: { type: string, example: COP }
 *               baseBudget: { type: number, example: 2500000 }
 *     responses:
 *       200: { description: Usuario actualizado }
 *       400: { description: Datos inválidos }
 */
router.get('/me', asyncHandler(getMe));
router.put('/me', updateUserRules, validate, asyncHandler(updateMe));

module.exports = router;