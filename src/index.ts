import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import { logger } from './utils/logger';

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Middleware to parse JSON bodies
app.use(express.json());

// Basic route
app.get('/api/hello', (req: Request, res: Response) => {
  logger.info('Received request for /api/hello');
  res.status(200).json({ message: 'Hello from Node.js TypeScript App!' });
});

// Health check route
app.get('/health', (req: Request, res: Response) => {
  logger.info('Health check requested.');
  res.status(200).send('OK');
});

// Start the server
app.listen(PORT, () => {
  logger.info(`Server is running on http://localhost:${PORT} in ${NODE_ENV} mode`);
});