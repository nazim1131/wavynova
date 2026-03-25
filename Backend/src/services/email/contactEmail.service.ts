import nodemailer from "nodemailer";
import { logger } from "../../config/logger.js";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.mailtrap.io",
  port: parseInt(process.env.SMTP_PORT || "2525"),
  auth: {
    user: process.env.SMTP_USER || "user",
    pass: process.env.SMTP_PASS || "pass",
  },
});

export const contactEmailService = {
  sendContactMessage: async (name: string, email: string, message: string) => {
    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || process.env.SMTP_USER || "admin@wavynova.com";

    const html = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h2 style="color: #6366f1;">New Contact Form Message – WavyNova</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;" />
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br/>")}</p>
      </div>
    `;

    const info = await transporter.sendMail({
      from: `"WavyNova Contact" <${process.env.SMTP_FROM || "noreply@wavynova.com"}>`,
      to: receiverEmail,
      replyTo: email,
      subject: "New Contact Form Message – WavyNova",
      html,
    });

    logger.info(`Contact form email sent from ${email} (Message ID: ${info.messageId})`);
    return true;
  },
};
