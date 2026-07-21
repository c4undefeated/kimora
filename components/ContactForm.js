"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="bg-sage-light rounded-2xl p-10 text-center">
        <h3 className="font-display text-2xl text-charcoal mb-2">
          Message Sent
        </h3>
        <p className="text-charcoal-soft text-sm">
          Thank you for reaching out! This is a demo form — no message was
          actually sent, but on a live site our team would reply within
          1-2 business days.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm uppercase tracking-[0.12em] text-clay hover:text-clay-dark"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs uppercase tracking-[0.1em] text-charcoal-soft mb-2">
            Name
          </label>
          <input
            type="text"
            required
            placeholder="Jane Doe"
            className="w-full rounded-xl border border-charcoal/15 bg-cream px-4 py-3 text-sm outline-none focus:border-clay placeholder:text-charcoal-soft/50"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-[0.1em] text-charcoal-soft mb-2">
            Email
          </label>
          <input
            type="email"
            required
            placeholder="you@example.com"
            className="w-full rounded-xl border border-charcoal/15 bg-cream px-4 py-3 text-sm outline-none focus:border-clay placeholder:text-charcoal-soft/50"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs uppercase tracking-[0.1em] text-charcoal-soft mb-2">
          Subject
        </label>
        <input
          type="text"
          placeholder="Order inquiry, wholesale, press..."
          className="w-full rounded-xl border border-charcoal/15 bg-cream px-4 py-3 text-sm outline-none focus:border-clay placeholder:text-charcoal-soft/50"
        />
      </div>
      <div>
        <label className="block text-xs uppercase tracking-[0.1em] text-charcoal-soft mb-2">
          Message
        </label>
        <textarea
          required
          rows={5}
          placeholder="Tell us how we can help..."
          className="w-full rounded-xl border border-charcoal/15 bg-cream px-4 py-3 text-sm outline-none focus:border-clay placeholder:text-charcoal-soft/50 resize-none"
        />
      </div>
      <button
        type="submit"
        className="bg-clay text-cream px-8 py-3.5 rounded-full text-sm uppercase tracking-[0.12em] hover:bg-clay-dark transition-colors"
      >
        Send Message
      </button>
      <p className="text-[11px] text-charcoal-soft/70">
        This is a placeholder form for demo purposes — no data is collected
        or sent.
      </p>
    </form>
  );
}
