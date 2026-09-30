import { Queue } from 'bullmq';
import { getRedisConnection } from './connection';

export const instagramEventsQueueName = 'instagram-events';

let instagramEventsQueue: Queue | null = null;

export function getInstagramEventsQueue(): Queue {
  if (!instagramEventsQueue) {
    const connection = getRedisConnection();
    instagramEventsQueue = new Queue(instagramEventsQueueName, {
      connection: connection as any,
      defaultJobOptions: {
        attempts: 3,
        backoff: {
          type: 'exponential',
          delay: 1000,
        },
        removeOnComplete: true,
        removeOnFail: 100,
      },
    });
  }
  return instagramEventsQueue;
}
