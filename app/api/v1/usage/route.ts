import { NextRequest, NextResponse } from 'next/server';
import { withApiKey } from '@/lib/middleware';
import { getUsage, validateApiKey } from '@/lib/api-keys';

export const GET = withApiKey(async (request: NextRequest, apiKey: string) => {
  const keyData = validateApiKey(apiKey);
  const usage = getUsage(apiKey);

  if (!keyData || !usage) {
    return NextResponse.json({ error: 'API key not found' }, { status: 404 });
  }

  return NextResponse.json({
    apiKey: keyData.key.substring(0, 12) + '...',
    name: keyData.name,
    tier: keyData.tier,
    usage: {
      current: usage.used,
      limit: usage.limit,
      remaining: usage.remaining,
      percentUsed: Math.round((usage.used / usage.limit) * 100),
    },
    createdAt: keyData.createdAt,
    lastUsed: keyData.lastUsed,
  });
});
