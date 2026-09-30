import { 
  AutomationRule, 
  CapturedLead, 
  LogEntry, 
  PipelineMetrics, 
  SimulationStepResult, 
  WebhookPayload 
} from './types';

// In-memory persistent store for state demo & backend runtime
class PipelineStore {
  private rules: AutomationRule[] = [
    {
      id: 'rule-1',
      name: 'Reel Comment to DM Link',
      triggerType: 'REEL_COMMENT',
      keywords: ['LINK', 'GETLINK', 'WANT'],
      responseMessage: "Hey! Thanks for commenting 🙌 Here's the link you asked for:",
      buttonLabel: 'Shop Now →',
      buttonUrl: 'https://creatorflow.io/offer/deal',
      collectLead: true,
      active: true,
      stats: { triggersCount: 1420, dmsSent: 1398, leadsCaptured: 890 }
    },
    {
      id: 'rule-2',
      name: 'Post Comment Pricing Details',
      triggerType: 'POST_COMMENT',
      keywords: ['PRICE', 'COST', 'HOWMUCH'],
      responseMessage: 'Sent you the full pricing breakdown & discount code! Check it out below 👇',
      buttonLabel: 'View Pricing →',
      buttonUrl: 'https://creatorflow.io/pricing',
      collectLead: true,
      active: true,
      stats: { triggersCount: 980, dmsSent: 975, leadsCaptured: 640 }
    },
    {
      id: 'rule-3',
      name: 'Story Reply Instant Guide',
      triggerType: 'STORY_REPLY',
      keywords: ['GUIDE', 'BOOK', 'PDF'],
      responseMessage: "Here's your free growth guide as promised! Download your copy 👇",
      buttonLabel: 'Download Guide PDF →',
      buttonUrl: 'https://creatorflow.io/guide.pdf',
      collectLead: true,
      active: true,
      stats: { triggersCount: 2150, dmsSent: 2140, leadsCaptured: 1520 }
    },
    {
      id: 'rule-4',
      name: 'Direct Message Keyword Match',
      triggerType: 'DIRECT_MESSAGE',
      keywords: ['GUIDE', 'START', 'HELP'],
      responseMessage: "Here you go! Everything you need to get started with CreatorFlow is right here 👇",
      buttonLabel: 'Access Portal →',
      buttonUrl: 'https://creatorflow.io/start',
      collectLead: false,
      active: true,
      stats: { triggersCount: 760, dmsSent: 760, leadsCaptured: 310 }
    }
  ];

  private seenEventHashes: Set<string> = new Set();
  private mongoEvents: Array<{ id: string; hash: string; payload: any; status: string; createdAt: string }> = [];
  private bullMQQueue: Array<{ jobId: string; payload: any; attempts: number; queuedAt: string }> = [];
  private capturedLeads: CapturedLead[] = [
    {
      id: 'lead-1',
      igUsername: 'emma.k',
      email: 'emma.k@gmail.com',
      keywordMatched: 'LINK',
      triggerType: 'REEL_COMMENT',
      automationId: 'rule-1',
      capturedAt: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
      status: 'DM_SENT'
    },
    {
      id: 'lead-2',
      igUsername: 'noah.m',
      email: 'noah.m@designco.com',
      keywordMatched: 'PRICE',
      triggerType: 'POST_COMMENT',
      automationId: 'rule-2',
      capturedAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
      status: 'EMAIL_SAVED'
    },
    {
      id: 'lead-3',
      igUsername: 'ava.j',
      email: 'ava.j@creator.io',
      keywordMatched: 'GUIDE',
      triggerType: 'STORY_REPLY',
      automationId: 'rule-3',
      capturedAt: new Date(Date.now() - 1000 * 60 * 110).toISOString(),
      status: 'CONVERTED'
    }
  ];

  private logs: LogEntry[] = [];
  private metrics: PipelineMetrics = {
    totalWebhooks: 5310,
    validatedEvents: 5298,
    deduplicatedEvents: 12,
    dmsSent: 5273,
    leadsCaptured: 3360,
    avgLatencyMs: 142,
    p99LatencyMs: 380,
    activeAutomations: 4
  };

  public getRules(): AutomationRule[] {
    return this.rules;
  }

  public addRule(rule: Omit<AutomationRule, 'id' | 'stats'>): AutomationRule {
    const newRule: AutomationRule = {
      ...rule,
      id: `rule-${Date.now()}`,
      stats: { triggersCount: 0, dmsSent: 0, leadsCaptured: 0 }
    };
    this.rules.unshift(newRule);
    this.metrics.activeAutomations = this.rules.filter(r => r.active).length;
    return newRule;
  }

