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

export const emailService = {
  sendSubscriptionReminder: async (email: string, name: string, expiryDateStr: string, daysLeft: number) => {
    try {
      const subject = daysLeft === 0
        ? "Your WavyNova subscription has expired"
        : "Your WavyNova subscription expires soon";
        
      const content = daysLeft === 0
        ? `<p>Your subscription has expired today.</p>
           <p>Renew now to restore your digital card and services.</p>`
        : `<p>Your subscription will expire on <strong>${expiryDateStr}</strong> (in ${daysLeft} day${daysLeft === 1 ? '' : 's'}).</p>
           <p>Renew now to keep your digital card active and avoid losing access to premium features.</p>`;

      const html = `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #6366f1;">WavyNova Subscription Reminder</h2>
          <p>Hi ${name},</p>
          ${content}
          <a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}/dashboard/subscription" 
             style="display: inline-block; padding: 10px 20px; background-color: #6366f1; color: #fff; text-decoration: none; border-radius: 5px; font-weight: bold; margin-top: 20px;">
            Renew Subscription
          </a>
          <p style="margin-top: 30px; font-size: 12px; color: #999;">
            If you have already renewed, please ignore this email.
          </p>
        </div>
      `;
      
      const info = await transporter.sendMail({
        from: `"WavyNova" <${process.env.SMTP_FROM || 'noreply@wavynova.com'}>`,
        to: email,
        subject,
        html,
      });
      logger.info(`Subscription reminder email sent to ${email} (Message ID: ${info.messageId})`);
      return true;
    } catch (error) {
      logger.error(`Failed to send reminder email to ${email}:`, error);
      return false;
    }
  }
};
