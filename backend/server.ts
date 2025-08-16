import express from 'express';
import { PrismaClient } from '@prisma/client';
import cors from 'cors';
import createAuthRoutes from './modules/auth/routes';
import AuthService from './modules/auth/service';
import AuthController from './modules/auth/controller';

const app = express();
const prisma = new PrismaClient();
const port = 3001;

// Middleware
app.use(express.json());
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

// Initialize services
const authService = new AuthService(prisma);
const authController = new AuthController(authService);

// Setup routes
app.use('/api/auth', createAuthRoutes(authController));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Error handling middleware
app.use((err: any, req: any, res: any, next: any) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

// Handle shutdown gracefully
process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  process.exit(0);
});