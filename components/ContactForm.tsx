"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "service_p34was7";
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "template_xeppgbuser";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "5N2azZ-GazQ_NLMIC";

type Status = "idle" | "sending" | "sent" | "error";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  function validate(): boolean {
    const next: Errors = {};
    if (!form.name.trim()) next.name = "Add your name so Valeria knows who's writing.";
    if (!form.email.trim()) next.email = "Add an email so she can reply.";
    else if (!EMAIL_RE.test(form.email.trim())) next.email = "That address doesn't look right.";
    if (!form.message.trim()) next.message = "Add a message.";
    else if (form.message.trim().length < 10) next.message = "A little more detail helps.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function update(field: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
    if (status === "error") setStatus("idle");
  }

  async function handleSubmit() {
    if (status === "sending") return;
    if (!validate()) return;

    setStatus("sending");
    setErrorMsg("");

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          // Sent under several common names so this matches whatever
          // variable names the EmailJS template uses.
          name: form.name,
          from_name: form.name,
          email: form.email,
          from_email: form.email,
          reply_to: form.email,
          message: form.message,
          subject: `Portfolio message from ${form.name}`,
        },
        PUBLIC_KEY
      );
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err: unknown) {
      setStatus("error");
      const text =
        typeof err === "object" && err !== null && "text" in err
          ? String((err as { text: unknown }).text)
          : "";
      setErrorMsg(
        text
          ? `Couldn't send: ${text}`
          : "Couldn't send — check your connection and try again."
      );
    }
  }

  if (status === "sent") {
    return (
      <div className="max-w-[520px] mx-auto text-center py-8">
        <div className="w-12 h-12 rounded-full border-2 border-teal flex items-center justify-center mx-auto mb-5">
          <svg viewBox="0 0 24 24" fill="none" stroke="#3ED6C0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h3 className="font-display text-xl font-semibold mb-2">Message sent</h3>
        <p className="text-muted text-[15px] mb-6">
          It&apos;s in Valeria&apos;s inbox. She usually replies within a day.
        </p>
        <button onClick={() => setStatus("idle")} className="btn btn-ghost">
          Send another
        </button>
      </div>
    );
  }

  const field =
    "w-full bg-ink border border-line rounded-lg px-4 py-3 text-[15px] text-body " +
    "placeholder:text-dim transition-colors duration-200 focus:outline-none " +
    "focus:border-teal focus:ring-1 focus:ring-teal/40";

  return (
    <div className="max-w-[520px] mx-auto text-left">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="block font-mono text-[11.5px] uppercase tracking-[0.08em] text-dim mb-2">
            Name
          </label>
          <input
            id="cf-name"
            type="text"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Your name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "cf-name-err" : undefined}
            className={`${field} ${errors.name ? "border-amber" : ""}`}
          />
          {errors.name && (
            <p id="cf-name-err" className="text-amber text-[13px] mt-1.5">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="cf-email" className="block font-mono text-[11.5px] uppercase tracking-[0.08em] text-dim mb-2">
            Email
          </label>
          <input
            id="cf-email"
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="you@company.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "cf-email-err" : undefined}
            className={`${field} ${errors.email ? "border-amber" : ""}`}
          />
          {errors.email && (
            <p id="cf-email-err" className="text-amber text-[13px] mt-1.5">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="cf-message" className="block font-mono text-[11.5px] uppercase tracking-[0.08em] text-dim mb-2">
          Message
        </label>
        <textarea
          id="cf-message"
          rows={5}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder="The role, the team, what you're building."
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "cf-message-err" : undefined}
          className={`${field} resize-y min-h-[120px] ${errors.message ? "border-amber" : ""}`}
        />
        {errors.message && (
          <p id="cf-message-err" className="text-amber text-[13px] mt-1.5">{errors.message}</p>
        )}
      </div>

      {status === "error" && (
        <p role="alert" className="text-amber text-[13.5px] mt-4 border border-amber/30 rounded-lg px-4 py-3">
          {errorMsg}
        </p>
      )}

      <button
        onClick={handleSubmit}
        disabled={status === "sending"}
        className="btn btn-primary mt-5 w-full sm:w-auto justify-center disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "sending" ? (
          <>
            <svg viewBox="0 0 24 24" fill="none" className="w-[15px] h-[15px] animate-spin">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" opacity=".25" />
              <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            Sending
          </>
        ) : (
          <>
            Send message
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-[15px] h-[15px]">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </>
        )}
      </button>

      <p className="text-dim text-[13px] mt-4">
        Prefer email directly? <a href="mailto:valeria.badell28@gmail.com" className="text-teal no-underline hover:underline">valeria.badell28@gmail.com</a>
      </p>
    </div>
  );
}
