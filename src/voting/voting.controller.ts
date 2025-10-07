import { Body, Controller, Get, Logger, Param, Post } from '@nestjs/common';
import { VotingService } from './voting.service';

@Controller('voting')
export class VotingController {
  private readonly logger = new Logger(VotingController.name);

  constructor(private readonly votingService: VotingService) {}

  @Get('candidates')
  async getCandidates() {
    const candidates = await this.votingService.getCandidates();
    this.logger.log('Fetched candidates:', candidates);
    return candidates.map((c, i) => ({
      id: i,
      name: c.name,
      votes: Number(c.voteCount),
    }));
  }

  @Get('weight/:address')
  async getVoteWeight(@Param('address') address: string) {
    const weight = await this.votingService.getVoteWeight(address);
    return { address, weight: Number(weight) };
  }

  @Post('vote')
  async vote(@Body('candidateId') candidateId: number) {
    this.logger.log(`Submitting vote for candidate ID: ${candidateId}`);
    const tx = await this.votingService.vote(candidateId);
    return { message: 'Vote submitted', txHash: tx.hash };
  }

  @Get('winner')
  async getWinner() {
    const winner = await this.votingService.getWinner();
    return winner;
  }
}
