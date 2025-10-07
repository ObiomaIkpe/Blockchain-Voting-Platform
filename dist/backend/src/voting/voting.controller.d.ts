import { VotingService } from './voting.service';
import { VoteDto } from './dto/vote.dto';
export declare class VotingController {
    private readonly votingService;
    private readonly logger;
    constructor(votingService: VotingService);
    getCandidates(): Promise<any>;
    getVoteWeight(address: string): Promise<{
        address: string;
        weight: number;
    }>;
    vote(candidateId: number): Promise<{
        message: string;
        txHash: any;
    }>;
    getWinner(): Promise<{
        winnerName: any;
        winnerVotes: number;
    }>;
    voteUser(body: VoteDto): Promise<{
        txHash: any;
    }>;
}
