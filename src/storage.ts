import { OptionPool, OptionOrder, UserBalance } from './types';

// In-memory mock DB. Use a real DB for production!
export const pools: OptionPool[] = [];
export const orders: OptionOrder[] = [];
export const userBalances: Record<string, UserBalance> = {};