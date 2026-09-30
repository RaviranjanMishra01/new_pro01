import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAnalyticsEvent extends Document {
  workspaceId: mongoose.Types.ObjectId;
  automationId?: mongoose.Types.ObjectId;
  type: 'WEBHOOK_RECEIVED' | 'TRIGGER_MATCHED' | 'DM_SENT' | 'LEAD_CAPTURED' | 'LINK_CLICKED' | 'EXECUTION_FAILED';
  metadata?: Record<string, any>;
  createdAt: Date;
}

const AnalyticsEventSchema = new Schema<IAnalyticsEvent>(
  {
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true, index: true },
    automationId: { type: Schema.Types.ObjectId, ref: 'Automation', index: true },
    type: {
      type: String,
      enum: ['WEBHOOK_RECEIVED', 'TRIGGER_MATCHED', 'DM_SENT', 'LEAD_CAPTURED', 'LINK_CLICKED', 'EXECUTION_FAILED'],
      required: true,
      index: true
    },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

AnalyticsEventSchema.index({ workspaceId: 1, automationId: 1, type: 1, createdAt: -1 });

export const AnalyticsEvent: Model<IAnalyticsEvent> = mongoose.models.AnalyticsEvent || mongoose.model<IAnalyticsEvent>('AnalyticsEvent', AnalyticsEventSchema);
