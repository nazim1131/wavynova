import mongoose, { Schema } from "mongoose";
import type { ILead } from "../interfaces/ILead.js";

const leadSchema = new Schema<ILead>(
  {
    profileId: { type: Schema.Types.ObjectId, ref: "Profile", required: true },
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    visitorName: { type: String, required: true, trim: true },
    visitorEmail: { type: String, required: true, trim: true, lowercase: true },
    visitorPhone: { type: String, default: "" },
    zohoLeadId: { type: String, default: "" },
    syncStatus: {
      type: String,
      enum: ["pending", "synced", "failed"],
      default: "pending",
    },
    syncAttempts: { type: Number, default: 0 },
    lastSyncError: { type: String, default: "" },
    expiresAt: { type: Date, default: undefined },
  },
  { timestamps: true }
);

leadSchema.index({ ownerId: 1, createdAt: -1 });
leadSchema.index({ profileId: 1 });
leadSchema.index({ syncStatus: 1 });
leadSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const Lead = mongoose.model<ILead>("Lead", leadSchema);
