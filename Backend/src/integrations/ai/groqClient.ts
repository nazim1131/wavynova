import axios, { type AxiosInstance } from "axios";
import { env } from "../../config/env.js";

export function createGroqClient(): AxiosInstance {
  return axios.create({
    baseURL: "https://api.groq.com/openai/v1",
    headers: {
      Authorization: `Bearer ${env.GROQ_API_KEY ?? ""}`,
      "Content-Type": "application/json",
    },
    timeout: 30_000,
  });
}
