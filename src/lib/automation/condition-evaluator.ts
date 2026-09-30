import { AutomationAction } from '@/lib/db/models';
import { AutomationEventContext } from './automation-context';

export class ConditionEvaluator {
  public static evaluate(action: AutomationAction, event: AutomationEventContext): boolean {
    if (action.type !== 'CONDITION') return true;

    if (!action.conditionField || !action.conditionValue) return true;

    if (action.conditionField === 'username') {
      return event.senderUsername.toLowerCase() === action.conditionValue.toLowerCase();
    }

    if (action.conditionField === 'text_contains') {
      return event.text.toLowerCase().includes(action.conditionValue.toLowerCase());
    }

    return true;
  }
}
