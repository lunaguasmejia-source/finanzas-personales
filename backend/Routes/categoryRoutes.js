const router = require('express').Router();
const auth = require('../middlewares/auth');
const asyncHandler = require('../middlewares/asyncHandler');
const validate = require('../middlewares/validate');
const { categoryRules } = require('../middlewares/validators');
const c = require('../controllers/categoryController');

router.use(auth);

/**
 * @openapi
 * /api/categories:
 *   get:
 *     tags: [Categorías]
 *     summary: Listar mis categorías
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: Lista de categorías }
 *   post:
 *     tags: [Categorías]
 *     summary: Crear una categoría
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, type]
 *             properties:
 *               name: { type: string, example: Alimentación }
 *               type: { type: string, enum: [ingreso, gasto] }
 *               monthlyLimit: { type: number, example: 500000 }
 *     responses:
 *       201: { description: Categoría creada }
 *       400: { description: Datos inválidos }
 */
router.get('/', asyncHandler(c.list));
router.post('/', categoryRules, validate, asyncHandler(c.create));

/**
 * @openapi
 * /api/categories/{id}:
 *   put:
 *     tags: [Categorías]
 *     summary: Editar una categoría
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: integer } }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, type]
 *             properties:
 *               name: { type: string }
 *               type: { type: string, enum: [ingreso, gasto] }
 *               monthlyLimit: { type: number }
 *     responses:
 *       200: { description: Categoría actualizada }
 *       404: { description: Categoría no encontrada }
 *   delete:
 *     tags: [Categorías]
 *     summary: Eliminar una categoría
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: integer } }
 *     responses:
 *       204: { description: Categoría eliminada }
 *       404: { description: Categoría no encontrada }
 *       409: { description: La categoría tiene transacciones asociadas }
 */
router.put('/:id', categoryRules, validate, asyncHandler(c.update));
router.delete('/:id', asyncHandler(c.remove));

module.exports = router;