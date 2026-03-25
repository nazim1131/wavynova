type LogLevel = "info" | "warn" | "error" | "debug";

function timestamp(): string {
  return new Date().toISOString();
}

function formatMessage(level: LogLevel, message: string, meta?: unknown): string {
  const base = `[${timestamp()}] [${level.toUpperCase()}] ${message}`;
  if (meta !== undefined) {
    return `${base} ${typeof meta === "string" ? meta : JSON.stringify(meta, null, 2)}`;
  }
  return base;
}

export const logger = {
  info(message: string, meta?: unknown): void {
    console.log(formatMessage("info", message, meta));
  },
  warn(message: string, meta?: unknown): void {
    console.warn(formatMessage("warn", message, meta));
  },
  error(message: string, meta?: unknown): void {
    console.error(formatMessage("error", message, meta));
  },
  debug(message: string, meta?: unknown): void {
    if (process.env["NODE_ENV"] !== "production") {
      console.debug(formatMessage("debug", message, meta));
    }
  },
};
