import mongoose, { Schema, Document, Model } from 'mongoose';

export type TriggerType = 'COMMENT_KEYWORD' | 'COMMENT_ANY' | 'REEL_COMMENT' | 'POST_COMMENT' | 'STORY_REPLY' | 'DM_KEYWORD';

export interface AutomationTrigger {
  type: TriggerType;
  keywords: string[];
  mediaId?: string;
}

export interface AutomationAction {
  type: 'SEND_DM' | 'SEND_LINK' | 'CAPTURE_EMAIL' | 'ADD_TAG' | 'CREATE_LEAD' | 'NOTIFY_TEAM' | 'WAIT' | 'CONDITION';
  message?: string;
  url?: string;
  buttonLabel?: string;
  tagName?: string;
  delayMinutes?: number;
  conditionField?: string;
  conditionValue?: string;
}

export interface IAutomation extends Document {
  workspaceId: mongoose.Types.ObjectId;
  instagramAccountId: mongoose.Types.ObjectId;
  name: string;
  status: 'ACTIVE' | 'PAUSED' | 'DRAFT';
  trigger: AutomationTrigger;
  actions: AutomationAction[];
  collectLead: boolean;
  stats: {
    triggersCount: number;
    dmsSent: number;
    leadsCaptured: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const AutomationSchema = new Schema<IAutomation>(
  {
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true, index: true },
    instagramAccountId: { type: Schema.Types.ObjectId, ref: 'InstagramAccount', required: true, index: true },
    name: { type: String, required: true, trim: true },
    status: { type: String, enum: ['ACTIVE', 'PAUSED', 'DRAFT'], default: 'ACTIVE', index: true },
    trigger: {
      type: { type: String, enum: ['COMMENT_KEYWORD', 'COMMENT_ANY', 'REEL_COMMENT', 'POST_COMMENT', 'STORY_REPLY', 'DM_KEYWORD'], required: true },
      keywords: [{ type: String }],
      mediaId: { type: String }
    },
    actions: [
      {
        type: { type: String, enum: ['SEND_DM', 'SEND_LINK', 'CAPTURE_EMAIL', 'ADD_TAG', 'CREATE_LEAD', 'NOTIFY_TEAM', 'WAIT', 'CONDITION'], required: true },
        message: { type: String },
        url: { type: String },
        buttonLabel: { type: String },
        tagName: { type: String },
        delayMinutes: { type: Number },
        conditionField: { type: String },
        conditionValue: { type: String }
      }
    ],
    collectLead: { type: Boolean, default: true },
    stats: {
      triggersCount: { type: Number, default: 0 },
      dmsSent: { type: Number, default: 0 },
      leadsCaptured: { type: Number, default: 0 }
    }
  },
  { timestamps: true }
);

AutomationSchema.index({ workspaceId: 1, instagramAccountId: 1, status: 1 });

export const Automation: Model<IAutomation> = mongoose.models.Automation || mongoose.model<IAutomation>('Automation', AutomationSchema);
