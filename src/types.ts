export interface OptionPool {
  id: string;
  asset: string;
  strike: number;
  expiry: string;
  lotSize: number;
  minPrice: number;
  maxPrice: number;
  createdBy: string;
  poolKey: string;
}

export interface OptionOrder {
  id: string;
  poolId: string;
  user: string;
  side: 'buy' | 'sell';
  price: number;
  quantity: number;
  createdAt: string;
  expiry: string;
  status: 'open' | 'settled' | 'expired';
}

export interface UserBalance {
  balanceManagerId: string;
  balances: Record<string, number>;
}