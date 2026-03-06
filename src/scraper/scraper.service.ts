import { Injectable } from '@nestjs/common';
import axios from 'axios';
import * as cheerio from 'cheerio';

@Injectable()
export class ScraperService {

  async scrapeSite(url: string): Promise<string> {

    try {

      const response = await axios.get(url);

      const $ = cheerio.load(response.data);

      return $('body').text();

    } catch (error) {

      return '';
    }
  }
}