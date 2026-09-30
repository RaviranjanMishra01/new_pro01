import mongoose, { Schema, Document, Model } from 'mongoose';

export type LeadStatus = 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'CONVERTED' | 'LOST';

export interface IContact extends Document {
  workspaceId: mongoose.Types.ObjectId;
  instagramAccountId: mongoose.Types.ObjectId;
  instagramUserId: string;
  username: string;
  name?: string;
  email?: string;
  tags: string[];
  source: string;
  leadStatus: LeadStatus;
  lastInteractionAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ContactSchema = new Schema<IContact>(
  {
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true, index: true },
    instagramAccountId: { type: Schema.Types.ObjectId, ref: 'InstagramAccount', required: true, index: true },
    instagramUserId: { type: String, required: true, index: true },
    username: { type: String, required: true, index: true },
    name: { type: String },
    email: { type: String, index: true, lowercase: true, trim: true },
    tags: [{ type: String }],
    source: { type: String, default: 'INSTAGRAM_DM' },
    leadStatus: { type: String, enum: ['NEW', 'CONTACTED', 'QUALIFIED', 'CONVERTED', 'LOST'], default: 'NEW' },
    lastInteractionAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

ContactSchema.index({ workspaceId: 1, instagramAccountId: 1, instagramUserId: 1 }, { unique: true });
ContactSchema.index({ workspaceId: 1, createdAt: -1 });

export const Contact: Model<IContact> = mongoose.models.Contact || mongoose.model<IContact>('Contact', ContactSchema);
