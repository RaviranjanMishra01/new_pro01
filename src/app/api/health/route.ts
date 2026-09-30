import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { getRedisConnection } from '@/lib/queue/connection';

export const dynamic = 'force-dynamic';

export async function GET() {
  const health: Record<string, any> = {
    status: 'HEALTHY',
    timestamp: new Date().toISOString(),
    services: {
      mongodb: 'UNKNOWN',
      redis: 'UNKNOWN',
      app: 'HEALTHY',
    }
  };

  // Check MongoDB
  try {
    const mongoState = mongoose.connection.readyState;
    health.services.mongodb = mongoState === 1 ? 'CONNECTED' : 'DISCONNECTED';
  } catch {
    health.services.mongodb = 'ERROR';
  }

  // Check Redis
  try {
    const redis = getRedisConnection();
    const ping = await redis.ping();
    health.services.redis = ping === 'PONG' ? 'CONNECTED' : 'DISCONNECTED';
  } catch {
    health.services.redis = 'OFFLINE_FALLBACK';
  }

  return NextResponse.json(health, { status: 200 });
}
