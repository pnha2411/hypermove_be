import { Request, Response } from 'express';
import { userBalances } from '../storage';

export function userBalanceHandler(req: Request, res: Response) {
  const { user } = req.query;
  const ub = userBalances[user as string];
  if (!ub) return res.status(404).json({ error: 'Not found' });
  res.status(200).json(ub);
}