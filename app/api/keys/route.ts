import { NextRequest, NextResponse } from 'next/server';
import { generateApiKey, listApiKeys, revokeApiKey } from '@/lib/api-keys';

// List all API keys
export async function GET() {
  const keys = listApiKeys();
  return NextResponse.json({ keys });
}

// Generate new API key
export async function POST(request: NextRequest) {
  try {
    const { name, tier } = await request.json();

    if (!name) {
      return NextResponse.json({ error: 'name is required' }, { status: 400 });
    }

    const apiKey = generateApiKey(name, tier || 'free');

    return NextResponse.json({ success: true, key: apiKey });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// Delete API key
export async function DELETE(request: NextRequest) {
  try {
    const { key } = await request.json();

    if (!key) {
      return NextResponse.json({ error: 'key is required' }, { status: 400 });
    }

    const deleted = revokeApiKey(key);

    if (!deleted) {
      return NextResponse.json({ error: 'API key not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
