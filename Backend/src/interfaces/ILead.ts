import type { Document, Types } from "mongoose";

export type LeadSyncStatus = "pending" | "synced" | "failed";

export interface ILead extends Document {
  _id: Types.ObjectId;
  profileId: Types.ObjectId;
  ownerId: Types.ObjectId;
  visitorName: string;
  visitorEmail: string;
  visitorPhone?: string;
  zohoLeadId?: string;
  syncStatus: LeadSyncStatus;
  syncAttempts: number;
  lastSyncError?: string;
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
