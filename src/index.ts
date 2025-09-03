import express from 'express';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';

import { optionCreateHandler } from './routes/option-create';
import { optionBetHandler } from './routes/option-bet';
import { optionSettleHandler } from './routes/option-settle';
import { optionStatusHandler } from './routes/option-status';
import { userBalanceHandler } from './routes/user-balance';
import { userBalanceManagerHandler } from './routes/user-balancemanager';

dotenv.config();

const app = express();
app.use(bodyParser.json());

// Get status of option pool
app.get('', async (req, res) => {
  // Extend: Return pool + orders info
  res.json("Hello, this is the Options Trading API");
});

// // API routes
// app.post('/api/option-create', optionCreateHandler);
// app.post('/api/option-bet', optionBetHandler);
// app.post('/api/option-settle', optionSettleHandler);
// app.get('/api/option-status', optionStatusHandler);
// app.get('/api/user-balance', userBalanceHandler);
// app.post('/api/user-balancemanager', userBalanceManagerHandler);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Binary Option backend running on port ${PORT}`);
});

export default app;