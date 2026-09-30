import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ILead extends Document {
  workspaceId: mongoose.Types.ObjectId;
  contactId: mongoose.Types.ObjectId;
  automationId?: mongoose.Types.ObjectId;
  igUsername: string;
  email?: string;
  keywordMatched: string;
  triggerType: string;
  capturedAt: Date;
  status: 'DM_SENT' | 'EMAIL_SAVED' | 'CONVERTED';
}

const LeadSchema = new Schema<ILead>(
  {
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true, index: true },
    contactId: { type: Schema.Types.ObjectId, ref: 'Contact', required: true, index: true },
    automationId: { type: Schema.Types.ObjectId, ref: 'Automation', index: true },
    igUsername: { type: String, required: true, index: true },
    email: { type: String, lowercase: true, trim: true },
    keywordMatched: { type: String, required: true },
    triggerType: { type: String, required: true },
    capturedAt: { type: Date, default: Date.now },
    status: { type: String, enum: ['DM_SENT', 'EMAIL_SAVED', 'CONVERTED'], default: 'DM_SENT' },
  },
  { timestamps: true }
);

export const Lead: Model<ILead> = mongoose.models.Lead || mongoose.model<ILead>('Lead', LeadSchema);
