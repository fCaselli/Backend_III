const express = require('express');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const MemoryRepository = require('./persistence/memory.repository');
const AdoptionController = require('./controllers/adoption.controller');
const AdoptionRouter = require('./routes/adoption.router');

function createApp(repository = null) {
  const app = express();

  app.use(express.json());

  const swaggerOptions = {
    definition: {
      openapi: '3.0.0',
      info: {
        title: 'Adoption API',
        version: '1.0.0',
        description: 'API for managing pet adoptions',
      },
      servers: [
        { url: 'http://localhost:3000', description: 'Local server' },
      ],
    },
    apis: ['./src/routes/*.js'],
  };

  const swaggerSpec = swaggerJsdoc(swaggerOptions);
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  const repo = repository || new MemoryRepository();
  const controller = new AdoptionController(repo);
  const adoptionRouter = new AdoptionRouter(controller);

  app.use('/api/adoptions', adoptionRouter.getRouter());

  return app;
}

module.exports = createApp;