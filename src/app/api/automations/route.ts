import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/connection';
import { Automation } from '@/lib/db/models';
import { pipelineStore } from '@/lib/pipeline/pipeline-store';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const CreateAutomationSchema = z.object({
  name: z.string().min(1),
  triggerType: z.enum(['COMMENT_KEYWORD', 'COMMENT_ANY', 'REEL_COMMENT', 'POST_COMMENT', 'STORY_REPLY', 'DM_KEYWORD']),
  keywords: z.union([z.string(), z.array(z.string())]),
  responseMessage: z.string().min(1),
  buttonLabel: z.string().optional(),
  buttonUrl: z.string().optional(),
  collectLead: z.boolean().optional(),
  workspaceId: z.string().optional(),
});

export async function GET(req: NextRequest) {
  try {
    await connectToDatabase();
    const dbRules = await Automation.find().sort({ createdAt: -1 }).lean();

    if (dbRules && dbRules.length > 0) {
      return NextResponse.json({ rules: dbRules }, { status: 200 });
    }
  } catch {
    // Fall back to in-memory store in DEMO_MODE
  }

  const rules = pipelineStore.getRules();
  return NextResponse.json({ rules }, { status: 200 });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = CreateAutomationSchema.parse(body);

    const keywordArray = typeof data.keywords === 'string'
      ? data.keywords.split(',').map(k => k.trim()).filter(Boolean)
      : data.keywords;

    try {
      await connectToDatabase();
      const newRule = await Automation.create({
        workspaceId: data.workspaceId || '650000000000000000000001',
        instagramAccountId: '650000000000000000000002',
        name: data.name,
        status: 'ACTIVE',
        trigger: {
          type: data.triggerType,
          keywords: keywordArray,
        },
        actions: [
          {
            type: 'SEND_DM',
            message: data.responseMessage,
            buttonLabel: data.buttonLabel || 'Shop Now →',
            url: data.buttonUrl || 'https://creatorflow.io',
          },
          ...(data.collectLead ? [{ type: 'CAPTURE_EMAIL' as const }] : [])
        ],
        collectLead: !!data.collectLead,
        stats: { triggersCount: 0, dmsSent: 0, leadsCaptured: 0 }
      });

      return NextResponse.json({ rule: newRule }, { status: 201 });
    } catch {
      // In-memory fallback
      const newRule = pipelineStore.addRule({
        name: data.name,
        triggerType: data.triggerType as any,
        keywords: keywordArray,
        responseMessage: data.responseMessage,
        buttonLabel: data.buttonLabel || 'Shop Now →',
        buttonUrl: data.buttonUrl || 'https://creatorflow.io',
        collectLead: !!data.collectLead,
        active: true
      });
      return NextResponse.json({ rule: newRule }, { status: 201 });
    }

  } catch (err: any) {
    return NextResponse.json({ success: false, error: { code: 'VALIDATION_ERROR', message: err.message } }, { status: 400 });
  }
}
