export const AI_PROVIDERS = {
  OPENAI: "openai",
  GROQ: "groq",
} as const;

export type AIProvider = (typeof AI_PROVIDERS)[keyof typeof AI_PROVIDERS];

export const AI_MODELS = {
  OPENAI_DEFAULT: "gpt-4o-mini",
  GROQ_DEFAULT: "llama-3.1-8b-instant",
} as const;

export const CHATBOT_SYSTEM_PROMPT = `You are a helpful AI assistant embedded on a digital business card.
You answer questions about the card owner's professional background, skills, and services.
Be concise, friendly, and professional. Only answer based on the profile information provided.
If you don't have enough information to answer a question, politely say so.`;
