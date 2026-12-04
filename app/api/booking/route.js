import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { google } from "googleapis";
import { SERVICE_OPTIONS } from "../../booking-options";
import { clinicNow, visitTimes } from "../../booking-utils";
import { createAdminEmail, createCustomerEmail } from "../../booking-email";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 8192;
const RATE_LIMIT_REQUESTS = 5;
const RATE_LIMIT_WINDOW = "1 h";
const IDEMPOTENCY_TTL_SECONDS = 86400;
const SHEET_HEADERS = [
  "Request ID",
  "Submitted at (UTC)",
  "Name",
  "Phone",
  "Email",
  "Service",
  "Preferred date",
  "Preferred time",
  "Additional note",
  "Status",
];

let redisClient;
let rateLimiter;

function getRedis() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error("Missing Upstash Redis configuration");

  if (!redisClient) redisClient = new Redis({ url, token });
  if (!rateLimiter) {
    rateLimiter = new Ratelimit({
      redis: redisClient,
      limiter: Ratelimit.slidingWindow(RATE_LIMIT_REQUESTS, RATE_LIMIT_WINDOW),
      prefix: "booking:rate-limit",
    });
  }
  return { redis: redisClient, limiter: rateLimiter };
}

function hasRequiredConfiguration() {
  const allConfigured = [
    "RESEND_API_KEY",
    "RESEND_FROM_EMAIL",
    "BOOKING_ADMIN_EMAIL",
    "GOOGLE_SHEETS_SPREADSHEET_ID",
    "GOOGLE_SERVICE_ACCOUNT_EMAIL",
    "GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY",
    "UPSTASH_REDIS_REST_URL",
    "UPSTASH_REDIS_REST_TOKEN",
    "RATE_LIMIT_HASH_SECRET",
  ].every((name) => Boolean(process.env[name]));
  return (
    allConfigured &&
    process.env.RATE_LIMIT_HASH_SECRET.length >= 32
  );
}

function jsonError(message, status, headers = {}) {
  return Response.json({ error: message }, { status, headers });
}

function requestIsSameOrigin(request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

async function readJsonBody(request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_BODY_BYTES) throw new Error("body-too-large");
  if (!request.body) throw new Error("invalid-body");

  const reader = request.body.getReader();
  const chunks = [];
  let totalBytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    totalBytes += value.byteLength;
    if (totalBytes > MAX_BODY_BYTES) {
      await reader.cancel();
      throw new Error("body-too-large");
    }
    chunks.push(value);
  }

  try {
    const bytes = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    throw new Error("invalid-body");
  }
}

function cleanText(value, maxLength) {
  if (typeof value !== "string") return null;
  const normalized = value.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  if (!normalized || normalized.length > maxLength) return null;
  return normalized;
}

function validateBooking(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload))
    return null;

  const submissionId =
    typeof payload.submissionId === "string" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      payload.submissionId,
    )
      ? payload.submissionId
      : null;
  const name = cleanText(payload.name, 120);
  const phone = cleanText(payload.phone, 30);
  const email = cleanText(payload.email, 254);
  const visit = cleanText(payload.visit, 80);
  const date = cleanText(payload.date, 10);
  const time = cleanText(payload.time, 8);
  const notes =
    payload.notes === ""
      ? ""
      : typeof payload.notes === "string"
        ? payload.notes.replace(/[\u0000-\u001f\u007f]/g, " ").trim()
        : null;
  const [year, month] = clinicNow()
    .date.split("-")
    .map(Number);
  const latestBookableMonth = new Date(
    Date.UTC(year, month - 1 + 6, 1),
  )
    .toISOString()
    .slice(0, 7);

  if (
    !submissionId ||
    !name ||
    !phone ||
    !/^[+()\d.\-\s]{7,30}$/.test(phone) ||
    !email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !visit ||
    !SERVICE_OPTIONS.includes(visit) ||
    !date ||
    date.slice(0, 7) > latestBookableMonth ||
    !time ||
    !visitTimes(date).includes(time) ||
    notes === null ||
    notes.length > 160
  ) {
    return null;
  }

  const readableDate = new Intl.DateTimeFormat("en-CA", {
    weekday: "short",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));

  return {
    submissionId,
    name,
    phone,
    email,
    visit,
    date,
    time,
    readableDate,
    notes,
  };
}

function getClientIp(request) {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp && isIP(realIp)) return realIp;

  const forwardedIp = request.headers
    .get("x-forwarded-for")
    ?.split(",")[0]
    ?.trim();
  if (forwardedIp && isIP(forwardedIp)) return forwardedIp;

  return "unknown";
}

function createSheetsClient() {
  const privateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.replace(
    /\\n/g,
    "\n",
  );
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      private_key: privateKey,
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  return google.sheets({ version: "v4", auth });
}

function sheetRange(range) {
  const sheetName = (process.env.BOOKING_SHEET_NAME || "Bookings").replace(
    /'/g,
    "''",
  );
  return `'${sheetName}'!${range}`;
}

