export interface ExamDeadlineItem {
  id: string;
  exam: string;
  org: string;
  status: "OPEN" | "UPCOMING" | "CHECK PORTAL";
  photoSpec: string;
  signSpec: string;
  portalUrl: string;
  note: string;
}

export const EXAM_DEADLINES: ExamDeadlineItem[] = [
  {
    id: "ssc-exams",
    exam: "SSC CGL / CHSL / MTS / GD",
    org: "Staff Selection Commission",
    status: "CHECK PORTAL",
    photoSpec: "Live / 20–50 KB JPG",
    signSpec: "10–20 KB JPG (4×2 cm)",
    portalUrl: "https://ssc.gov.in/",
    note: "Verify active notification dates & OTR photo rules on ssc.gov.in",
  },
  {
    id: "rrb-railway",
    exam: "RRB NTPC / Group D / ALP",
    org: "Railway Recruitment Boards",
    status: "CHECK PORTAL",
    photoSpec: "30–70 KB (White BG)",
    signSpec: "30–49 KB JPG",
    portalUrl: "https://www.rrbapply.gov.in/",
    note: "Check region-wise active applications & live photo requirement",
  },
  {
    id: "bpsc-bssc",
    exam: "BPSC TRE / CCE & BSSC",
    org: "Bihar Recruitment Commissions",
    status: "CHECK PORTAL",
    photoSpec: "20–100 KB (Live/Clear)",
    signSpec: "10–20 KB (Hindi + Eng)",
    portalUrl: "https://onlinebpsc.bihar.gov.in/",
    note: "Keep both Hindi & English signatures ready in crisp black ink",
  },
  {
    id: "nta-neet-jee-cuet",
    exam: "NTA JEE Main / NEET UG / CUET",
    org: "National Testing Agency",
    status: "UPCOMING",
    photoSpec: "10–200 KB (Name + DOP)",
    signSpec: "4–30 KB JPG",
    portalUrl: "https://exams.nta.ac.in/",
    note: "Use Name & Date Stamp tool when white-strip photo is required",
  },
  {
    id: "ibps-sbi",
    exam: "IBPS PO / Clerk / SBI",
    org: "Banking Exams",
    status: "CHECK PORTAL",
    photoSpec: "20–50 KB (200×230 px)",
    signSpec: "10–20 KB (Black Ink)",
    portalUrl: "https://www.ibps.in/",
    note: "Left thumb impression & hand-written declaration also required",
  },
  {
    id: "up-police-pet",
    exam: "UPSSSC / State Police / Lekhpal",
    org: "State Recruitment Boards",
    status: "CHECK PORTAL",
    photoSpec: "20–50 KB (Light BG)",
    signSpec: "10–20 KB JPG",
    portalUrl: "https://upsssc.gov.in/",
    note: "OTR registration mandatory on state portals before applying",
  },
];
