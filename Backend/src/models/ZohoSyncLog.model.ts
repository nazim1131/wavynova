import mongoose, { Schema, type Document, type Types } from "mongoose";

export interface IZohoSyncLog extends Document {
  _id: Types.ObjectId;
  leadId: Types.ObjectId;
  action: "create" | "update";
  status: "success" | "failed";
  zohoResponse?: Record<string, unknown>;
  errorMessage?: string;
  createdAt: Date;
}

const zohoSyncLogSchema = new Schema<IZohoSyncLog>(
  {
    leadId: { type: Schema.Types.ObjectId, ref: "Lead", required: true },
    action: { type: String, enum: ["create", "update"], required: true },
    status: { type: String, enum: ["success", "failed"], required: true },
    zohoResponse: { type: Schema.Types.Mixed, default: {} },
    errorMessage: { type: String, default: "" },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

zohoSyncLogSchema.index({ leadId: 1 });
zohoSyncLogSchema.index({ status: 1 });

export const ZohoSyncLog = mongoose.model<IZohoSyncLog>("ZohoSyncLog", zohoSyncLogSchema);
