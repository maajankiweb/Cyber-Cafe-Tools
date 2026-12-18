"use client";

import { useState } from "react";
import {
  Camera,
  Check,
  Copy,
  FileText,
  Maximize2,
  Minimize2,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
  Upload,
} from "lucide-react";

type IndustryPresetId = "finance" | "retail" | "it" | "clerk" | "fresher";
type AccentThemeId = "emerald" | "navy" | "slate" | "burgundy";
type DocStructure = "single" | "split";
type LineSpacing = "compact" | "normal" | "relaxed";

interface RoleItem {
  id: string;
  title: string;
  company: string;
  duration: string;
  bullets: string;
}

interface DegreeItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
}

interface ResumePresetData {
  fullName: string;
  headline: string;
  phone: string;
  email: string;
  location: string;
  linkedin: string;
  summary: string;
  roles: RoleItem[];
  degrees: DegreeItem[];
  skills: string;
  languages: string;
  certifications: string;
}

const INDUSTRY_PRESETS: Record<
  IndustryPresetId,
  { label: string; data: ResumePresetData }
> = {
  finance: {
    label: "Finance",
    data: {
      fullName: "PRIYA S. NAIR",
      headline: "SENIOR ACCOUNTANT & FINANCIAL ANALYST",
      phone: "+91 98765 43210",
      email: "priya.nair@example.com",
      location: "Bengaluru, Karnataka - 560001",
      linkedin: "",
      summary:
        "Results-driven Chartered Accountant with 5+ years of experience in corporate financial audits, statutory GST compliance, and automated payroll systems. Skilled in Tally Prime, SAP FICO, and advanced Excel analytics with a proven track record of zero audit discrepancies.",
      roles: [
        {
          id: "r1",
          title: "Lead Financial Executive",
          company: "Vertex Global Ltd",
          duration: "2021 - Present",
          bullets:
            "• Directed quarterly GST filings, statutory audits, and corporate tax reconciliations.\n• Managed a financial portfolio exceeding ₹45 Crores with zero audit discrepancies.",
        },
        {
          id: "r2",
          title: "Staff Accountant",
          company: "Apex Advisory Partners",
          duration: "2018 - 2021",
          bullets:
            "• Handled bank reconciliations, monthly TDS returns, and corporate balance sheets.\n• Streamlined vendor invoicing workflows, reducing processing cycle times by 20%.",
        },
      ],
      degrees: [
        {
          id: "d1",
          degree: "Master of Commerce (M.Com - Finance)",
          institution: "Bangalore University",
          year: "2018",
        },
        {
          id: "d2",
          degree: "Bachelor of Commerce (B.Com Honours)",
          institution: "Christ University",
          year: "2016",
        },
      ],
      skills:
        "Financial Auditing, GST Compliance, Tally Prime, SAP FICO, MIS Reporting, Advanced Excel, TDS Returns, Vendor Reconciliation",
      languages: "English, Hindi, Malayalam",
      certifications:
        "• Certified GST Practitioner (ICA EduSkills)\n• Advanced Financial Modeling & Excel (Corporate Finance Institute)",
    },
  },
  retail: {
    label: "Retail / Sales",
    data: {
      fullName: "AMIT KUMAR VERMA",
      headline: "STORE MANAGER & RETAIL SALES LEAD",
      phone: "+91 98765 11223",
      email: "amit.verma@example.com",
      location: "Patna, Bihar - 800001",
      linkedin: "",
      summary:
        "Target-driven Retail Store Manager with 4+ years of experience in inventory planning, POS billing, merchandising, and team supervision. Consistently exceeded monthly store sales targets by 18% while maintaining high customer satisfaction.",
      roles: [
        {
          id: "r1",
          title: "Assistant Store Manager",
          company: "Metro Mart Retail",
          duration: "2022 - Present",
          bullets:
            "• Supervised 12 sales associates, daily cash reconciliation, and POS counter operations.\n• Reduced stock shrinkage by 15% through weekly barcode audits.",
        },
      ],
      degrees: [
        {
          id: "d1",
          degree: "Bachelor of Business Administration (BBA)",
          institution: "Patliputra University",
          year: "2020",
        },
      ],
      skills:
        "POS Billing, Inventory Control, Customer Retention, Visual Merchandising, Team Scheduling, Tally Billing",
      languages: "Hindi, English",
      certifications: "• Retail Operations & CRM Excellence Certificate",
    },
  },
  it: {
    label: "IT / Tech",
    data: {
      fullName: "ROHIT SHARMA",
      headline: "FULL STACK WEB DEVELOPER",
      phone: "+91 98111 22334",
      email: "rohit.sharma@example.com",
      location: "Noida, Uttar Pradesh - 201301",
      linkedin: "linkedin.com/in/rohitsharma",
      summary:
        "Software Engineer with 3+ years of experience building responsive web applications using React, Next.js, TypeScript, and Node.js. Focused on clean architecture, performance optimization, and accessible user interfaces.",
      roles: [
        {
          id: "r1",
          title: "Frontend Developer",
          company: "CloudWave Systems",
          duration: "2022 - Present",
          bullets:
            "• Built modular React & Next.js dashboards serving 50,000+ monthly active users.\n• Improved Core Web Vitals LCP by 38% through code splitting and caching.",
        },
      ],
      degrees: [
        {
          id: "d1",
          degree: "B.Tech in Computer Science & Engineering",
          institution: "AKTU Lucknow",
          year: "2021",
        },
      ],
      skills: "TypeScript, React, Next.js, Tailwind CSS, Node.js, PostgreSQL, Git, REST APIs",
      languages: "English, Hindi",
      certifications: "• AWS Certified Cloud Practitioner",
    },
  },
  clerk: {
    label: "Office Clerk",
    data: {
      fullName: "SUNITA DEVI",
      headline: "OFFICE ASSISTANT & DATA ENTRY OPERATOR",
      phone: "+91 97000 55443",
      email: "sunita.office@example.com",
      location: "Muzaffarpur, Bihar - 842001",
      linkedin: "",
      summary:
        "Organized Office Assistant with 3+ years of experience in document drafting, Hindi/English typing, register maintenance, and government portal submissions. Accurate, punctual, and proficient in MS Office.",
      roles: [
        {
          id: "r1",
          title: "Computer & Data Operator",
          company: "District Cooperative Office",
          duration: "2021 - Present",
          bullets:
            "• Prepared daily official letters, Excel MIS reports, and scanned archival records.\n• Maintained 45 WPM English and 35 WPM Hindi Mangal typing accuracy.",
        },
      ],
      degrees: [
        {
          id: "d1",
          degree: "Bachelor of Arts (B.A.)",
          institution: "BRABU Muzaffarpur",
          year: "2020",
        },
      ],
      skills:
        "MS Word, MS Excel, Hindi Mangal Typing, English Typing (45 WPM), File Indexing, PDF Scanning",
      languages: "Hindi, English",
      certifications: "• NIELIT CCC (Course on Computer Concepts)\n• ADCA (1-Year Diploma)",
    },
  },
  fresher: {
    label: "Fresher",
    data: {
      fullName: "ANKIT RAJ",
      headline: "GRADUATE FRESHER • COMPUTER & OFFICE TRAINEE",
      phone: "+91 91234 56789",
      email: "ankit.raj@example.com",
      location: "Gaya, Bihar - 823001",
      linkedin: "",
      summary:
        "Motivated Commerce graduate eager to begin a career in office administration, banking support, or accounts. Strong foundation in Tally Prime, MS Excel, and customer communication.",
      roles: [
        {
          id: "r1",
          title: "Accounts & Office Intern",
          company: "Satyam Enterprises",
          duration: "Jan 2025 - Jun 2025",
          bullets:
            "• Assisted with GST invoice entry, voucher filing, and daily cashbook updates.\n• Digitized 500+ customer records into structured Excel sheets.",
        },
      ],
      degrees: [
        {
          id: "d1",
          degree: "Bachelor of Commerce (B.Com)",
          institution: "Magadh University",
          year: "2024",
        },
        {
          id: "d2",
          degree: "Intermediate (12th Commerce)",
          institution: "BSEB Patna",
          year: "2021",
        },
      ],
      skills: "MS Excel, Tally Prime, Internet & Email, Hindi & English Typing, Customer Handling",
      languages: "Hindi, English",
      certifications: "• Kushal Yuva Program (KYP) Certified\n• Diploma in Computer Applications (DCA)",
    },
  },
};

