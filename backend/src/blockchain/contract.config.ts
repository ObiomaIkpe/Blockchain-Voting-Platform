import { config } from 'dotenv';
config();

export const contractConfig = {
  rpcUrl: process.env.RPC_URL!,
  privateKey: process.env.PRIVATE_KEY!,
  contractAddress: process.env.CONTRACT_ADDRESS!,
};

1759843869.902;
