"use client";

import { useState } from "react";
import CopyEmailButton from "./CopyEmailButton";

export default function ContactSection({ contact, location }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3500);
  }

  return (
    <div className="contact-grid">
      <div className="contact-info glass-card">
        <span className="contact-kicker">Direct Channels</span>
        <h3 className="contact-heading">Let&apos;s build something great</h3>
        <p className="contact-note">{contact.note}</p>

        <div className="contact-detail-list">
          <div className="contact-detail-item">
            <span className="detail-label">Email</span>
            <a href={`mailto:${contact.email}`} className="detail-value">
              {contact.email}
            </a>
          </div>
          <div className="contact-detail-item">
            <span className="detail-label">Location</span>
            <span className="detail-value">{location}</span>
          </div>
        </div>

        <div className="contact-actions">
          <CopyEmailButton email={contact.email} />
          <a href={`mailto:${contact.email}`} className="btn btn-primary">
            Mail Client <span className="arrow">→</span>
          </a>
        </div>

        <div className="social-links">
          {contact.socials.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              className="social-pill"
            >
              {social.label} <span>↗</span>
            </a>
          ))}
        </div>
      </div>

      <form className="contact-form glass-card" onSubmit={handleSubmit}>
        <div className="form-row">
          <label className="form-field">
            <span>Your Name</span>
            <input
              type="text"
              required
              placeholder="Jane Doe"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <label className="form-field">
            <span>Your Email</span>
            <input
              type="email"
              required
              placeholder="jane@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>
        </div>

        <label className="form-field">
          <span>Message</span>
          <textarea
            rows={4}
            required
            placeholder="Hi Alex, I'd love to chat about a project or role..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
        </label>

        <button
          type="submit"
          className={`btn btn-primary form-submit ${sent ? "is-sent" : ""}`}
        >
          {sent ? "Demo Message Sent ✓" : "Send Message →"}
        </button>
        <p className="form-hint">
          * Placeholder form — triggers local confirmation animation without sending data.
        </p>
      </form>
    </div>
  );
}
