import mongoose, { Schema, Document, Model } from 'mongoose';

export type EventStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'IGNORED';

export interface IInstagramEvent extends Document {
  eventId: string; // Unique SHA-256 hash or Meta entry ID
  workspaceId?: mongoose.Types.ObjectId;
  instagramAccountId?: mongoose.Types.ObjectId;
  eventType: 'REEL_COMMENT' | 'POST_COMMENT' | 'STORY_REPLY' | 'DIRECT_MESSAGE';
  senderIgId: string;
  senderUsername: string;
  rawPayload: Record<string, any>;
  status: EventStatus;
  receivedAt: Date;
  processingStartedAt?: Date;
  completedAt?: Date;
  failedAt?: Date;
  error?: string;
  retryCount: number;
}

const InstagramEventSchema = new Schema<IInstagramEvent>(
  {
    eventId: { type: String, required: true, unique: true, index: true },
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', index: true },
    instagramAccountId: { type: Schema.Types.ObjectId, ref: 'InstagramAccount', index: true },
    eventType: { type: String, enum: ['REEL_COMMENT', 'POST_COMMENT', 'STORY_REPLY', 'DIRECT_MESSAGE'], required: true },
    senderIgId: { type: String, required: true },
    senderUsername: { type: String, required: true },
    rawPayload: { type: Schema.Types.Mixed, required: true }, // RAW payload MUST NOT BE MUTATED
    status: { type: String, enum: ['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED', 'IGNORED'], default: 'PENDING', index: true },
    receivedAt: { type: Date, default: Date.now, index: true },
    processingStartedAt: { type: Date },
    completedAt: { type: Date },
    failedAt: { type: Date },
    error: { type: String },
    retryCount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

InstagramEventSchema.index({ instagramAccountId: 1, status: 1, receivedAt: -1 });

export const InstagramEvent: Model<IInstagramEvent> = mongoose.models.InstagramEvent || mongoose.model<IInstagramEvent>('InstagramEvent', InstagramEventSchema);
