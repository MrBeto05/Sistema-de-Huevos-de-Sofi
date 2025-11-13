import 'package:cloud_firestore/cloud_firestore.dart';

class User {
  final String id;
  final String nombre;
  final String email;
  final String rol;
  final String telefono;
  final String direccion;
  final DateTime fechaRegistro;

  User({
    required this.id,
    required this.nombre,
    required this.email,
    required this.rol,
    required this.telefono,
    required this.direccion,
    required this.fechaRegistro,
  });

  factory User.fromFirestore(Map<String, dynamic> data, String id) {
    return User(
      id: id,
      nombre: data['nombre'] ?? '',
      email: data['email'] ?? '',
      rol: data['rol'] ?? 'cliente',
      telefono: data['telefono'] ?? '',
      direccion: data['direccion'] ?? '',
      fechaRegistro: _parseTimestamp(data['fechaRegistro']),
    );
  }

  static DateTime _parseTimestamp(dynamic timestamp) {
    if (timestamp == null) return DateTime.now();
    
    if (timestamp is Timestamp) {
      return timestamp.toDate();
    } else if (timestamp is DateTime) {
      return timestamp;
    } else {
      return DateTime.now();
    }
  }

  Map<String, dynamic> toFirestore() {
    return {
      'nombre': nombre,
      'email': email,
      'rol': rol,
      'telefono': telefono,
      'direccion': direccion,
      'fechaRegistro': Timestamp.fromDate(fechaRegistro),
    };
  }
}