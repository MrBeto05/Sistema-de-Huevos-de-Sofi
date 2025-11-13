const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

// Rutas públicas
router.post('/register', userController.createUser);

// Rutas protegidas
router.get('/', authenticateToken, authorizeRoles('administrador'), userController.getUsers);
router.get('/:id', authenticateToken, userController.getUserById);
router.put('/:id', authenticateToken, userController.updateUser);
router.delete('/:id', authenticateToken, authorizeRoles('administrador'), userController.deleteUser);

module.exports = router;