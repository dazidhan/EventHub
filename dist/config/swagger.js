"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.swaggerSpec = void 0;
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const swaggerOptions = {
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
                url: 'http://localhost:8000/api/v1', // Assuming port 8000 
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
exports.swaggerSpec = (0, swagger_jsdoc_1.default)(swaggerOptions);
