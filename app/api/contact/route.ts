import { NextRequest, NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/email";

// Simple in-memory rate limiting map: ip -> Array of submission timestamps
const ipRequests = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

// Periodically clean up rate limit map
setInterval(() => {
  const now = Date.now();
  for (const [ip, timestamps] of ipRequests.entries()) {
    const valid = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
    if (valid.length === 0) {
      ipRequests.delete(ip);
    } else {
      ipRequests.set(ip, valid);
    }
  }
}, 5 * 60 * 1000);

// Basic RFC 5322 compliant regex for standard email validation
const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

function sanitizeHeader(val: string): string {
  // Prevent CRLF injection in email headers
  return val.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: NextRequest) {
  try {
    // 1. Rate Limiting Check
    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp =
      forwardedFor?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown-client";

    const now = Date.now();
    const timestamps = ipRequests.get(clientIp) || [];
    const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

    if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many inquiries sent. Please wait a few minutes before trying again.",
        },
        { status: 429 }
      );
    }

    // 2. Parse JSON Body Safely
    let body: any;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid JSON payload in request." },
        { status: 400 }
      );
    }

    const {
      name,
      email,
      subject,
      message,
      _gotcha,
      honeypot,
      company_website,
    } = body || {};

    // 3. Honeypot Anti-Spam: If filled by automated bot, silently return success
    if (_gotcha || honeypot || company_website) {
      return NextResponse.json(
        {
          success: true,
          message: "Thank you! Your message has been sent successfully.",
        },
        { status: 200 }
      );
    }

    // 4. Server-Side Validation
    if (typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        {
          success: false,
          error: "Please enter your full name (at least 2 characters).",
        },
        { status: 400 }
      );
    }
    if (name.trim().length > 100) {
      return NextResponse.json(
        { success: false, error: "Name must be under 100 characters." },
        { status: 400 }
      );
    }

    if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
      return NextResponse.json(
        {
          success: false,
          error: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }
    if (email.trim().length > 254) {
      return NextResponse.json(
        { success: false, error: "Email address is too long." },
        { status: 400 }
      );
    }

    if (typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json(
        {
          success: false,
          error: "Please enter a message of at least 10 characters.",
        },
        { status: 400 }
      );
    }
    if (message.trim().length > 5000) {
      return NextResponse.json(
        { success: false, error: "Message must be under 5,000 characters." },
        { status: 400 }
      );
    }

    const sanitizedSubject = sanitizeHeader(
      typeof subject === "string" && subject.trim().length > 0
        ? subject.slice(0, 200)
        : "New Project Inquiry"
    );
    const sanitizedName = sanitizeHeader(name);
    const sanitizedEmail = sanitizeHeader(email);
    const sanitizedMessage = message.trim();

    // 5. Send Email via Secure Transport
    const emailResult = await sendContactEmail({
      name: sanitizedName,
      email: sanitizedEmail,
      subject: sanitizedSubject,
      message: sanitizedMessage,
    });

    if (!emailResult.success) {
      return NextResponse.json(
        {
          success: false,
          error:
            emailResult.error ||
            "Unable to send message right now. Please email us directly at hello@trawerse.com.",
        },
        { status: 503 }
      );
    }

    // 6. Record rate limiting timestamp on success
    recent.push(now);
    ipRequests.set(clientIp, recent);

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Your inquiry has been sent successfully. We will respond within 24 hours.",
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const errorMsg = error instanceof Error ? error.message : "Unknown error";
    console.error("[Contact API] Unexpected error:", errorMsg);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred. Please try again or reach out to hello@trawerse.com.",
      },
      { status: 500 }
    );
  }
}
