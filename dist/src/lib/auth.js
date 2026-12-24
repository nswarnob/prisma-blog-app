import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import nodemailer from "nodemailer";
const appUrl = process.env.APP_URL;
const smtpUser = process.env.SMTP_USER;
const smtpPassword = process.env.SMTP_PASSWORD;
if (!appUrl) {
    throw new Error("APP_URL is required");
}
if (!smtpUser || !smtpPassword) {
    throw new Error("SMTP_USER and SMTP_PASSWORD are required");
}
const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
    auth: {
        user: smtpUser,
        pass: smtpPassword,
    },
});
export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql", // or "mysql", "sqlite", ...etc
    }),
    trustedOrigins: [appUrl],
    user: {
        additionalFields: {
            firstName: {
                type: "string",
                required: true,
            },
            lastName: {
                type: "string",
                required: true,
            },
            role: {
                type: "string",
                enum: ["user", "admin"],
                default: "user",
            },
            phoneNumber: {
                type: "string",
                required: false,
            },
            status: {
                type: "string",
                enum: ["active", "inactive", "banned"],
                default: "active",
            },
        },
    },
    emailAndPassword: {
        enabled: true,
        autoSignIn: false,
        requireEmailVerification: true,
    },
    emailVerification: {
        sendOnSignUp: true,
        sendVerificationEmail: async ({ user, url }) => {
            const info = await transporter.sendMail({
                from: `"Prisma Blog" <${smtpUser}>`,
                to: user.email,
                subject: "Please verify your email",
                text: `Verify your email address: ${url}`,
                html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Verify Your Email</title>
</head>

<body style="margin:0; padding:0; background:#f4f6fb; font-family:Arial, Helvetica, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 15px;">
    <tr>
      <td align="center">

        <table width="100%" cellpadding="0" cellspacing="0"
          style="max-width:520px; background:#ffffff; border-radius:12px; overflow:hidden;">

          <!-- Header -->
          <tr>
            <td align="center"
              style="background:linear-gradient(135deg,#6366f1,#8b5cf6); padding:35px 20px;">
              <h1 style="color:#ffffff; margin:0; font-size:26px;">
                MyApp
              </h1>
              <p style="color:#e0e7ff; margin:10px 0 0; font-size:14px;">
                Welcome to our community!
              </p>
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td style="padding:35px 30px; text-align:center;">

              <h2 style="color:#1f2937; font-size:23px; margin:0 0 15px;">
                Verify Your Email Address
              </h2>

              <p style="color:#6b7280; font-size:15px; line-height:1.7; margin:0 0 25px;">
                Thanks for signing up! Please verify your email address
                to activate your account and get started.
              </p>

              <!-- Verify Button -->
              <a href="${url}"
                style="display:inline-block; background:#4f46e5; color:#ffffff;
                text-decoration:none; padding:14px 35px; border-radius:7px;
                font-size:15px; font-weight:bold;">
                Verify Email Address
              </a>

              <p style="color:#9ca3af; font-size:13px; line-height:1.6; margin-top:25px;">
                This verification link will expire soon. Please do not share it.
              </p>

              <p style="color:#9ca3af; font-size:13px; line-height:1.6;">
                If you didn't create an account, you can safely ignore this email.
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center"
              style="background:#f9fafb; padding:20px; border-top:1px solid #eeeeee;">

              <p style="color:#6b7280; font-size:12px; margin:0;">
                © 2026 MyApp. All rights reserved.
              </p>

              <p style="color:#9ca3af; font-size:11px; margin:8px 0 0;">
                This is an automated email. Please do not reply.
              </p>

            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>
`, // HTML body
            });
            console.log("Verification email sent: %s", info.messageId);
        },
    },
});
//# sourceMappingURL=auth.js.map