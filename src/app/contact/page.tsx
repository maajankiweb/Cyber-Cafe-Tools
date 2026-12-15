"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingButtons } from "@/components/FloatingButtons";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD]">
      <Navbar />
      <main className="flex-1 max-w-[960px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
        <div className="hero-emerald-gradient rounded-[22px] px-5 sm:px-8 py-9 text-center text-white shadow-md">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-[11.5px] font-semibold mb-3">
            <MessageCircle className="w-3.5 h-3.5 text-[#A2F1E6]" aria-hidden="true" />
            <span>Customer Support Desk</span>
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Contact Cyber Cafe Tools
          </h1>
          <p className="mt-2.5 text-xs sm:text-sm text-white/95 max-w-xl mx-auto leading-relaxed">
            Need a new exam photo preset, printer layout, or counter support? Send us a message
            below.
          </p>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-[16px] p-6 sm:p-8 shadow-xs max-w-[760px] mx-auto">
          {submitted ? (
            <div className="text-center py-8 space-y-2">
              <CheckCircle2 className="w-10 h-10 text-[#10B981] mx-auto" />
              <h2 className="text-base font-bold text-[#0F172A]">Message Recorded</h2>
              <p className="text-xs text-[#64748B]">
                Thank you for reaching out to Cyber Cafe Tools Support Desk.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-3 px-4 py-2 rounded-[10px] bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold"
              >
                Send another message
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
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Your Name / Shop Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sharma Cyber Cafe"
                    className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#CBD5E1] text-xs outline-none focus:border-[#10B981]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Email or Phone
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="support@example.com"
                    className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#CBD5E1] text-xs outline-none focus:border-[#10B981]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1">Message</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe your question or preset request..."
                  className="w-full px-3.5 py-2.5 rounded-[10px] border border-[#CBD5E1] text-xs outline-none focus:border-[#10B981]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-[10px] bg-gradient-to-br from-[#10B981] to-[#059669] hover:from-[#059669] hover:to-[#047857] text-white text-xs font-bold flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" />
                Send Message
              </button>
            </form>
          )}
        </div>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
