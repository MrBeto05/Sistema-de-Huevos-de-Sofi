const express = require('express');
const router = express.Router();
const reporteController = require('../controllers/reporteController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

/**
 * @swagger
 * /api/reportes/pedidos-dia:
 *   get:
 *     summary: Obtener reporte de pedidos por día
 *     tags: [Reportes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: fecha
 *         schema:
 *           type: string
 *           format: date
 *         required: true
 *         description: Fecha para el reporte (YYYY-MM-DD)
 *     responses:
 *       200:
 *         description: Reporte generado exitosamente
 *       500:
 *         description: Error al generar reporte
 */
router.get('/pedidos-dia', authenticateToken, authorizeRoles('administrador'), reporteController.getPedidosPorDia);

/**
 * @swagger
 * /api/reportes/clientes-frecuentes:
 *   get:
 *     summary: Obtener clientes frecuentes
 *     tags: [Reportes]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de clientes frecuentes
 *       500:
 *         description: Error al obtener clientes
 */
router.get('/clientes-frecuentes', authenticateToken, authorizeRoles('administrador'), reporteController.getClientesFrecuentes);

module.exports = router;