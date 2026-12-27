"use client";

import Link from "next/link";
import { BellRing, Camera, ExternalLink } from "lucide-react";
import { EXAM_DEADLINES } from "@/data/examDeadlines";
import { usePreferences } from "@/lib/preferences";

export function ExamDeadlinesBoard() {
  const { t } = usePreferences();

  return (
    <section className="max-w-[1250px] mx-auto px-4 sm:px-6 py-4">
      <div className="bg-white rounded-[18px] border border-[#E2E8F0] p-4 sm:p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#F1F5F9]">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-[10px] bg-[#FFFBEB] text-[#D97706] flex items-center justify-center">
              <BellRing className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-[15px] font-bold text-[#0F172A]">{t.deadlinesTitle}</h2>
              <p className="text-[11px] text-[#64748B]">{t.deadlinesSub}</p>
            </div>
          </div>
          <Link
            href="/tools/exam-form-preset-converter"
            className="text-xs font-bold text-[#047857] hover:underline"
          >
            All Exam Presets →
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {EXAM_DEADLINES.map((item) => (
            <div
              key={item.id}
              className="rounded-[12px] border border-[#E2E8F0] bg-[#FAFBFD] p-3.5 flex flex-col justify-between gap-2.5 hover:border-[#10B981]/50 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-xs font-bold text-[#0F172A] leading-snug">{item.exam}</h3>
                  <span
                    className={`shrink-0 text-[9.5px] font-bold px-2 py-0.5 rounded-full ${
                      item.status === "OPEN"
                        ? "bg-[#ECFDF5] text-[#047857]"
                        : item.status === "UPCOMING"
                        ? "bg-[#EFF6FF] text-[#1D4ED8]"
                        : "bg-[#FEF3C7] text-[#B45309]"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="text-[11px] text-[#64748B] mt-0.5">{item.org}</p>
                <div className="mt-2 space-y-0.5 text-[11px] text-[#334155]">
                  <div>
                    <span className="font-semibold">Photo:</span> {item.photoSpec}
                  </div>
                  <div>
                    <span className="font-semibold">Sign:</span> {item.signSpec}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Link
                  href="/tools/exam-form-preset-converter"
                  className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 rounded-[8px] bg-[#047857] hover:bg-[#065F46] text-white text-[11px] font-bold transition-colors"
                >
                  <Camera className="w-3 h-3" />
                  {t.openPhotoTool}
                </Link>
                <a
                  href={item.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-[8px] border border-[#CBD5E1] bg-white hover:bg-[#F1F5F9] text-[#0F172A] text-[11px] font-semibold transition-colors"
                >
                  {t.officialPortal}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
