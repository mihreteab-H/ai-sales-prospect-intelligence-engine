import { Module } from '@nestjs/common';
import { LeadsService } from './leads.service';
import { LeadsController } from './leads.controller';
import { ScraperModule } from '../scraper/scraper.module';
import { AiModule } from '../ai/ai.module';

@Module({
  imports: [ScraperModule, AiModule],
  providers: [LeadsService],
  controllers: [LeadsController],
})
export class LeadsModule {}