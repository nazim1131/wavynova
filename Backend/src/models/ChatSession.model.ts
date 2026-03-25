import mongoose, { Schema, type Document, type Types } from "mongoose";

export interface IChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
}

export interface IChatSession extends Document {
  _id: Types.ObjectId;
  profileId: Types.ObjectId;
  visitorId: string; // anonymous session identifier
  messages: IChatMessage[];
  createdAt: Date;
  updatedAt: Date;
}

const chatMessageSchema = new Schema<IChatMessage>(
  {
    role: { type: String, enum: ["user", "assistant", "system"], required: true },
    content: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
  },
  { _id: false }
);

const chatSessionSchema = new Schema<IChatSession>(
  {
    profileId: { type: Schema.Types.ObjectId, ref: "Profile", required: true },
    visitorId: { type: String, required: true },
    messages: { type: [chatMessageSchema], default: [] },
  },
  { timestamps: true }
);

chatSessionSchema.index({ profileId: 1, visitorId: 1 });
chatSessionSchema.index({ createdAt: 1 }, { expireAfterSeconds: 86400 }); // auto-delete after 24h

export const ChatSession = mongoose.model<IChatSession>("ChatSession", chatSessionSchema);
