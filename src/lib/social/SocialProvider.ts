export interface SendMessageOptions {
  recipientIgId: string;
  text: string;
  buttonLabel?: string;
  buttonUrl?: string;
}

export interface SendMessageResult {
  success: boolean;
  messageId: string;
  recipientIgId: string;
  timestamp: string;
  rateLimitRemaining?: number;
}

export interface SocialProvider {
  connectAccount(authCode: string): Promise<{ instagramUserId: string; username: string; accessToken: string }>;
  disconnectAccount(instagramUserId: string): Promise<boolean>;
  getAccount(instagramUserId: string): Promise<{ instagramUserId: string; username: string; profilePic?: string }>;
  sendMessage(options: SendMessageOptions): Promise<SendMessageResult>;
  getComments(mediaId: string): Promise<Array<{ id: string; text: string; username: string }>>;
  subscribeWebhooks(instagramUserId: string): Promise<boolean>;
}