const ACCENT_THEMES: Record<
  AccentThemeId,
  { label: string; dotBg: string; text: string; border: string; pillBg: string }
> = {
  emerald: {
    label: "Emerald",
    dotBg: "#059669",
    text: "#047857",
    border: "#059669",
    pillBg: "#ECFDF5",
  },
  navy: {
    label: "Navy",
    dotBg: "#1D4ED8",
    text: "#1E40AF",
    border: "#1D4ED8",
    pillBg: "#EFF6FF",
  },
  slate: {
    label: "Slate",
    dotBg: "#334155",
    text: "#1E293B",
    border: "#334155",
    pillBg: "#F1F5F9",
  },
  burgundy: {
    label: "Burgundy",
    dotBg: "#9F1239",
    text: "#881337",
    border: "#9F1239",
    pillBg: "#FFF1F2",
  },
};

export function BiodataResumeWorkspace({ title }: { title: string }) {
  const [preset, setPreset] = useState<IndustryPresetId>("finance");
  const [accent, setAccent] = useState<AccentThemeId>("emerald");
  const [structure, setStructure] = useState<DocStructure>("single");
  const [lineSpacing, setLineSpacing] = useState<LineSpacing>("normal");
  const [showPhoto, setShowPhoto] = useState(false);
  const [photoSrc, setPhotoSrc] = useState<string | null>(null);

  const initial = INDUSTRY_PRESETS.finance.data;
  const [fullName, setFullName] = useState(initial.fullName);
  const [headline, setHeadline] = useState(initial.headline);
  const [phone, setPhone] = useState(initial.phone);
  const [email, setEmail] = useState(initial.email);
  const [location, setLocation] = useState(initial.location);
  const [linkedin, setLinkedin] = useState(initial.linkedin);
  const [summary, setSummary] = useState(initial.summary);
  const [roles, setRoles] = useState<RoleItem[]>(initial.roles);
  const [degrees, setDegrees] = useState<DegreeItem[]>(initial.degrees);
  const [skills, setSkills] = useState(initial.skills);
  const [languages, setLanguages] = useState(initial.languages);
  const [certifications, setCertifications] = useState(initial.certifications);

  const [zoom, setZoom] = useState(85);
  const [fullScreen, setFullScreen] = useState(false);
  const [copied, setCopied] = useState(false);

  const applyPreset = (id: IndustryPresetId) => {
    setPreset(id);
    const d = INDUSTRY_PRESETS[id].data;
    setFullName(d.fullName);
    setHeadline(d.headline);
    setPhone(d.phone);
    setEmail(d.email);
    setLocation(d.location);
    setLinkedin(d.linkedin);
    setSummary(d.summary);
    setRoles(d.roles);
    setDegrees(d.degrees);
    setSkills(d.skills);
    setLanguages(d.languages);
    setCertifications(d.certifications);
  };

  const [photoError, setPhotoError] = useState("");
  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) {
      setPhotoError("Photo must be a JPG, PNG or WebP image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPhotoError("Photo is larger than 5 MB — please choose a smaller image.");
      return;
    }
    setPhotoError("");
    const url = URL.createObjectURL(file);
    setPhotoSrc((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
    setShowPhoto(true);
  };

  const addRole = () => {
    setRoles((prev) => [
      ...prev,
      {
        id: `r-${Date.now()}`,
        title: "New Role Title",
        company: "Company Name",
        duration: "2024 - Present",
        bullets: "• Key responsibility or achievement.",
      },
    ]);
  };

  const updateRole = (id: string, field: keyof RoleItem, val: string) => {
    setRoles((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: val } : r)));
  };

  const removeRole = (id: string) => {
    setRoles((prev) => prev.filter((r) => r.id !== id));
  };

  const addDegree = () => {
    setDegrees((prev) => [
      ...prev,
      {
        id: `d-${Date.now()}`,
        degree: "Degree / Certificate Name",
        institution: "University / Board",
        year: "2024",
      },
    ]);
  };

  const updateDegree = (id: string, field: keyof DegreeItem, val: string) => {
    setDegrees((prev) => prev.map((d) => (d.id === id ? { ...d, [field]: val } : d)));
  };

  const removeDegree = (id: string) => {
    setDegrees((prev) => prev.filter((d) => d.id !== id));
  };

  const [copyError, setCopyError] = useState("");
  const copyPlainText = async () => {
    const section = (heading: string, body: string) =>
      body.trim() ? ["", heading, body] : [];
    const text = [
      fullName,
      headline,
      [phone, email, location, linkedin].filter((x) => x.trim()).join(" | "),
      ...section("EXECUTIVE SUMMARY", summary),
      ...section(
        "EXPERIENCE",
        roles.map((r) => `${r.title} — ${r.company} (${r.duration})\n${r.bullets}`).join("\n")
      ),
      ...section(
        "EDUCATION",
        degrees.map((d) => `${d.degree} — ${d.institution} (${d.year})`).join("\n")
      ),
      ...section("CORE EXPERTISE", skills),
      ...section("LANGUAGES", languages),
      ...section("CERTIFICATIONS", certifications),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopyError("");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopyError("Copy failed — your browser blocked clipboard access.");
    }
  };

  // Print at 100% (the preview zoom transform would otherwise shrink the sheet)
  // and let the user pick "Save as PDF" in the print dialog for a PDF file.
  const printSheet = () => {
    setZoom(100);
    setTimeout(() => window.print(), 60);
  };

  const theme = ACCENT_THEMES[accent];
  const skillTags = skills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const spacingClass =
    lineSpacing === "compact"
      ? "space-y-2.5 leading-snug"
      : lineSpacing === "relaxed"
      ? "space-y-4 leading-relaxed"
      : "space-y-3 leading-normal";

  return (
    <div
      className={
        fullScreen
          ? "fixed inset-0 z-50 bg-[var(--color-surface-muted)] overflow-auto p-3"
          : ""
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[760px]">
        {/* LEFT: Scrollable 7-Section Form Panel */}
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[var(--color-border-default)] bg-[var(--color-surface-muted)] flex flex-col justify-between max-h-[820px] no-print">
          <div className="p-4 space-y-5 overflow-y-auto flex-1">
            {/* 1. Industry Presets */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-[var(--color-surface-subtle)] border border-[var(--color-border-default)] text-[10.5px] flex items-center justify-center">
                    1
                  </span>
                  <span>Industry Presets</span>
                </h2>
                <button
                  type="button"
                  onClick={() => applyPreset(preset)}
                  title="Reset current preset"
                  className="text-[10.5px] font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-accent)] inline-flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  Reset
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(INDUSTRY_PRESETS) as IndustryPresetId[]).map((id) => {
                  const active = preset === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => applyPreset(id)}
                      className={`px-2.5 py-1 rounded-[var(--radius-xs)] text-[11px] font-bold border transition-colors ${
                        active
                          ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)]"
                          : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)] hover:border-[var(--color-accent)]"
                      }`}
                    >
                      {INDUSTRY_PRESETS[id].label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Theme & Layout */}
            <div className="space-y-2.5 pt-3 border-t border-[var(--color-border-default)]">
              <div className="flex items-center justify-between">
                <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-[var(--color-surface-subtle)] border border-[var(--color-border-default)] text-[10.5px] flex items-center justify-center">
                    2
                  </span>
                  <span>Theme &amp; Layout</span>
                </h2>
                <span className="text-[10.5px] font-bold text-[var(--color-accent)]">
                  Executive Clean
                </span>
              </div>

              <div>
                <span className="block text-[10.5px] font-semibold text-[var(--color-text-muted)] mb-1">
                  Theme Accent
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {(Object.keys(ACCENT_THEMES) as AccentThemeId[]).map((id) => {
                    const active = accent === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setAccent(id)}
                        className={`py-1 px-1.5 rounded-[var(--radius-xs)] text-[10.5px] font-bold border inline-flex items-center justify-center gap-1 ${
                          active
                            ? "border-[var(--color-accent)] bg-[var(--color-surface-strong)] text-[var(--color-text-primary)]"
                            : "border-[var(--color-border-default)] bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)]"
                        }`}
                      >
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: ACCENT_THEMES[id].dotBg }}
                        />
                        <span>{ACCENT_THEMES[id].label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-[10.5px] font-semibold text-[var(--color-text-muted)] mb-1">
                  Document Structure
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    aria-pressed={structure === "single"}
                    onClick={() => setStructure("single")}
                    className={`py-1.5 px-2 rounded-[var(--radius-xs)] text-[10.5px] font-bold border ${
                      structure === "single"
                        ? "bg-[var(--color-text-primary)] text-[var(--color-on-accent)] border-[var(--color-text-primary)]"
                        : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                    }`}
                  >
                    Single Column (Executive)
                  </button>
                  <button
                    type="button"
                    aria-pressed={structure === "split"}
                    onClick={() => setStructure("split")}
                    className={`py-1.5 px-2 rounded-[var(--radius-xs)] text-[10.5px] font-bold border ${
                      structure === "split"
                        ? "bg-[var(--color-text-primary)] text-[var(--color-on-accent)] border-[var(--color-text-primary)]"
                        : "bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border-default)]"
                    }`}
                  >
                    2-Column (Modern Split)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label
                    htmlFor="cv-spacing"
                    className="block text-[10.5px] font-semibold text-[var(--color-text-muted)] mb-1"
                  >
                    Line Spacing
                  </label>
                  <select
                    id="cv-spacing"
                    value={lineSpacing}
                    onChange={(e) => setLineSpacing(e.target.value as LineSpacing)}
                    className="w-full px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] font-semibold text-[var(--color-text-primary)] bg-[var(--color-surface-muted)]"
                  >
                    <option value="compact">Compact</option>
                    <option value="normal">Normal (Standard)</option>
                    <option value="relaxed">Relaxed</option>
                  </select>
                </div>
                <div>
                  <span className="block text-[10.5px] font-semibold text-[var(--color-text-muted)] mb-1">
                    Portrait Photo
                  </span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      aria-pressed={showPhoto}
                      onClick={() => setShowPhoto((v) => !v)}
                      className={`flex-1 py-1.5 px-2 rounded-[var(--radius-xs)] text-[11px] font-bold border inline-flex items-center justify-center gap-1 ${
                        showPhoto
                          ? "bg-[var(--color-surface-strong)] border-[var(--color-accent)] text-[var(--color-accent)]"
                          : "bg-[var(--color-surface-muted)] border-[var(--color-border-default)] text-[var(--color-text-primary)]"
                      }`}
                    >
                      <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{showPhoto ? "Hide Photo" : "Show Photo"}</span>
                    </button>
                    {showPhoto && (
                      <label
                        title="Upload Photo"
                        className="px-2 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] hover:border-[var(--color-accent)] cursor-pointer inline-flex items-center"
                      >
                        <Upload className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handlePhoto}
                          className="sr-only"
                        />
                      </label>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Personal Details */}
            <div className="space-y-2.5 pt-3 border-t border-[var(--color-border-default)]">
              <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-[var(--color-surface-subtle)] border border-[var(--color-border-default)] text-[10.5px] flex items-center justify-center">
                  3
                </span>
                <span>Personal Details</span>
              </h2>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label
                    htmlFor="cv-fullname"
                    className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="cv-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11.5px] text-[var(--color-text-primary)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cv-headline"
                    className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mb-1"
                  >
                    Headline / Job Title
                  </label>
                  <input
                    id="cv-headline"
                    type="text"
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11.5px] text-[var(--color-text-primary)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label
                    htmlFor="cv-phone"
                    className="block text-[10px] font-semibold text-[var(--color-text-secondary)] mb-1"
                  >
                    Mobile / Phone
                  </label>
                  <input
                    id="cv-phone"
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-2 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] text-[var(--color-text-primary)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cv-email"
                    className="block text-[10px] font-semibold text-[var(--color-text-secondary)] mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="cv-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-2 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] text-[var(--color-text-primary)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cv-location"
                    className="block text-[10px] font-semibold text-[var(--color-text-secondary)] mb-1 truncate"
                  >
                    City, State, PIN
                  </label>
                  <input
                    id="cv-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-2 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] text-[var(--color-text-primary)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="cv-linkedin"
                  className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mb-1"
                >
                  LinkedIn / Portfolio Link (Optional)
                </label>
                <input
                  id="cv-linkedin"
                  type="text"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  placeholder="e.g. linkedin.com/in/priya"
                  className="w-full px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11.5px] text-[var(--color-text-primary)]"
                />
              </div>
            </div>

            {/* 4. Professional Summary */}
            <div className="space-y-2 pt-3 border-t border-[var(--color-border-default)]">
              <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-[var(--color-surface-subtle)] border border-[var(--color-border-default)] text-[10.5px] flex items-center justify-center">
                  4
                </span>
                <span>Professional Summary</span>
              </h2>
              <textarea
                aria-label="Professional Summary"
                rows={4}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full px-2.5 py-2 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11.5px] text-[var(--color-text-primary)] leading-relaxed"
              />
            </div>

            {/* 5. Work Experience */}
            <div className="space-y-2.5 pt-3 border-t border-[var(--color-border-default)]">
              <div className="flex items-center justify-between">
                <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-[var(--color-surface-subtle)] border border-[var(--color-border-default)] text-[10.5px] flex items-center justify-center">
                    5
                  </span>
                  <span>Work Experience</span>
                </h2>
                <button
                  type="button"
                  onClick={addRole}
                  className="px-2 py-1 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] hover:border-[var(--color-accent)] text-[10.5px] font-bold text-[var(--color-text-primary)] inline-flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" aria-hidden="true" />
                  Add Role
                </button>
              </div>

              <div className="space-y-2.5">
                {roles.map((role, idx) => (
                  <div
                    key={role.id}
                    className="bg-[var(--color-surface-subtle)] border border-[var(--color-border-default)] rounded-[var(--radius-sm)] p-2.5 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-[var(--color-text-primary)]">
                        Role #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeRole(role.id)}
                        className="text-[10.5px] font-semibold text-[var(--color-error-text)] hover:underline inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <input
                        type="text"
                        aria-label={`Role ${idx + 1} title`}
                        value={role.title}
                        onChange={(e) => updateRole(role.id, "title", e.target.value)}
                        placeholder="Job Title"
                        className="px-2 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] text-[11px]"
                      />
                      <input
                        type="text"
                        aria-label={`Role ${idx + 1} company`}
                        value={role.company}
                        onChange={(e) => updateRole(role.id, "company", e.target.value)}
                        placeholder="Company"
                        className="px-2 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] text-[11px]"
                      />
                    </div>
                    <input
                      type="text"
                      aria-label={`Role ${idx + 1} duration`}
                      value={role.duration}
                      onChange={(e) => updateRole(role.id, "duration", e.target.value)}
                      placeholder="Duration (e.g. 2021 - Present)"
                      className="w-full px-2 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] text-[11px]"
                    />
                    <textarea
                      rows={3}
                      aria-label={`Role ${idx + 1} bullets`}
                      value={role.bullets}
                      onChange={(e) => updateRole(role.id, "bullets", e.target.value)}
                      className="w-full px-2 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] text-[11px]"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* 6. Education & Qualifications */}
            <div className="space-y-2.5 pt-3 border-t border-[var(--color-border-default)]">
              <div className="flex items-center justify-between">
                <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-[var(--color-surface-subtle)] border border-[var(--color-border-default)] text-[10.5px] flex items-center justify-center">
                    6
                  </span>
                  <span>Education &amp; Qualifications</span>
                </h2>
                <button
                  type="button"
                  onClick={addDegree}
                  className="px-2 py-1 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] hover:border-[var(--color-accent)] text-[10.5px] font-bold text-[var(--color-text-primary)] inline-flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" aria-hidden="true" />
                  Add Degree
                </button>
              </div>

              <div className="space-y-2.5">
                {degrees.map((deg, idx) => (
                  <div
                    key={deg.id}
                    className="bg-[var(--color-surface-subtle)] border border-[var(--color-border-default)] rounded-[var(--radius-sm)] p-2.5 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-[var(--color-text-primary)]">
                        Degree #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeDegree(deg.id)}
                        className="text-[10.5px] font-semibold text-[var(--color-error-text)] hover:underline inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                    <input
                      type="text"
                      aria-label={`Degree ${idx + 1} name`}
                      value={deg.degree}
                      onChange={(e) => updateDegree(deg.id, "degree", e.target.value)}
                      placeholder="Degree / Course"
                      className="w-full px-2 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] text-[11px]"
                    />
                    <div className="grid grid-cols-3 gap-1.5">
                      <input
                        type="text"
                        aria-label={`Degree ${idx + 1} institution`}
                        value={deg.institution}
                        onChange={(e) => updateDegree(deg.id, "institution", e.target.value)}
                        placeholder="University / Board"
                        className="col-span-2 px-2 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] text-[11px]"
                      />
                      <input
                        type="text"
                        aria-label={`Degree ${idx + 1} year`}
                        value={deg.year}
                        onChange={(e) => updateDegree(deg.id, "year", e.target.value)}
                        placeholder="Year"
                        className="px-2 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] text-[11px]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 7. Skills & Languages */}
            <div className="space-y-2.5 pt-3 border-t border-[var(--color-border-default)]">
              <h2 className="text-[12px] font-extrabold text-[var(--color-text-primary)] flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-[var(--color-surface-subtle)] border border-[var(--color-border-default)] text-[10.5px] flex items-center justify-center">
                  7
                </span>
                <span>Skills &amp; Languages</span>
              </h2>
              <div>
                <label
                  htmlFor="cv-skills"
                  className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mb-1"
                >
                  Key Skills (Comma Separated)
                </label>
                <input
                  id="cv-skills"
                  type="text"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] text-[var(--color-text-primary)]"
                />
              </div>
              <div>
                <label
                  htmlFor="cv-languages"
                  className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mb-1"
                >
                  Languages Known
                </label>
                <input
                  id="cv-languages"
                  type="text"
                  value={languages}
                  onChange={(e) => setLanguages(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] text-[var(--color-text-primary)]"
                />
              </div>
              <div>
                <label
                  htmlFor="cv-certs"
                  className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mb-1"
                >
                  Certifications / Achievements
                </label>
                <textarea
                  id="cv-certs"
                  rows={3}
                  value={certifications}
                  onChange={(e) => setCertifications(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] text-[11px] text-[var(--color-text-primary)]"
                />
              </div>
            </div>
          </div>

          {/* Left Sticky Print & Export Footer */}
          <div className="border-t border-[var(--color-border-default)] bg-[var(--color-surface-muted)] p-3 space-y-2">
            <div className="flex items-center justify-between text-[10.5px]">
              <div>
                <div className="font-extrabold text-[var(--color-text-primary)] uppercase">
                  Print &amp; Export
                </div>
                <div className="text-[var(--color-text-muted)]">Print, or choose “Save as PDF” in the print dialog</div>
              </div>
              <span className="px-2 py-0.5 rounded-[var(--radius-xs)] bg-[var(--color-surface-strong)] text-[var(--color-accent)] font-bold">
                A4
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={copyPlainText}
                className="py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] hover:bg-[var(--color-surface-subtle)] text-[11px] font-bold text-[var(--color-text-primary)] inline-flex items-center justify-center gap-1"
              >
                {copied ? <Check className="w-3 h-3 text-[var(--color-accent)]" /> : <Copy className="w-3 h-3" />}
                {copied ? "Copied" : "Copy"}
              </button>
              <button
                type="button"
                onClick={printSheet}
                className="py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] hover:bg-[var(--color-surface-subtle)] text-[11px] font-bold text-[var(--color-text-primary)] inline-flex items-center justify-center gap-1"
              >
                <FileText className="w-3 h-3" aria-hidden="true" />
                PDF
              </button>
              <button
                type="button"
                onClick={printSheet}
                className="py-1.5 rounded-[var(--radius-xs)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-on-accent)] text-[11px] font-bold inline-flex items-center justify-center gap-1"
              >
                <Printer className="w-3 h-3" aria-hidden="true" />
                Print Sheet
              </button>
            </div>
            {(photoError || copyError || !fullName.trim()) && (
              <p role="alert" className="text-[10.5px] font-semibold text-[var(--color-error-text)]">
                {photoError || copyError || "Full name is empty — add the candidate name before printing."}
              </p>
            )}
            <div className="flex items-center justify-between text-[10px] font-semibold text-[var(--color-text-muted)]">
              <span>Check print preview before printing</span>
              <span className="text-[var(--color-accent)]">100% Private</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Dotted Grid Canvas & Live A4 Paper Preview */}
        <div className="lg:col-span-8 bg-[var(--color-surface-subtle)] flex flex-col justify-between">
          {/* Top Zoom / Fit / Fullscreen Toolbar */}
          <div className="px-4 py-2.5 border-b border-[var(--color-border-default)] bg-[var(--color-surface-muted)] flex flex-wrap items-center justify-between gap-2 no-print">
            <div className="inline-flex items-center gap-2 border border-[var(--color-border-default)] rounded-[var(--radius-step8)] px-2.5 py-1 text-[11px] font-bold text-[var(--color-text-primary)]">
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() => setZoom((z) => Math.max(60, z - 10))}
                className="px-1 hover:text-[var(--color-accent)]"
              >
                −
              </button>
              <span>{zoom}%</span>
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() => setZoom((z) => Math.min(115, z + 10))}
                className="px-1 hover:text-[var(--color-accent)]"
              >
                +
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-[var(--radius-step8)] bg-[var(--color-surface-strong)] border border-[var(--color-border-accent)] text-[var(--color-accent)] text-[11px] font-bold">
                A4 Preview
              </span>
              <button
                type="button"
                onClick={() => setZoom(85)}
                className="px-3 py-1 rounded-[var(--radius-step8)] border border-[var(--color-border-default)] text-[11px] font-bold text-[var(--color-text-secondary)] hover:border-[var(--color-accent)]"
              >
                Fit Page
              </button>
            </div>

            <button
              type="button"
              onClick={() => setFullScreen((v) => !v)}
              className="px-3 py-1 rounded-[var(--radius-step8)] border border-[var(--color-border-default)] text-[11px] font-bold text-[var(--color-text-primary)] hover:border-[var(--color-accent)] inline-flex items-center gap-1"
            >
              {fullScreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Exit Full
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Full Screen
                </>
              )}
            </button>
          </div>

          {/* Dotted Preview Stage */}
          <div
            className="flex-1 overflow-auto p-6 flex justify-center items-start"
            style={{
              backgroundImage:
                "radial-gradient(var(--color-border-strong) 1px, transparent 1px)",
              backgroundSize: "16px 16px",
            }}
          >
            <div
              className={`bg-[var(--color-surface-muted)] border border-[var(--color-border-default)] shadow-[var(--shadow-sheet)] w-full max-w-[680px] p-7 sm:p-9 origin-top transition-transform ${spacingClass}`}
              style={{ transform: `scale(${zoom / 100})` }}
              aria-label={`${title} A4 Live Preview`}
            >
              {/* Header */}
              <div
                className="pb-3 flex items-start justify-between gap-4 border-b-2"
                style={{ borderColor: theme.border }}
              >
                <div>
                  <h3 className="text-[19px] font-extrabold tracking-tight text-[var(--color-text-primary)]">
                    {fullName}
                  </h3>
                  <p className="text-[11px] font-extrabold mt-0.5" style={{ color: theme.text }}>
                    {headline}
                  </p>
                  <p className="text-[10.5px] text-[var(--color-text-secondary)] mt-1">
                    {phone} • {email} • {location}
                    {linkedin ? ` • ${linkedin}` : ""}
                  </p>
                </div>
                {showPhoto && (
                  <div className="w-16 h-20 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] bg-[var(--color-surface-subtle)] overflow-hidden shrink-0 flex items-center justify-center text-[9.5px] text-[var(--color-text-muted)]">
                    {photoSrc ? (
                      <img src={photoSrc} alt="Candidate" className="w-full h-full object-cover" />
                    ) : (
                      <span>Photo</span>
                    )}
                  </div>
                )}
              </div>

              {/* Body: Single Column OR 2-Column Split */}
              {structure === "single" ? (
                <div className={spacingClass}>
                  <div>
                    <h4
                      className="text-[10.5px] font-extrabold uppercase tracking-wider border-b pb-1 mb-1.5"
                      style={{ color: theme.text, borderColor: theme.pillBg }}
                    >
                      Executive Summary
                    </h4>
                    <p className="text-[10.5px] text-[var(--color-text-secondary)]">{summary}</p>
                  </div>

                  <div>
                    <h4
                      className="text-[10.5px] font-extrabold uppercase tracking-wider border-b pb-1 mb-1.5"
                      style={{ color: theme.text, borderColor: theme.pillBg }}
                    >
                      Experience
                    </h4>
                    <div className="space-y-2">
                      {roles.map((role) => (
                        <div key={role.id}>
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-[11px] font-extrabold text-[var(--color-text-primary)]">
                              {role.title}
                            </span>
                            <span className="text-[10px] font-semibold text-[var(--color-text-muted)]">
                              {role.duration}
                            </span>
                          </div>
                          <div className="text-[10.5px] font-semibold text-[var(--color-text-secondary)]">
                            {role.company}
                          </div>
                          <div className="whitespace-pre-line text-[10px] text-[var(--color-text-secondary)] mt-0.5">
                            {role.bullets}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4
                      className="text-[10.5px] font-extrabold uppercase tracking-wider border-b pb-1 mb-1.5"
                      style={{ color: theme.text, borderColor: theme.pillBg }}
                    >
                      Education
                    </h4>
                    <div className="space-y-1.5">
                      {degrees.map((deg) => (
                        <div key={deg.id} className="flex items-baseline justify-between gap-2">
                          <div>
                            <div className="text-[11px] font-extrabold text-[var(--color-text-primary)]">
                              {deg.degree}
                            </div>
                            <div className="text-[10px] text-[var(--color-text-secondary)]">
                              {deg.institution}
                            </div>
                          </div>
                          <span className="text-[10px] font-semibold text-[var(--color-text-muted)]">
                            {deg.year}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4
                      className="text-[10.5px] font-extrabold uppercase tracking-wider border-b pb-1 mb-1.5"
                      style={{ color: theme.text, borderColor: theme.pillBg }}
                    >
                      Core Expertise
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {skillTags.map((tag, tagIdx) => (
                        <span
                          key={`${tag}-${tagIdx}`}
                          className="px-2 py-0.5 rounded-[var(--radius-xs)] text-[10px] font-bold"
                          style={{ backgroundColor: theme.pillBg, color: theme.text }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4
                      className="text-[10.5px] font-extrabold uppercase tracking-wider border-b pb-1 mb-1"
                      style={{ color: theme.text, borderColor: theme.pillBg }}
                    >
                      Languages
                    </h4>
                    <p className="text-[10.5px] text-[var(--color-text-secondary)]">{languages}</p>
                  </div>

                  <div>
                    <h4
                      className="text-[10.5px] font-extrabold uppercase tracking-wider border-b pb-1 mb-1"
                      style={{ color: theme.text, borderColor: theme.pillBg }}
                    >
                      Certifications
                    </h4>
                    <div className="whitespace-pre-line text-[10px] text-[var(--color-text-secondary)]">
                      {certifications}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-12 gap-5 pt-1">
                  <div className="col-span-4 space-y-3 border-r border-[var(--color-border-default)] pr-4">
                    <div>
                      <h4
                        className="text-[10px] font-extrabold uppercase tracking-wider mb-1"
                        style={{ color: theme.text }}
                      >
                        Core Expertise
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {skillTags.map((tag) => (
                          <span
                            key={tag}
                            className="px-1.5 py-0.5 rounded-[var(--radius-xs)] text-[9.5px] font-bold"
                            style={{ backgroundColor: theme.pillBg, color: theme.text }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4
                        className="text-[10px] font-extrabold uppercase tracking-wider mb-1"
                        style={{ color: theme.text }}
                      >
                        Languages
                      </h4>
                      <p className="text-[10px] text-[var(--color-text-secondary)]">{languages}</p>
                    </div>
                    <div>
                      <h4
                        className="text-[10px] font-extrabold uppercase tracking-wider mb-1"
                        style={{ color: theme.text }}
                      >
                        Certifications
                      </h4>
                      <div className="whitespace-pre-line text-[9.5px] text-[var(--color-text-secondary)]">
                        {certifications}
                      </div>
                    </div>
                  </div>

                  <div className="col-span-8 space-y-3">
                    <div>
                      <h4
                        className="text-[10px] font-extrabold uppercase tracking-wider mb-1"
                        style={{ color: theme.text }}
                      >
                        Executive Summary
                      </h4>
                      <p className="text-[10px] text-[var(--color-text-secondary)]">{summary}</p>
                    </div>
                    <div>
                      <h4
                        className="text-[10px] font-extrabold uppercase tracking-wider mb-1"
                        style={{ color: theme.text }}
                      >
                        Experience
                      </h4>
                      <div className="space-y-2">
                        {roles.map((role) => (
                          <div key={role.id}>
                            <div className="flex justify-between text-[10.5px] font-extrabold text-[var(--color-text-primary)]">
                              <span>{role.title}</span>
                              <span className="text-[9.5px] text-[var(--color-text-muted)]">
                                {role.duration}
                              </span>
                            </div>
                            <div className="text-[10px] font-semibold text-[var(--color-text-secondary)]">
                              {role.company}
                            </div>
                            <div className="whitespace-pre-line text-[9.5px] text-[var(--color-text-secondary)]">
                              {role.bullets}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4
                        className="text-[10px] font-extrabold uppercase tracking-wider mb-1"
                        style={{ color: theme.text }}
                      >
                        Education
                      </h4>
                      {degrees.map((deg) => (
                        <div key={deg.id} className="flex justify-between text-[10px] mb-1">
                          <div>
                            <div className="font-bold text-[var(--color-text-primary)]">
                              {deg.degree}
                            </div>
                            <div className="text-[var(--color-text-secondary)]">
                              {deg.institution}
                            </div>
                          </div>
                          <span className="text-[var(--color-text-muted)]">{deg.year}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-[var(--color-border-default)] text-center text-[9px] text-[var(--color-text-muted)]">
                A4 sheet — long resumes flow onto a second printed page; check the print preview
              </div>
            </div>
          </div>

          {/* Bottom Export Bar */}
          <div className="px-4 py-2.5 border-t border-[var(--color-border-default)] bg-[var(--color-surface-muted)] flex flex-wrap items-center justify-between gap-2 no-print">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-[var(--color-text-secondary)]">
              <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
              Ready to print, or save as PDF from the print dialog.
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={printSheet}
                className="px-3.5 py-1.5 rounded-[var(--radius-xs)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-on-accent)] text-[11.5px] font-bold inline-flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                1-Click Print
              </button>
              <button
                type="button"
                onClick={printSheet}
                className="px-3.5 py-1.5 rounded-[var(--radius-xs)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-[var(--color-on-accent)] text-[11.5px] font-bold inline-flex items-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                Print / Save as PDF
              </button>
              <button
                type="button"
                onClick={copyPlainText}
                className="px-3.5 py-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-default)] bg-[var(--color-surface-muted)] hover:bg-[var(--color-surface-subtle)] text-[11.5px] font-bold text-[var(--color-text-primary)] inline-flex items-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                {copied ? "Copied!" : "Copy Text"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
