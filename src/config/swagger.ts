import swaggerJSDoc, { Options } from 'swagger-jsdoc';
import 'dotenv/config';

const swaggerOptions: Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'EventHub API Documentation',
      version: '1.0.0',
      description: 'API Documentation for EventHub Backend. Built for career portfolio.',
      contact: {
        name: 'API Support',
        url: 'https://github.com/dhaff',
      },
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 5000}/api/v1`, 
        description: 'Development Server',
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
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  // Paths to the API docs to parse
  apis: ['./src/routes/*.ts', './src/modules/**/*.ts'],
};

export const swaggerSpec = swaggerJSDoc(swaggerOptions);
