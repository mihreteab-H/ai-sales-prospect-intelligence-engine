import { Body, Controller, Post } from '@nestjs/common';
import { LeadsService } from './leads.service';
import { LeadQueryDto } from './dto/lead-query.dto';

@Controller('leads')
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) {}

  @Post('generate')
  async generateLeads(@Body() dto: LeadQueryDto) {
    return this.leadsService.generateLeads(dto.query);
  }
}