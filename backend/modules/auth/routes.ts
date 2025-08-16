import { Router } from 'express';
import AuthController from './controller';

const createAuthRoutes = (authController: AuthController): Router => {
  const router = Router();

  // Auth routes
  router.post('/signup', authController.signup);
  router.post('/login', authController.login);
  router.post('/forgot-password', authController.forgotPassword);

  return router;
};

export default createAuthRoutes;