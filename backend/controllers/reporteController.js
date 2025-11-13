const { db } = require('../config/firebaseAdmin');

class ReporteController {
  
  // Pedidos por día
  async getPedidosPorDia(req, res) {
    try {
      const { fecha } = req.query;
      const fechaInicio = new Date(fecha);
      const fechaFin = new Date(fecha);
      fechaFin.setDate(fechaFin.getDate() + 1);

      const pedidosSnapshot = await db.collection('pedidos')
        .where('fecha', '>=', fechaInicio)
        .where('fecha', '<', fechaFin)
        .get();

      const reporte = {
        totalPedidos: pedidosSnapshot.size,
        pedidosPendientes: 0,
        pedidosEnProceso: 0,
        pedidosEntregados: 0,
        ingresosTotales: 0
      };

      pedidosSnapshot.forEach(doc => {
        const pedido = doc.data();
        reporte[`pedidos${pedido.estado.charAt(0).toUpperCase() + pedido.estado.slice(1)}`]++;
        if (pedido.estado === 'entregado') {
          reporte.ingresosTotales += pedido.total;
        }
      });

      res.json({
        success: true,
        reporte: reporte
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al generar reporte',
        error: error.message
      });
    }
  }

  // Clientes frecuentes
  async getClientesFrecuentes(req, res) {
    try {
      const pedidosSnapshot = await db.collection('pedidos').get();
      
      const clientesMap = new Map();
      
      pedidosSnapshot.forEach(doc => {
        const pedido = doc.data();
        const clienteId = pedido.clienteId;
        
        if (clientesMap.has(clienteId)) {
          clientesMap.set(clienteId, clientesMap.get(clienteId) + 1);
        } else {
          clientesMap.set(clienteId, 1);
        }
      });

      // Obtener información de los clientes
      const clientesFrecuentes = [];
      for (let [clienteId, cantidadPedidos] of clientesMap) {
        const userDoc = await db.collection('users').doc(clienteId).get();
        if (userDoc.exists) {
          clientesFrecuentes.push({
            cliente: userDoc.data(),
            cantidadPedidos: cantidadPedidos
          });
        }
      }

      // Ordenar por cantidad de pedidos
      clientesFrecuentes.sort((a, b) => b.cantidadPedidos - a.cantidadPedidos);

      res.json({
        success: true,
        clientesFrecuentes: clientesFrecuentes.slice(0, 10) // Top 10
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener clientes frecuentes',
        error: error.message
      });
    }
  }
}

module.exports = new ReporteController();