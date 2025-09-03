import { Request, Response } from 'express';
import { pools, orders } from '../storage';

export async function optionSettleHandler(req: Request, res: Response) {
  try {
    const { poolId } = req.body;
    const pool = pools.find(p => p.id === poolId);
    if (!pool) throw new Error('Pool not found');
    const now = new Date();
    if (new Date(pool.expiry) > now) throw new Error('Option not expired yet');

    // Fetch market price, match orders, and settle via DeepBook
    // (This is a mock implementation. Implement your custom logic here)
    const poolOrders = orders.filter(o => o.poolId === poolId && o.status === 'open');
    for (const order of poolOrders) {
      order.status = 'settled';
      // Transfer payout using DeepBook SDK if needed
    }
    res.status(200).json({ settledOrders: poolOrders.length });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
}