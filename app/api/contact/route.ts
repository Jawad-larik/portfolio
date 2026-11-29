import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";
// Best-effort rate limit (per server instance). For strong limits add Upstash/Vercel KV.
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60_000, MAX = 3;
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return bad("Invalid request."); }
  if (b.website) return NextResponse.json({ ok: true }); // honeypot: pretend success

  const name = String(b.name ?? "").trim(), email = String(b.email ?? "").trim(), message = String(b.message ?? "").trim();
  if (name.length < 2 || name.length > 80) return bad("Please enter your name.");
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 120) return bad("Please enter a valid email.");
  if (message.length < 10 || message.length > 2000) return bad("Message must be 10–2000 characters.");

  const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  if (recent.length >= MAX) return bad("Too many messages. Please try again later.", 429);
  hits.set(ip, [...recent, now]);

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) return bad("Contact form is not configured yet.", 500);

  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: CONTACT_FROM_EMAIL,
    to: CONTACT_TO_EMAIL,
    replyTo: email,
    subject: `Portfolio message from ${name}`.slice(0, 120),
    text: `From: ${name} <${email}>\n\n${message}`,
  });
  if (error) {
    console.error("Resend error:", error);
    const detail = process.env.NODE_ENV === "development" ? ` (${error.message})` : "";
    return bad(`Could not send your message. Please try again.${detail}`, 502);
  }
  return NextResponse.json({ ok: true });
}
