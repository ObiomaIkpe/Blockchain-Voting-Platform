import { OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
export declare class VotingService implements OnModuleInit {
    private configService;
    private logger;
    private provider;
    private signer;
    private contract;
    private contractAddress;
    constructor(configService: ConfigService);
    onModuleInit(): Promise<void>;
    getCandidates(): Promise<any>;
    voteUser(candidateId: number): Promise<any>;
    getVoteWeight(address: string): Promise<any>;
    vote(candidateId: number): Promise<any>;
    getWinner(): Promise<{
        winnerName: any;
        winnerVotes: number;
    }>;
}
