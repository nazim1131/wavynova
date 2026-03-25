import axios, { type AxiosInstance } from "axios";
import { env } from "../../config/env.js";
import { logger } from "../../config/logger.js";

let accessToken = "";
let tokenExpiresAt = 0;

/**
 * Refreshes the Zoho CRM access token using the stored refresh token.
 */
async function refreshAccessToken(): Promise<string> {
  const params = new URLSearchParams({
    refresh_token: env.ZOHO_REFRESH_TOKEN,
    client_id: env.ZOHO_CLIENT_ID,
    client_secret: env.ZOHO_CLIENT_SECRET,
    grant_type: "refresh_token",
  });

  try {
    const response = await axios.post(
      "https://accounts.zoho.in/oauth/v2/token",
      params.toString(),
      { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
    );

    if (response.data.error) {
      throw new Error(`Zoho OAuth error: ${response.data.error}`);
    }

    if (!response.data.access_token) {
      throw new Error("Zoho OAuth response missing access_token");
    }

    accessToken = response.data.access_token;
    // Token is valid for ~1 hour; refresh 5 min early
    tokenExpiresAt = Date.now() + (response.data.expires_in - 300) * 1000;
    logger.info("Zoho CRM access token refreshed");

    return accessToken;
  } catch (error: any) {
    // Clear token so next call retries
    accessToken = "";
    tokenExpiresAt = 0;

    const message = error?.response?.data?.error ?? error.message ?? "Unknown Zoho auth error";
    logger.error(`Zoho authentication failed: ${message}`);
    throw new Error(`Zoho authentication failed: ${message}`);
  }
}

/**
 * Returns a valid access token, auto-refreshing if expired.
 */
export async function getZohoAccessToken(): Promise<string> {
  if (!accessToken || Date.now() >= tokenExpiresAt) {
    return refreshAccessToken();
  }
  return accessToken;
}

/**
 * Creates a pre-configured Axios instance for Zoho CRM API calls.
 */
export async function getZohoClient(): Promise<AxiosInstance> {
  const token = await getZohoAccessToken();

  return axios.create({
    baseURL: `${env.ZOHO_BASE_URL}/crm/v2`,
    headers: {
      Authorization: `Zoho-oauthtoken ${token}`,
      "Content-Type": "application/json",
    },
    timeout: 10_000,
  });
}
