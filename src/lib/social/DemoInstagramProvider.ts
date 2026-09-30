import { SocialProvider, SendMessageOptions, SendMessageResult } from './SocialProvider';

export class DemoInstagramProvider implements SocialProvider {
  public async connectAccount(authCode: string) {
    return {
      instagramUserId: '17841400012345678',
      username: 'creatorflow_demo',
      accessToken: 'demo_access_token_12345',
    };
  }

  public async disconnectAccount(instagramUserId: string) {
    return true;
  }

  public async getAccount(instagramUserId: string) {
    return {
      instagramUserId,
      username: 'creatorflow_demo',
      profilePic: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
    };
  }

  public async sendMessage(options: SendMessageOptions): Promise<SendMessageResult> {
    // Simulate fast API latency
    const messageId = `mid.${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    return {
      success: true,
      messageId,
      recipientIgId: options.recipientIgId,
      timestamp: new Date().toISOString(),
      rateLimitRemaining: 98.5,
    };
  }

  public async getComments(mediaId: string) {
    return [
      { id: 'cmt_1', text: 'LINK please!', username: 'emma.k' },
      { id: 'cmt_2', text: 'PRICE details', username: 'noah.m' },
    ];
  }

  public async subscribeWebhooks(instagramUserId: string) {
    return true;
  }
}
