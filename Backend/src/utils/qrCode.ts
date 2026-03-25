import QRCode from "qrcode";
import { env } from "../config/env.js";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** Directory where QR code images are persisted */
const QR_DIR = path.join(__dirname, "../../public/uploads/qr");

/**
 * Generates a QR code PNG file for a user's public profile page.
 * The file is saved to public/uploads/qr/<username>.png.
 * Returns the public-facing URL path (e.g. /uploads/qr/username.png).
 */
export async function generateProfileQrCode(username: string): Promise<string> {
  // Ensure the directory exists
  fs.mkdirSync(QR_DIR, { recursive: true });

  const profileUrl = `${env.PUBLIC_PROFILE_BASE_URL}/${username}`;
  const filename = `${username}.png`;
  const filePath = path.join(QR_DIR, filename);

  await QRCode.toFile(filePath, profileUrl, {
    width: 400,
    margin: 2,
    color: { dark: "#000000", light: "#FFFFFF" },
    errorCorrectionLevel: "H",
  });

  return `/uploads/qr/${filename}`;
}
