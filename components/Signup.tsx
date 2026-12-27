"use client";

import { useState, type FormEvent } from "react";
import { SIGNUP_CONTENT, SUBSCRIBE_URL } from "@/lib/content";

export function Signup() {
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!SUBSCRIBE_URL) {
      setNote(SIGNUP_CONTENT.messages.notLive);
      return;
    }

    setNote(SIGNUP_CONTENT.messages.sending);

    try {
      const res = await fetch(SUBSCRIBE_URL, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) {
        throw new Error("Request failed");
      }
      form.reset();
      setSent(true);
      setNote(SIGNUP_CONTENT.messages.success);
    } catch {
      setNote(SIGNUP_CONTENT.messages.error);
    }
  };

  return (
    <section id="subscribe" className={sent ? "sent" : undefined}>
      <div className="env" aria-hidden="true">
        <i className="back" />
        <i className="letter">
          <b />
        </i>
        <i className="front" />
      </div>
      <div>
        <h2>{SIGNUP_CONTENT.heading}</h2>
        <p>{SIGNUP_CONTENT.subtitle}</p>
        <form id="sub" onSubmit={handleSubmit}>
          <label htmlFor="email">{SIGNUP_CONTENT.emailLabel}</label>
          <div className="row">
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={SIGNUP_CONTENT.emailPlaceholder}
            />
            <button className="btn" type="submit">
              {SIGNUP_CONTENT.submitLabel}
            </button>
          </div>
          <p id="note" role="status">
            {note}
          </p>
        </form>
      </div>
    </section>
  );
}
