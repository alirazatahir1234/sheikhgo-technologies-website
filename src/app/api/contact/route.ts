import { NextRequest, NextResponse } from "next/server";

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

function sanitizeText(input: unknown, maxLength: number): string {
  if (typeof input !== "string") return "";
  return input.replace(/[<>]/g, "").trim().slice(0, maxLength);
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    const now = Date.now();
    const record = rateLimitMap.get(ip);
    if (record && now < record.resetAt) {
      if (record.count >= RATE_LIMIT_MAX) {
        return NextResponse.json(
          { error: "Too many submissions recently. Please wait a few minutes or message us on WhatsApp." },
          { status: 429 }
        );
      }
      record.count += 1;
    } else {
      rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    }

    const body = await request.json();

    // Honeypot check
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Thank you. Your inquiry has been received.",
      });
    }

    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 160);
    const company = sanitizeText(body.company, 140);
    const phone = sanitizeText(body.phone, 50);
    const interest = sanitizeText(body.interest, 120);
    const engagementModel = sanitizeText(body.engagementModel, 120);
    const message = sanitizeText(body.message, 4000);

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: "Please provide a valid full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
    }

    if (message.length < 15) {
      return NextResponse.json(
        { error: "Please provide at least 15 characters describing your project scope." },
        { status: 400 }
      );
    }

    const payload = {
      fullName,
      email,
      company: company || "Not specified",
      phone: phone || "Not specified",
      interest: interest || "General Inquiry",
      engagementModel: engagementModel || "Not specified",
      message,
      submittedAt: new Date().toISOString(),
      source: "sheikhgo.com",
    };

    const resendApiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL || "info@sheikhgo.com";
    const fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `SheikhGo Technologies <${fromEmail}>`,
          to: [recipientEmail],
          reply_to: email,
          subject: `[SheikhGo Inquiry] ${interest} — ${fullName}`,
          text: [
            `New Website Inquiry — SheikhGo Technologies`,
            `-------------------------------------------`,
            `Name: ${payload.fullName}`,
            `Email: ${payload.email}`,
            `Organization: ${payload.company}`,
            `Phone / WhatsApp: ${payload.phone}`,
            `Solution Area: ${payload.interest}`,
            `Collaboration Model: ${payload.engagementModel}`,
            `Submitted At: ${payload.submittedAt}`,
            ``,
            `Project Brief:`,
            payload.message,
          ].join("\n"),
        }),
      });

      if (!resendRes.ok) {
        console.error("Resend error:", await resendRes.text());
        return NextResponse.json(
          { error: "Email dispatch failed. Please contact info@sheikhgo.com or WhatsApp directly." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Thank you. Your inquiry has been dispatched to our architecture desk at info@sheikhgo.com.",
      });
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!hookRes.ok) {
        return NextResponse.json(
          { error: "Unable to forward inquiry to CRM webhook. Please reach us on WhatsApp." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Thank you. Your brief has been logged with our consulting desk.",
      });
    }

    console.info("[SheikhGo Contact Placeholder - Set RESEND_API_KEY or CONTACT_WEBHOOK_URL]", payload);
    return NextResponse.json({
      ok: true,
      message:
        "Thank you! Your inquiry has been validated and recorded. For immediate priority response, you can also connect with our team on WhatsApp.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please review your entries and try again." },
      { status: 400 }
    );
  }
}
