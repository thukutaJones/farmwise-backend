const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  secure: true,
  host: process.env.GMAIL_HOST,
  port: process.env.GMAIL_PORT,
  auth: {
    user: process.env.GMAIL_MAIL,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

exports.sendWelcomeEmail = async (to, name, role, password) => {
  try {
    await transporter.sendMail({
      to,
      subject: "Welcome to Yamwa",
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
          
          <div style="background-color: #16a34a; padding: 20px; color: white; text-align: center;">
            <h2 style="margin: 0; font-size: 24px;">Welcome to Yamwa</h2>
          </div>

          <div style="padding: 20px; color: #334155; font-size: 16px; line-height: 1.6;">
            <p>Hi ${name},</p>

            <p>You have been successfully added to the <strong>Yamwa</strong> platform as a <strong>${role}</strong>.</p>

            <p>Here are your login details:</p>

            <table style="width: 100%; margin-top: 15px; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Email:</td>
                <td>${to}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Password:</td>
                <td>${password}</td>
              </tr>
            </table>

            <p style="margin-top: 20px;">
              After your first login, please change your password to keep your account secure.
            </p>

            <p>Yamwa helps you stay updated with daily classes, receive notifications, and register attendance using geofencing or fingerprints. We’re excited to have you on board!</p>

            <p>Best regards,<br/>The Yamwa Team</p>
          </div>

          <div style="background-color: #f1f5f9; padding: 15px; text-align: center; font-size: 12px; color: #64748b;">
            This is an automated message. Please do not reply.
          </div>

        </div>
      `,
    });
  } catch (error) {
    console.log("Failed to send welcome email:", error);
  }
};

exports.sendRoleChangeEmail = async ({
  to,
  name,
  oldRole,
  newRole,
  changeType,
}) => {
  const subject =
    changeType === "upgrade"
      ? "Your Yamwa role has been upgraded"
      : "Your Yamwa role has been changed";

  const message =
    changeType === "upgrade"
      ? `Good news, ${name}! Your Yamwa account has been upgraded from <strong>${oldRole}</strong> to <strong>${newRole}</strong>.`
      : `Hello ${name}, your Yamwa role has been changed from <strong>${oldRole}</strong> to <strong>${newRole}</strong>.`;

  try {
    await transporter.sendMail({
      to,
      subject,
      html: `
        <div style="font-family: Arial, sans-serif; max-width:600px; margin:auto;">
          <h2 style="color:#2563eb;">Yamwa Role Update</h2>
          <p>${message}</p>
          <p>You can continue using Yamwa as usual with your new permissions.</p>
          <p>— The Yamwa Team</p>
        </div>
      `,
    });
  } catch (error) {
    console.error("Failed to send role change email:", error);
  }
};

exports.sendResetPasswordEmail = async (to, link) => {
  try {
    await transporter.sendMail({
      to,
      subject: "Reset Your Yamwa Password",
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
          
          <div style="background-color: #16a34a; padding: 20px; color: white; text-align: center;">
            <h2 style="margin: 0; font-size: 24px;">Password Reset Request</h2>
          </div>

          <div style="padding: 20px; color: #334155; font-size: 16px; line-height: 1.6;">
            <p>Hello,</p>

            <p>We received a request to reset the password for your <strong>Yamwa</strong> account.</p>

            <p style="margin: 20px 0; text-align: center;">
              <a href="${link}" style="display: inline-block; background-color: #2563eb; color: white; padding: 12px 20px; border-radius: 6px; text-decoration: none; font-weight: bold;">
                Reset Password
              </a>
            </p>

            <p>If the button above doesn’t work, copy and paste this link into your browser:</p>
            <p style="word-break: break-all; color: #2563eb;">
              ${link}
            </p>

            <p>This link will expire in <strong>1 hour</strong>. If you did not request a password reset, you can safely ignore this email.</p>

            <p>Best regards,<br/>The Yamwa Team</p>
          </div>

          <div style="background-color: #f1f5f9; padding: 15px; text-align: center; font-size: 12px; color: #64748b;">
            This is an automated message. Please do not reply.
          </div>

        </div>
      `,
    });
  } catch (error) {
    console.log("Failed to send reset password email:", error);
  }
};
