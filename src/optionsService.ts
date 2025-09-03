import { dbClient } from './deepbookClient';
import { OptionPool, OptionOrder, UserBalance } from './types';

// In-memory mock DB. Use a real DB for production.
const pools: OptionPool[] = [];
const orders: OptionOrder[] = [];
const userBalances: Record<string, UserBalance> = {};

// export async function createOptionPool(params: Partial<OptionPool>): Promise<OptionPool> {
//   const pool = {
//     ...params,
//     id: 'pool_' + Date.now(),
//     createdBy: params.createdBy || '',
//     poolKey: '',
//   } as OptionPool;

//   // Actually create pool on chain via DeepBook
//   const tx = await dbClient.deepBookAdmin({
//     coinA: pool.asset,
//     coinB: 'USDC',
//     tickSize: 0.01,
//     lotSize: pool.lotSize,
//     minPrice: pool.minPrice,
//     maxPrice: pool.maxPrice,
//   });
//   pool.poolKey = tx.poolKey;
//   pools.push(pool);
//   return pool;
// }

// export async function placeOrder(params: Partial<OptionOrder>): Promise<OptionOrder> {
//   // Place limit order on DeepBook pool
//   const order = {
//     ...params,
//     id: 'order_' + Date.now(),
//     status: 'open',
//     createdAt: new Date().toISOString(),
//   } as OptionOrder;

//   await dbClient.deepBook.placeLimitOrder({
//     poolKey: order.poolId,
//     balanceManagerKey: userBalances[order.user].balanceManagerId,
//     clientOrderId: order.id,
//     price: order.price,
//     quantity: order.quantity,
//     isBid: order.side === 'buy',
//   });
//   orders.push(order);
//   return order;
// }

// export async function settleOption(poolId: string): Promise<any> {
//   const pool = pools.find(p => p.id === poolId);
//   if (!pool) throw new Error('Pool not found');
//   const now = new Date();
//   if (new Date(pool.expiry) > now) throw new Error('Option not expired yet');

//   // Fetch market price, match orders, and settle via DeepBook
//   // (This is a mock implementation. Implement your custom logic here)
//   const poolOrders = orders.filter(o => o.poolId === poolId && o.status === 'open');
//   for (const order of poolOrders) {
//     order.status = 'settled';
//     // Transfer payout using DeepBook SDK if needed
//   }
//   return { settledOrders: poolOrders.length };
// }

// export async function createOrGetBalanceManager(user: string): Promise<UserBalance> {
//   if (userBalances[user]) return userBalances[user];
//   // Use DeepBook SDK to create manager
//   const bm = await dbClient.deepBook.createBalanceManager({ owner: user });
//   const ub: UserBalance = {
//     balanceManagerId: bm.id,
//     balances: {},
//   };
//   userBalances[user] = ub;
//   return ub;
// }

// export function getUserBalances(user: string): UserBalance | null {
//   return userBalances[user] || null;
}