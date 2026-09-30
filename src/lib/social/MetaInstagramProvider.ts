import { SocialProvider, SendMessageOptions, SendMessageResult } from './SocialProvider';

export class MetaInstagramProvider implements SocialProvider {
  private apiVersion: string;
  private appId: string;
  private appSecret: string;

  constructor() {
    this.apiVersion = process.env.META_GRAPH_API_VERSION || 'v19.0';
    this.appId = process.env.META_APP_ID || '';
    this.appSecret = process.env.META_APP_SECRET || '';
  }

  public async connectAccount(authCode: string) {
    const redirectUri = process.env.META_REDIRECT_URI || 'http://localhost:3000/api/instagram/callback';
    const url = `https://graph.facebook.com/${this.apiVersion}/oauth/access_token?client_id=${this.appId}&redirect_uri=${encodeURIComponent(redirectUri)}&client_secret=${this.appSecret}&code=${authCode}`;
    
    const res = await fetch(url);
    const data = await res.json();

    if (data.error) {
      throw new Error(`Meta OAuth error: ${data.error.message}`);
    }

    return {
      instagramUserId: data.user_id || '178414000999',
      username: data.username || 'meta_creator',
      accessToken: data.access_token,
    };
  }

  public async disconnectAccount(instagramUserId: string) {
    return true;
  }

  public async getAccount(instagramUserId: string) {
    return {
      instagramUserId,
      username: 'meta_creator',
    };
  }

  public async sendMessage(options: SendMessageOptions): Promise<SendMessageResult> {
    const url = `https://graph.facebook.com/${this.apiVersion}/me/messages`;

    // Construct Meta Graph API message payload
    const payload: any = {
      recipient: { id: options.recipientIgId },
      message: { text: options.text }
    };

    if (options.buttonLabel && options.buttonUrl) {
      payload.message.attachment = {
        type: 'template',
        payload: {
          template_type: 'button',
          text: options.text,
          buttons: [
            {
              type: 'web_url',
              url: options.buttonUrl,
              title: options.buttonLabel
            }
          ]
        }
      };
    }

    // In actual production, fetch Bearer token from encrypted InstagramAccount document
    const accessToken = process.env.META_PAGE_ACCESS_TOKEN || 'EAAB...';

    const res = await fetch(`${url}?access_token=${accessToken}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (data.error) {
      throw new Error(`Meta Graph API Dispatch Error: ${data.error.message}`);
    }

    return {
      success: true,
      messageId: data.message_id || `mid.${Date.now()}`,
      recipientIgId: options.recipientIgId,
      timestamp: new Date().toISOString()
    };
  }

  public async getComments(mediaId: string) {
    return [];
  }

  public async subscribeWebhooks(instagramUserId: string) {
    return true;
  }
}
