import { Injectable } from '@nestjs/common';
import * as createCsvWriter from 'csv-writer';
import axios from 'axios';
import { extractEmails } from 'src/utils/email-extractor';
import { AiService } from 'src/ai/ai.service';
import { ScraperService } from 'src/scraper/scraper.service';
import { extractLinkedIn } from 'src/utils/linkedin-extractor';
import { Lead } from './dto/lead.type';


@Injectable()
export class LeadsService {
  constructor(
    private scraper: ScraperService,
    private ai: AiService,
  ) {}

  async generateLeads(query: string) {

    const response = await axios.post(
      'https://google.serper.dev/search',
      { q: query },
      {
        headers: {
          'X-API-KEY': process.env.SERPER_API_KEY,
          'Content-Type': 'application/json',
        },
      },
    );

    const results = response.data.organic;

    const websites = results.map((r) => r.link);

    const leads: Lead[] = [];

    for (const site of websites) {

      const text = await this.scraper.scrapeSite(site);

      const emails = extractEmails(text);
      const linkedin = extractLinkedIn(text);

      if (emails.length > 0) {

        const outreach = await this.ai.generateOutreach(site);

        const analysis = await this.ai.companyAnalysis(text);

        const score = await this.ai.leadScore(text);

        leads.push({
          company: site,
          email: emails[0],
          outreach,
          score,
          analysis,
          linkedin,
        });
      }
    }

    const csvWriter = createCsvWriter.createObjectCsvWriter({
      path: 'leads.csv',
      header: [
        { id: 'company', title: 'Company' },
        { id: 'email', title: 'Email' },
        { id: 'linkedin', title: 'LinkedIn' },
        { id: 'score', title: 'Lead Score' },
        { id: 'analysis', title: 'Company Analysis' },
        { id: 'outreach', title: 'Outreach Message' },
      ],
    });

    await csvWriter.writeRecords(leads);

    return leads;
  }
}