import { Request, Response } from 'express';
import { dbClient } from '../deepbookClient';
import { userBalances } from '../storage';

export async function userBalanceManagerHandler(req: Request, res: Response) {
  try {
    const { user } = req.body;
    if (userBalances[user]) return res.status(200).json(userBalances[user]);

    const bm = await dbClient.deepBook.createBalanceManager({ owner: user });
    userBalances[user] = {
      balanceManagerId: bm.id,
      balances: {},
    };
    res.status(200).json(userBalances[user]);
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
}