async function appendBookingToSheet(booking) {
  const sheets = createSheetsClient();
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
  const headersRange = sheetRange("A1:J1");
  const existingHeaders = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: headersRange,
  });
  if (!existingHeaders.data.values?.length) {
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: headersRange,
      valueInputOption: "RAW",
      requestBody: { values: [SHEET_HEADERS] },
    });
  }

  const ids = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: sheetRange("A2:A"),
  });
  if (ids.data.values?.some(([id]) => id === booking.submissionId)) return;

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: sheetRange("A:J"),
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [
        [
          booking.submissionId,
          booking.submittedAt,
          booking.name,
          booking.phone,
          booking.email,
          booking.visit,
          booking.date,
          booking.time,
          booking.notes,
          "Request — not confirmed",
        ],
      ],
    },
  });
}

async function sendResendEmail({ to, replyTo, subject, html, text, idempotencyKey }) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
      "Idempotency-Key": idempotencyKey,
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM_EMAIL,
      to: [to],
      reply_to: replyTo,
      subject,
      html,
      text,
    }),
  });
  if (!response.ok) throw new Error(`Resend request failed (${response.status})`);
}

export async function POST(request) {
  if (!requestIsSameOrigin(request))
    return jsonError("This request could not be verified.", 403);
  if (!request.headers.get("content-type")?.includes("application/json"))
    return jsonError("Expected a JSON form submission.", 415);

  let payload;
  try {
    payload = await readJsonBody(request);
  } catch (error) {
    return jsonError(
      error.message === "body-too-large"
        ? "The submitted form is too large."
        : "The submitted form could not be read.",
      error.message === "body-too-large" ? 413 : 400,
    );
  }

  if (typeof payload?.website === "string" && payload.website.trim()) {
    return Response.json({ ok: true }, { status: 202 });
  }

  const booking = validateBooking(payload);
  if (!booking) return jsonError("Please check your details and try again.", 400);
  if (!hasRequiredConfiguration()) {
    console.error("Booking integrations are not fully configured.");
    return jsonError(
      "Online requests are temporarily unavailable. Please call 519-673-0279.",
      503,
    );
  }

  let redis;
  let limiter;
  try {
    ({ redis, limiter } = getRedis());
  } catch (error) {
    console.error("Booking rate limit configuration error:", error.message);
    return jsonError(
      "Online requests are temporarily unavailable. Please call 519-673-0279.",
      503,
    );
  }

  const idempotencyKey = `booking:submission:${booking.submissionId}`;
  try {
    const previous = await redis.get(idempotencyKey);
    if (previous === "complete") return Response.json({ ok: true });
    if (previous === "processing") {
      return jsonError(
        "Your request is still processing. Please wait a moment and try again.",
        409,
      );
    }
  } catch (error) {
    console.error("Booking idempotency check failed:", error.message);
    return jsonError(
      "Online requests are temporarily unavailable. Please call 519-673-0279.",
      503,
    );
  }

  const clientIp = getClientIp(request);
  const hashedIp = createHmac(
    "sha256",
    process.env.RATE_LIMIT_HASH_SECRET,
  )
    .update(clientIp)
    .digest("hex");
  try {
    const limit = await limiter.limit(hashedIp);
    if (!limit.success) {
      return jsonError(
        "Too many requests. Please wait before submitting again, or call 519-673-0279.",
        429,
        { "Retry-After": String(Math.max(1, Math.ceil((limit.reset - Date.now()) / 1000))) },
      );
    }
  } catch (error) {
    console.error("Booking rate limit check failed:", error.message);
    return jsonError(
      "Online requests are temporarily unavailable. Please call 519-673-0279.",
      503,
    );
  }

  try {
    const lock = await redis.set(idempotencyKey, "processing", {
      ex: 600,
      nx: true,
    });
    if (!lock) {
      return jsonError(
        "Your request is still processing. Please wait a moment and try again.",
        409,
      );
    }

    booking.submittedAt = new Date().toISOString();
    const siteUrl =
      process.env.SITE_URL || "https://www.talbotfamilydental.ca";
    const adminEmail = createAdminEmail(booking, siteUrl);
    const customerEmail = createCustomerEmail(booking, siteUrl);
    const emailResults = await Promise.allSettled([
      sendResendEmail({
        to: process.env.BOOKING_ADMIN_EMAIL,
        replyTo: booking.email,
        ...adminEmail,
        idempotencyKey: `${booking.submissionId}:admin`,
      }),
      sendResendEmail({
        to: booking.email,
        replyTo: process.env.BOOKING_ADMIN_EMAIL,
        ...customerEmail,
        idempotencyKey: `${booking.submissionId}:customer`,
      }),
    ]);
    const emailFailures = emailResults.filter(
      (result) => result.status === "rejected",
    );
    if (emailFailures.length) {
      for (const [index, result] of emailResults.entries()) {
        if (result.status === "rejected") {
          console.error(
            index === 0 ? "Booking admin email failed:" : "Booking confirmation email failed:",
            result.reason instanceof Error ? result.reason.message : "Unknown email error",
          );
        }
      }
      throw new Error("One or more booking emails could not be delivered.");
    }

    await appendBookingToSheet(booking);
    await redis.set(idempotencyKey, "complete", {
      ex: IDEMPOTENCY_TTL_SECONDS,
    });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Booking submission delivery failed:", error.message);
    try {
      await redis.del(idempotencyKey);
    } catch (cleanupError) {
      console.error("Booking submission lock cleanup failed:", cleanupError.message);
    }
    return jsonError(
      "We couldn't send your request right now. Please try again or call 519-673-0279.",
      503,
    );
  }
}
