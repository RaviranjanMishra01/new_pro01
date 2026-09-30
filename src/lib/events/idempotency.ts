import crypto from 'crypto';
import { connectToDatabase } from '@/lib/db/connection';
import { InstagramEvent } from '@/lib/db/models';

export interface IdempotencyCheckResult {
  isDuplicate: boolean;
  eventId: string;
  existingStatus?: string;
  eventDoc?: any;
}

export class IdempotencyEngine {
  // Generate deterministic SHA-256 hash from incoming event payload
  public static generateEventHash(payload: any): string {
    if (payload?.entry?.[0]?.messaging?.[0]?.message?.mid) {
      return payload.entry[0].messaging[0].message.mid; // Meta unique mid
    }

    if (payload?.entry?.[0]?.changes?.[0]?.value?.comment_id) {
      return payload.entry[0].changes[0].value.comment_id; // Meta unique comment_id
    }

    // Fallback SHA-256 hash of payload structure
    const rawString = JSON.stringify(payload);
    return crypto.createHash('sha256').update(rawString).digest('hex');
  }

  // Check database for existing event document
  public static async checkIdempotency(payload: any): Promise<IdempotencyCheckResult> {
    const eventId = this.generateEventHash(payload);

    try {
      await connectToDatabase();
      const existing = await InstagramEvent.findOne({ eventId }).lean();

      if (existing) {
        return {
          isDuplicate: true,
          eventId,
          existingStatus: existing.status,
          eventDoc: existing
        };
      }
    } catch (e: any) {
      console.warn('[IdempotencyEngine] Database check fallback:', e.message);
    }

    return {
      isDuplicate: false,
      eventId
    };
  }
}
