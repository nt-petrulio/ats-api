import { NextRequest, NextResponse } from 'next/server';
import { withApiKey } from '@/lib/middleware';
import axios from 'axios';
import * as cheerio from 'cheerio';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const POST = withApiKey(async (request: NextRequest, apiKey: string) => {
  try {
    const { url, html } = await request.json();

    if (!url && !html) {
      return NextResponse.json(
        { error: 'url or html is required' },
        { status: 400 }
      );
    }

    let pageHtml = html;

    if (url && !html) {
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
        timeout: 10000,
      });
      pageHtml = response.data;
    }

    const $ = cheerio.load(pageHtml);
    $('script, style, nav, footer, header').remove();
    let rawText = $('body').text();
    rawText = rawText.replace(/\s+/g, ' ').trim();

    // Extract structured data with OpenAI
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `Extract job posting details and return JSON with: title, company, location, keywords (array of 15-20 skills/requirements), responsibilities (array), qualifications (array), experienceLevel, salaryRange (if mentioned).`,
        },
        {
          role: 'user',
          content: `Parse this job posting:\n\n${rawText.substring(0, 3000)}`,
        },
      ],
      temperature: 0.3,
      response_format: { type: 'json_object' },
    });

    const parsed = JSON.parse(completion.choices[0].message.content || '{}');

    return NextResponse.json({
      success: true,
      job: {
        title: parsed.title || 'Unknown',
        company: parsed.company || 'Unknown',
        location: parsed.location || '',
        keywords: parsed.keywords || [],
        responsibilities: parsed.responsibilities || [],
        qualifications: parsed.qualifications || [],
        experienceLevel: parsed.experienceLevel || '',
        salaryRange: parsed.salaryRange || '',
        rawText: rawText.substring(0, 2000),
      },
    });
  } catch (error: any) {
    console.error('Error parsing job:', error);
    return NextResponse.json(
      { error: 'Failed to parse job posting: ' + error.message },
      { status: 500 }
    );
  }
});
