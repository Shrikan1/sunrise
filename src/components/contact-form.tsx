"use client";

import { FormEvent, useState } from "react";
import { contact, services } from "@/data/site-content";
import { Eyebrow } from "@/components/ui/eyebrow";
import { OptikButton } from "@/components/ui/optik-button";

export function ContactForm() {
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus({ type: "idle", message: "Sending your enquiry…" });

    const form = event.currentTarget;
    const data = new URLSearchParams(new FormData(form) as never);

    try {
      const response = await fetch(contact.formEndpoint, {
        method: "POST",
        body: data,
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus({
        type: "success",
        message: "Thank you — your enquiry has been sent. Our engineering team will reach out shortly.",
      });
      form.reset();
    } catch {
      setStatus({
        type: "error",
        message: `We couldn't submit the form right now. Please call ${contact.phoneDisplay} or email ${contact.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="w-full max-w-[660px] rounded-[12px] bg-surface p-7 sm:p-10 md:p-12">
      <Eyebrow>Contact Form</Eyebrow>
      <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold uppercase leading-[1.08] text-ink">
        Send Us a Message
      </h2>
      <p className="mt-3 font-body text-[15px] leading-relaxed text-ink-body">
        Share your project scope, facility load, or maintenance requirement. Our
        engineers respond promptly.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-display text-[12px] font-medium uppercase tracking-[0.04em] text-ink-heading"
            >
              Full name *
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Your name"
              className="optik-input"
            />
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="block font-display text-[12px] font-medium uppercase tracking-[0.04em] text-ink-heading"
            >
              Phone number *
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              placeholder="+91 98765 43210"
              className="optik-input"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-email"
              className="block font-display text-[12px] font-medium uppercase tracking-[0.04em] text-ink-heading"
            >
              Email address *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="name@company.com"
              className="optik-input"
            />
          </div>

          <div>
            <label
              htmlFor="contact-service"
              className="block font-display text-[12px] font-medium uppercase tracking-[0.04em] text-ink-heading"
            >
              Service required
            </label>
            <select
              id="contact-service"
              name="service"
              defaultValue=""
              className="optik-input bg-transparent"
            >
              <option value="" disabled>
                Select a capability
              </option>
              {services.map((service) => (
                <option key={service.slug} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block font-display text-[12px] font-medium uppercase tracking-[0.04em] text-ink-heading"
          >
            Your message *
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            placeholder="Tell us about your electrical or energy project…"
            className="optik-input resize-y"
          />
        </div>

        <div className="pt-2">
          <OptikButton type="submit" disabled={submitting} className="w-full sm:w-auto">
            {submitting ? "Sending…" : "Submit Enquiry"}
          </OptikButton>
        </div>

        {status.message && (
          <p
            role="status"
            aria-live="polite"
            className={`font-body text-[14px] leading-relaxed ${
              status.type === "error"
                ? "text-red-700"
                : status.type === "success"
                  ? "text-emerald-800"
                  : "text-ink-body"
            }`}
          >
            {status.message}
          </p>
        )}
      </form>
    </div>
  );
}
