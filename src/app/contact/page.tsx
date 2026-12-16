"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, Mail, MessageCircle, HelpCircle, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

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
            tool requests? Our team is available 7 days a week.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Card: Form */}
          <div className="lg:col-span-7 bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] rounded-[var(--radius-xl)] p-6 sm:p-8 shadow-[var(--shadow-1)]">
            <h2 className="text-lg font-bold text-[var(--color-text-primary)] mb-4">
              Send an Inquiry or Ticket
            </h2>
            {submitted ? (
              <div className="text-center py-10 space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[var(--color-accent)] mx-auto" />
                <h3 className="text-base font-bold text-[var(--color-text-primary)]">
                  Ticket Submitted Successfully
                </h3>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  Thank you for contacting our Support Desk. We respond within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-4 py-2 rounded-[var(--radius-lg)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-on-accent)] text-xs font-semibold"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
                      Your Name / Shop Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Maa Janki Cyber Cafe"
                      className="w-full px-3.5 py-2.5 rounded-[var(--radius-lg)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] text-xs text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
                      Mobile Number (WhatsApp)
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-[var(--radius-lg)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] text-xs text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="operator@example.com"
                      className="w-full px-3.5 py-2.5 rounded-[var(--radius-lg)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] text-xs text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
                      Department / Topic
                    </label>
                    <select className="w-full px-3.5 py-2.5 rounded-[var(--radius-lg)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] text-xs text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]">
                      <option>General Question / Feedback</option>
                      <option>Tool Processing / Printer Alignment</option>
                      <option>Billing, Plans & GST Invoices</option>
                      <option>Suggest a New Tool for Indian Cafes</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Brief summary of your request"
                    className="w-full px-3.5 py-2.5 rounded-[var(--radius-lg)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] text-xs text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--color-text-primary)] mb-1">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your question, printer model, or custom preset request..."
                    className="w-full px-3.5 py-2.5 rounded-[var(--radius-lg)] border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] text-xs text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-bright)]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-[var(--radius-lg)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-on-accent)] text-xs font-bold shadow-[var(--shadow-2)] flex items-center justify-center gap-2 transition-colors"
                >
                  Submit Inquiry <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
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
                    Fast operator assistance for print layout & portal queries
                  </p>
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
                  <p className="text-xs text-[var(--color-accent)] font-medium">
                    support@mycafetools.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[var(--color-border-default)] pt-4">
                <div className="h-9 w-9 rounded-[var(--radius-lg)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[var(--color-text-primary)]">
                    Support Desk Hours
                  </p>
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    Monday – Saturday: 9:00 AM – 8:30 PM IST
                  </p>
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    Sunday: 10:00 AM – 5:00 PM IST
                  </p>
                </div>
              </div>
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
