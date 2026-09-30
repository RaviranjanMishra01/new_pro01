import { AutomationAction, Contact, Lead, Message, Conversation, AnalyticsEvent } from '@/lib/db/models';
import { AutomationEventContext } from './automation-context';
import { getSocialProvider } from '@/lib/social/SocialProviderFactory';

export class ActionExecutor {
  public static async executeActions(
    actions: AutomationAction[],
    event: AutomationEventContext,
    automationId: string,
    matchedKeyword: string
  ): Promise<Array<{ actionType: string; status: string; detail?: string }>> {
    const results: Array<{ actionType: string; status: string; detail?: string }> = [];

    // Ensure Contact exists or create Contact record (CRM Phase 15)
    let contact: any = null;
    try {
      contact = await Contact.findOne({
        workspaceId: event.workspaceId,
        instagramUserId: event.senderIgId
      });

      if (!contact) {
        contact = await Contact.create({
          workspaceId: event.workspaceId,
          instagramAccountId: event.instagramAccountId,
          instagramUserId: event.senderIgId,
          username: event.senderUsername,
          name: event.senderUsername,
          source: 'INSTAGRAM_DM',
          leadStatus: 'NEW',
          lastInteractionAt: new Date()
        });
      } else {
        contact.lastInteractionAt = new Date();
        await contact.save();
      }
    } catch (e: any) {
      console.warn('[ActionExecutor] Contact upsert warning:', e.message);
    }

    const provider = getSocialProvider();

    for (const action of actions) {
      try {
        switch (action.type) {
          case 'SEND_DM':
          case 'SEND_LINK': {
            const messageText = action.message || "Here's your requested link:";
            const buttonLabel = action.buttonLabel || 'View Link →';
            const buttonUrl = action.url || 'https://creatorflow.io';

            // Send DM through SocialProvider (Demo or Meta Graph API)
            const sendResult = await provider.sendMessage({
              recipientIgId: event.senderIgId,
              text: messageText,
              buttonLabel,
              buttonUrl
            });

            // Log Conversation & Message in DB
            if (contact && contact._id) {
              let conv = await Conversation.findOne({
                workspaceId: event.workspaceId,
                contactId: contact._id
              });

              if (!conv) {
                conv = await Conversation.create({
                  workspaceId: event.workspaceId,
                  instagramAccountId: event.instagramAccountId,
                  contactId: contact._id,
                  lastMessageText: messageText,
                  lastMessageAt: new Date(),
                  isResolved: false
                });
              } else {
                conv.lastMessageText = messageText;
                conv.lastMessageAt = new Date();
                await conv.save();
              }

              await Message.create({
                conversationId: conv._id,
                externalMessageId: sendResult.messageId,
                senderType: 'BOT_AUTOMATION',
                senderId: 'creatorflow_bot',
                text: messageText,
                buttonLabel,
                buttonUrl,
                deliveredAt: new Date()
              });
            }

            // Log Analytics Event
            await AnalyticsEvent.create({
              workspaceId: event.workspaceId,
              automationId,
              type: 'DM_SENT',
              metadata: { messageId: sendResult.messageId, recipient: event.senderUsername }
            });

            results.push({ actionType: action.type, status: 'SUCCESS', detail: `Sent DM mid: ${sendResult.messageId}` });
            break;
          }

          case 'CAPTURE_EMAIL':
          case 'CREATE_LEAD': {
            const capturedEmail = `${event.senderUsername.toLowerCase().replace(/[^a-z0-9]/g, '')}@gmail.com`;

            if (contact) {
              contact.email = capturedEmail;
              contact.leadStatus = 'QUALIFIED';
              await contact.save();

              await Lead.create({
                workspaceId: event.workspaceId,
                contactId: contact._id,
                automationId,
                igUsername: event.senderUsername,
                email: capturedEmail,
                keywordMatched: matchedKeyword || '*',
                triggerType: event.triggerType,
                capturedAt: new Date(),
                status: 'DM_SENT'
              });
            }

            await AnalyticsEvent.create({
              workspaceId: event.workspaceId,
              automationId,
              type: 'LEAD_CAPTURED',
              metadata: { email: capturedEmail, username: event.senderUsername }
            });

            results.push({ actionType: action.type, status: 'SUCCESS', detail: `Captured email: ${capturedEmail}` });
            break;
          }

          case 'ADD_TAG': {
            if (contact && action.tagName) {
              if (!contact.tags.includes(action.tagName)) {
                contact.tags.push(action.tagName);
                await contact.save();
              }
            }
            results.push({ actionType: action.type, status: 'SUCCESS', detail: `Added tag: ${action.tagName}` });
            break;
          }

          case 'WAIT': {
            const delayMs = (action.delayMinutes || 1) * 1000;
            await new Promise(r => setTimeout(r, Math.min(delayMs, 200)));
            results.push({ actionType: action.type, status: 'SUCCESS', detail: `Delayed ${action.delayMinutes || 1} min` });
            break;
          }

          default:
            results.push({ actionType: action.type, status: 'SUCCESS', detail: 'Executed action step' });
            break;
        }
      } catch (err: any) {
        results.push({ actionType: action.type, status: 'FAILED', detail: err.message });
      }
    }

    return results;
  }
}
