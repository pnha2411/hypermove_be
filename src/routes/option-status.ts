import { Request, Response } from 'express';
import { pools, orders } from '../storage';

export function optionStatusHandler(req: Request, res: Response) {
  const { id } = req.query;
  const pool = pools.find(p => p.id === id);
  if (!pool) return res.status(404).json({ error: 'Pool not found' });

  const poolOrders = orders.filter(o => o.poolId === id);
  res.status(200).json({ pool, orders: poolOrders });
}