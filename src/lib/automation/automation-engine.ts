import { Automation, AutomationExecution } from '@/lib/db/models';
import { AutomationEventContext, ExecutionResult } from './automation-context';
import { TriggerMatcher } from './trigger-matcher';
import { ActionExecutor } from './action-executor';

export class AutomationEngine {
  public static async processEvent(event: AutomationEventContext): Promise<ExecutionResult[]> {
    const startTime = Date.now();
    const results: ExecutionResult[] = [];

    // 1. Fetch active automations for workspace / IG account
    const activeAutomations = await Automation.find({
      workspaceId: event.workspaceId,
      status: 'ACTIVE'
    }).lean();

    if (!activeAutomations || activeAutomations.length === 0) {
      return results;
    }

    // 2. Iterate through candidate automations
    for (const auto of activeAutomations) {
      const matchResult = TriggerMatcher.match(auto.trigger as any, event);

      if (matchResult.matched) {
        const executionRecord = await AutomationExecution.create({
          automationId: auto._id,
          eventId: event.eventId,
          workspaceId: event.workspaceId,
          triggerMatched: true,
          matchedKeyword: matchResult.matchedKeyword,
          status: 'RUNNING',
          startedAt: new Date(),
          actionsExecuted: []
        });

        // Execute action chain
        const actionsSummary = await ActionExecutor.executeActions(
          auto.actions as any,
          event,
          (auto._id as any).toString(),
          matchResult.matchedKeyword || '*'
        );

        const durationMs = Date.now() - startTime;
        executionRecord.status = 'COMPLETED';
        executionRecord.completedAt = new Date();
        executionRecord.durationMs = durationMs;
        executionRecord.actionsExecuted = actionsSummary;
        await executionRecord.save();

        // Update Automation Stats
        await Automation.findByIdAndUpdate(auto._id, {
          $inc: {
            'stats.triggersCount': 1,
            'stats.dmsSent': actionsSummary.filter(a => a.actionType === 'SEND_DM' && a.status === 'SUCCESS').length,
            'stats.leadsCaptured': actionsSummary.filter(a => a.actionType === 'CAPTURE_EMAIL' && a.status === 'SUCCESS').length
          }
        });

        results.push({
          automationId: (auto._id as any).toString(),
          triggerMatched: true,
          matchedKeyword: matchResult.matchedKeyword,
          actionsExecuted: actionsSummary,
          status: 'COMPLETED',
          durationMs
        });
      }
    }

    return results;
  }
}
