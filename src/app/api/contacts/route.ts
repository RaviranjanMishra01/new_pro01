import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/connection';
import { Contact, Lead } from '@/lib/db/models';
import { pipelineStore } from '@/lib/pipeline/pipeline-store';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get('search') || '';

  try {
    await connectToDatabase();
    const query: any = {};
    if (search) {
      query.$or = [
        { username: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const contacts = await Contact.find(query).sort({ lastInteractionAt: -1 }).limit(50).lean();
    if (contacts && contacts.length > 0) {
      return NextResponse.json({ contacts }, { status: 200 });
    }
  } catch {}

  // Fallback to in-memory leads from store
  const storeLeads = pipelineStore.getLeads();
  return NextResponse.json({ contacts: storeLeads }, { status: 200 });
}
