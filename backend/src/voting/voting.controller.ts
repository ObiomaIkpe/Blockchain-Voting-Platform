import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Logger,
  Param,
  Post,
} from '@nestjs/common';
import { VotingService } from './voting.service';
import { verifySignature } from 'src/common/utils/verify-signature';
import { verifyMessage } from 'ethers';
import { VoteDto } from './dto/vote.dto';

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

  //admin only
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

  //general vote
  @Post('vote')
  async voteUser(@Body() body: VoteDto) {
    const { address, candidateId, message, signature } = body;

    // 1️⃣ Verify that the signed message belongs to the provided address
    const recovered = verifyMessage(message, signature);
    if (recovered.toLowerCase() !== address.toLowerCase()) {
      throw new BadRequestException('Invalid signature or address mismatch.');
    }

    // 2️⃣ Execute the vote transaction via the backend wallet
    const tx = await this.votingService.voteUser(candidateId);
    return { txHash: tx.hash };
  }
}
