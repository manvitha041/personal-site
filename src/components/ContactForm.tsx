"use client";

import { UI } from "@/content/content";
import { CONTACT_EMAIL, type Lang } from "@/content/site";

/** Looks like the Old site's contact form but sends nothing (ADR 0001): submit opens a mail draft. */
export function ContactForm({ lang }: { lang: Lang }) {
  const f = UI[lang].form;
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `${d.get("message")}\n\n${d.get("name")}\n${d.get("email")}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`;
  }
  return (
    <div className="contact-form-wrap">
      <form onSubmit={onSubmit} aria-label={f.submit}>
        <div className="contact-form-grid">
          <div>
            <label htmlFor="cf-name">{f.name}</label>
            <input id="cf-name" name="name" type="text" maxLength={256} placeholder={f.namePh} required className="text-field" />
          </div>
          <div>
            <label htmlFor="cf-email">{f.email}</label>
            <input id="cf-email" name="email" type="email" maxLength={256} placeholder={f.emailPh} required className="text-field" />
          </div>
          <div className="full">
            <label htmlFor="cf-message">{f.message}</label>
            <textarea id="cf-message" name="message" maxLength={5000} placeholder={f.messagePh} required className="text-field cc-textarea" />
          </div>
        </div>
        <button type="submit" className="button">{f.submit}</button>
        <p className="form-note">{f.note} {f.direct} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
      </form>
    </div>
  );
}
