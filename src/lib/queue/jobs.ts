import { getInstagramEventsQueue } from './queues';
import { AutomationEventContext } from '@/lib/automation/automation-context';
import { AutomationEngine } from '@/lib/automation/automation-engine';

export async function enqueueInstagramEventJob(eventContext: AutomationEventContext): Promise<string> {
  const jobId = `job_${eventContext.eventId}_${Date.now()}`;

  try {
    const queue = getInstagramEventsQueue();
    await queue.add('process-event', eventContext, { jobId });
    console.log(`[BullMQ] Enqueued event job [${jobId}]`);
    return jobId;
  } catch (err: any) {
    console.warn(`[BullMQ] Redis queue unavailable, executing event synchronously: ${err.message}`);
    // Direct sync fallback when Redis server is offline
    await AutomationEngine.processEvent(eventContext);
    return `sync_${jobId}`;
  }
}
