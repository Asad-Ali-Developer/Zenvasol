import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  BUDGET_BAND_OPTIONS,
  contactFormSchema,
  SERVICE_TYPE_OPTIONS,
  TIMELINE_OPTIONS,
} from "@/lib/validations/contact";

// Simple sliding-window in-memory rate limiter (5 inquiries per 10 mins per IP)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many submissions from this network. Please wait a few minutes or email hello@zenvasol.com.",
      },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Honeypot silent drop before strict validation if bot populated `website`
  if (
    typeof rawBody === "object" &&
    rawBody !== null &&
    "website" in rawBody &&
    typeof (rawBody as { website?: unknown }).website === "string" &&
    (rawBody as { website: string }).website.trim().length > 0
  ) {
    return NextResponse.json({
      ok: true,
      referenceId: "ZNV-ACK",
    });
  }

  const parsed = contactFormSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        ok: false,
        error: firstIssue?.message || "Please verify all required fields.",
      },
      { status: 400 }
    );
  }

  const payload = parsed.data;
  const referenceId = `ZNV-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

  const serviceLabel =
    SERVICE_TYPE_OPTIONS.find((o) => o.value === payload.serviceType)?.label ??
    payload.serviceType;
  const budgetLabel =
    BUDGET_BAND_OPTIONS.find((o) => o.value === payload.budgetBand)?.label ??
    payload.budgetBand;
  const timelineLabel =
    TIMELINE_OPTIONS.find((o) => o.value === payload.timeline)?.label ??
    payload.timeline;

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "hello@zenvasol.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Zenvasol Intake <studio@zenvasol.com>";

  if (resendApiKey) {
    try {
      const resend = new Resend(resendApiKey);
      const { error } = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: payload.email,
        subject: `[${referenceId}] New ${serviceLabel} Inquiry — ${payload.company}`,
        text: [
          `Reference: ${referenceId}`,
          `Name: ${payload.name}`,
          `Email: ${payload.email}`,
          `Company: ${payload.company}`,
          `Solution Track: ${serviceLabel}`,
          `Budget Band: ${budgetLabel}`,
          `Target Timeline: ${timelineLabel}`,
          "",
          "Project Brief:",
          payload.brief,
        ].join("\n"),
      });

      if (error) {
        console.error("[Zenvasol Contact] Resend error:", error);
        return NextResponse.json(
          {
            ok: false,
            error: "Email delivery service encountered an error. Please retry.",
          },
          { status: 502 }
        );
      }
    } catch (err) {
      console.error("[Zenvasol Contact] Unexpected Resend failure:", err);
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to dispatch inquiry right now. Please try again.",
        },
        { status: 502 }
      );
    }
  } else {
    // Clean local-development fallback when RESEND_API_KEY is not configured
    console.info("[Zenvasol Contact Preview]", {
      referenceId,
      name: payload.name,
      email: payload.email,
      company: payload.company,
      serviceLabel,
      budgetLabel,
      timelineLabel,
    });
  }

  return NextResponse.json({
    ok: true,
    referenceId,
    mode: resendApiKey ? "dispatched" : "preview",
  });
}

