import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IConversation extends Document {
  workspaceId: mongoose.Types.ObjectId;
  instagramAccountId: mongoose.Types.ObjectId;
  contactId: mongoose.Types.ObjectId;
  lastMessageText?: string;
  lastMessageAt: Date;
  isResolved: boolean;
  unreadCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const ConversationSchema = new Schema<IConversation>(
  {
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true, index: true },
    instagramAccountId: { type: Schema.Types.ObjectId, ref: 'InstagramAccount', required: true, index: true },
    contactId: { type: Schema.Types.ObjectId, ref: 'Contact', required: true, index: true },
    lastMessageText: { type: String },
    lastMessageAt: { type: Date, default: Date.now, index: true },
    isResolved: { type: Boolean, default: false },
    unreadCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ConversationSchema.index({ workspaceId: 1, contactId: 1 });

export const Conversation: Model<IConversation> = mongoose.models.Conversation || mongoose.model<IConversation>('Conversation', ConversationSchema);
