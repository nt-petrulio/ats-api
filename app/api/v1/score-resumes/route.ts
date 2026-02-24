import { NextRequest, NextResponse } from 'next/server';
import { withApiKey } from '@/lib/middleware';
import OpenAI from 'openai';
import pdf from 'pdf-parse';
import mammoth from 'mammoth';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function extractTextFromBuffer(buffer: Buffer, mimeType: string): Promise<string> {
  if (mimeType === 'application/pdf') {
    const data = await pdf(buffer);
    return data.text;
  } else if (mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }
  throw new Error('Unsupported file type. Use PDF or DOCX.');
}

async function scoreResume(resumeText: string, jobDescription?: string): Promise<any> {
  const prompt = jobDescription
    ? `Analyze this resume against the job description. Score 0-100 based on keyword match, relevance, and ATS compatibility.

Job Description:
${jobDescription}

Resume:
${resumeText.substring(0, 4000)}

Return JSON with: score (number), matchedKeywords (array), missingKeywords (array), strengths (array), weaknesses (array).`
    : `Analyze this resume for ATS compatibility. Score 0-100 based on format, structure, and keywords.

Resume:
${resumeText.substring(0, 4000)}

Return JSON with: score (number), keywords (array), strengths (array), weaknesses (array), formatIssues (array).`;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: 'You are an ATS expert. Analyze resumes and provide detailed scoring and feedback in JSON format.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    temperature: 0.3,
    response_format: { type: 'json_object' },
  });

  return JSON.parse(completion.choices[0].message.content || '{}');
}

export const POST = withApiKey(async (request: NextRequest, apiKey: string) => {
  try {
    const contentType = request.headers.get('content-type') || '';

    let resumes: Array<{ file?: any; text?: string; jobDescription?: string }> = [];
    let jobDescription: string | undefined;

    // Handle JSON request (batch processing)
    if (contentType.includes('application/json')) {
      const body = await request.json();
      resumes = body.resumes || [];
      jobDescription = body.jobDescription;

      if (!Array.isArray(resumes) || resumes.length === 0) {
        return NextResponse.json(
          { error: 'resumes array is required' },
          { status: 400 }
        );
      }
    }
    // Handle multipart/form-data (single file upload)
    else if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      const file = formData.get('file') as File;
      jobDescription = formData.get('jobDescription') as string | undefined;

      if (!file) {
        return NextResponse.json({ error: 'file is required' }, { status: 400 });
      }

      resumes = [{ file, jobDescription }];
    } else {
      return NextResponse.json(
        { error: 'Content-Type must be application/json or multipart/form-data' },
        { status: 400 }
      );
    }

    // Process resumes
    const results = await Promise.all(
      resumes.map(async (resume, index) => {
        try {
          let resumeText: string;

          if (resume.file) {
            // Extract from uploaded file
            const buffer = Buffer.from(await resume.file.arrayBuffer());
            resumeText = await extractTextFromBuffer(buffer, resume.file.type);
          } else if (resume.text) {
            // Use provided text
            resumeText = resume.text;
          } else {
            throw new Error('Either file or text is required');
          }

          const analysis = await scoreResume(resumeText, resume.jobDescription || jobDescription);

          return {
            index,
            success: true,
            score: analysis.score || 0,
            analysis,
          };
        } catch (error: any) {
          return {
            index,
            success: false,
            error: error.message,
          };
        }
      })
    );

    // Sort by score (highest first) if multiple resumes
    const sortedResults = results
      .filter((r) => r.success)
      .sort((a, b) => (b.score || 0) - (a.score || 0));

    return NextResponse.json({
      success: true,
      count: results.length,
      results: sortedResults,
      ranked: sortedResults.map((r, idx) => ({
        rank: idx + 1,
        index: r.index,
        score: r.score,
      })),
    });
  } catch (error: any) {
    console.error('Error scoring resumes:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
});
