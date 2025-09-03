# Hypermove BE - Decentralized Binary Options Backend (Sui / DeepBook V3 SDK)

## Features

- TypeScript codebase, easy to extend
- DeepBook V3 SDK for decentralized trading on Sui
- Endpoints for pools, orders, balances, settlement
- Classic Node.js/Express API service (not Vercel serverless functions)
- Vercel config for API routing

## File Structure

```
/
|- src/
|  |- deepbookClient.ts
|  |- types.ts
|  |- storage.ts
|  |- routes/
|     |- option-create.ts
|     |- option-bet.ts
|     |- option-settle.ts
|     |- option-status.ts
|     |- user-balance.ts
|     |- user-balancemanager.ts
|  |- index.ts
|- .env.local
|- package.json
|- tsconfig.json
|- vercel.json
|- README.md
```

## Endpoints

- POST `/api/option-create` — Create an option pool
- POST `/api/option-bet` — Place order (bet) in pool
- POST `/api/option-settle` — Settle expired pool
- GET `/api/option-status?id=poolId` — Get pool status
- GET `/api/user-balance?user=address` — Get user balance
- POST `/api/user-balancemanager` — Create/Get BalanceManager

## Setup

1. Install:
   ```bash
   npm install
   ```
2. Add `.env.local`:
   ```
   ADMIN_ADDRESS=your_sui_admin_address
   SUI_ENV=testnet
   ```
3. Run locally:
   ```bash
   npm start
   ```
4. Deploy to Vercel

## Dependencies

- `@mysten/deepbook-v3`
- `@mysten/sui`
- `express`
- `dotenv`
- `typescript`