import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';;

import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger';

// IMPORT HANYA CENTRAL ROUTER
import routes from './routes/index'; 
import { errorHandler } from "./middlewares/error-handler";

const app: Application = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ success: true, message: 'EventHub API is running smoothly! 🚀' });
});

// PASANG CENTRAL ROUTER KE PATH UTAMA
app.use('/api/v1', routes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use(errorHandler)

export default app;