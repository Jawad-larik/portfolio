"use client";
import { useState } from "react";

export default function ContactForm() {
  const [state, setState] = useState<{ ok: boolean; msg: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setBusy(true); setState(null);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (res.ok) { form.reset(); setState({ ok: true, msg: "Message sent. I’ll reply by email soon." }); }
      else setState({ ok: false, msg: json.error || "Could not send your message. Please try again or email me directly." });
    } catch {
      setState({ ok: false, msg: "Network error. Please try again or email me directly." });
    }
    setBusy(false);
  }

  const field = "w-full rounded-xl border border-line bg-card px-4 py-3 text-sm text-fg placeholder:text-mut";
  return (
    <form onSubmit={onSubmit} className="grid gap-3" noValidate>
      <label className="sr-only" htmlFor="name">Your name</label>
      <input id="name" name="name" required minLength={2} maxLength={80} placeholder="Your name" autoComplete="name" className={field} />
      <label className="sr-only" htmlFor="email">Your email</label>
      <input id="email" name="email" type="email" required maxLength={120} placeholder="Your email" autoComplete="email" className={field} />
      <label className="sr-only" htmlFor="message">Message</label>
      <textarea id="message" name="message" required minLength={10} maxLength={2000} rows={5} placeholder="How can I help?" className={field} />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
      <button disabled={busy} className={`btn btn-solid justify-center disabled:opacity-60 ${busy ? "" : "send-btn-pulse"}`}>{busy ? "Sending…" : "Send message"}</button>
      <p role="status" aria-live="polite" className={`min-h-5 text-sm ${state?.ok ? "text-green-500" : "text-red-400"}`}>{state?.msg}</p>
    </form>
  );
}
