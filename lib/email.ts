import nodemailer from "nodemailer";

export interface SendContactEmailParams {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface SendEmailResult {
  success: boolean;
  error?: string;
  mocked?: boolean;
}

/**
 * Escapes characters that could be interpreted as HTML markup
 */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Sends a contact form notification email using either:
 * 1. SMTP (via nodemailer if SMTP_HOST and credentials exist)
 * 2. Resend API (via HTTPS fetch if RESEND_API_KEY exists)
 * 3. Fallback mock in development when credentials are not yet set
 */
export async function sendContactEmail(
  params: SendContactEmailParams
): Promise<SendEmailResult> {
  const { name, email, subject, message } = params;

  const rawTo = process.env.CONTACT_TO_EMAIL?.trim().replace(/^["']|["']$/g, "");
  const toEmail = rawTo || "hello@trawerse.com";
  const defaultFrom = `Trawerse Website <${
    process.env.SMTP_USER || "hello@trawerse.com"
  }>`;
  const rawFrom = process.env.CONTACT_FROM_EMAIL?.trim().replace(/^["']|["']$/g, "");
  const fromEmail = rawFrom || defaultFrom;
  const replyTo = `"${name.replace(/"/g, "")}" <${email}>`;
  const formattedSubject = `[Website Inquiry] ${subject}`;

  const plainText = [
    `New contact form submission from trawerse.com:`,
    ``,
    `Name:    ${name}`,
    `Email:   ${email}`,
    `Subject: ${subject}`,
    ``,
    `Message:`,
    `${message}`,
    ``,
    `Sent at: ${new Date().toISOString()}`,
  ].join("\n");

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  const htmlBody = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Inquiry</title>
</head>
<body style="margin: 0; padding: 24px 12px; background-color: #09090b; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #e4e4e7;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 560px; margin: 0 auto; background-color: #121214; border: 1px solid #27272a; border-radius: 12px; overflow: hidden;">
    <!-- Header -->
    <tr>
      <td style="padding: 24px 24px 16px; border-bottom: 1px solid #27272a;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td>
              <span style="font-size: 16px; font-weight: 700; color: #ffffff; letter-spacing: -0.02em;">
                Trawerse<span style="color: #10b981;">.</span>
              </span>
            </td>
            <td align="right">
              <span style="font-size: 12px; color: #10b981; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase;">New Inquiry</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Details -->
    <tr>
      <td style="padding: 20px 24px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="font-size: 14px; line-height: 1.5;">
          <tr>
            <td style="padding-bottom: 10px; color: #71717a; width: 70px; vertical-align: top;">Name</td>
            <td style="padding-bottom: 10px; color: #ffffff; font-weight: 500;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding-bottom: 10px; color: #71717a; width: 70px; vertical-align: top;">Email</td>
            <td style="padding-bottom: 10px;">
              <a href="mailto:${safeEmail}" style="color: #10b981; text-decoration: none;">${safeEmail}</a>
            </td>
          </tr>
          <tr>
            <td style="padding-bottom: 10px; color: #71717a; width: 70px; vertical-align: top;">Subject</td>
            <td style="padding-bottom: 10px; color: #ffffff;">${safeSubject}</td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Message Section -->
    <tr>
      <td style="padding: 8px 24px 20px;">
        <div style="font-size: 12px; color: #71717a; margin-bottom: 8px;">Message</div>
        <div style="background-color: #18181b; border: 1px solid #27272a; border-radius: 8px; padding: 16px; font-size: 14px; line-height: 1.6; color: #e4e4e7; word-break: break-word;">
          ${safeMessage}
        </div>
      </td>
    </tr>

    <!-- Action Button -->
    <tr>
      <td style="padding: 0 24px 24px;">
        <a href="mailto:${safeEmail}?subject=Re:%20${encodeURIComponent(subject)}" style="display: inline-block; background-color: #10b981; color: #000000; font-weight: 600; font-size: 13px; text-decoration: none; padding: 10px 22px; border-radius: 9999px;">
          Reply to ${safeName} &rarr;
        </a>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="padding: 16px 24px; border-top: 1px solid #27272a; font-size: 11px; color: #52525b;">
        Sent via trawerse.com contact form
      </td>
    </tr>
  </table>
</body>
</html>
`;

  // 1. SMTP Transport via Nodemailer
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS || process.env.SMTP_PASSWORD;

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const port = Number(process.env.SMTP_PORT) || 587;
      const isSecure =
        process.env.SMTP_SECURE === "true" ||
        process.env.SMTP_SECURE === "1" ||
        port === 465;

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure: isSecure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        replyTo,
        subject: formattedSubject,
        text: plainText,
        html: htmlBody,
      });

      return { success: true };
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      console.error("[Email Error] Nodemailer delivery failed:", errorMsg);
      return {
        success: false,
        error: "Failed to dispatch email via SMTP provider.",
      };
    }
  }

  // 2. Resend API Transport (HTTPS REST)
  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: formattedSubject,
          text: plainText,
          html: htmlBody,
        }),
      });

      if (!resendRes.ok) {
        const errorData = await resendRes.text();
        console.error(
          `[Email Error] Resend API error (${resendRes.status}):`,
          errorData
        );
        return {
          success: false,
          error: "Failed to dispatch email via Resend API.",
        };
      }

      return { success: true };
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      console.error("[Email Error] Resend fetch failed:", errorMsg);
      return {
        success: false,
        error: "Failed to dispatch email via Resend API.",
      };
    }
  }

  // 3. Fallback for Local Development & Missing Credentials
  if (process.env.NODE_ENV !== "production") {
    console.info(
      "[Contact API] [DEV MODE] No SMTP or Resend credentials configured in environment variables. Simulated email dispatch:",
      {
        from: fromEmail,
        to: toEmail,
        replyTo,
        subject: formattedSubject,
        messageSnippet: message.slice(0, 100),
      }
    );
    return { success: true, mocked: true };
  }

  // Production without configured email provider
  console.error(
    "[Contact API] No email provider configured! Please set SMTP_HOST, SMTP_USER, SMTP_PASS, or RESEND_API_KEY in your environment variables."
  );
  return {
    success: false,
    error:
      "Email delivery service is currently not configured. Please contact hello@trawerse.com directly.",
  };
}
