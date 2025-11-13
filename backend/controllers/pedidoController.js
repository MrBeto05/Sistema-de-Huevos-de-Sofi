const { db } = require('../config/firebaseAdmin');
const Pedido = require('../models/Pedido');

class PedidoController {
  
  // Crear pedido
  async createPedido(req, res) {
    try {
      const { productos, direccionEntrega } = req.body;
      const clienteId = req.user.uid;

      // Calcular total
      const total = productos.reduce((sum, producto) => {
        return sum + (producto.precio * producto.cantidad);
      }, 0);

      const pedidoRef = db.collection('pedidos').doc();
      const pedido = new Pedido(
        pedidoRef.id,
        clienteId,
        productos,
        total,
        direccionEntrega
      );

      await pedidoRef.set(pedido.toFirestore());

      res.status(201).json({
        success: true,
        message: 'Pedido creado exitosamente',
        pedido: pedido
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: 'Error al crear pedido',
        error: error.message
      });
    }
  }

  // Obtener pedidos del cliente
  async getPedidosByCliente(req, res) {
    try {
      const clienteId = req.user.uid;
      
      const pedidosSnapshot = await db.collection('pedidos')
        .where('clienteId', '==', clienteId)
        .orderBy('fecha', 'desc')
        .get();

      const pedidos = [];
      pedidosSnapshot.forEach(doc => {
        pedidos.push(Pedido.fromFirestore(doc));
      });

      res.json({
        success: true,
        pedidos: pedidos
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener pedidos',
        error: error.message
      });
    }
  }

  // Actualizar estado del pedido (solo administradores)
  async updatePedidoEstado(req, res) {
    try {
      const { id } = req.params;
      const { estado } = req.body;

      const estadosPermitidos = ['pendiente', 'en_proceso', 'entregado'];
      if (!estadosPermitidos.includes(estado)) {
        return res.status(400).json({
          success: false,
          message: 'Estado no válido'
        });
      }

      await db.collection('pedidos').doc(id).update({ estado });

      res.json({
        success: true,
        message: 'Estado del pedido actualizado'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: 'Error al actualizar pedido',
        error: error.message
      });
    }
  }
}

module.exports = new PedidoController();