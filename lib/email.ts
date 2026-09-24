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
 * 1. SMTP (via nodemailer if SMTP_H OST and credentials exist)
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
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #0c0d0e; color: #f3f4f6; margin: 0; padding: 24px; }
    .card { background-color: #16181a; border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; max-width: 600px; margin: 0 auto; padding: 32px; box-shadow: 0 10px 30px rgba(0,0,0,0.5); }
    .header { border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 20px; margin-bottom: 24px; }
    .badge { display: inline-block; background-color: rgba(16, 185, 129, 0.15); color: #10b981; font-weight: 600; font-size: 12px; padding: 4px 10px; border-radius: 9999px; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 12px; }
    h1 { font-size: 20px; margin: 0; color: #ffffff; font-weight: 600; }
    .meta-row { display: flex; margin-bottom: 12px; font-size: 14px; }
    .meta-label { color: #9ca3af; width: 80px; flex-shrink: 0; }
    .meta-value { color: #ffffff; font-weight: 500; }
    .message-box { background-color: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 12px; padding: 20px; margin-top: 20px; font-size: 15px; line-height: 1.6; color: #e5e7eb; }
    .footer { margin-top: 28px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.06); font-size: 12px; color: #6b7280; text-align: center; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div class="badge">New Contact Message</div>
      <h1>Project Inquiry via Trawerse</h1>
    </div>
    <div class="meta-row">
      <span class="meta-label">From:</span>
      <span class="meta-value">${safeName} &lt;<a href="mailto:${safeEmail}" style="color: #10b981; text-decoration: none;">${safeEmail}</a>&gt;</span>
    </div>
    <div class="meta-row">
      <span class="meta-label">Subject:</span>
      <span class="meta-value">${safeSubject}</span>
    </div>
    <div class="message-box">
      ${safeMessage}
    </div>
    <div class="footer">
      Sent via trawerse.com contact form on ${new Date().toUTCString()}
    </div>
  </div>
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
