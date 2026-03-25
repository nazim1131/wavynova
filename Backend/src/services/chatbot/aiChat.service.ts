import { createOpenAIClient } from "../../integrations/ai/openaiClient.js";
import { createGroqClient } from "../../integrations/ai/groqClient.js";
import { ChatSession } from "../../models/ChatSession.model.js";
import { Profile } from "../../models/Profile.model.js";
import { AI_MODELS, CHATBOT_SYSTEM_PROMPT } from "../../constants/ai.js";
import { env } from "../../config/env.js";
import { ApiError } from "../../utils/ApiError.js";
import { logger } from "../../config/logger.js";

const MAX_STORED_MESSAGES = 50;

interface ChatInput {
  profileId: string;
  visitorId: string;
  message: string;
}

export class AIChatService {
  async chat(input: ChatInput): Promise<string> {
    // Load profile context
    const profile = await Profile.findById(input.profileId);
    if (!profile) throw ApiError.notFound("Profile not found");

    // Build profile context for the AI
    const profileContext = this.buildProfileContext(profile);

    // Get or create session
    let session = await ChatSession.findOne({
      profileId: input.profileId,
      visitorId: input.visitorId,
    });

    if (!session) {
      session = await ChatSession.create({
        profileId: input.profileId,
        visitorId: input.visitorId,
        messages: [],
      });
    }

    // Add user message
    session.messages.push({
      role: "user",
      content: input.message,
      timestamp: new Date(),
    });

    // Build message history for AI (last 10 messages + system prompt)
    const messageHistory = [
      {
        role: "system" as const,
        content: `${CHATBOT_SYSTEM_PROMPT}\n\nProfile Information:\n${profileContext}`,
      },
      ...session.messages.slice(-10).map((m) => ({
        role: m.role as "user" | "assistant" | "system",
        content: m.content,
      })),
    ];

    // Call the AI provider
    const reply = await this.callAI(messageHistory);

    // Save assistant response
    session.messages.push({
      role: "assistant",
      content: reply,
      timestamp: new Date(),
    });

    // Trim stored messages to prevent unbounded growth
    if (session.messages.length > MAX_STORED_MESSAGES) {
      session.messages = session.messages.slice(-MAX_STORED_MESSAGES);
    }

    await session.save();

    return reply;
  }

  private buildProfileContext(profile: any): string {
    const lines: string[] = [];

    lines.push(`Name: ${profile.name}`);
    if (profile.email) lines.push(`Email: ${profile.email}`);
    if (profile.phone) lines.push(`Phone: ${profile.phone}`);
    if (profile.city) lines.push(`City: ${profile.city}`);
    if (profile.bio) lines.push(`Bio: ${profile.bio}`);
    lines.push(`Account type: ${profile.accountType}`);

    // Social links
    const sl = profile.socialLinks;
    if (sl) {
      if (sl.linkedin) lines.push(`LinkedIn: ${sl.linkedin}`);
      if (sl.github) lines.push(`GitHub: ${sl.github}`);
      if (sl.portfolio) lines.push(`Portfolio: ${sl.portfolio}`);
    }

    // Business info
    if (profile.accountType === "business" && profile.businessInfo) {
      const bi = profile.businessInfo;
      if (bi.companyName) lines.push(`Company: ${bi.companyName}`);
      if (bi.companyDescription) lines.push(`About company: ${bi.companyDescription}`);
    }

    return lines.join("\n");
  }

  private async callAI(
    messages: { role: string; content: string }[]
  ): Promise<string> {
    try {
      const provider = env.AI_PROVIDER;

      if (provider === "groq") {
        const client = createGroqClient();
        const response = await client.post("/chat/completions", {
          model: AI_MODELS.GROQ_DEFAULT,
          messages,
          max_tokens: 500,
          temperature: 0.7,
        });
        return response.data.choices[0]?.message?.content ?? "I'm sorry, I couldn't generate a response.";
      }

      // Default: OpenAI
      const client = createOpenAIClient();
      const response = await client.post("/chat/completions", {
        model: AI_MODELS.OPENAI_DEFAULT,
        messages,
        max_tokens: 500,
        temperature: 0.7,
      });

      return response.data.choices[0]?.message?.content ?? "I'm sorry, I couldn't generate a response.";
    } catch (error) {
      logger.error("AI chat error:", error);
      return "I'm sorry, I'm having trouble processing your request right now. Please try again later.";
    }
  }
}

export const aiChatService = new AIChatService();
