import { AutomationTrigger } from '@/lib/db/models';
import { AutomationEventContext } from './automation-context';

export interface TriggerMatchResult {
  matched: boolean;
  matchedKeyword?: string;
  reason?: string;
}

export class TriggerMatcher {
  public static match(trigger: AutomationTrigger, event: AutomationEventContext): TriggerMatchResult {
    const isCommentEvent = event.triggerType === 'REEL_COMMENT' || event.triggerType === 'POST_COMMENT' || event.triggerType === 'COMMENT_KEYWORD' || event.triggerType === 'COMMENT_ANY';
    const isStoryEvent = event.triggerType === 'STORY_REPLY';
    const isDMEvent = event.triggerType === 'DM_KEYWORD' || event.triggerType === 'DIRECT_MESSAGE';

    if (trigger.type === 'COMMENT_ANY' && isCommentEvent) {
      return { matched: true, matchedKeyword: '*' };
    }

    if (trigger.type === 'REEL_COMMENT' && event.triggerType !== 'REEL_COMMENT') {
      return { matched: false, reason: `Event type ${event.triggerType} does not match target REEL_COMMENT` };
    }

    if (trigger.type === 'POST_COMMENT' && event.triggerType !== 'POST_COMMENT') {
      return { matched: false, reason: `Event type ${event.triggerType} does not match target POST_COMMENT` };
    }

    if (trigger.type === 'STORY_REPLY' && !isStoryEvent) {
      return { matched: false, reason: `Event type ${event.triggerType} does not match target STORY_REPLY` };
    }

    if ((trigger.type === 'DM_KEYWORD' || (trigger.type as string) === 'DIRECT_MESSAGE') && !isDMEvent && !isStoryEvent) {
      return { matched: false, reason: `Event type ${event.triggerType} does not match target DM_KEYWORD` };
    }

    if (!trigger.keywords || trigger.keywords.length === 0) {
      return { matched: true, matchedKeyword: '*' };
    }

    const normalizedText = event.text.trim().toUpperCase();

    for (const kw of trigger.keywords) {
      const normalizedKw = kw.trim().toUpperCase();
      if (normalizedKw && normalizedText.includes(normalizedKw)) {
        return { matched: true, matchedKeyword: kw };
      }
    }

    return { matched: false, reason: `Input text "${event.text}" did not match keywords [${trigger.keywords.join(', ')}]` };
  }
}
