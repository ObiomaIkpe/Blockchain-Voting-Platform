import { Controller, Get, Param, Post } from '@nestjs/common';
import { CoreService } from './core.service';

@Controller('core')
export class CoreController {
  constructor(private readonly coreService: CoreService) {}

  @Get('get')
  async getValue() {
    const value = await this.coreService.get();
    return { value };
  }

  @Post('set/:value')
  async setValue(@Param('value') value: string) {
    const txHash = await this.coreService.set(Number(value));
    return { txHash };
  }
}
