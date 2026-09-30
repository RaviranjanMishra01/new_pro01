export type TriggerType = 'REEL_COMMENT' | 'POST_COMMENT' | 'STORY_REPLY' | 'DIRECT_MESSAGE';

export interface AutomationRule {
  id: string;
  name: string;
  triggerType: TriggerType;
  keywords: string[];
  responseMessage: string;
  buttonLabel?: string;
  buttonUrl?: string;
  collectLead: boolean;
  active: boolean;
  stats: {
    triggersCount: number;
    dmsSent: number;
    leadsCaptured: number;
  };
}

export interface WebhookPayload {
  object: string;
  entry: Array<{
    id: string;
    time: number;
    messaging?: Array<{
      sender: { id: string; username?: string };
      recipient: { id: string };
      timestamp: number;
      message?: { text?: string; mid?: string };
      postback?: { payload?: string };
    }>;
    changes?: Array<{
      field: string;
      value: {
        from: { id: string; username?: string };
        media?: { id: string; media_product_type?: string };
        comment_id?: string;
        text?: string;
        created_time?: number;
      };
    }>;
  }>;
}

export type PipelineStage = 
  | 'INSTAGRAM_EVENT'
  | 'WEBHOOK_RECEIVED'
  | 'VALIDATION_IDEMPOTENCY'
  | 'MONGO_STORED'
  | 'REDIS_BULLMQ_QUEUED'
  | 'WORKER_DISPATCH'
  | 'AUTOMATION_ENGINE'
  | 'TRIGGER_MATCHED'
  | 'ACTIONS_EXECUTION'
  | 'INSTAGRAM_API_DISPATCH'
  | 'ANALYTICS_RECORDED';

export interface LogEntry {
  id: string;
  timestamp: string;
  stage: PipelineStage;
  title: string;
  details: string;
  data?: Record<string, any>;
  durationMs?: number;
  status: 'success' | 'warning' | 'error' | 'info';
}

export interface SimulationStepResult {
  stage: PipelineStage;
  name: string;
  status: 'passed' | 'failed' | 'duplicate';
  executionTimeMs: number;
  log: LogEntry;
  meta: Record<string, any>;
}

export interface CapturedLead {
  id: string;
  igUsername: string;
  email?: string;
  keywordMatched: string;
  triggerType: TriggerType;
  automationId: string;
  capturedAt: string;
  status: 'DM_SENT' | 'EMAIL_SAVED' | 'CONVERTED';
}

export interface PipelineMetrics {
  totalWebhooks: number;
  validatedEvents: number;
  deduplicatedEvents: number;
  dmsSent: number;
  leadsCaptured: number;
  avgLatencyMs: number;
  p99LatencyMs: number;
  activeAutomations: number;
}
