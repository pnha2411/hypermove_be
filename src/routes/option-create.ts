import { Request, Response } from 'express';
import { dbClient } from '../deepbookClient';
import { OptionPool } from '../types';
import { pools } from '../storage';

export async function optionCreateHandler(req: Request, res: Response) {
  try {
    const { asset, strike, expiry, lotSize, minPrice, maxPrice, createdBy } = req.body;
    const pool: OptionPool = {
      id: 'pool_' + Date.now(),
      asset,
      strike,
      expiry,
      lotSize,
      minPrice,
      maxPrice,
      createdBy,
      poolKey: '',
    };

    // Create pool on chain via DeepBook
    const tx = await dbClient.deepBook.createPermissionlessPool({
      coinA: asset,
      coinB: 'USDC',
      tickSize: 0.01,
      lotSize,
      minPrice,
      maxPrice,
    });
    pool.poolKey = tx.poolKey;
    pools.push(pool);
    res.status(200).json(pool);
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
}