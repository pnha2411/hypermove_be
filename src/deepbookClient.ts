import { DeepBookClient } from '@mysten/deepbook-v3';
import { getFullnodeUrl, SuiClient } from '@mysten/sui/client';
import dotenv from 'dotenv';

dotenv.config();

const balanceManagers = {
		MANAGER_1: {
			address: '0x344c2734b1d211bd15212bfb7847c66a3b18803f3f5ab00f5ff6f87b6fe6d27d',
			tradeCap: '',
		},
};

// Fill in the coin addresses and types for your Sui network!
export const dbClient = new DeepBookClient({
    address: '0x0',
		env: 'testnet',
		client: new SuiClient({
			url: getFullnodeUrl('testnet'),
		}),
		balanceManagers: balanceManagers,
});