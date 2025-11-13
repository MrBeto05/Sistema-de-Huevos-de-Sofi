const { db, auth } = require('../config/firebaseAdmin');
const User = require('../models/User');

class UserController {
  
  // Crear usuario
  async createUser(req, res) {
    try {
      const { nombre, email, password, rol, telefono, direccion } = req.body;
      
      // Crear usuario en Authentication
      const userRecord = await auth.createUser({
        email: email,
        password: password,
        displayName: nombre
      });

      // Crear documento en Firestore
      const user = new User(
        userRecord.uid,
        nombre,
        email,
        rol || 'cliente',
        telefono,
        direccion
      );

      await db.collection('users').doc(userRecord.uid).set(user.toFirestore());

      res.status(201).json({
        success: true,
        message: 'Usuario creado exitosamente',
        user: {
          id: userRecord.uid,
          ...user.toFirestore()
        }
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: 'Error al crear usuario',
        error: error.message
      });
    }
  }

  // Obtener todos los usuarios (solo administradores)
  async getUsers(req, res) {
    try {
      const usersSnapshot = await db.collection('users').get();
      const users = [];
      
      usersSnapshot.forEach(doc => {
        users.push(User.fromFirestore(doc));
      });

      res.json({
        success: true,
        users: users
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener usuarios',
        error: error.message
      });
    }
  }

  // Obtener usuario por ID
  async getUserById(req, res) {
    try {
      const { id } = req.params;
      const userDoc = await db.collection('users').doc(id).get();
      
      if (!userDoc.exists) {
        return res.status(404).json({
          success: false,
          message: 'Usuario no encontrado'
        });
      }

      const user = User.fromFirestore(userDoc);
      res.json({
        success: true,
        user: user
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener usuario',
        error: error.message
      });
    }
  }

  // Actualizar usuario
  async updateUser(req, res) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      await db.collection('users').doc(id).update(updateData);

      res.json({
        success: true,
        message: 'Usuario actualizado exitosamente'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: 'Error al actualizar usuario',
        error: error.message
      });
    }
  }

  // Eliminar usuario
  async deleteUser(req, res) {
    try {
      const { id } = req.params;

      // Eliminar de Authentication
      await auth.deleteUser(id);
      
      // Eliminar de Firestore
      await db.collection('users').doc(id).delete();

      res.json({
        success: true,
        message: 'Usuario eliminado exitosamente'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: 'Error al eliminar usuario',
        error: error.message
      });
    }
  }
}

module.exports = new UserController();