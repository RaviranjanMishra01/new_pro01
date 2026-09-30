import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
  email: string;
  passwordHash?: string;
  name: string;
  image?: string;
  emailVerified?: Date;
  role: 'USER' | 'ADMIN';
  defaultWorkspaceId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    passwordHash: { type: String },
    name: { type: String, required: true, trim: true },
    image: { type: String },
    emailVerified: { type: Date },
    role: { type: String, enum: ['USER', 'ADMIN'], default: 'USER' },
    defaultWorkspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace' },
  },
  { timestamps: true }
);

export const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
