"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Mail, MessageCircle, HelpCircle, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";

const SUPPORT_EMAIL = "support@mycafetools.com";
const SUPPORT_WHATSAPP_URL = "https://wa.me/919471273041";

export default function ContactPage() {
  const [mailAppOpened, setMailAppOpened] = useState(false);
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    topic: "General Question / Feedback",
    subject: "",
    message: "",
  });

  const update =
    (field: keyof typeof form) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  // There is no contact backend: compose a mailto: draft in the visitor's own
  // email app. Nothing is sent until they press Send there.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `[${form.topic}] ${form.subject.trim()}`;
    const body = [
      `Name / Shop: ${form.name.trim()}`,
      form.mobile.trim() ? `Mobile (WhatsApp): ${form.mobile.trim()}` : null,
      `Email: ${form.email.trim()}`,
      "",
      form.message.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join("\n");
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setMailAppOpened(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface-subtle)]">
      <Navbar />
      <main className="flex-1 max-w-[1140px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
        {/* Hero */}
        <div className="hero-emerald-gradient rounded-[var(--radius-2xl)] px-5 sm:px-8 py-9 text-center text-[var(--color-on-accent)] shadow-md">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-semibold mb-3">
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Help & Operator Desk</span>
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            We&apos;re Here to Help Your Shop
          </h1>
          <p className="mt-2.5 text-xs sm:text-sm text-white/95 max-w-xl mx-auto leading-relaxed">
            Have questions about passport photo sizing, printer alignment, or custom cyber café
            tool requests? Write to us on email or WhatsApp below.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Card: Form */}
          <div className="lg:col-span-7 bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-xl)] p-6 sm:p-8 shadow-[var(--shadow-1)]">
            <h2 className="text-lg font-bold text-[var(--color-text-primary)] mb-2">
              Write to Us by Email
            </h2>
            <p className="text-xs text-[var(--color-text-secondary)] mb-4 leading-relaxed">
              This form opens a pre-filled email to {SUPPORT_EMAIL} in your own email app.
              Nothing is sent from this page — please press <strong>Send</strong> in your
              email app to deliver it. No account or ticket is created.
            </p>
            {mailAppOpened && (
              <div
                role="status"
                className="mb-4 flex items-start gap-2 rounded-[var(--radius-lg)] border border-[var(--color-border-accent)] bg-[var(--color-surface-strong)] px-3.5 py-2.5 text-xs text-[var(--color-text-secondary)]"
              >
                <CheckCircle2 className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Your email app should have opened with the draft. If it did not, email us
                  directly at{" "}
                  <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-[var(--color-accent)] hover:underline">
                    {SUPPORT_EMAIL}
                  </a>{" "}
                  or use WhatsApp.
                </span>
              </div>
            )}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
                      Your Name / Shop Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Maa Janki Cyber Cafe" id="contact-name" value={form.name} onChange={update("name")} autoComplete="organization"
                      className="w-full px-3.5 py-2.5 rounded-[var(--radius-lg)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] text-xs text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-mobile" className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
                      Mobile Number (WhatsApp)
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210" id="contact-mobile" value={form.mobile} onChange={update("mobile")} autoComplete="tel"
                      className="w-full px-3.5 py-2.5 rounded-[var(--radius-lg)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] text-xs text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="operator@example.com" id="contact-email" value={form.email} onChange={update("email")} autoComplete="email"
                      className="w-full px-3.5 py-2.5 rounded-[var(--radius-lg)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] text-xs text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
                      Department / Topic
                    </label>
                    <select id="contact-topic" value={form.topic} onChange={update("topic")} className="w-full px-3.5 py-2.5 rounded-[var(--radius-lg)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] text-xs text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]">
                      <option>General Question / Feedback</option>
                      <option>Tool Processing / Printer Alignment</option>
                      <option>Billing, Plans & GST Invoices</option>
                      <option>Suggest a New Tool for Indian Cafes</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Brief summary of your request" id="contact-subject" value={form.subject} onChange={update("subject")}
                    className="w-full px-3.5 py-2.5 rounded-[var(--radius-lg)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] text-xs text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
                    Message *
                  </label>
                  <textarea id="contact-message" value={form.message} onChange={update("message")} rows={4}
                    required
                    placeholder="Describe your question, printer model, or custom preset request..."
                    className="w-full px-3.5 py-2.5 rounded-[var(--radius-lg)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] text-xs text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-[var(--radius-lg)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-on-accent)] text-xs font-bold shadow-[var(--shadow-2)] flex items-center justify-center gap-2 transition-colors"
                >
                  Open Email App to Send <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
          </div>

          {/* Right Column: Support Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-xl)] p-6 shadow-[var(--shadow-1)] space-y-4">
              <h2 className="text-base font-bold text-[var(--color-text-primary)]">
                Helpdesk Channels
              </h2>

              <div className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-[var(--radius-lg)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[var(--color-text-primary)]">
                    WhatsApp Support Desk
                  </p>
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    Operator assistance for print layout &amp; portal queries
                  </p>
                  <a
                    href={SUPPORT_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[var(--color-accent)] font-semibold hover:underline"
                  >
                    Chat on WhatsApp (+91 94712 73041)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-[var(--radius-lg)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[var(--color-text-primary)]">
                    Email Helpdesk
                  </p>
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="text-xs text-[var(--color-accent)] font-medium hover:underline"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                </div>
              </div>

              <p className="text-xs text-[var(--color-text-secondary)] border-t border-[var(--color-border-default)] pt-4 leading-relaxed">
                To help us reply faster, mention the tool name, your printer model, and what
                went wrong. Please do not send Aadhaar, PAN, or other sensitive document
                copies by email or WhatsApp.
              </p>
            </div>

            <div className="bg-[var(--color-surface-strong)] border border-[var(--color-border-accent)] rounded-[var(--radius-xl)] p-6 space-y-2">
              <div className="flex items-center gap-2 text-[var(--color-accent)] font-bold text-sm">
                <HelpCircle className="w-4 h-4" />
                Looking for Quick Self-Service?
              </div>
              <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
                Find instant answers on CR-80 PVC sizes, Epson/Canon print scaling, and offline
                browser privacy.
              </p>
              <Link
                href="/#faq"
                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--color-accent)] hover:underline pt-1"
              >
                Browse Frequently Asked Questions <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
