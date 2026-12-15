"use client";

import { useState } from "react";
import { Printer } from "lucide-react";

export function BiodataResumeWorkspace({ title }: { title: string }) {
  const [fullName, setFullName] = useState("Rahul Kumar");
  const [subtitle, setSubtitle] = useState("B.Com Graduate • Computer Operator");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [address, setAddress] = useState("Patna, Bihar");
  const [details, setDetails] = useState(
    "Date of Birth: 15 Aug 1999\nEducation: B.Com (Patna University)\nSkills: MS Office, Tally Prime, Typing (40 WPM)\nLanguages: Hindi, English"
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4 no-print">
        <h2 className="text-base font-bold text-[#0F172A]">{title} Editor</h2>
        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Full Name"
          className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-xs"
        />
        <input
          type="text"
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
          placeholder="Title / Qualification"
          className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-xs"
        />
        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone"
            className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-xs"
          />
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="City / Address"
            className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-xs"
          />
        </div>
        <textarea
          rows={6}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-xs"
        />
        <button
          type="button"
          onClick={() => window.print()}
          className="w-full py-2.5 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-xs font-bold flex items-center justify-center gap-2"
        >
          <Printer className="w-4 h-4" />
          Print / Save as PDF
        </button>
      </div>

      <div className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-8 space-y-4 shadow-xs">
        <div className="border-b-2 border-[#047857] pb-3">
          <h3 className="text-xl font-extrabold text-[#0F172A]">{fullName}</h3>
          <p className="text-xs font-semibold text-[#047857] mt-0.5">{subtitle}</p>
          <p className="text-xs text-[#475569] mt-1">
            {phone} • {address}
          </p>
        </div>
        <div className="whitespace-pre-line text-xs leading-relaxed text-[#0F172A]">{details}</div>
      </div>
    </div>
  );
}
