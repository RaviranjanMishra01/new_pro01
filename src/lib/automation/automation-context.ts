export type AutomationTriggerType = 'COMMENT_KEYWORD' | 'COMMENT_ANY' | 'REEL_COMMENT' | 'POST_COMMENT' | 'STORY_REPLY' | 'DM_KEYWORD' | 'DIRECT_MESSAGE';

export interface AutomationEventContext {
  eventId: string;
  workspaceId: string;
  instagramAccountId: string;
  triggerType: AutomationTriggerType;
  senderIgId: string;
  senderUsername: string;
  text: string;
  mediaId?: string;
  rawPayload: Record<string, any>;
}

export interface ExecutionResult {
  automationId: string;
  triggerMatched: boolean;
  matchedKeyword?: string;
  actionsExecuted: Array<{ actionType: string; status: string; detail?: string }>;
  status: 'COMPLETED' | 'FAILED' | 'NO_MATCH';
  durationMs: number;
  error?: string;
}
