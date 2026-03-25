import axios, { type AxiosInstance } from "axios";
import { env } from "../../config/env.js";

export function createOpenAIClient(): AxiosInstance {
  return axios.create({
    baseURL: "https://api.openai.com/v1",
    headers: {
      Authorization: `Bearer ${env.OPENAI_API_KEY ?? ""}`,
      "Content-Type": "application/json",
    },
    timeout: 30_000,
  });
}
