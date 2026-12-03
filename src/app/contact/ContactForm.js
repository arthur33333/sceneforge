"use client";

import { useState } from "react";

const TOPICS = ["Support", "Billing", "Privacy request", "Copyright / content report", "Business & partnerships", "Other"];

const inputClass =
  "w-full rounded-md border border-divider bg-bg-card px-3 py-2.5 text-sm text-primary-text placeholder:text-secondary-text/60 focus:outline-none focus:ring-2 focus:ring-primary/40";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="rounded-lg border border-primary/30 bg-primary/5 p-5 text-sm text-primary-text">
        Thank you! Your message has been sent. We&rsquo;ll reply to the email address you provided as soon as possible.
      </div>
    );
  }

  return (
    <form
      name="contact"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border border-divider bg-bg-card/50 p-5"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          Don&rsquo;t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1.5 block">
          <span className="text-xs font-semibold text-primary-text">Name</span>
          <input type="text" name="name" required autoComplete="name" className={inputClass} placeholder="Your name" />
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs font-semibold text-primary-text">Email</span>
          <input type="email" name="email" required autoComplete="email" className={inputClass} placeholder="you@example.com" />
        </label>
      </div>

      <label className="space-y-1.5 block">
        <span className="text-xs font-semibold text-primary-text">Topic</span>
        <select name="topic" defaultValue="Support" className={inputClass}>
          {TOPICS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </label>

      <label className="space-y-1.5 block">
        <span className="text-xs font-semibold text-primary-text">Message</span>
        <textarea name="message" required rows={6} className={inputClass} placeholder="How can we help?" />
      </label>

      {status === "error" && (
        <p role="alert" className="text-xs text-red-500">
          Sorry, your message could not be sent. Please try again in a moment.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-primary px-6 py-2.5 text-xs font-bold text-white shadow-md transition-all hover:bg-primary-hover disabled:opacity-60 cursor-pointer"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
