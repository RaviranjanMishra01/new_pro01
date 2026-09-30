import { Worker, Job } from 'bullmq';
import { getRedisConnection } from '@/lib/queue/connection';
import { instagramEventsQueueName } from '@/lib/queue/queues';
import { AutomationEventContext } from '@/lib/automation/automation-context';
import { AutomationEngine } from '@/lib/automation/automation-engine';
import { connectToDatabase } from '@/lib/db/connection';
import { InstagramEvent } from '@/lib/db/models';

export function startInstagramEventWorker() {
  const connection = getRedisConnection();

  const worker = new Worker<AutomationEventContext>(
    instagramEventsQueueName,
    async (job: Job<AutomationEventContext>) => {
      console.log(`[Worker] Processing job [${job.id}] for event [${job.data.eventId}]`);

      await connectToDatabase();

      // Update Mongo Event status -> PROCESSING
      await InstagramEvent.findOneAndUpdate(
        { eventId: job.data.eventId },
        { status: 'PROCESSING', processingStartedAt: new Date() }
      );

      // Execute Automation Engine
      const results = await AutomationEngine.processEvent(job.data);

      // Update Mongo Event status -> COMPLETED
      await InstagramEvent.findOneAndUpdate(
        { eventId: job.data.eventId },
        { status: 'COMPLETED', completedAt: new Date() }
      );

      return { status: 'SUCCESS', count: results.length };
    },
    {
      connection: connection as any,
      concurrency: 5,
    }
  );

  worker.on('completed', (job) => {
    console.log(`[Worker] Job [${job.id}] completed successfully`);
  });

  worker.on('failed', async (job, err) => {
    console.error(`[Worker] Job [${job?.id}] failed: ${err.message}`);
    if (job?.data?.eventId) {
      await InstagramEvent.findOneAndUpdate(
        { eventId: job.data.eventId },
        { status: 'FAILED', failedAt: new Date(), error: err.message }
      );
    }
  });

  return worker;
}
