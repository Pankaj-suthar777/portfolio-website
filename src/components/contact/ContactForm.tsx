"use client";

import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    setLoading(true);
    setStatus("");
    try {
      if (!service || !template || !publicKey) throw new Error("Contact form is unavailable");
      await emailjs.sendForm(service, template, form, publicKey);
      form.reset();
      setStatus("Message sent.");
    } catch {
      setStatus("Couldn’t send your message. Try again or use the email link below.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-sender">
        <label htmlFor="name">Name<input id="name" name="user_name" autoComplete="name" required /></label>
        <label htmlFor="email">Email<input type="email" id="email" name="user_email" autoComplete="email" required /></label>
      </div>
      <label htmlFor="message">Message<textarea id="message" name="message" rows={4} required /></label>
      <button type="submit" disabled={loading}>{loading ? "Sending…" : "Send message"}</button>
      {status && <p role="status">{status}</p>}
    </form>
  );
}
