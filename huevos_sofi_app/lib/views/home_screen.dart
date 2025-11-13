import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../controllers/auth_controller.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final authController = Provider.of<AuthController>(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Huevos de Sofi - Inicio'),
        actions: [
          IconButton(
            icon: const Icon(Icons.logout),
            onPressed: () => authController.logout(),
          ),
        ],
      ),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Bienvenido, ${authController.currentUser?.nombre ?? "Usuario"}!',
              style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 20),
            const Text(
              'Tu rol:',
              style: TextStyle(fontSize: 16),
            ),
            Text(
              authController.currentUser?.rol ?? "cliente",
              style: const TextStyle(
                fontSize: 18, 
                fontWeight: FontWeight.bold,
                color: Colors.blue
              ),
            ),
            const SizedBox(height: 30),
            ElevatedButton(
              onPressed: () {
                // Navegar a pantalla de pedidos
              },
              child: const Text('Ver Mis Pedidos'),
            ),
            const SizedBox(height: 10),
            if (authController.currentUser?.rol == 'administrador')
              ElevatedButton(
                onPressed: () {
                  // Navegar a reportes
                },
                child: const Text('Ver Reportes'),
              ),
          ],
        ),
      ),
    );
  }
}