  public toggleRule(id: string): void {
    const r = this.rules.find(x => x.id === id);
    if (r) {
      r.active = !r.active;
      this.metrics.activeAutomations = this.rules.filter(x => x.active).length;
    }
  }

  public deleteRule(id: string): void {
    this.rules = this.rules.filter(x => x.id !== id);
    this.metrics.activeAutomations = this.rules.filter(x => x.active).length;
  }

  public getLeads(): CapturedLead[] {
    return this.capturedLeads;
  }

  public getMetrics(): PipelineMetrics {
    return this.metrics;
  }

  public getLogs(): LogEntry[] {
    return this.logs.slice(-50).reverse();
  }

  // Executes the complete 11-step Pipeline synchronously for testing & visual step-by-step tracing
  public async executePipelineSimulation(input: {
    triggerType: 'REEL_COMMENT' | 'POST_COMMENT' | 'STORY_REPLY' | 'DIRECT_MESSAGE';
    username: string;
    text: string;
    customSecret?: string;
  }): Promise<{ steps: SimulationStepResult[]; leadCaptured?: CapturedLead; matchedRule?: AutomationRule }> {
    const steps: SimulationStepResult[] = [];
    const startTime = Date.now();
    const eventId = `evt_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const eventTime = Math.floor(Date.now() / 1000);

    // 1. Instagram Event Generation
    const rawPayload: WebhookPayload = {
      object: 'instagram',
      entry: [
        {
          id: '17841400012345678',
          time: eventTime,
          messaging: input.triggerType === 'DIRECT_MESSAGE' || input.triggerType === 'STORY_REPLY' ? [
            {
              sender: { id: `ig_user_${input.username}`, username: input.username },
              recipient: { id: '17841400012345678' },
              timestamp: eventTime * 1000,
              message: { text: input.text, mid: `mid.${eventId}` }
            }
          ] : undefined,
          changes: input.triggerType === 'REEL_COMMENT' || input.triggerType === 'POST_COMMENT' ? [
            {
              field: 'comments',
              value: {
                from: { id: `ig_user_${input.username}`, username: input.username },
                media: { id: 'media_987654321', media_product_type: input.triggerType === 'REEL_COMMENT' ? 'REELS' : 'POST' },
                comment_id: `cmt_${eventId}`,
                text: input.text,
                created_time: eventTime
              }
            }
          ] : undefined
        }
      ]
    };

    steps.push({
      stage: 'INSTAGRAM_EVENT',
      name: 'Instagram Event Dispatched',
      status: 'passed',
      executionTimeMs: 12,
      log: {
        id: `log_1_${eventId}`,
        timestamp: new Date().toISOString(),
        stage: 'INSTAGRAM_EVENT',
        title: 'Instagram User Activity',
        details: `@${input.username} performed ${input.triggerType}: "${input.text}"`,
        data: rawPayload,
        status: 'info'
      },
      meta: { username: input.username, triggerType: input.triggerType, text: input.text }
    });

    // 2. Webhook Endpoint
    const webhookLatency = Math.floor(10 + Math.random() * 20);
    steps.push({
      stage: 'WEBHOOK_RECEIVED',
      name: 'Webhook Ingress Endpoint',
      status: 'passed',
      executionTimeMs: webhookLatency,
      log: {
        id: `log_2_${eventId}`,
        timestamp: new Date().toISOString(),
        stage: 'WEBHOOK_RECEIVED',
        title: 'HTTPS Webhook Payload Received',
        details: `POST /api/webhooks/instagram (200 OK) - Received ${JSON.stringify(rawPayload).length} bytes`,
        status: 'success'
      },
      meta: { httpStatus: 200, header: 'x-hub-signature-256' }
    });

    // 3. Validation & Idempotency
    const idempotencyHash = Buffer.from(`${input.username}:${input.triggerType}:${input.text}:${eventTime}`).toString('hex');
    const isDuplicate = this.seenEventHashes.has(idempotencyHash);
    this.seenEventHashes.add(idempotencyHash);

    this.metrics.totalWebhooks++;
    this.metrics.validatedEvents++;
    if (isDuplicate) {
      this.metrics.deduplicatedEvents++;
    }

    steps.push({
      stage: 'VALIDATION_IDEMPOTENCY',
      name: 'HMAC Signature & Idempotency Check',
      status: isDuplicate ? 'duplicate' : 'passed',
      executionTimeMs: 8,
      log: {
        id: `log_3_${eventId}`,
        timestamp: new Date().toISOString(),
        stage: 'VALIDATION_IDEMPOTENCY',
        title: isDuplicate ? 'Duplicate Event Deduplicated' : 'HMAC Verified & Idempotency Hash Generated',
        details: isDuplicate 
          ? `Duplicate signature hash found (${idempotencyHash.substring(0, 16)}...). Terminated to prevent duplicate DMs.`
          : `Valid SHA-256 signature match. Unique Idempotency Key: ${idempotencyHash.substring(0, 16)}...`,
        status: isDuplicate ? 'warning' : 'success'
      },
      meta: { hash: idempotencyHash, isDuplicate }
    });

    if (isDuplicate) {
      return { steps };
    }

    // 4. MongoDB Event Store
    const mongoDocId = `mongo_doc_${Date.now()}`;
    this.mongoEvents.push({
      id: mongoDocId,
      hash: idempotencyHash,
      payload: rawPayload,
      status: 'PENDING',
      createdAt: new Date().toISOString()
    });

    steps.push({
      stage: 'MONGO_STORED',
      name: 'MongoDB Immutable Event Document Created',
      status: 'passed',
      executionTimeMs: 25,
      log: {
        id: `log_4_${eventId}`,
        timestamp: new Date().toISOString(),
        stage: 'MONGO_STORED',
        title: 'Event Persisted in MongoDB',
        details: `Saved document ID [${mongoDocId}] in collection 'instagram_events' with status: PENDING`,
        data: { mongoDocId, status: 'PENDING' },
        status: 'success'
      },
      meta: { docId: mongoDocId }
    });

    // 5. Redis / BullMQ Queueing
    const jobId = `bull_job_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    this.bullMQQueue.push({
      jobId,
      payload: { mongoDocId, eventId },
      attempts: 0,
      queuedAt: new Date().toISOString()
    });

    steps.push({
      stage: 'REDIS_BULLMQ_QUEUED',
      name: 'BullMQ Queue Push (Redis)',
      status: 'passed',
      executionTimeMs: 15,
      log: {
        id: `log_5_${eventId}`,
        timestamp: new Date().toISOString(),
        stage: 'REDIS_BULLMQ_QUEUED',
        title: 'Job Enqueued to Redis Queue',
        details: `BullMQ Job ID: ${jobId} | Queue: 'instagram-automation-jobs' | Backoff: Exponential (3 retries)`,
        status: 'success'
      },
      meta: { jobId, queue: 'instagram-automation-jobs' }
    });

    // 6. Worker Execution
    steps.push({
      stage: 'WORKER_DISPATCH',
      name: 'Worker Thread Dequeue & Lock',
      status: 'passed',
      executionTimeMs: 18,
      log: {
        id: `log_6_${eventId}`,
        timestamp: new Date().toISOString(),
        stage: 'WORKER_DISPATCH',
        title: 'Worker Thread Acquired Job Lock',
        details: `Worker #3 fetched job [${jobId}] | Mongo status updated -> PROCESSING`,
        status: 'success'
      },
      meta: { workerId: 'worker-3', lockAcquired: true }
    });

    // 7. Automation Engine Rule Search
    const activeRules = this.rules.filter(r => r.active && r.triggerType === input.triggerType);
    steps.push({
      stage: 'AUTOMATION_ENGINE',
      name: 'Automation Engine Rule Evaluation',
      status: 'passed',
      executionTimeMs: 10,
      log: {
        id: `log_7_${eventId}`,
        timestamp: new Date().toISOString(),
        stage: 'AUTOMATION_ENGINE',
        title: 'Rule Engine Scanned Active Rules',
        details: `Found ${activeRules.length} active rules for trigger target: ${input.triggerType}`,
        status: 'info'
      },
      meta: { candidateRulesCount: activeRules.length }
    });

    // 8. Trigger Matcher
    const normalizedInputText = input.text.trim().toUpperCase();
    let matchedRule: AutomationRule | undefined;
    let matchedKeyword = '';

    for (const rule of activeRules) {
      for (const kw of rule.keywords) {
        if (normalizedInputText.includes(kw.toUpperCase())) {
          matchedRule = rule;
          matchedKeyword = kw;
          break;
        }
      }
      if (matchedRule) break;
    }

    if (!matchedRule) {
      steps.push({
        stage: 'TRIGGER_MATCHED',
        name: 'Trigger Keyword Matcher',
        status: 'passed',
        executionTimeMs: 14,
        log: {
          id: `log_8_${eventId}`,
          timestamp: new Date().toISOString(),
          stage: 'TRIGGER_MATCHED',
          title: 'No Keyword Match Found',
          details: `Input text "${input.text}" did not match any active trigger keywords. Engine gracefully completed without dispatching DM.`,
          status: 'warning'
        },
        meta: { matched: false }
      });
      return { steps };
    }

    matchedRule.stats.triggersCount++;

    steps.push({
      stage: 'TRIGGER_MATCHED',
      name: 'Trigger Keyword Matcher',
      status: 'passed',
      executionTimeMs: 14,
      log: {
        id: `log_8_${eventId}`,
        timestamp: new Date().toISOString(),
        stage: 'TRIGGER_MATCHED',
        title: `Matched Rule: "${matchedRule.name}"`,
        details: `Keyword MATCH: "${matchedKeyword}" found in text "${input.text}". Executing action payload.`,
        status: 'success'
      },
      meta: { matched: true, ruleId: matchedRule.id, keyword: matchedKeyword }
    });

    // 9. Actions Payload Generation
    let newLead: CapturedLead | undefined;
    if (matchedRule.collectLead) {
      newLead = {
        id: `lead_${Date.now()}`,
        igUsername: input.username,
        email: `${input.username.toLowerCase().replace(/[^a-z0-9]/g, '')}@gmail.com`,
        keywordMatched: matchedKeyword,
        triggerType: input.triggerType,
        automationId: matchedRule.id,
        capturedAt: new Date().toISOString(),
        status: 'DM_SENT'
      };
      this.capturedLeads.unshift(newLead);
      matchedRule.stats.leadsCaptured++;
      this.metrics.leadsCaptured++;
    }

    steps.push({
      stage: 'ACTIONS_EXECUTION',
      name: 'Action Dispatcher Payload Prepared',
      status: 'passed',
      executionTimeMs: 12,
      log: {
        id: `log_9_${eventId}`,
        timestamp: new Date().toISOString(),
        stage: 'ACTIONS_EXECUTION',
        title: 'Prepared DM Message & Call-To-Action Button',
        details: `Target: @${input.username} | Message: "${matchedRule.responseMessage}" | Button: "${matchedRule.buttonLabel}"`,
        data: { message: matchedRule.responseMessage, url: matchedRule.buttonUrl },
        status: 'success'
      },
      meta: { messageText: matchedRule.responseMessage }
    });

    // 10. Instagram Graph API Dispatch
    matchedRule.stats.dmsSent++;
    this.metrics.dmsSent++;

    steps.push({
      stage: 'INSTAGRAM_API_DISPATCH',
      name: 'Instagram Graph API Dispatch',
      status: 'passed',
      executionTimeMs: 65,
      log: {
        id: `log_10_${eventId}`,
        timestamp: new Date().toISOString(),
        stage: 'INSTAGRAM_API_DISPATCH',
        title: 'Instagram Graph API Responded 200 OK',
        details: `POST /v19.0/me/messages (HTTP 200) | Message ID: mid.${Date.now()} | Rate Limit Remaining: 98.4%`,
        status: 'success'
      },
      meta: { httpStatus: 200, messageId: `mid.${Date.now()}` }
    });

    // 11. Analytics Recording
    const totalExecutionTime = Date.now() - startTime;
    this.metrics.avgLatencyMs = Math.round((this.metrics.avgLatencyMs * 9 + totalExecutionTime) / 10);

    steps.push({
      stage: 'ANALYTICS_RECORDED',
      name: 'Real-Time Analytics & Metrics Logging',
      status: 'passed',
      executionTimeMs: 10,
      log: {
        id: `log_11_${eventId}`,
        timestamp: new Date().toISOString(),
        stage: 'ANALYTICS_RECORDED',
        title: 'Analytics Metrics Updated',
        details: `Total pipeline duration: ${totalExecutionTime}ms | Counter +1 DM Sent | MongoDB Document status -> COMPLETED`,
        status: 'success'
      },
      meta: { totalLatencyMs: totalExecutionTime }
    });

    // Add logs to store
    steps.forEach(s => this.logs.push(s.log));

    return { steps, leadCaptured: newLead, matchedRule };
  }
}

export const pipelineStore = new PipelineStore();
