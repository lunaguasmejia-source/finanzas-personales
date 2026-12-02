const router = require('express').Router();
const auth = require('../middlewares/auth');
const asyncHandler = require('../middlewares/asyncHandler');
const validate = require('../middlewares/validate');
const { transactionRules } = require('../middlewares/validators');
const t = require('../controllers/transactionController');

router.use(auth);

/**
 * @openapi
 * /api/transactions:
 *   get:
 *     tags: [Transacciones]
 *     summary: Listar mis transacciones (con filtros opcionales)
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: query, name: from, schema: { type: string, example: "2026-12-01" }, description: Fecha inicial }
 *       - { in: query, name: to, schema: { type: string, example: "2026-12-31" }, description: Fecha final }
 *       - { in: query, name: type, schema: { type: string, enum: [ingreso, gasto] } }
 *       - { in: query, name: categoryId, schema: { type: integer } }
 *       - { in: query, name: search, schema: { type: string }, description: Texto a buscar en la descripción }
 *     responses:
 *       200: { description: Lista de transacciones con su categoría }
 *   post:
 *     tags: [Transacciones]
 *     summary: Crear una transacción
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [amount, date, type, categoryId]
 *             properties:
 *               amount: { type: number, example: 25000 }
 *               description: { type: string, example: Almuerzo }
 *               date: { type: string, example: "2026-12-02" }
 *               type: { type: string, enum: [ingreso, gasto] }
 *               categoryId: { type: integer, example: 1 }
 *     responses:
 *       201: { description: Transacción creada }
 *       400: { description: Datos inválidos }
 */
router.get('/', asyncHandler(t.list));
router.post('/', transactionRules, validate, asyncHandler(t.create));

/**
 * @openapi
 * /api/transactions/{id}:
 *   put:
 *     tags: [Transacciones]
 *     summary: Editar una transacción
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: integer } }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [amount, date, type, categoryId]
 *             properties:
 *               amount: { type: number }
 *               description: { type: string }
 *               date: { type: string, example: "2026-12-02" }
 *               type: { type: string, enum: [ingreso, gasto] }
 *               categoryId: { type: integer }
 *     responses:
 *       200: { description: Transacción actualizada }
 *       404: { description: Transacción no encontrada }
 *   delete:
 *     tags: [Transacciones]
 *     summary: Eliminar una transacción
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: integer } }
 *     responses:
 *       204: { description: Transacción eliminada }
 *       404: { description: Transacción no encontrada }
 */
router.put('/:id', transactionRules, validate, asyncHandler(t.update));
router.delete('/:id', asyncHandler(t.remove));

module.exports = router;