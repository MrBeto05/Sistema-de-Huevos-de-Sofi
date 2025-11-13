const express = require('express');
const router = express.Router();
const pedidoController = require('../controllers/pedidoController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

/**
 * @swagger
 * components:
 *   schemas:
 *     Pedido:
 *       type: object
 *       required:
 *         - productos
 *         - direccionEntrega
 *       properties:
 *         productos:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *               cantidad:
 *                 type: number
 *               precio:
 *                 type: number
 *         direccionEntrega:
 *           type: string
 *         estado:
 *           type: string
 *           enum: [pendiente, en_proceso, entregado]
 *           default: pendiente
 */

/**
 * @swagger
 * /api/pedidos:
 *   post:
 *     summary: Crear un nuevo pedido
 *     tags: [Pedidos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Pedido'
 *     responses:
 *       201:
 *         description: Pedido creado exitosamente
 *       400:
 *         description: Error en los datos del pedido
 */
router.post('/', authenticateToken, pedidoController.createPedido);

/**
 * @swagger
 * /api/pedidos/cliente:
 *   get:
 *     summary: Obtener pedidos del cliente autenticado
 *     tags: [Pedidos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de pedidos del cliente
 *       500:
 *         description: Error del servidor
 */
router.get('/cliente', authenticateToken, pedidoController.getPedidosByCliente);

/**
 * @swagger
 * /api/pedidos/{id}/estado:
 *   put:
 *     summary: Actualizar estado de un pedido (solo administradores)
 *     tags: [Pedidos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del pedido
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               estado:
 *                 type: string
 *                 enum: [pendiente, en_proceso, entregado]
 *     responses:
 *       200:
 *         description: Estado actualizado exitosamente
 *       400:
 *         description: Estado no válido
 *       403:
 *         description: No autorizado
 */
router.put('/:id/estado', authenticateToken, authorizeRoles('administrador'), pedidoController.updatePedidoEstado);

module.exports = router;