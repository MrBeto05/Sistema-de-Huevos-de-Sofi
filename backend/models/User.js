class User {
  constructor(id, nombre, email, rol, telefono, direccion) {
    this.id = id;
    this.nombre = nombre;
    this.email = email;
    this.rol = rol;
    this.telefono = telefono;
    this.direccion = direccion;
    this.fechaRegistro = new Date();
  }

  toFirestore() {
    return {
      nombre: this.nombre,
      email: this.email,
      rol: this.rol,
      telefono: this.telefono,
      direccion: this.direccion,
      fechaRegistro: this.fechaRegistro
    };
  }

  static fromFirestore(doc) {
    const data = doc.data();
    return new User(
      doc.id,
      data.nombre,
      data.email,
      data.rol,
      data.telefono,
      data.direccion
    );
  }
}

module.exports = User;