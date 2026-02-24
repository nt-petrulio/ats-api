// Simple in-memory API key storage for MVP
// In production, use a database (Supabase, PostgreSQL, etc.)

import { v4 as uuidv4 } from 'uuid';

export interface ApiKey {
  key: string;
  name: string;
  createdAt: Date;
  tier: 'free' | 'starter' | 'business' | 'enterprise';
  usageCount: number;
  monthlyLimit: number;
  lastUsed?: Date;
}

// In-memory store (reset on server restart)
const apiKeys: Map<string, ApiKey> = new Map();

// Tier limits
const TIER_LIMITS: Record<ApiKey['tier'], number> = {
  free: 100,
  starter: 1000,
  business: 10000,
  enterprise: 999999,
};

export function generateApiKey(name: string, tier: ApiKey['tier'] = 'free'): ApiKey {
  const key = `ats_${uuidv4().replace(/-/g, '')}`;
  const apiKey: ApiKey = {
    key,
    name,
    createdAt: new Date(),
    tier,
    usageCount: 0,
    monthlyLimit: TIER_LIMITS[tier],
  };
  
  apiKeys.set(key, apiKey);
  return apiKey;
}

export function validateApiKey(key: string): ApiKey | null {
  return apiKeys.get(key) || null;
}

export function incrementUsage(key: string): void {
  const apiKey = apiKeys.get(key);
  if (apiKey) {
    apiKey.usageCount++;
    apiKey.lastUsed = new Date();
  }
}

export function getUsage(key: string): { used: number; limit: number; remaining: number } | null {
  const apiKey = apiKeys.get(key);
  if (!apiKey) return null;
  
  return {
    used: apiKey.usageCount,
    limit: apiKey.monthlyLimit,
    remaining: apiKey.monthlyLimit - apiKey.usageCount,
  };
}

export function listApiKeys(): ApiKey[] {
  return Array.from(apiKeys.values());
}

export function revokeApiKey(key: string): boolean {
  return apiKeys.delete(key);
}

// Create a demo API key for testing
const demoKey = generateApiKey('Demo Key', 'free');
console.log('[ATS API] Demo API Key created:', demoKey.key);
