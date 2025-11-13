class Pedido {
  constructor(id, clienteId, productos, total, direccionEntrega, estado = 'pendiente') {
    this.id = id;
    this.clienteId = clienteId;
    this.productos = productos;
    this.total = total;
    this.direccionEntrega = direccionEntrega;
    this.estado = estado;
    this.fecha = new Date();
  }

  toFirestore() {
    return {
      clienteId: this.clienteId,
      productos: this.productos,
      total: this.total,
      direccionEntrega: this.direccionEntrega,
      estado: this.estado,
      fecha: this.fecha
    };
  }

  static fromFirestore(doc) {
    const data = doc.data();
    return new Pedido(
      doc.id,
      data.clienteId,
      data.productos,
      data.total,
      data.direccionEntrega,
      data.estado
    );
  }
}

module.exports = Pedido;