import { NextRequest, NextResponse } from 'next/server';
import { validateApiKey, incrementUsage, getUsage } from './api-keys';

export function withApiKey(
  handler: (request: NextRequest, apiKey: string) => Promise<NextResponse>
) {
  return async (request: NextRequest) => {
    const apiKey = request.headers.get('x-api-key') || request.headers.get('authorization')?.replace('Bearer ', '');

    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key required. Include x-api-key header.' },
        { status: 401 }
      );
    }

    const validKey = validateApiKey(apiKey);
    if (!validKey) {
      return NextResponse.json(
        { error: 'Invalid API key' },
        { status: 401 }
      );
    }

    // Check rate limits
    const usage = getUsage(apiKey);
    if (usage && usage.remaining <= 0) {
      return NextResponse.json(
        {
          error: 'API key rate limit exceeded',
          tier: validKey.tier,
          limit: validKey.monthlyLimit,
          used: usage.used,
        },
        { status: 429 }
      );
    }

    // Increment usage
    incrementUsage(apiKey);

    return handler(request, apiKey);
  };
}
