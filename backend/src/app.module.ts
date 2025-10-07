import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CoreModule } from './core/core.module';
import { VotingModule } from './voting/voting.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [CoreModule, ConfigModule.forRoot({ isGlobal: true }), VotingModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
