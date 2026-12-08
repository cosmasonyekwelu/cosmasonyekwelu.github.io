import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { siteConfig } from "@/data/site";
import { checkRateLimit } from "@/lib/rate-limit";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  topic: z
    .string()
    .trim()
    .min(2, "Please select or enter a topic.")
    .max(120, "Topic is too long."),
  message: z
    .string()
    .trim()
    .min(12, "Please include a bit more detail (at least 12 characters).")
    .max(3000, "Message must be 3,000 characters or fewer."),
  // Honeypot field: real humans never populate this hidden input
  companyWebsite: z.string().optional().default(""),
});

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(ip);

    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many requests from this network. Please retry in ${Math.ceil(
            rate.retryAfterSeconds / 60
          )} minute(s) or email ${siteConfig.email} directly.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted fields.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, topic, message, companyWebsite } = parsed.data;

    // Silent honeypot success for bots
    if (companyWebsite.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Dispatch received. Thank you for reaching out.",
      });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || siteConfig.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ||
      "Cosmas Portfolio <onboarding@resend.dev>";

    if (!apiKey || apiKey === "re_your_api_key_here") {
      if (process.env.NODE_ENV !== "production") {
        return NextResponse.json({
          ok: true,
          mode: "dev-preview",
          message:
            "Validated locally (RESEND_API_KEY not set in .env.local). Add your Resend key on Vercel to deliver live emails.",
        });
      }

      return NextResponse.json(
        {
          ok: false,
          error: `Email relay is not configured yet. Please email ${siteConfig.email} directly.`,
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[cosmasonyekwelu.com] ${topic} — ${name}`,
      text: `New dispatch from cosmasonyekwelu.com\n\nName: ${name}\nEmail: ${email}\nTopic: ${topic}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace; background:#090b0e; color:#f3f2ed; padding:24px; border-radius:8px;">
          <p style="color:#00e58b; font-size:12px; letter-spacing:0.12em; text-transform:uppercase; margin:0 0 16px;">COSMASONYEKWELU.COM // NEW DISPATCH</p>
          <p style="margin:0 0 8px;"><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p>
          <p style="margin:0 0 16px;"><strong>Topic:</strong> ${escapeHtml(topic)}</p>
          <div style="background:#111419; border:1px solid #232833; padding:16px; border-radius:6px; white-space:pre-wrap; line-height:1.6;">${escapeHtml(message)}</div>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error: `Unable to dispatch right now. Please email ${siteConfig.email} directly.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: `Dispatch delivered. I'll reply to ${email} shortly.`,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: `Unexpected server error. You can reach me directly at ${siteConfig.email}.`,
      },
      { status: 500 }
    );
  }
}
