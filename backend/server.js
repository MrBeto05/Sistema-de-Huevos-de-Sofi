const express = require('express');
const cors = require('cors');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Configuración de Swagger
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Huevos de Sofi',
      version: '1.0.0',
      description: 'Sistema de gestión de pedidos para Huevos de Sofi'
    },
    servers: [
      {
        url: `http://localhost:${PORT}`
      }
    ]
  },
  apis: ['./routes/*.js']
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rutas
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/pedidos', require('./routes/pedidoRoutes'));
app.use('/api/reportes', require('./routes/reporteRoutes'));

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({
    message: 'API Huevos de Sofi funcionando correctamente',
    version: '1.0.0'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📚 Documentación API: http://localhost:${PORT}/api-docs`);
});