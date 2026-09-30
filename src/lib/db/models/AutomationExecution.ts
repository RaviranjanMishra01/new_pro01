import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAutomationExecution extends Document {
  automationId: mongoose.Types.ObjectId;
  eventId: mongoose.Types.ObjectId;
  workspaceId: mongoose.Types.ObjectId;
  triggerMatched: boolean;
  matchedKeyword?: string;
  actionsExecuted: Array<{ actionType: string; status: string; detail?: string }>;
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';
  startedAt: Date;
  completedAt?: Date;
  durationMs?: number;
  error?: string;
}

const AutomationExecutionSchema = new Schema<IAutomationExecution>(
  {
    automationId: { type: Schema.Types.ObjectId, ref: 'Automation', required: true, index: true },
    eventId: { type: Schema.Types.ObjectId, ref: 'InstagramEvent', required: true, index: true },
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true, index: true },
    triggerMatched: { type: Boolean, required: true },
    matchedKeyword: { type: String },
    actionsExecuted: [
      {
        actionType: { type: String, required: true },
        status: { type: String, required: true },
        detail: { type: String }
      }
    ],
    status: { type: String, enum: ['PENDING', 'RUNNING', 'COMPLETED', 'FAILED'], default: 'PENDING', index: true },
    startedAt: { type: Date, default: Date.now },
    completedAt: { type: Date },
    durationMs: { type: Number },
    error: { type: String }
  },
  { timestamps: true }
);

export const AutomationExecution: Model<IAutomationExecution> = mongoose.models.AutomationExecution || mongoose.model<IAutomationExecution>('AutomationExecution', AutomationExecutionSchema);
