import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import { profile } from "@/constants/profile";

export const metadata: Metadata = { title: "Contact · Pankaj Suthar" };

export default function ContactPage() {
  return (
    <div className="site-page narrow-page contact-page">
      <div className="page-intro">
        <h1 className="site-title">Contact</h1>
        <p>Have a question about something I wrote? Working on something interesting? Drop me a note.</p>
      </div>
      <ContactForm />
      <dl className="contact-links">
        <div><dt>Email</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
        <div><dt>GitHub</dt><dd><a href={profile.github}>Pankaj-suthar777 <span aria-hidden="true">↗</span></a></dd></div>
        <div><dt>LinkedIn</dt><dd><a href={profile.linkedin}>Pankaj Suthar <span aria-hidden="true">↗</span></a></dd></div>
      </dl>
    </div>
  );
}
