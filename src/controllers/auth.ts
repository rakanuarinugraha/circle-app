import { Request, Response } from 'express';
import * as authService from '../services/auth';

export const register = async (req: Request, res: Response) => {
  try {
    const result = await authService.registerService(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const result = await authService.loginService(req.body);
    res.status(200).json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};