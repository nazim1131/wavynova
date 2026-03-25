/**
 * Environment Validation
 * Ensures required Vite environment variables exist before the app boots.
 */

const requiredEnvs = [
  "VITE_API_URL",
  "VITE_RAZORPAY_KEY",
];

export function validateEnv() {
  const missing = requiredEnvs.filter((key) => !import.meta.env[key]);

  if (missing.length > 0) {
    throw new Error(
      `CRITICAL: Missing required environment variables:\n${missing.join(
        "\n"
      )}\n\nPlease ensure your .env file is properly configured before starting the application.`
    );
  }

  return {
    API_URL: import.meta.env.VITE_API_URL,
    RAZORPAY_KEY: import.meta.env.VITE_RAZORPAY_KEY,
  };
}

export const env = {
  API_URL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  RAZORPAY_KEY: import.meta.env.VITE_RAZORPAY_KEY || "mock_razorpay_key",
};
