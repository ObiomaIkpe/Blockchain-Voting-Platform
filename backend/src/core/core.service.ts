import { Injectable, OnModuleInit } from '@nestjs/common';
import { ethers } from 'ethers';
import { contractConfig } from 'src/blockchain/contract.config';
import SimpleStorage from '../blockchain/SimpleStorage.abi.json';

@Injectable()
export class CoreService implements OnModuleInit {
  private provider: ethers.JsonRpcProvider;
  private wallet: ethers.Wallet;
  private contract: ethers.Contract;

  onModuleInit() {
    this.provider = new ethers.JsonRpcProvider(contractConfig.rpcUrl);
    this.wallet = new ethers.Wallet(contractConfig.privateKey, this.provider);
    this.contract = new ethers.Contract(
      contractConfig.contractAddress,
      SimpleStorage,
      this.wallet,
    );
  }

  async get(): Promise<number> {
    const value = await this.contract.retrieve();
    return Number(value.toString());
  }

  async set(value: number): Promise<string> {
    const tx = await this.contract.store(value);
    const receipt = await tx.wait();
    return receipt.transactionHash;
  }
}
