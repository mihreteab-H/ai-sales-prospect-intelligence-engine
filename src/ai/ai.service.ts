import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';

@Injectable()
export class AiService {

  private client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  async generateOutreach(company: string) {

    const prompt = `Write a short professional cold outreach email to ${company}. Introduce an AI automation solution for sales teams. Keep it under 100 words.`;

    const response = await this.client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    return response.choices[0].message.content ?? "";
  }

  ////
  async companyAnalysis(text: string) {

    const prompt = `Analyze this company website text and summarize what the company does: ${text.slice(0, 2000)}`;

    const res = await this.client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    return res.choices[0].message.content ?? "";
  }

  /////
  async leadScore(text: string) {

    const prompt = `Score this company as a potential customer for AI automation services.Return only a number from 1 to 10. ${text.slice(0, 1500)}`;

    const response = await this.client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const result = response.choices[0].message.content ?? "0";

    return Number(result);
  }
}