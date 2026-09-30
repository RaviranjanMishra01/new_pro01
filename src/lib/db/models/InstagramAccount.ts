import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IInstagramAccount extends Document {
  workspaceId: mongoose.Types.ObjectId;
  instagramUserId: string;
  username: string;
  name?: string;
  profilePic?: string;
  encryptedAccessToken: string;
  tokenExpiresAt?: Date;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const InstagramAccountSchema = new Schema<IInstagramAccount>(
  {
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true, index: true },
    instagramUserId: { type: String, required: true, unique: true, index: true },
    username: { type: String, required: true, index: true },
    name: { type: String },
    profilePic: { type: String },
    encryptedAccessToken: { type: String, required: true },
    tokenExpiresAt: { type: Date },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const InstagramAccount: Model<IInstagramAccount> = mongoose.models.InstagramAccount || mongoose.model<IInstagramAccount>('InstagramAccount', InstagramAccountSchema);
