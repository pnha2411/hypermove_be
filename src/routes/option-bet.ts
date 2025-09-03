import { Request, Response } from 'express';
import { dbClient } from '../deepbookClient';
import { OptionOrder } from '../types';
import { orders, userBalances } from '../storage';

export async function optionBetHandler(req: Request, res: Response) {
  try {
    const { poolId, user, side, price, quantity, expiry } = req.body;
    if (!userBalances[user]) throw new Error('BalanceManager not found. Create one first.');

    const order: OptionOrder = {
      id: 'order_' + Date.now(),
      poolId,
      user,
      side,
      price,
      quantity,
      createdAt: new Date().toISOString(),
      expiry,
      status: 'open',
    };

    await dbClient.deepBook.placeLimitOrder({
      poolKey: poolId,
      balanceManagerKey: userBalances[user].balanceManagerId,
      clientOrderId: order.id,
      price: order.price,
      quantity: order.quantity,
      isBid: order.side === 'buy',
    });
    orders.push(order);
    res.status(200).json(order);
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
}