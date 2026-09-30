import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/connection';
import { Automation } from '@/lib/db/models';
import { pipelineStore } from '@/lib/pipeline/pipeline-store';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectToDatabase();
    const rule = await Automation.findById(params.id).lean();
    if (rule) return NextResponse.json({ rule }, { status: 200 });
  } catch {}

  const rule = pipelineStore.getRules().find(r => r.id === params.id);
  if (rule) return NextResponse.json({ rule }, { status: 200 });

  return NextResponse.json({ error: 'Automation not found' }, { status: 404 });
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await req.json();
    await connectToDatabase();
    const updated = await Automation.findByIdAndUpdate(params.id, body, { new: true });
    if (updated) return NextResponse.json({ rule: updated }, { status: 200 });
  } catch {}

  pipelineStore.toggleRule(params.id);
  return NextResponse.json({ status: 'TOGGLED' }, { status: 200 });
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectToDatabase();
    await Automation.findByIdAndDelete(params.id);
  } catch {}

  pipelineStore.deleteRule(params.id);
  return NextResponse.json({ success: true, message: 'Automation deleted' }, { status: 200 });
}
