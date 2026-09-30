import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IMessage extends Document {
  conversationId: mongoose.Types.ObjectId;
  externalMessageId?: string; // unique Meta mid
  senderType: 'USER' | 'INSTAGRAM_CONTACT' | 'BOT_AUTOMATION';
  senderId: string;
  text: string;
  buttonUrl?: string;
  buttonLabel?: string;
  deliveredAt?: Date;
  readAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const MessageSchema = new Schema<IMessage>(
  {
    conversationId: { type: Schema.Types.ObjectId, ref: 'Conversation', required: true, index: true },
    externalMessageId: { type: String, unique: true, sparse: true, index: true },
    senderType: { type: String, enum: ['USER', 'INSTAGRAM_CONTACT', 'BOT_AUTOMATION'], required: true },
    senderId: { type: String, required: true },
    text: { type: String, required: true },
    buttonUrl: { type: String },
    buttonLabel: { type: String },
    deliveredAt: { type: Date },
    readAt: { type: Date },
  },
  { timestamps: true }
);

export const Message: Model<IMessage> = mongoose.models.Message || mongoose.model<IMessage>('Message', MessageSchema);
