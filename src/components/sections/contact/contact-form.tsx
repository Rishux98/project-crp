"use client";

import { Send } from "lucide-react";

import { siteConfig } from "@/config/site";
import { contactSubjects } from "@/data/contact";

// 16px text below desktop: iPhones zoom the page in on smaller form fields.
const fieldClass =
  "focus:border-brand-light focus:ring-brand-light/40 w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-base text-white lg:text-sm placeholder:text-white/50 outline-none transition focus:ring-2";

// There is no backend: submitting opens the visitor's email app with the
// message filled in, addressed to the conference email.
export function ContactForm() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "").trim();

    const body = `${message}\n\n— ${name}`;
    const params = new URLSearchParams({
      subject: `[${siteConfig.shortName} ${siteConfig.year}] ${subject}`,
      body,
    });
    // URLSearchParams encodes spaces as "+", which mail apps show literally.
    window.location.href = `mailto:${siteConfig.contact.email}?${params
      .toString()
      .replace(/\+/g, "%20")}`;
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div>
        <label htmlFor="contact-name" className="text-sm text-white/80">
          Your name
        </label>
        <input
          id="contact-name"
          name="name"
          required
          autoComplete="name"
          placeholder="Full name"
          className={`${fieldClass} mt-1.5`}
        />
      </div>
      <div>
        <label htmlFor="contact-subject" className="text-sm text-white/80">
          Subject
        </label>
        <select
          id="contact-subject"
          name="subject"
          className={`${fieldClass} mt-1.5 [&>option]:text-gray-900`}
        >
          {contactSubjects.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="contact-message" className="text-sm text-white/80">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder="How can we help?"
          className={`${fieldClass} mt-1.5 resize-y`}
        />
      </div>
      <button
        type="submit"
        className="bg-brand-light text-rock hover:bg-brand-soft group inline-flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 font-semibold shadow-md transition-colors"
      >
        Send Message
        <Send className="size-4 transition-transform group-hover:translate-x-0.5" />
      </button>
      <p className="text-center text-xs text-white/60">
        Opens your email app with the message ready to send.
      </p>
    </form>
  );
}
