import { Request, Response } from 'express';
import { Role } from '@prisma/client';
import AuthService from './service';

class AuthController {
  private authService: AuthService;

  constructor(authService: AuthService) {
    this.authService = authService;
  }

  signup = async (req: Request, res: Response) => {
    try {
      const { email, password, role, name } = req.body;
      if (!email || !password || !role) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      // Validate the role is a valid Role enum value
      if (!Object.values(Role).includes(role)) {
        return res.status(400).json({ error: 'Invalid role' });
      }

      const result = await this.authService.signup(email, password, role as Role, name);
      res.status(201).json(result);
    } catch (error: any) {
      if (error.message === 'Email already exists') {
        return res.status(409).json({ error: error.message });
      }
      console.error('Signup error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  };

  login = async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ error: 'Missing email or password' });
      }

      const result = await this.authService.login(email, password);
      res.json(result);
    } catch (error: any) {
      if (error.message === 'Invalid credentials') {
        return res.status(401).json({ error: error.message });
      }
      console.error('Login error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  };

  forgotPassword = async (req: Request, res: Response) => {
    try {
      const { email } = req.body;
      if (!email) {
        return res.status(400).json({ error: 'Email is required' });
      }

      const result = await this.authService.forgotPassword(email);
      res.json(result);
    } catch (error: any) {
      if (error.message === 'User not found') {
        return res.status(404).json({ error: error.message });
      }
      console.error('Forgot password error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  };
}

export default AuthController;