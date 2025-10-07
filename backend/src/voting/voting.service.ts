import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import ABI from '../blockchain/voting.abi.json';
import { ConfigService } from '@nestjs/config';
import { Wallet, JsonRpcProvider, Contract, Interface } from 'ethers';

const iface = new Interface(ABI);

@Injectable()
export class VotingService implements OnModuleInit {
  private logger = new Logger(VotingService.name);

  private provider: JsonRpcProvider;
  private signer: Wallet;
  private contract: Contract;
  private contractAddress: string;

  constructor(private configService: ConfigService) {
    const rpcUrl = this.configService.getOrThrow<string>('RPC_URL');
    const privateKey = this.configService.getOrThrow<string>('PRIVATE_KEY');
    this.contractAddress =
      this.configService.getOrThrow<string>('CONTRACT_ADDRESS_V');

    //initialize provider, signer and contract.
    this.provider = new JsonRpcProvider(rpcUrl);
    this.signer = new Wallet(privateKey, this.provider);
    this.contract = new Contract(this.contractAddress, ABI, this.signer);
  }

  async onModuleInit() {
    this.logger.log('Voting service initialized, listening for votes...');

    this.contract.on('Voted', (voter, candidateId, weight) => {
      this.logger.log(
        `Voter ${voter} voted ${weight} vote(s) for candidate ${candidateId}`,
      );
    });
  }

  async getCandidates() {
    return this.contract.getCandidates();
  }

  async voteUser(candidateId: number) {
    const tx = await this.contract.vote(candidateId);
    this.logger.log(`Vote transaction sent: ${tx.hash}`);
    await tx.wait();
    this.logger.log('Vote confirmed on-chain.');
    return tx;
  }

  async getVoteWeight(address: string) {
    return await this.contract.getVoteWeight(address);
  }

  async vote(candidateId: number) {
    const tx = await this.contract.vote(candidateId);
    this.logger.log(` Vote transaction sent: ${tx.hash}`);
    await tx.wait();
    this.logger.log(` Vote confirmed on-chain.`);
    return tx;
  }

  async getWinner() {
    const [winnerName, winnerVotes] = await this.contract.getWinner();
    return { winnerName, winnerVotes: Number(winnerVotes) };
  }
}
