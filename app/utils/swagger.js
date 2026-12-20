const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Task Manager API (Kursovik)',
      version: '1.0.0',
      description: 'Документация REST API для системы управления задачами',
    },
    servers: [
      {
        url: '/api/v1',
        description: 'Основной сервер API',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  apis: ['./app/routes/*.js'],
};

module.exports = swaggerJsdoc(options);