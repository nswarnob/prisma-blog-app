import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql", // or "mysql", "sqlite", ...etc
  }),
  trustedOrigins: [process.env.APP_URL!],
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
    
    sendVerificationEmail: async ({ user, url, token }, request) => {
      try {
        const verificationLink = `${process.env.APP_URL}/verify-email?token=${token}`;
        const info = await transporter.sendMail({
          from: '"Prisma Blog" <team@example.com>', // sender address
          to: "alice@example.com, bob@example.com", // list of recipients
          subject: "Please Verify Your Email", // subject line
          text: "Hello world?", // plain text body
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

              <!-- OTP -->
              <div style="background:#f3f4f6; padding:18px; border-radius:8px; margin-bottom:25px;">
                <p style="color:#6b7280; font-size:13px; margin:0 0 10px;">
                  Your verification code
                </p>
                <h1 style="color:#4f46e5; font-size:32px; letter-spacing:8px; margin:0;">
                  {{OTP_CODE}}
                </h1>
              </div>

              <!-- Verify Button -->
              <a href=`${verificationLink}`
                style="display:inline-block; background:#4f46e5; color:#ffffff;
                text-decoration:none; padding:14px 35px; border-radius:7px;
                font-size:15px; font-weight:bold;">
                Verify Email Address
              </a>

              <p style="color:#9ca3af; font-size:13px; line-height:1.6; margin-top:25px;">
                This verification code will expire in 10 minutes.
                Please do not share it with anyone.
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

        console.log("Message sent: %s", info.messageId);
        // Preview URL is only available when using an Ethereal test account
        console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
      } catch (err) {
        console.error("Error while sending mail:", err);
      }
    },
  },
});
