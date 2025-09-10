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
      subject: "Welcome to Silent Shield",
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
          
          <div style="background-color: #2563eb; padding: 20px; color: white; text-align: center;">
            <h2 style="margin: 0; font-size: 24px;">Welcome to Silent Shield</h2>
          </div>

          <div style="padding: 20px; color: #334155; font-size: 16px; line-height: 1.6;">
            <p>Hi ${name},</p>

            <p>You have been successfully added to the <strong>Silent Shield</strong> system as a <strong>${role}</strong>.</p>

            <p>Below are your login credentials:</p>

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
              Please log in and change your password immediately to keep your account secure.
            </p>

            <p>Best regards,<br/>The Silent Shield Team</p>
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

exports.sendCaseAssignmentNotification = async (to) => {
  try {
    await transporter.sendMail({
      to,
      subject: "New Case Assigned - Silent Shield",
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">

          <div style="background-color: #2563eb; padding: 20px; color: white; text-align: center;">
            <h2 style="margin: 0; font-size: 24px;">Case Assignment Notification</h2>
          </div>

          <div style="padding: 20px; color: #334155; font-size: 16px; line-height: 1.6;">
            <p>Dear Stakeholder,</p>

            <p>A new case has been assigned to you on <strong>Silent Shield</strong>. Please review and take the necessary actions promptly.</p>

            <p style="margin-top: 20px;">
              You can log in to the system to view full details of the case.
            </p>

            <p>Best regards,<br/>The Silent Shield Team</p>
          </div>

          <div style="background-color: #f1f5f9; padding: 15px; text-align: center; font-size: 12px; color: #64748b;">
            This is an automated message. Please do not reply.
          </div>

        </div>
      `,
    });

    console.log(`Case assignment notification sent to ${to}`);
  } catch (error) {
    console.error(
      `Failed to send case assignment email to ${to}:`,
      error.message
    );
  }
};

exports.sendResolveRequestNotification = async (to) => {
  try {
    await transporter.sendMail({
      to,
      subject: "🚨 Case Resolve Request Pending Approval",
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
          
          <div style="background-color: #e11d48; padding: 20px; color: white; text-align: center;">
            <h2 style="margin: 0; font-size: 24px;">Resolve Request Submitted</h2>
          </div>

          <div style="padding: 20px; color: #334155; font-size: 16px; line-height: 1.6;">
            <p>Dear Super Admin,</p>

            <p>A stakeholder has submitted a request to mark a case as resolved. Please review the case and approve or decline the request.</p>

            <p style="margin-top: 20px;">You can access the admin dashboard to manage the request.</p>

            <p>Best regards,<br/>Silent Shield System</p>
          </div>

          <div style="background-color: #f1f5f9; padding: 15px; text-align: center; font-size: 12px; color: #64748b;">
            This is an automated message. Please do not reply.
          </div>

        </div>
      `,
    });
  } catch (error) {
    console.log(error);
  }
};

exports.sendResolveRequestStatus = async (to, status) => {
  try {
    const isApproved = status === "approved";
    await transporter.sendMail({
      to,
      subject: `Case Resolve Request ${
        isApproved ? "Approved ✅" : "Declined ❌"
      }`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
          
          <div style="background-color: ${
            isApproved ? "#22c55e" : "#ef4444"
          }; padding: 20px; color: white; text-align: center;">
            <h2 style="margin: 0; font-size: 24px;">Resolve Request ${
              isApproved ? "Approved" : "Declined"
            }</h2>
          </div>

          <div style="padding: 20px; color: #334155; font-size: 16px; line-height: 1.6;">
            <p>Dear Stakeholder,</p>

            <p>Your request to mark the case as resolved has been <strong>${
              isApproved ? "approved" : "declined"
            }</strong> by the Super Admin.</p>

            <p style="margin-top: 20px;">Please check the case details in your dashboard for more information.</p>

            <p>Best regards,<br/>Silent Shield System</p>
          </div>

          <div style="background-color: #f1f5f9; padding: 15px; text-align: center; font-size: 12px; color: #64748b;">
            This is an automated message. Please do not reply.
          </div>

        </div>
      `,
    });
  } catch (error) {
    console.log(error);
  }
};

exports.sendResetPasswordEmail = async (to, link) => {
  try {
    await transporter.sendMail({
      to,
      subject: "Reset Your Silent Shield Password",
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
          
          <div style="background-color: #dc2626; padding: 20px; color: white; text-align: center;">
            <h2 style="margin: 0; font-size: 24px;">Password Reset Request</h2>
          </div>

          <div style="padding: 20px; color: #334155; font-size: 16px; line-height: 1.6;">
            <p>Hello,</p>

            <p>We received a request to reset your password for your <strong>Silent Shield</strong> account.</p>

            <p style="margin: 20px 0; text-align: center;">
              <a href="${link}" style="display: inline-block; background-color: #2563eb; color: white; padding: 12px 20px; border-radius: 6px; text-decoration: none; font-weight: bold;">
                Reset Password
              </a>
            </p>

            <p>If the button above doesn’t work, copy and paste the link below into your browser:</p>
            <p style="word-break: break-all; color: #2563eb;">
              ${link}
            </p>

            <p>This link will expire in <strong>1 hour</strong>. If you didn’t request a password reset, you can safely ignore this email.</p>

            <p>Best regards,<br/>The Silent Shield Team</p>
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
