import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { connectToDatabase } from '@/lib/db/connection';
import { InstagramEvent } from '@/lib/db/models';
import { IdempotencyEngine } from '@/lib/events/idempotency';
import { enqueueInstagramEventJob } from '@/lib/queue/jobs';

export const dynamic = 'force-dynamic';

// GET: Meta Webhook Verification Challenge
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  const VERIFY_TOKEN = process.env.INSTAGRAM_WEBHOOK_VERIFY_TOKEN || 'creatorflow_webhook_secret_123';

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    console.log('[Meta Webhook] Verification successful');
    return new NextResponse(challenge, { status: 200 });
  }

  return NextResponse.json({ error: 'Forbidden verification challenge failed' }, { status: 403 });
}

// POST: Real Webhook Ingress
export async function POST(req: NextRequest) {
  const startTime = Date.now();
  try {
    const rawPayload = await req.json();
    const signature = req.headers.get('x-hub-signature-256') || '';

    // Verify HMAC signature if secret exists
    const appSecret = process.env.INSTAGRAM_WEBHOOK_SECRET;
    if (appSecret && signature) {
      const expectedSignature = 'sha256=' + crypto.createHmac('sha256', appSecret).update(JSON.stringify(rawPayload)).digest('hex');
      if (signature !== expectedSignature) {
        return NextResponse.json({ error: 'Invalid HMAC signature' }, { status: 401 });
      }
    }

    // Extract event details
    let triggerType: 'REEL_COMMENT' | 'POST_COMMENT' | 'STORY_REPLY' | 'DIRECT_MESSAGE' = 'REEL_COMMENT';
    let text = 'LINK';
    let username = 'instagram_user';
    let senderIgId = 'ig_user_123';

    if (rawPayload?.entry?.[0]?.messaging?.[0]) {
      const msg = rawPayload.entry[0].messaging[0];
      triggerType = msg.message?.text?.toUpperCase().includes('GUIDE') ? 'STORY_REPLY' : 'DIRECT_MESSAGE';
      text = msg.message?.text || 'LINK';
      username = msg.sender?.username || msg.sender?.id || 'ig_user';
      senderIgId = msg.sender?.id || 'ig_user_123';
    } else if (rawPayload?.entry?.[0]?.changes?.[0]?.value) {
      const comment = rawPayload.entry[0].changes[0].value;
      triggerType = comment.media?.media_product_type === 'REELS' ? 'REEL_COMMENT' : 'POST_COMMENT';
      text = comment.text || 'LINK';
      username = comment.from?.username || 'ig_user';
      senderIgId = comment.from?.id || 'ig_user_123';
    }

    // 1. Idempotency Check
    const idempotency = await IdempotencyEngine.checkIdempotency(rawPayload);

    if (idempotency.isDuplicate) {
      return NextResponse.json({
        status: 'DUPLICATE_IGNORED',
        eventId: idempotency.eventId,
        message: 'Event already processed'
      }, { status: 200 });
    }

    // 2. Persist RAW Event to MongoDB
    await connectToDatabase();
    const eventDoc = await InstagramEvent.create({
      eventId: idempotency.eventId,
      eventType: triggerType,
      senderIgId,
      senderUsername: username,
      rawPayload,
      status: 'PENDING',
      receivedAt: new Date()
    });

    // 3. Enqueue to BullMQ Queue
    const jobId = await enqueueInstagramEventJob({
      eventId: idempotency.eventId,
      workspaceId: (eventDoc.workspaceId as any)?.toString() || 'default_workspace',
      instagramAccountId: (eventDoc.instagramAccountId as any)?.toString() || 'default_ig_account',
      triggerType,
      senderIgId,
      senderUsername: username,
      text,
      rawPayload
    });

    const durationMs = Date.now() - startTime;

    // Return HTTP 200 OK immediately
    return NextResponse.json({
      status: 'QUEUED',
      eventId: idempotency.eventId,
      jobId,
      latencyMs: durationMs
    }, { status: 200 });

  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Webhook processing error' }, { status: 500 });
  }
}
