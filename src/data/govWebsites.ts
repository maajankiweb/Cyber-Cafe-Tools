export type GovCategoryId =
  | "jobs-recruitment"
  | "admit-results-exams"
  | "aadhaar-pan-identity"
  | "bihar-rtps-certificates"
  | "bihar-land-registry"
  | "ration-food"
  | "scholarship-education"
  | "pension-schemes"
  | "driving-transport"
  | "banking-pf-gst"
  | "electricity-bills"
  | "csc-digital"
  | "complaints-rti-other"
  | "all-gov-directory";

export interface GovCategory {
  id: GovCategoryId;
  name: string;
  shortName: string;
  description: string;
  iconName:
    | "briefcase"
    | "graduation-cap"
    | "id-card"
    | "file-check"
    | "map-pin"
    | "shopping-basket"
    | "book-open"
    | "heart-handshake"
    | "car"
    | "landmark"
    | "zap"
    | "globe"
    | "shield-alert"
    | "folder-kanban";
  accentBg: string;
  accentText: string;
}

export interface GovWebsite {
  id: string;
  name: string;
  url: string;
  category: string;
  categoryId: GovCategoryId;
  description: string;
  isFavorite: boolean;
}

export const GOV_CATEGORIES: GovCategory[] = [
  {
    id: "jobs-recruitment",
    name: "Government Jobs & Recruitment",
    shortName: "Jobs & Recruitment",
    description: "Central & Bihar state recruitment boards, notifications, and online job applications.",
    iconName: "briefcase",
    accentBg: "#ECFDF5",
    accentText: "#047857",
  },
  {
    id: "admit-results-exams",
    name: "Admit Card, Results & Entrance Exams",
    shortName: "Admit Card & Exams",
    description: "NTA entrance tests, board exams, results, DigiLocker, and Bihar admission portals.",
    iconName: "graduation-cap",
    accentBg: "#EFF6FF",
    accentText: "#1D4ED8",
  },
  {
    id: "aadhaar-pan-identity",
    name: "Aadhaar, PAN & Identity Documents",
    shortName: "Aadhaar, PAN & ID",
    description: "UIDAI Aadhaar, PAN card, Passport, Voter ID, birth/death registration, and e-KYC.",
    iconName: "id-card",
    accentBg: "#F5F3FF",
    accentText: "#6D28D9",
  },
  {
    id: "bihar-rtps-certificates",
    name: "Bihar RTPS & Certificates",
    shortName: "Bihar RTPS",
    description: "Caste, Income, Residential, EWS, NCL certificates and Bihar public grievance portals.",
    iconName: "file-check",
    accentBg: "#ECFDF5",
    accentText: "#059669",
  },
  {
    id: "bihar-land-registry",
    name: "Bihar Land, Jamabandi & Registry",
    shortName: "Bihar Land & Bhumi",
    description: "Bihar Bhumi, Jamabandi, Apna Khata, Bhu Naksha, Dakhil Kharij, and Lagan payment.",
    iconName: "map-pin",
    accentBg: "#FFFBEB",
    accentText: "#B45309",
  },
  {
    id: "ration-food",
    name: "Ration Card & Food Department",
    shortName: "Ration & Food",
    description: "Bihar EPDS ration card services, NFSA food security, and One Nation One Ration Card.",
    iconName: "shopping-basket",
    accentBg: "#FFF1F2",
    accentText: "#BE123C",
  },
  {
    id: "scholarship-education",
    name: "Scholarship & Education",
    shortName: "Scholarship & Edu",
    description: "NSP, Bihar Post Matric Scholarship, Medhasoft, Student Credit Card, APAAR & universities.",
    iconName: "book-open",
    accentBg: "#F0FDF4",
    accentText: "#15803D",
  },
  {
    id: "pension-schemes",
    name: "Pension & Government Schemes",
    shortName: "Pension & Schemes",
    description: "Social security pension, PM Kisan, PM Awas, Ayushman Bharat, e-Shram, and labour cards.",
    iconName: "heart-handshake",
    accentBg: "#ECFEFF",
    accentText: "#0E7490",
  },
  {
    id: "driving-transport",
    name: "Driving Licence & Transport",
    shortName: "Transport & DL",
    description: "Parivahan, Sarathi DL, Vahan RC, e-Challan, IRCTC rail booking, and NHAI services.",
    iconName: "car",
    accentBg: "#EEF2FF",
    accentText: "#4338CA",
  },
  {
    id: "banking-pf-gst",
    name: "Banking, PF, GST & Financial Services",
    shortName: "Banking, PF & GST",
    description: "GST filing, EPFO passbook & claims, Udyam MSME, MCA, Jeevan Pramaan, and PFMS.",
    iconName: "landmark",
    accentBg: "#F8FAFC",
    accentText: "#334155",
  },
  {
    id: "electricity-bills",
    name: "Electricity & Bill Payment",
    shortName: "Electricity & Gas",
    description: "Bihar NBPDCL & SBPDCL electricity bills, BBPS payments, and LPG gas booking portals.",
    iconName: "zap",
    accentBg: "#FEFCE8",
    accentText: "#A16207",
  },
  {
    id: "csc-digital",
    name: "CSC & Digital Services",
    shortName: "CSC & Digital",
    description: "CSC Digital Seva, CSC registration, UMANG, GeM, e-GramSwaraj, and service portals.",
    iconName: "globe",
    accentBg: "#ECFDF5",
    accentText: "#047857",
  },
  {
    id: "complaints-rti-other",
    name: "Complaints, RTI & Other Government Portals",
    shortName: "Complaints & RTI",
    description: "Cyber crime reporting, CPGRAMS, RTI Online, e-Courts, India Post, NIELIT & FSSAI.",
    iconName: "shield-alert",
    accentBg: "#FEF2F2",
    accentText: "#B91C1C",
  },
  {
    id: "all-gov-directory",
    name: "All Government Websites Directory",
    shortName: "Master Directory",
    description: "Official central government web directories and unified national service portals.",
    iconName: "folder-kanban",
    accentBg: "#F0F9FF",
    accentText: "#0369A1",
  },
];

export const GOV_WEBSITES: GovWebsite[] = [
  // Category 1: Government Jobs & Recruitment
  {
    id: "job-ssc",
    name: "SSC",
    url: "https://ssc.gov.in/",
    category: "Government Jobs & Recruitment",
    categoryId: "jobs-recruitment",
    description: "Staff Selection Commission official portal for CGL, CHSL, MTS & GD recruitment.",
    isFavorite: false,
  },
  {
    id: "job-upsc",
    name: "UPSC",
    url: "https://upsc.gov.in/",
    category: "Government Jobs & Recruitment",
    categoryId: "jobs-recruitment",
    description: "Union Public Service Commission civil services, NDA, CDS & central exam portal.",
    isFavorite: false,
  },
  {
    id: "job-rrbapply",
    name: "Railway Recruitment Apply",
    url: "https://rrbapply.gov.in/",
    category: "Government Jobs & Recruitment",
    categoryId: "jobs-recruitment",
    description: "Unified Railway Recruitment Board portal for ALP, Technician, NTPC & Group D forms.",
    isFavorite: false,
  },
  {
    id: "job-indianrailways",
    name: "Indian Railways",
    url: "https://indianrailways.gov.in/",
    category: "Government Jobs & Recruitment",
    categoryId: "jobs-recruitment",
    description: "Official Ministry of Railways website for zones, RRC notices & railway recruitment.",
    isFavorite: false,
  },
  {
    id: "job-ibps",
    name: "IBPS",
    url: "https://www.ibps.in/",
    category: "Government Jobs & Recruitment",
    categoryId: "jobs-recruitment",
    description: "Institute of Banking Personnel Selection for PO, Clerk, SO & RRB bank exams.",
    isFavorite: false,
  },
  {
    id: "job-sbi-careers",
    name: "SBI Careers",
    url: "https://sbi.bank.in/web/careers",
    category: "Government Jobs & Recruitment",
    categoryId: "jobs-recruitment",
    description: "State Bank of India official careers page for PO, Clerk & Specialist Officer jobs.",
    isFavorite: false,
  },
  {
    id: "job-indiapost-gds",
    name: "India Post GDS",
    url: "https://indiapostgdsonline.gov.in/",
    category: "Government Jobs & Recruitment",
    categoryId: "jobs-recruitment",
    description: "Gramin Dak Sevak online engagement portal for application, merit list & verification.",
    isFavorite: false,
  },
  {
    id: "job-indiapost",
    name: "India Post",
    url: "https://www.indiapost.gov.in/",
    category: "Government Jobs & Recruitment",
    categoryId: "jobs-recruitment",
    description: "Department of Posts official portal for postal recruitment notices and services.",
    isFavorite: false,
  },
  {
    id: "job-employment-news",
    name: "Employment News",
    url: "https://employmentnews.gov.in/",
    category: "Government Jobs & Recruitment",
    categoryId: "jobs-recruitment",
    description: "Weekly government publication for central, state & PSU job vacancies across India.",
    isFavorite: false,
  },
  {
    id: "job-ncs",
    name: "National Career Service",
    url: "https://www.ncs.gov.in/",
    category: "Government Jobs & Recruitment",
    categoryId: "jobs-recruitment",
    description: "Ministry of Labour job seeker registration, career counseling & job fair portal.",
    isFavorite: false,
  },
  {
    id: "job-bpsc",
    name: "Bihar BPSC",
    url: "https://bpsc.bihar.gov.in/",
    category: "Government Jobs & Recruitment",
    categoryId: "jobs-recruitment",
    description: "Bihar Public Service Commission portal for TRE teacher, CCE & state officer exams.",
    isFavorite: false,
  },
  {
    id: "job-bihar-police",
    name: "Bihar Police",
    url: "https://police.bihar.gov.in/",
    category: "Government Jobs & Recruitment",
    categoryId: "jobs-recruitment",
    description: "Official Bihar Police portal for department notices, recruitment updates & citizen services.",
    isFavorite: false,
  },
  {
    id: "job-csbc-bihar",
    name: "CSBC Bihar",
    url: "https://csbc.bihar.gov.in/",
    category: "Government Jobs & Recruitment",
    categoryId: "jobs-recruitment",
    description: "Central Selection Board of Constable for Bihar Police Constable & Fireman recruitment.",
    isFavorite: false,
  },
  {
    id: "job-bssc-bihar",
    name: "BSSC Bihar",
    url: "https://bssc.bihar.gov.in/",
    category: "Government Jobs & Recruitment",
    categoryId: "jobs-recruitment",
    description: "Bihar Staff Selection Commission for Inter Level, Graduate Level & state clerical exams.",
    isFavorite: false,
  },
  {
    id: "job-btsc-bihar",
    name: "BTSC Bihar",
    url: "https://btsc.bihar.gov.in/",
    category: "Government Jobs & Recruitment",
    categoryId: "jobs-recruitment",
    description: "Bihar Technical Service Commission for ANM, JE, ITI instructor & technical posts.",
    isFavorite: false,
  },

  // Category 2: Admit Card, Results & Entrance Exams
  {
    id: "exam-nta",
    name: "NTA",
    url: "https://nta.ac.in/",
    category: "Admit Card, Results & Entrance Exams",
    categoryId: "admit-results-exams",
    description: "National Testing Agency main website for national entrance exam notifications & notices.",
    isFavorite: false,
  },
  {
    id: "exam-nta-portal",
    name: "NTA Exam Portal",
    url: "https://exams.nta.ac.in/",
    category: "Admit Card, Results & Entrance Exams",
    categoryId: "admit-results-exams",
    description: "Unified NTA examination portal for admit cards, answer keys, and scorecards.",
    isFavorite: false,
  },
  {
    id: "exam-jee-main",
    name: "JEE Main",
    url: "https://jeemain.nta.nic.in/",
    category: "Admit Card, Results & Entrance Exams",
    categoryId: "admit-results-exams",
    description: "Joint Entrance Examination (Main) registration, city slip, admit card & result portal.",
    isFavorite: false,
  },
  {
    id: "exam-neet",
    name: "NEET",
    url: "https://neet.nta.nic.in/",
    category: "Admit Card, Results & Entrance Exams",
    categoryId: "admit-results-exams",
    description: "National Eligibility cum Entrance Test (UG) medical entrance form & scorecard portal.",
    isFavorite: false,
  },
  {
    id: "exam-cuet",
    name: "CUET",
    url: "https://cuet.nta.nic.in/",
    category: "Admit Card, Results & Entrance Exams",
    categoryId: "admit-results-exams",
    description: "Common University Entrance Test portal for central & participating university admissions.",
    isFavorite: false,
  },
  {
    id: "exam-bihar-board",
    name: "Bihar Board",
    url: "https://biharboardonline.bihar.gov.in/",
    category: "Admit Card, Results & Entrance Exams",
    categoryId: "admit-results-exams",
    description: "BSEB official portal for Matric (10th), Inter (12th) registration, dummy & admit cards.",
    isFavorite: false,
  },
  {
    id: "exam-bihar-board-results",
    name: "Bihar Board Results",
    url: "https://result.biharboardonline.org/",
    category: "Admit Card, Results & Entrance Exams",
    categoryId: "admit-results-exams",
    description: "Official Bihar School Examination Board result portal for Class 10th & 12th marksheets.",
    isFavorite: false,
  },
  {
    id: "exam-cbse",
    name: "CBSE",
    url: "https://www.cbse.gov.in/",
    category: "Admit Card, Results & Entrance Exams",
    categoryId: "admit-results-exams",
    description: "Central Board of Secondary Education portal for board exam circulars, CTET & results.",
    isFavorite: false,
  },
  {
    id: "exam-digilocker",
    name: "DigiLocker",
    url: "https://www.digilocker.gov.in/",
    category: "Admit Card, Results & Entrance Exams",
    categoryId: "admit-results-exams",
    description: "Download verified digital marksheets, passing certificates & board migration documents.",
    isFavorite: false,
  },
  {
    id: "exam-nad",
    name: "National Academic Depository",
    url: "https://nad.gov.in/",
    category: "Admit Card, Results & Entrance Exams",
    categoryId: "admit-results-exams",
    description: "24x7 online storehouse of academic awards, degrees, diplomas & university certificates.",
    isFavorite: false,
  },
  {
    id: "exam-bcece",
    name: "BCECE Board",
    url: "https://bceceboard.bihar.gov.in/",
    category: "Admit Card, Results & Entrance Exams",
    categoryId: "admit-results-exams",
    description: "Bihar Combined Entrance Competitive Examination Board for Polytechnic, Paramedical & ITI.",
    isFavorite: false,
  },
  {
    id: "exam-bihar-ofss",
    name: "Bihar OFSS",
    url: "https://ofssbihar.net/",
    category: "Admit Card, Results & Entrance Exams",
    categoryId: "admit-results-exams",
    description: "Online Facilitation System for Students for Bihar Class 11th Intermediate admissions.",
    isFavorite: false,
  },

  // Category 3: Aadhaar, PAN & Identity Documents
  {
    id: "id-uidai",
    name: "UIDAI Aadhaar",
    url: "https://uidai.gov.in/",
    category: "Aadhaar, PAN & Identity Documents",
    categoryId: "aadhaar-pan-identity",
    description: "Official Unique Identification Authority of India portal for Aadhaar services & updates.",
    isFavorite: false,
  },
  {
    id: "id-myaadhaar",
    name: "My Aadhaar",
    url: "https://myaadhaar.uidai.gov.in/",
    category: "Aadhaar, PAN & Identity Documents",
    categoryId: "aadhaar-pan-identity",
    description: "Download e-Aadhaar, order PVC card, check bank seeding & update address online.",
    isFavorite: false,
  },
  {
    id: "id-pan-protean",
    name: "PAN Card Protean",
    url: "https://tinpan.proteantech.in/",
    category: "Aadhaar, PAN & Identity Documents",
    categoryId: "aadhaar-pan-identity",
    description: "Protean (formerly NSDL) portal for new PAN Form 49A, reprint & PAN correction.",
    isFavorite: false,
  },
  {
    id: "id-pan-utiitsl",
    name: "PAN Card UTIITSL",
    url: "https://www.pan.utiitsl.com/",
    category: "Aadhaar, PAN & Identity Documents",
    categoryId: "aadhaar-pan-identity",
    description: "UTIITSL official portal for PAN card application, correction, status track & e-PAN.",
    isFavorite: false,
  },
  {
    id: "id-incometax",
    name: "Income Tax e-Filing",
    url: "https://www.incometax.gov.in/",
    category: "Aadhaar, PAN & Identity Documents",
    categoryId: "aadhaar-pan-identity",
    description: "Instant e-PAN, PAN-Aadhaar linking status, ITR filing & tax verification portal.",
    isFavorite: false,
  },
  {
    id: "id-passport",
    name: "Passport Seva",
    url: "https://www.passportindia.gov.in/",
    category: "Aadhaar, PAN & Identity Documents",
    categoryId: "aadhaar-pan-identity",
    description: "Ministry of External Affairs portal for new passport, renewal, PCC & PSK appointment.",
    isFavorite: false,
  },
  {
    id: "id-voter",
    name: "Voter ID",
    url: "https://voters.eci.gov.in/",
    category: "Aadhaar, PAN & Identity Documents",
    categoryId: "aadhaar-pan-identity",
    description: "Voters' Service Portal for Form 6 new voter registration, Form 8 correction & e-EPIC.",
    isFavorite: false,
  },
  {
    id: "id-eci",
    name: "Election Commission",
    url: "https://eci.gov.in/",
    category: "Aadhaar, PAN & Identity Documents",
    categoryId: "aadhaar-pan-identity",
    description: "Election Commission of India official portal for electoral rolls, polling & results.",
    isFavorite: false,
  },
  {
    id: "id-digilocker",
    name: "DigiLocker",
    url: "https://www.digilocker.gov.in/",
    category: "Aadhaar, PAN & Identity Documents",
    categoryId: "aadhaar-pan-identity",
    description: "Digital wallet for authentic Aadhaar, PAN, Driving Licence, RC & government IDs.",
    isFavorite: false,
  },
  {
    id: "id-meripehchaan",
    name: "MeriPehchaan",
    url: "https://meripehchaan.gov.in/",
    category: "Aadhaar, PAN & Identity Documents",
    categoryId: "aadhaar-pan-identity",
    description: "National Single Sign-On (NSSO) platform for unified login across government portals.",
    isFavorite: false,
  },
  {
    id: "id-crsorgi",
    name: "Birth & Death Registration",
    url: "https://crsorgi.gov.in/",
    category: "Aadhaar, PAN & Identity Documents",
    categoryId: "aadhaar-pan-identity",
    description: "Civil Registration System (CRS) portal for official Birth & Death certificate services.",
    isFavorite: false,
  },
  {
    id: "id-census",
    name: "National Population Register / Census",
    url: "https://censusindia.gov.in/",
    category: "Aadhaar, PAN & Identity Documents",
    categoryId: "aadhaar-pan-identity",
    description: "Office of the Registrar General & Census Commissioner official data & NPR portal.",
    isFavorite: false,
  },

  // Category 4: Bihar RTPS & Certificates
  {
    id: "rtps-serviceplus",
    name: "Bihar RTPS / ServicePlus",
    url: "https://serviceonline.bihar.gov.in/",
    category: "Bihar RTPS & Certificates",
    categoryId: "bihar-rtps-certificates",
    description: "Main Bihar Right to Public Service portal to apply, track & download certificates.",
    isFavorite: false,
  },
  {
    id: "rtps-official-login",
    name: "RTPS Official Login",
    url: "https://serviceonline.bihar.gov.in/officials",
    category: "Bihar RTPS & Certificates",
    categoryId: "bihar-rtps-certificates",
    description: "Direct official login page for RTPS / ServicePlus Bihar operators and officials.",
    isFavorite: false,
  },
  {
    id: "rtps-bihar-gov",
    name: "Bihar Government",
    url: "https://state.bihar.gov.in/",
    category: "Bihar RTPS & Certificates",
    categoryId: "bihar-rtps-certificates",
    description: "Official Government of Bihar portal for all state departments, circulars & services.",
    isFavorite: false,
  },
  {
    id: "rtps-caste-cert",
    name: "Caste Certificate",
    url: "https://serviceonline.bihar.gov.in/",
    category: "Bihar RTPS & Certificates",
    categoryId: "bihar-rtps-certificates",
    description: "Apply online for Bihar Jati Praman Patra (CO, SDO & DM level) via RTPS.",
    isFavorite: false,
  },
  {
    id: "rtps-income-cert",
    name: "Income Certificate",
    url: "https://serviceonline.bihar.gov.in/",
    category: "Bihar RTPS & Certificates",
    categoryId: "bihar-rtps-certificates",
    description: "Apply online for Bihar Aay Praman Patra for scholarships, jobs & welfare schemes.",
    isFavorite: false,
  },
  {
    id: "rtps-residential-cert",
    name: "Residential Certificate",
    url: "https://serviceonline.bihar.gov.in/",
    category: "Bihar RTPS & Certificates",
    categoryId: "bihar-rtps-certificates",
    description: "Apply online for Bihar Niwas / Domicile Praman Patra at block, subdivision or DM level.",
    isFavorite: false,
  },
  {
    id: "rtps-ews-cert",
    name: "EWS Certificate",
    url: "https://serviceonline.bihar.gov.in/",
    category: "Bihar RTPS & Certificates",
    categoryId: "bihar-rtps-certificates",
    description: "Apply online for Economically Weaker Section (EWS) Income & Asset Certificate.",
    isFavorite: false,
  },
  {
    id: "rtps-ncl-cert",
    name: "Non-Creamy Layer Certificate",
    url: "https://serviceonline.bihar.gov.in/",
    category: "Bihar RTPS & Certificates",
    categoryId: "bihar-rtps-certificates",
    description: "Apply online for Bihar OBC / EBC Non-Creamy Layer (NCL) certificate for Central/State.",
    isFavorite: false,
  },
  {
    id: "rtps-lok-shikayat",
    name: "Bihar Lok Shikayat",
    url: "https://lokshikayat.bihar.gov.in/",
    category: "Bihar RTPS & Certificates",
    categoryId: "bihar-rtps-certificates",
    description: "Bihar Public Grievance Redressal portal to file & track citizen complaints online.",
    isFavorite: false,
  },
  {
    id: "rtps-bihar-directory",
    name: "Bihar Government Directory",
    url: "https://bihar.gov.in/",
    category: "Bihar RTPS & Certificates",
    categoryId: "bihar-rtps-certificates",
    description: "Central directory of Bihar state government websites, districts & citizen portals.",
    isFavorite: false,
  },

  // Category 5: Bihar Land, Jamabandi & Registry
  {
    id: "land-bihar-bhumi",
    name: "Bihar Bhumi",
    url: "https://biharbhumi.bihar.gov.in/",
    category: "Bihar Land, Jamabandi & Registry",
    categoryId: "bihar-land-registry",
    description: "Official Bihar Land Records portal for online mutation, LPC, parimarjan & land info.",
    isFavorite: false,
  },
  {
    id: "land-jamabandi",
    name: "Jamabandi Register",
    url: "https://biharbhumi.bihar.gov.in/",
    category: "Bihar Land, Jamabandi & Registry",
    categoryId: "bihar-land-registry",
    description: "View and print Bihar Jamabandi Panji-2 land ownership register by district & mauza.",
    isFavorite: false,
  },
  {
    id: "land-apna-khata",
    name: "Apna Khata",
    url: "https://biharbhumi.bihar.gov.in/",
    category: "Bihar Land, Jamabandi & Registry",
    categoryId: "bihar-land-registry",
    description: "Search Khata, Khesra & tenant details online on the Bihar Bhumi portal.",
    isFavorite: false,
  },
  {
    id: "land-bhu-naksha",
    name: "Bhu Naksha Bihar",
    url: "https://bhunaksha.bihar.gov.in/",
    category: "Bihar Land, Jamabandi & Registry",
    categoryId: "bihar-land-registry",
    description: "Digitized cadastral land parcel map viewer for Bihar plots, khasra & boundaries.",
    isFavorite: false,
  },
  {
    id: "land-dakhil-kharij",
    name: "Land Mutation / Dakhil Kharij",
    url: "https://biharbhumi.bihar.gov.in/",
    category: "Bihar Land, Jamabandi & Registry",
    categoryId: "bihar-land-registry",
    description: "Apply online for Dakhil Kharij (mutation) and check mutation application status.",
    isFavorite: false,
  },
  {
    id: "land-revenue-payment",
    name: "Land Revenue Payment",
    url: "https://biharbhumi.bihar.gov.in/",
    category: "Bihar Land, Jamabandi & Registry",
    categoryId: "bihar-land-registry",
    description: "Pay online Bhu-Lagan (land rent/revenue) and download official digital receipt.",
    isFavorite: false,
  },
  {
    id: "land-nibandhan",
    name: "Bihar Registration & Stamp",
    url: "https://nibandhan.bihar.gov.in/",
    category: "Bihar Land, Jamabandi & Registry",
    categoryId: "bihar-land-registry",
    description: "Bihar Property Registry, MVR stamp duty calculator, e-Challan & deed search portal.",
    isFavorite: false,
  },
  {
    id: "land-revenue-dept",
    name: "Bihar Revenue & Land Reforms Department",
    url: "https://land.bihar.gov.in/",
    category: "Bihar Land, Jamabandi & Registry",
    categoryId: "bihar-land-registry",
    description: "Department of Revenue & Land Reforms official portal for circulars & land surveys.",
    isFavorite: false,
  },

  // Category 6: Ration Card & Food Department
  {
    id: "food-bihar-sfc",
    name: "Bihar Food Department",
    url: "https://sfc.bihar.gov.in/",
    category: "Ration Card & Food Department",
    categoryId: "ration-food",
    description: "Bihar State Food & Civil Supplies Corporation portal for procurement & PDS updates.",
    isFavorite: false,
  },
  {
    id: "food-bihar-epds",
    name: "Bihar Ration Card / EPDS (Smart PDS)",
    url: "https://br.smartpds.nic.in/",
    category: "Ration Card & Food Department",
    categoryId: "ration-food",
    description: "Official Bihar Smart PDS 2.0 portal for RCMS ration card list, e-KYC & dealer details.",
    isFavorite: false,
  },
  {
    id: "food-ration-services",
    name: "Ration Card Services",
    url: "https://br.smartpds.nic.in/",
    category: "Ration Card & Food Department",
    categoryId: "ration-food",
    description: "Apply for new ration card, add/remove family members & track RC application status.",
    isFavorite: false,
  },
  {
    id: "food-aepds-bihar",
    name: "AePDS Bihar",
    url: "https://epos.bihar.gov.in/",
    category: "Ration Card & Food Department",
    categoryId: "ration-food",
    description: "Official Aadhaar-enabled Public Distribution System portal for ration distribution & FPS.",
    isFavorite: false,
  },
  {
    id: "food-epds-legacy",
    name: "EPDS Bihar (RCMS Reports)",
    url: "https://epds.bihar.gov.in/",
    category: "Ration Card & Food Department",
    categoryId: "ration-food",
    description: "Original Bihar e-PDS portal for RCMS reports, ration card status & department notices.",
    isFavorite: false,
  },
  {
    id: "food-epds-biharportal",
    name: "EPDS Bihar — Ration Card / RCMS",
    url: "https://epds.bihar.gov.in/",
    category: "Ration Card & Food Department",
    categoryId: "ration-food",
    description: "Official Food & Consumer Protection Department portal for ration card details, RCMS reports & notices.",
    isFavorite: false,
  },
  {
    id: "food-nfsa",
    name: "National Food Security Portal",
    url: "https://nfsa.gov.in/",
    category: "Ration Card & Food Department",
    categoryId: "ration-food",
    description: "Central NFSA portal for state-wise ration card search, transparency & PDS guidelines.",
    isFavorite: false,
  },
  {
    id: "food-onorc",
    name: "One Nation One Ration Card",
    url: "https://impds.nic.in/",
    category: "Ration Card & Food Department",
    categoryId: "ration-food",
    description: "Integrated Management of Public Distribution System (IMPDS) for inter-state portability.",
    isFavorite: false,
  },

  // Category 7: Scholarship & Education
  {
    id: "edu-nsp",
    name: "National Scholarship Portal",
    url: "https://scholarships.gov.in/",
    category: "Scholarship & Education",
    categoryId: "scholarship-education",
    description: "Central NSP portal for Pre-Matric, Post-Matric, MCM & Central Sector scholarships.",
    isFavorite: false,
  },
  {
    id: "edu-pms-bihar",
    name: "Bihar Post Matric Scholarship",
    url: "https://pmsonline.bihar.gov.in/",
    category: "Scholarship & Education",
    categoryId: "scholarship-education",
    description: "Bihar PMS portal for BC & EBC post-matric students (SC/ST students use scstpmsonline.bihar.gov.in).",
    isFavorite: false,
  },
  {
    id: "edu-medhasoft",
    name: "Bihar Medhasoft",
    url: "https://medhasoft.bihar.gov.in/",
    category: "Scholarship & Education",
    categoryId: "scholarship-education",
    description: "Mukhyamantri Balak/Balika Protsahan & Kanya Utthan Yojana scholarship portal.",
    isFavorite: false,
  },
  {
    id: "edu-bscc",
    name: "Bihar Student Credit Card",
    url: "https://www.7nishchay-yuvaupmission.bihar.gov.in/",
    category: "Scholarship & Education",
    categoryId: "scholarship-education",
    description: "7 Nishchay portal for Bihar Student Credit Card, KYP & Swayam Sahayata Bhatta.",
    isFavorite: false,
  },
  {
    id: "edu-bsdm",
    name: "Bihar Skill Development Mission",
    url: "https://www.biharskilldevelopmentmission.in/",
    category: "Scholarship & Education",
    categoryId: "scholarship-education",
    description: "Kushal Yuva Program (KYP) & skill training center registration portal in Bihar.",
    isFavorite: false,
  },
  {
    id: "edu-nios",
    name: "NIOS",
    url: "https://www.nios.ac.in/",
    category: "Scholarship & Education",
    categoryId: "scholarship-education",
    description: "National Institute of Open Schooling for 10th, 12th open admission, TMA & D.El.Ed.",
    isFavorite: false,
  },
  {
    id: "edu-ignou",
    name: "IGNOU",
    url: "https://www.ignou.ac.in/",
    category: "Scholarship & Education",
    categoryId: "scholarship-education",
    description: "Indira Gandhi National Open University admission, exam form, grade card & hall ticket.",
    isFavorite: false,
  },
  {
    id: "edu-abc",
    name: "Academic Bank of Credits",
    url: "https://www.abc.gov.in/",
    category: "Scholarship & Education",
    categoryId: "scholarship-education",
    description: "Create & manage student ABC ID for university credit transfer and degree records.",
    isFavorite: false,
  },
  {
    id: "edu-apaar",
    name: "APAAR ID",
    url: "https://apaar.education.gov.in/",
    category: "Scholarship & Education",
    categoryId: "scholarship-education",
    description: "Automated Permanent Academic Account Registry (One Nation One Student ID) portal.",
    isFavorite: false,
  },
  {
    id: "edu-ugc",
    name: "UGC",
    url: "https://www.ugc.gov.in/",
    category: "Scholarship & Education",
    categoryId: "scholarship-education",
    description: "University Grants Commission official portal for recognized universities & fellowships.",
    isFavorite: false,
  },
  {
    id: "edu-aicte",
    name: "AICTE",
    url: "https://www.aicte-india.org/",
    category: "Scholarship & Education",
    categoryId: "scholarship-education",
    description: "All India Council for Technical Education approvals, Pragati & Saksham scholarships.",
    isFavorite: false,
  },
  {
    id: "edu-ncert",
    name: "NCERT",
    url: "https://ncert.nic.in/",
    category: "Scholarship & Education",
    categoryId: "scholarship-education",
    description: "Download free NCERT textbooks, e-Pathshala resources & school curriculum PDFs.",
    isFavorite: false,
  },

  // Category 8: Pension & Government Schemes
  {
    id: "scheme-sspmis",
    name: "Bihar Social Security Pension",
    url: "https://www.sspmis.bihar.gov.in/",
    category: "Pension & Government Schemes",
    categoryId: "pension-schemes",
    description: "Bihar SSPMIS portal for Mukhyamantri Vriddhjan Pension, widow & disability pension.",
    isFavorite: false,
  },
  {
    id: "scheme-bihar-pension-info",
    name: "Bihar Government Pension Information",
    url: "https://state.bihar.gov.in/",
    category: "Pension & Government Schemes",
    categoryId: "pension-schemes",
    description: "Official Government of Bihar portal for state pension schemes, circulars & updates.",
    isFavorite: false,
  },
  {
    id: "scheme-nsap",
    name: "NSAP Pension",
    url: "https://nsap.nic.in/",
    category: "Pension & Government Schemes",
    categoryId: "pension-schemes",
    description: "National Social Assistance Programme for old age, widow & disability pension tracking.",
    isFavorite: false,
  },
  {
    id: "scheme-pmkisan",
    name: "PM Kisan",
    url: "https://pmkisan.gov.in/",
    category: "Pension & Government Schemes",
    categoryId: "pension-schemes",
    description: "PM-KISAN Samman Nidhi new farmer registration, e-KYC, beneficiary list & status.",
    isFavorite: false,
  },
  {
    id: "scheme-pmayg",
    name: "PM Awas Yojana Gramin",
    url: "https://pmayg.nic.in/",
    category: "Pension & Government Schemes",
    categoryId: "pension-schemes",
    description: "Pradhan Mantri Awas Yojana (Rural) beneficiary list, FTO tracking & housing status.",
    isFavorite: false,
  },
  {
    id: "scheme-pmay-urban",
    name: "PM Awas Yojana Urban",
    url: "https://pmay-urban.gov.in/",
    category: "Pension & Government Schemes",
    categoryId: "pension-schemes",
    description: "PMAY-U official portal for urban housing subsidy, application & beneficiary tracking.",
    isFavorite: false,
  },
  {
    id: "scheme-ayushman-beneficiary",
    name: "Ayushman Bharat Beneficiary",
    url: "https://beneficiary.nha.gov.in/",
    category: "Pension & Government Schemes",
    categoryId: "pension-schemes",
    description: "Verify eligibility, complete e-KYC & download Ayushman Golden Health Card (PM-JAY).",
    isFavorite: false,
  },
  {
    id: "scheme-nha",
    name: "National Health Authority",
    url: "https://nha.gov.in/",
    category: "Pension & Government Schemes",
    categoryId: "pension-schemes",
    description: "Official NHA portal for Ayushman Bharat PM-JAY & ABHA Digital Health Mission.",
    isFavorite: false,
  },
  {
    id: "scheme-eshram",
    name: "e-Shram",
    url: "https://eshram.gov.in/",
    category: "Pension & Government Schemes",
    categoryId: "pension-schemes",
    description: "Unorganized worker UAN registration, e-Shram card download & profile update.",
    isFavorite: false,
  },
  {
    id: "scheme-bocw-bihar",
    name: "Bihar Labour Card / BOCW",
    url: "https://bocw.bihar.gov.in/",
    category: "Pension & Government Schemes",
    categoryId: "pension-schemes",
    description: "Bihar Building & Other Construction Workers Welfare Board labour card registration.",
    isFavorite: false,
  },
  {
    id: "scheme-mgnrega",
    name: "MGNREGA",
    url: "https://nrega.nic.in/",
    category: "Pension & Government Schemes",
    categoryId: "pension-schemes",
    description: "Mahatma Gandhi NREGA job card list, muster roll, work demand & wage payment check.",
    isFavorite: false,
  },
  {
    id: "scheme-india-gov",
    name: "National Portal of India",
    url: "https://www.india.gov.in/",
    category: "Pension & Government Schemes",
    categoryId: "pension-schemes",
    description: "Unified Government of India portal for central & state citizen welfare information.",
    isFavorite: false,
  },
  {
    id: "scheme-myscheme",
    name: "MyScheme",
    url: "https://www.myscheme.gov.in/",
    category: "Pension & Government Schemes",
    categoryId: "pension-schemes",
    description: "National platform to discover eligible central & state government schemes by profile.",
    isFavorite: false,
  },

  // Category 9: Driving Licence & Transport
  {
    id: "trans-parivahan",
    name: "Parivahan Sewa",
    url: "https://parivahan.gov.in/",
    category: "Driving Licence & Transport",
    categoryId: "driving-transport",
    description: "Ministry of Road Transport & Highways main portal for DL, RC, permits & challans.",
    isFavorite: false,
  },
  {
    id: "trans-sarathi",
    name: "Driving Licence / Sarathi",
    url: "https://sarathi.parivahan.gov.in/",
    category: "Driving Licence & Transport",
    categoryId: "driving-transport",
    description: "Apply for Learner Licence, Driving Licence, renewal, slot booking & DL download.",
    isFavorite: false,
  },
  {
    id: "trans-vahan",
    name: "Vehicle Registration / Vahan",
    url: "https://vahan.parivahan.gov.in/",
    category: "Driving Licence & Transport",
    categoryId: "driving-transport",
    description: "Vehicle RC services, ownership transfer, hypothecation, fitness & road tax payment.",
    isFavorite: false,
  },
  {
    id: "trans-echallan",
    name: "e-Challan",
    url: "https://echallan.parivahan.gov.in/",
    category: "Driving Licence & Transport",
    categoryId: "driving-transport",
    description: "Check traffic violation e-Challan status by vehicle/DL number & pay online.",
    isFavorite: false,
  },
  {
    id: "trans-fancy",
    name: "Fancy Number",
    url: "https://fancy.parivahan.gov.in/",
    category: "Driving Licence & Transport",
    categoryId: "driving-transport",
    description: "Online booking & e-auction for VIP / choice vehicle registration numbers.",
    isFavorite: false,
  },
  {
    id: "trans-indianrailways",
    name: "Indian Railways",
    url: "https://indianrailways.gov.in/",
    category: "Driving Licence & Transport",
    categoryId: "driving-transport",
    description: "Official Indian Railways portal for passenger information, zones & railway services.",
    isFavorite: false,
  },
  {
    id: "trans-irctc",
    name: "IRCTC",
    url: "https://www.irctc.co.in/",
    category: "Driving Licence & Transport",
    categoryId: "driving-transport",
    description: "Official Indian Railway e-ticketing portal for train booking, PNR & cancellations.",
    isFavorite: false,
  },
  {
    id: "trans-rail-enquiry",
    name: "Railway Enquiry",
    url: "https://enquiry.indianrail.gov.in/",
    category: "Driving Licence & Transport",
    categoryId: "driving-transport",
    description: "National Train Enquiry System (NTES) for live train running status & schedules.",
    isFavorite: false,
  },
  {
    id: "trans-nhai",
    name: "NHAI",
    url: "https://nhai.gov.in/",
    category: "Driving Licence & Transport",
    categoryId: "driving-transport",
    description: "National Highways Authority of India portal for highway info, FASTag & tolls.",
    isFavorite: false,
  },

  // Category 10: Banking, PF, GST & Financial Services
  {
    id: "fin-gst",
    name: "GST Portal",
    url: "https://www.gst.gov.in/",
    category: "Banking, PF, GST & Financial Services",
    categoryId: "banking-pf-gst",
    description: "Official Goods & Services Tax portal for GSTIN registration, returns & e-payment.",
    isFavorite: false,
  },
  {
    id: "fin-epfo",
    name: "EPFO",
    url: "https://www.epfo.gov.in/",
    category: "Banking, PF, GST & Financial Services",
    categoryId: "banking-pf-gst",
    description: "Employees' Provident Fund Organisation portal for PF passbook, UAN & circulars.",
    isFavorite: false,
  },
  {
    id: "fin-epfo-member",
    name: "EPFO Member Portal",
    url: "https://unifiedportal-mem.epfindia.gov.in/memberinterface/",
    category: "Banking, PF, GST & Financial Services",
    categoryId: "banking-pf-gst",
    description: "Activate UAN, update KYC, file online PF withdrawal claims & transfer accounts.",
    isFavorite: false,
  },
  {
    id: "fin-esic",
    name: "ESIC",
    url: "https://www.esic.gov.in/",
    category: "Banking, PF, GST & Financial Services",
    categoryId: "banking-pf-gst",
    description: "Employees' State Insurance Corporation portal for insured person & medical benefits.",
    isFavorite: false,
  },
  {
    id: "fin-udyam",
    name: "Udyam Registration",
    url: "https://udyamregistration.gov.in/",
    category: "Banking, PF, GST & Financial Services",
    categoryId: "banking-pf-gst",
    description: "Free official MSME Udyam Registration certificate & update portal for businesses.",
    isFavorite: false,
  },
  {
    id: "fin-mca",
    name: "MCA",
    url: "https://www.mca.gov.in/",
    category: "Banking, PF, GST & Financial Services",
    categoryId: "banking-pf-gst",
    description: "Ministry of Corporate Affairs portal for company/LLP registration, DIN & filings.",
    isFavorite: false,
  },
  {
    id: "fin-nsdl",
    name: "NSDL",
    url: "https://nsdl.co.in/",
    category: "Banking, PF, GST & Financial Services",
    categoryId: "banking-pf-gst",
    description: "National Securities Depository Limited for demat, e-CAS & depository services.",
    isFavorite: false,
  },
  {
    id: "fin-sbi",
    name: "SBI",
    url: "https://sbi.co.in/",
    category: "Banking, PF, GST & Financial Services",
    categoryId: "banking-pf-gst",
    description: "State Bank of India official portal for net banking, YONO, loans & banking services.",
    isFavorite: false,
  },
  {
    id: "fin-rbi",
    name: "RBI",
    url: "https://www.rbi.org.in/",
    category: "Banking, PF, GST & Financial Services",
    categoryId: "banking-pf-gst",
    description: "Reserve Bank of India official website for banking regulations, IFSC & ombudsman.",
    isFavorite: false,
  },
  {
    id: "fin-nps",
    name: "NPS Trust",
    url: "https://npstrust.org.in/",
    category: "Banking, PF, GST & Financial Services",
    categoryId: "banking-pf-gst",
    description: "National Pension System Trust portal for NPS & Atal Pension Yojana (APY) services.",
    isFavorite: false,
  },
  {
    id: "fin-jeevan-pramaan",
    name: "Jeevan Pramaan",
    url: "https://jeevanpramaan.gov.in/",
    category: "Banking, PF, GST & Financial Services",
    categoryId: "banking-pf-gst",
    description: "Aadhaar-based Digital Life Certificate portal for central & state pensioners.",
    isFavorite: false,
  },
  {
    id: "fin-pfms",
    name: "PFMS",
    url: "https://pfms.nic.in/",
    category: "Banking, PF, GST & Financial Services",
    categoryId: "banking-pf-gst",
    description: "Public Financial Management System to track DBT scholarship & scheme payments.",
    isFavorite: false,
  },

  // Category 11: Electricity & Bill Payment
  {
    id: "util-nbpdcl",
    name: "NBPDCL",
    url: "https://www.nbpdcl.co.in/",
    category: "Electricity & Bill Payment",
    categoryId: "electricity-bills",
    description: "North Bihar Power Distribution Co. Ltd. for quick bill pay, new connection & receipts.",
    isFavorite: false,
  },
  {
    id: "util-sbpdcl",
    name: "SBPDCL",
    url: "https://www.sbpdcl.co.in/",
    category: "Electricity & Bill Payment",
    categoryId: "electricity-bills",
    description: "South Bihar Power Distribution Co. Ltd. for electricity bill view, payment & Suvidha.",
    isFavorite: false,
  },
  {
    id: "util-bsphcl",
    name: "BSPHCL",
    url: "https://www.bsphcl.co.in/",
    category: "Electricity & Bill Payment",
    categoryId: "electricity-bills",
    description: "Bihar State Power Holding Company Limited official portal for tenders & notices.",
    isFavorite: false,
  },
  {
    id: "util-npci",
    name: "NPCI / Bharat Bill Payment",
    url: "https://www.npci.org.in/",
    category: "Electricity & Bill Payment",
    categoryId: "electricity-bills",
    description: "National Payments Corporation of India for UPI, RuPay, AePS & BBPS bill systems.",
    isFavorite: false,
  },
  {
    id: "util-indianoil",
    name: "Indian Oil",
    url: "https://www.iocl.com/",
    category: "Electricity & Bill Payment",
    categoryId: "electricity-bills",
    description: "Indian Oil Corporation portal for Indane LPG, fuel stations & customer services.",
    isFavorite: false,
  },
  {
    id: "util-bharatgas",
    name: "Bharat Gas",
    url: "https://www.ebharatgas.com/",
    category: "Electricity & Bill Payment",
    categoryId: "electricity-bills",
    description: "e-BharatGas portal for online LPG refill booking, new connection & subsidy check.",
    isFavorite: false,
  },
  {
    id: "util-hpgas",
    name: "HP Gas",
    url: "https://myhpgas.in/",
    category: "Electricity & Bill Payment",
    categoryId: "electricity-bills",
    description: "myHPgas portal for HP LPG cylinder booking, KYC update & Ujjwala services.",
    isFavorite: false,
  },
  {
    id: "util-indane",
    name: "Indane Gas",
    url: "https://cx.indianoil.in/",
    category: "Electricity & Bill Payment",
    categoryId: "electricity-bills",
    description: "IndianOil Customer Portal for Indane LPG booking, portability & PAHAL subsidy.",
    isFavorite: false,
  },

  // Category 12: CSC & Digital Services
  {
    id: "csc-official",
    name: "CSC Official",
    url: "https://csc.gov.in/",
    category: "CSC & Digital Services",
    categoryId: "csc-digital",
    description: "Common Services Centres (CSC e-Governance) official corporate & scheme portal.",
    isFavorite: false,
  },
  {
    id: "csc-digitalseva",
    name: "Digital Seva Portal",
    url: "https://digitalseva.csc.gov.in/",
    category: "CSC & Digital Services",
    categoryId: "csc-digital",
    description: "CSC VLE login portal for G2C & B2C digital services, banking, PAN & bill payments.",
    isFavorite: false,
  },
  {
    id: "csc-register",
    name: "CSC Registration",
    url: "https://register.csc.gov.in/",
    category: "CSC & Digital Services",
    categoryId: "csc-digital",
    description: "Apply for new CSC VLE registration, check status & download CSC certificate.",
    isFavorite: false,
  },
  {
    id: "csc-academy",
    name: "CSC Academy",
    url: "https://cscacademy.org/",
    category: "CSC & Digital Services",
    categoryId: "csc-digital",
    description: "CSC Academy portal for TEC exam, BCC, CCC, PMGDISHA & digital literacy courses.",
    isFavorite: false,
  },
  {
    id: "csc-umang",
    name: "UMANG",
    url: "https://web.umang.gov.in/",
    category: "CSC & Digital Services",
    categoryId: "csc-digital",
    description: "Unified Mobile Application for New-age Governance — 1000+ govt services online.",
    isFavorite: false,
  },
  {
    id: "csc-services-india",
    name: "National Government Services Portal",
    url: "https://services.india.gov.in/",
    category: "CSC & Digital Services",
    categoryId: "csc-digital",
    description: "Single-window search for central and state online citizen services across India.",
    isFavorite: false,
  },
  {
    id: "csc-gem",
    name: "GeM",
    url: "https://gem.gov.in/",
    category: "CSC & Digital Services",
    categoryId: "csc-digital",
    description: "Government e-Marketplace for public procurement, seller registration & tenders.",
    isFavorite: false,
  },
  {
    id: "csc-egramswaraj",
    name: "e-GramSwaraj",
    url: "https://egramswaraj.gov.in/",
    category: "CSC & Digital Services",
    categoryId: "csc-digital",
    description: "Panchayati Raj portal for Gram Panchayat development plans, work & fund tracking.",
    isFavorite: false,
  },

  // Category 13: Complaints, RTI & Other Government Portals
  {
    id: "other-cybercrime",
    name: "Cyber Crime Complaint",
    url: "https://cybercrime.gov.in/",
    category: "Complaints, RTI & Other Government Portals",
    categoryId: "complaints-rti-other",
    description: "National Cyber Crime Reporting Portal for online financial fraud & cyber complaints.",
    isFavorite: false,
  },
  {
    id: "other-cpgrams",
    name: "CPGRAMS",
    url: "https://pgportal.gov.in/",
    category: "Complaints, RTI & Other Government Portals",
    categoryId: "complaints-rti-other",
    description: "Centralized Public Grievance Redress & Monitoring System for central ministries.",
    isFavorite: false,
  },
  {
    id: "other-rti",
    name: "RTI Online",
    url: "https://rtionline.gov.in/",
    category: "Complaints, RTI & Other Government Portals",
    categoryId: "complaints-rti-other",
    description: "File Right to Information (RTI) requests & first appeals online to central offices.",
    isFavorite: false,
  },
  {
    id: "other-consumer-helpline",
    name: "Consumer Helpline",
    url: "https://consumerhelpline.gov.in/",
    category: "Complaints, RTI & Other Government Portals",
    categoryId: "complaints-rti-other",
    description: "National Consumer Helpline (NCH) to register consumer complaints & track redressal.",
    isFavorite: false,
  },
  {
    id: "other-ecourts",
    name: "e-Courts",
    url: "https://ecourts.gov.in/",
    category: "Complaints, RTI & Other Government Portals",
    categoryId: "complaints-rti-other",
    description: "Check High Court & District Court case status, cause lists, CNR & court orders.",
    isFavorite: false,
  },
  {
    id: "other-egazette",
    name: "e-Gazette",
    url: "https://egazette.gov.in/",
    category: "Complaints, RTI & Other Government Portals",
    categoryId: "complaints-rti-other",
    description: "Official Gazette of India portal for central government notifications & name changes.",
    isFavorite: false,
  },
  {
    id: "other-indiacode",
    name: "India Code",
    url: "https://indiacode.gov.in/",
    category: "Complaints, RTI & Other Government Portals",
    categoryId: "complaints-rti-other",
    description: "Digital repository of all Central and State Acts, Bare Acts & Indian legislation.",
    isFavorite: false,
  },
  {
    id: "other-sancharsaathi",
    name: "Sanchar Saathi",
    url: "https://sancharsaathi.gov.in/",
    category: "Complaints, RTI & Other Government Portals",
    categoryId: "complaints-rti-other",
    description: "Block lost/stolen mobile phones (CEIR) & check SIMs registered on your Aadhaar.",
    isFavorite: false,
  },
  {
    id: "other-indiapost",
    name: "India Post",
    url: "https://www.indiapost.gov.in/",
    category: "Complaints, RTI & Other Government Portals",
    categoryId: "complaints-rti-other",
    description: "Official India Post portal for postal schemes, PIN code search & post office locator.",
    isFavorite: false,
  },
  {
    id: "other-indiapost-tracking",
    name: "Post Office Services & Tracking",
    url: "https://www.indiapost.gov.in/",
    category: "Complaints, RTI & Other Government Portals",
    categoryId: "complaints-rti-other",
    description: "Track Speed Post, Registered Post, parcel delivery status & calculate postage.",
    isFavorite: false,
  },
  {
    id: "other-nielit",
    name: "NIELIT",
    url: "https://www.nielit.gov.in/",
    category: "Complaints, RTI & Other Government Portals",
    categoryId: "complaints-rti-other",
    description: "National Institute of Electronics & IT for CCC, BCC, O-Level forms & admit cards.",
    isFavorite: false,
  },
  {
    id: "other-fssai",
    name: "FSSAI FoSCoS",
    url: "https://foscos.fssai.gov.in/",
    category: "Complaints, RTI & Other Government Portals",
    categoryId: "complaints-rti-other",
    description: "Food Safety Compliance System for new FSSAI food license, registration & renewal.",
    isFavorite: false,
  },

  // Category 14: All Government Websites Directory
  {
    id: "dir-services-india",
    name: "National Government Services Portal",
    url: "https://services.india.gov.in/",
    category: "All Government Websites Directory",
    categoryId: "all-gov-directory",
    description: "Comprehensive searchable portal of Indian government online citizen services.",
    isFavorite: false,
  },
  {
    id: "dir-goidirectory",
    name: "India Government Web Directory",
    url: "https://goidirectory.nic.in/",
    category: "All Government Websites Directory",
    categoryId: "all-gov-directory",
    description: "Official GOI Web Directory listing ministries, states, districts & PSU websites.",
    isFavorite: false,
  },
  {
    id: "dir-india-gov",
    name: "National Portal of India",
    url: "https://www.india.gov.in/",
    category: "All Government Websites Directory",
    categoryId: "all-gov-directory",
    description: "Official gateway of the Government of India with links to all national portals.",
    isFavorite: false,
  },
  // Uttar Pradesh Portals
  {
    id: "up-edistrict",
    name: "UP e-District (Caste / Income / Domicile)",
    url: "https://edistrict.up.gov.in/",
    category: "RTPS & Certificates",
    categoryId: "bihar-rtps-certificates",
    description: "Uttar Pradesh online Jati, Aay, Niwas, Birth & Death certificates portal.",
    isFavorite: false,
  },
  {
    id: "up-bhulekh",
    name: "UP Bhulekh (Khatauni / Land Record)",
    url: "https://upbhulekh.gov.in/",
    category: "Land & Registry",
    categoryId: "bihar-land-registry",
    description: "Uttar Pradesh Khatauni, Gata, Khasra & land record verification.",
    isFavorite: false,
  },
  {
    id: "up-fcs-ration",
    name: "UP Ration Card (FCS UP)",
    url: "https://fcs.up.gov.in/",
    category: "Ration & Food Security",
    categoryId: "ration-food",
    description: "Uttar Pradesh NFSA ration card list, status & apply portal.",
    isFavorite: false,
  },
  {
    id: "up-scholarship",
    name: "UP Scholarship Portal",
    url: "https://scholarship.up.gov.in/",
    category: "Scholarships & Education",
    categoryId: "scholarship-education",
    description: "Pre-Matric, Post-Matric & Dashmottar UP student scholarships.",
    isFavorite: false,
  },
  {
    id: "up-upsssc",
    name: "UPSSSC (Uttar Pradesh Jobs)",
    url: "https://upsssc.gov.in/",
    category: "Jobs & Recruitment",
    categoryId: "jobs-recruitment",
    description: "UP PET, Lekhpal, VDO & Subordinate Services recruitment portal.",
    isFavorite: false,
  },
  // Jharkhand Portals
  {
    id: "jh-jharsewa",
    name: "JharSewa (Jharkhand RTPS / Certificates)",
    url: "https://jharsewa.jharkhand.gov.in/",
    category: "RTPS & Certificates",
    categoryId: "bihar-rtps-certificates",
    description: "Jharkhand Caste, Income, Residential & local certificate services.",
    isFavorite: false,
  },
  {
    id: "jh-jharbhoomi",
    name: "JharBhoomi (Jharkhand Land Record)",
    url: "https://jharbhoomi.jharkhand.gov.in/",
    category: "Land & Registry",
    categoryId: "bihar-land-registry",
    description: "Jharkhand Apna Khata, Jamabandi, online lagan & mutation status.",
    isFavorite: false,
  },
  {
    id: "jh-aahar",
    name: "Jharkhand Aahar (Ration Card)",
    url: "https://aahar.jharkhand.gov.in/",
    category: "Ration & Food Security",
    categoryId: "ration-food",
    description: "Jharkhand PDS ration card list, dealer details & e-KYC status.",
    isFavorite: false,
  },
  {
    id: "jh-ekalyan",
    name: "e-Kalyan Jharkhand Scholarship",
    url: "https://ekalyan.cgg.gov.in/",
    category: "Scholarships & Education",
    categoryId: "scholarship-education",
    description: "Jharkhand Post-Matric SC/ST/BC student scholarship portal.",
    isFavorite: false,
  },
  // Madhya Pradesh Portals
  {
    id: "mp-edistrict",
    name: "MP e-District (Lok Seva)",
    url: "https://mpedistrict.gov.in/",
    category: "RTPS & Certificates",
    categoryId: "bihar-rtps-certificates",
    description: "Madhya Pradesh Caste, Income, Domicile & citizen certificates.",
    isFavorite: false,
  },
  {
    id: "mp-bhulekh",
    name: "MP Bhulekh (Land Records)",
    url: "https://mpbhulekh.gov.in/",
    category: "Land & Registry",
    categoryId: "bihar-land-registry",
    description: "Madhya Pradesh Khasra, Khatauni, Naksha & certified land copies.",
    isFavorite: false,
  },
  {
    id: "mp-esb",
    name: "MP ESB (Vyapam / PEB Jobs)",
    url: "https://esb.mp.gov.in/",
    category: "Jobs & Recruitment",
    categoryId: "jobs-recruitment",
    description: "Madhya Pradesh Employees Selection Board exam forms & admit cards.",
    isFavorite: false,
  },
  // Rajasthan Portals
  {
    id: "rj-sso",
    name: "Rajasthan SSO / e-Mitra Portal",
    url: "https://sso.rajasthan.gov.in/",
    category: "CSC & Digital Services",
    categoryId: "csc-digital",
    description: "Single Sign-On gateway for Rajasthan e-Mitra, jobs & citizen services.",
    isFavorite: false,
  },
  {
    id: "rj-apnakhata",
    name: "Rajasthan Apna Khata (Land Record)",
    url: "https://apnakhata.rajasthan.gov.in/",
    category: "Land & Registry",
    categoryId: "bihar-land-registry",
    description: "Rajasthan online Jamabandi, Khasra & Bhu-Naksha records.",
    isFavorite: false,
  },
  {
    id: "rj-rpsc",
    name: "RPSC (Rajasthan Public Service)",
    url: "https://rpsc.rajasthan.gov.in/",
    category: "Jobs & Recruitment",
    categoryId: "jobs-recruitment",
    description: "Rajasthan state recruitment notifications, admit cards & results.",
    isFavorite: false,
  },
  // Delhi Portals
  {
    id: "dl-edistrict",
    name: "e-District Delhi (Certificates & Welfare)",
    url: "https://edistrict.delhigovt.nic.in/",
    category: "RTPS & Certificates",
    categoryId: "bihar-rtps-certificates",
    description: "Delhi Income, Caste, Domicile, Pension & citizen online services.",
    isFavorite: false,
  },
  {
    id: "dl-ration",
    name: "Delhi Ration Card (NFS Delhi)",
    url: "https://nfs.delhigovt.nic.in/",
    category: "Ration & Food Security",
    categoryId: "ration-food",
    description: "National Food Security portal for Delhi ration card status & e-ration card.",
    isFavorite: false,
  },
];

export const GOV_CATEGORY_SEARCH_ALIASES: Record<GovCategoryId, string> = {
  "jobs-recruitment":
    "naukri naukari bharti vacancy sarkari job form recruitment apply नौकरी भर्ती सरकारी",
  "admit-results-exams":
    "parinam result admit card pravesh patra exam form marksheet परिणाम प्रवेश पत्र परीक्षा",
  "aadhaar-pan-identity":
    "pehchan patra id card document kyc पहचान आधार पैन",
  "bihar-rtps-certificates":
    "praman patra certificate rtps service plus bihar प्रमाण पत्र",
  "bihar-land-registry":
    "jamin zameen bhumi khata khesra khasra jamabandi rasid lagan naksha registry जमीन खाता खेसरा जमाबंदी रसीद",
  "ration-food":
    "rashan rasan ration card khadya anaj dealer ekyc rcms राशन कार्ड अनाज",
  "scholarship-education":
    "chhatravritti scholarship padhai school college university छात्रवृत्ति पढ़ाई",
  "pension-schemes":
    "yojana scheme sahayata labh योजना",
  "driving-transport":
    "gadi bike car vahan yatra ticket driving licence license गाड़ी वाहन टिकट",
  "banking-pf-gst":
    "paisa bank khata tax business pf gst पैसा बैंक",
  "electricity-bills":
    "bijli bijlee light bill payment recharge gas cylinder बिजली बिल गैस",
  "csc-digital":
    "csc vle kendra digital seva",
  "complaints-rti-other":
    "shikayat complaint madad शिकायत",
  "all-gov-directory":
    "sarkari website list directory सरकारी वेबसाइट",
};

export const GOV_SITE_SEARCH_ALIASES: Record<string, string> = {
  // Jobs
  "job-bpsc": "teacher shikshak tre daroga officer bihar",
  "job-bihar-police": "sipahi daroga constable police bharti",
  "job-csbc-bihar": "sipahi constable fireman bihar police",
  "job-indiapost-gds": "dak sevak post office",
  // Exams
  "exam-bihar-board": "10th 12th matric inter bseb dummy registration",
  "exam-bihar-board-results": "10th 12th matric inter bseb result",
  "exam-bihar-ofss": "11th inter admission college",
  // Identity
  "id-uidai": "aadhar adhaar",
  "id-myaadhaar": "aadhar adhaar pvc download address sudhar आधार डाउनलोड",
  "id-pan-protean": "pancard pan card nsdl",
  "id-pan-utiitsl": "pancard pan card uti",
  "id-incometax": "itr tax epan link aadhar",
  "id-passport": "videsh yatra passport",
  "id-voter": "matdata chunav epic voter card",
  "id-crsorgi": "janam mrityu birth death praman patra",
  // Bihar RTPS
  "rtps-serviceplus": "jati aay niwas awasiya ews ncl praman patra tatkal जाति आय निवास प्रमाण",
  "rtps-caste-cert": "jati jaati caste praman patra जाति",
  "rtps-income-cert": "aay amdani income praman patra आय",
  "rtps-residential-cert": "niwas niwasya awasiya domicile residence praman patra निवास आवासीय",
  "rtps-ews-cert": "ews garib savarna praman patra",
  "rtps-ncl-cert": "ncl obc ebc pichhda praman patra",
  // Bihar Land
  "land-bihar-bhumi": "khata khesra jamabandi dakhil kharij parimarjan rasid lagan lpc",
  "land-jamabandi": "panji 2 register khata khesra",
  "land-apna-khata": "khata khesra khasra plot",
  "land-bhu-naksha": "naksha map khesra plot",
  "land-dakhil-kharij": "mutation dakhil kharij status",
  "land-revenue-payment": "rasid lagan bhu lagan tax",
  "land-nibandhan": "registry kewala jamin likhai stamp",
  // Ration
  "food-bihar-epds": "rashan rasan smart pds rcms list ekyc राशन सूची",
  "food-ration-services": "rashan rasan naya ration card sudhar",
  "food-aepds-bihar": "rashan rasan ekyc dealer epos",
  "food-epds-legacy": "rashan rasan epds old rcms",
  "food-epds-biharportal": "rashan rasan biharportal rcms status",
  // Scholarship
  "edu-nsp": "chhatravritti scholarship",
  "edu-pms-bihar": "chhatravritti post matric sc st bc ebc",
  "edu-medhasoft": "protsahan kanya utthan 10th 12th 10000 25000",
  "edu-bscc": "student credit card kyp bhatta 4 lakh loan",
  // Pension & Schemes
  "scheme-sspmis": "pension vriddhjan bridhajan budhapa vidhwa widow viklang divyang पेंशन वृद्धजन विधवा",
  "scheme-bihar-pension-info": "pension vriddhjan budhapa",
  "scheme-nsap": "pension vriddhjan budhapa",
  "scheme-pmkisan": "kisan kheti samman nidhi 2000 ekyc",
  "scheme-pmayg": "awas ghar makan gramin",
  "scheme-pmay-urban": "awas ghar makan shahri",
  "scheme-ayushman-beneficiary": "ayushman golden card ilaj hospital 5 lakh",
  "scheme-eshram": "majdoor shramik card",
  "scheme-bocw-bihar": "majdoor labour shramik card",
  "scheme-mgnrega": "nrega job card majdoori",
  // Transport
  "trans-parivahan": "dl rc challan gadi",
  "trans-sarathi": "driving licence license dl learner",
  "trans-vahan": "rc vehicle gadi malik",
  "trans-echallan": "traffic challan jurmana",
  "trans-irctc": "train rail ticket booking",
  "trans-rail-enquiry": "train live status",
  // Finance
  "fin-epfo": "pf epf uan passbook",
  "fin-epfo-member": "pf epf uan kyc withdrawal",
  "fin-udyam": "msme business udyog certificate",
  "fin-jeevan-pramaan": "pension life certificate",
  // Electricity & Gas
  "util-nbpdcl": "bijli bijlee electricity light bill north bihar बिजली बिल",
  "util-sbpdcl": "bijli bijlee electricity light bill south bihar बिजली बिल",
  "util-bsphcl": "bijli electricity bihar",
  "util-npci": "upi bbps bijli bill",
  "util-indianoil": "gas cylinder lpg indane",
  "util-bharatgas": "gas cylinder lpg bharat",
  "util-hpgas": "gas cylinder lpg hp",
  "util-indane": "gas cylinder lpg indane",
  // Complaints & Other
  "other-cybercrime": "cyber fraud thagi complaint",
  "other-ecourts": "court case mukadma",
  "other-sancharsaathi": "sim mobile chori block",
  "other-indiapost-tracking": "speed post parcel tracking dak",
};

export function matchesGovSearch(
  item: Pick<GovWebsite, "id" | "name" | "description" | "category" | "categoryId"> &
    Partial<Pick<GovWebsite, "url">>,
  rawQuery: string
): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;

  const haystack = [
    item.id,
    item.name,
    item.description,
    item.category,
    item.url ?? "",
    GOV_CATEGORY_SEARCH_ALIASES[item.categoryId] ?? "",
    GOV_SITE_SEARCH_ALIASES[item.id] ?? "",
  ]
    .join(" ")
    .toLowerCase();

  const tokens = q.split(/\s+/).filter(Boolean);
  return tokens.every((token) => haystack.includes(token));
}

export type GovScope = "all" | "bihar" | "central";

const BIHAR_SCOPE_RE =
  /bihar|rtps|epds|smartpds|epos\.bihar|medhasoft|sspmis|7nishchay|skillmissionbihar|bocw|nbpdcl|sbpdcl|bsphcl|bpsc|csbc|bssc|btsc|bcece|ofss|nibandhan|lokshikayat|sfc\.bihar/i;

export function getGovScope(
  item: Pick<GovWebsite, "name" | "url" | "categoryId">
): "bihar" | "central" {
  if (
    item.categoryId === "bihar-rtps-certificates" ||
    item.categoryId === "bihar-land-registry"
  ) {
    return "bihar";
  }
  if (BIHAR_SCOPE_RE.test(`${item.name} ${item.url}`)) {
    return "bihar";
  }
  return "central";
}


/**
 * Domain trust labelling. A .gov.in/.nic.in/.ac.in host is a government
 * website. Some legitimate official bodies (IBPS, SBI, RBI, IRCTC, state
 * boards/PSUs, PAN agencies, LPG companies...) run their official sites on
 * other domains; those are labelled "Official body" so they are never
 * presented as government portals. Anything else is flagged for domain
 * verification instead of being called official.
 */
export type PortalDomainKind = "gov" | "official-body" | "verify";

const OFFICIAL_BODY_DOMAINS = [
  "ibps.in",
  "sbi.co.in",
  "sbi.bank.in",
  "proteantech.in",
  "biharskilldevelopmentmission.in",
  "biharboardonline.com",
  "biharboardonline.org",
  "ofssbihar.net",
  "protean-tinpan.com",
  "utiitsl.com",
  "skillmissionbihar.org",
  "aicte-india.org",
  "irctc.co.in",
  "nsdl.co.in",
  "nsdl.com",
  "rbi.org.in",
  "npstrust.org.in",
  "nbpdcl.co.in",
  "sbpdcl.co.in",
  "bsphcl.co.in",
  "npci.org.in",
  "iocl.com",
  "indianoil.in",
  "ebharatgas.com",
  "myhpgas.in",
  "cscacademy.org",
  "licindia.in",
  "maandhan.in",
];

export function getPortalHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export function getPortalDomainKind(url: string): PortalDomainKind {
  const host = getPortalHostname(url).toLowerCase();
  if (!host) return "verify";
  if (
    host.endsWith(".gov.in") ||
    host.endsWith(".nic.in") ||
    host.endsWith(".ac.in") ||
    host === "gov.in" ||
    host === "nic.in"
  ) {
    return "gov";
  }
  if (
    OFFICIAL_BODY_DOMAINS.some(
      (domain) => host === domain || host.endsWith(`.${domain}`)
    )
  ) {
    return "official-body";
  }
  return "verify";
}

export const PORTAL_DOMAIN_KIND_LABEL: Record<PortalDomainKind, string> = {
  gov: "Govt website",
  "official-body": "Official body",
  verify: "Non-gov — verify domain",
};

export interface RequiredDocChecklist {
  title: string;
  docs: string[];
  note?: string;
}

export const GOV_REQUIRED_DOCS: Record<string, RequiredDocChecklist> = {
  "rtps-serviceplus": {
    title: "Bihar RTPS / ServicePlus (Jati, Aay, Niwas)",
    docs: [
      "Applicant Aadhaar Card (front & back)",
      "Passport-size Photo (JPG, 20-50 KB)",
      "Self-Declaration Form (Swabhiman Patra) signed",
      "Active Mobile Number & Email ID for OTP/Download",
    ],
    note: "Aadhaar OTP or physical verification may apply for Tatkal / DM level.",
  },
  "rtps-caste-cert": {
    title: "Bihar Caste Certificate (Jati Praman Patra)",
    docs: [
      "Aadhaar Card of Applicant",
      "Passport-size Photo (with signature)",
      "Father/Family Land Khatiyan or Old Caste Proof",
      "Self-Declaration Form (Form-I)",
    ],
    note: "For married women, caste proof is verified from father's side.",
  },
  "rtps-income-cert": {
    title: "Bihar Income Certificate (Aay Praman Patra)",
    docs: [
      "Aadhaar Card of Applicant",
      "Passport-size Photo",
      "Self-Declaration of Annual Family Income",
      "Salary Slip / Pension / Agriculture Income Proof (if applicable)",
    ],
  },
  "rtps-residential-cert": {
    title: "Bihar Residential Certificate (Niwas / Awasiya)",
    docs: [
      "Aadhaar Card / Voter ID",
      "Passport-size Photo",
      "Electricity Bill / Ration Card / Land Receipt (Address Proof)",
      "Self-Declaration Form",
    ],
  },
  "rtps-ews-cert": {
    title: "Bihar EWS Certificate",
    docs: [
      "Aadhaar Card & Passport-size Photo",
      "Caste / Income / Residential Certificates (RTPS)",
      "Land & Property Declaration (below EWS limit)",
      "Self-Declaration Affidavit (Form-I)",
    ],
  },
  "rtps-ncl-cert": {
    title: "Bihar Non-Creamy Layer (NCL) Certificate",
    docs: [
      "Aadhaar Card & Passport-size Photo",
      "Existing Caste, Income & Residential Certificates",
      "Parents' Income / ITR / Salary Details",
      "Self-Declaration Form (Form-XI / XVIII)",
    ],
  },
  "id-uidai": {
    title: "Aadhaar Services (UIDAI)",
    docs: [
      "12-Digit Aadhaar Number or 28-Digit Enrolment ID (EID)",
      "Registered Mobile Number for OTP",
      "Valid PoA / PoI Document (for Address/Name update)",
    ],
  },
  "id-myaadhaar": {
    title: "My Aadhaar (Download / PVC / Address Update)",
    docs: [
      "Aadhaar Number & Registered Mobile OTP",
      "Valid Address Proof PDF (Electricity Bill / Bank Passbook / Voter ID / Rent Agreement)",
      "Online fee payment for Aadhaar PVC Card order (check the current fee on the UIDAI site)",
    ],
  },
  "id-pan-protean": {
    title: "New PAN Card / Correction (Protean NSDL)",
    docs: [
      "Aadhaar Card (for e-KYC / DOB / Address proof)",
      "2 Passport-size Photos (213×213 px, 300 DPI)",
      "Signature Scan (on white paper)",
      "Supporting Proof for Name/DOB Correction (if any)",
    ],
  },
  "id-pan-utiitsl": {
    title: "PAN Card Services (UTIITSL)",
    docs: [
      "Aadhaar Card / Voter ID / Passport",
      "2 Passport-size Photos (3.5×2.5 cm)",
      "Signature Scan & Active Mobile/Email",
      "Old PAN Copy (for Reprint / Correction)",
    ],
  },
  "id-passport": {
    title: "Passport Seva (Fresh / Renewal)",
    docs: [
      "Aadhaar Card & PAN Card",
      "Birth Proof (10th Marksheet / Birth Certificate)",
      "Address Proof (Bank Passbook / Electricity Bill / Voter ID)",
      "Old Passport (for Renewal / Re-issue)",
    ],
  },
  "id-voter": {
    title: "Voter ID (Form 6 / Form 8 / e-EPIC)",
    docs: [
      "Aadhaar Card & Passport-size Photo",
      "Age Proof (Birth Certificate / 10th Marksheet / Aadhaar)",
      "Address Proof (Ration Card / Electricity Bill / Bank Passbook)",
      "Family Member EPIC Number (optional for verification)",
    ],
  },
  "id-crsorgi": {
    title: "Birth & Death Registration",
    docs: [
      "Hospital Discharge / Birth Slip or Death Memo",
      "Parents' Aadhaar Cards (for Birth) / Deceased & Applicant Aadhaar",
      "Affidavit / Ward Councillor Letter (if delayed > 1 year)",
    ],
  },
  "land-bihar-bhumi": {
    title: "Bihar Bhumi (Dakhil Kharij / LPC / Parimarjan)",
    docs: [
      "Registered Sale Deed (Kewala) PDF",
      "Jamabandi Number, Khata & Khesra Details",
      "Applicant Aadhaar Card & Mobile Number",
      "Previous Lagan Receipt (if available)",
    ],
  },
  "land-dakhil-kharij": {
    title: "Land Mutation / Dakhil Kharij",
    docs: [
      "Scanned Sale Deed (Kewala) / Gift Deed PDF",
      "Seller & Buyer Aadhaar / Details",
      "Khata, Khesra, Mauza, Halka & Rakba Details",
      "Self-Declaration Affidavit (if required)",
    ],
  },
  "food-bihar-epds": {
    title: "Bihar Ration Card / Smart PDS",
    docs: [
      "Aadhaar Card of All Family Members",
      "Bank Passbook Front Page (Head of Family)",
      "Residential Certificate (Niwas) & Income Certificate",
      "Family Group Photo & Signature/Thumb",
    ],
  },
  "food-ration-services": {
    title: "New Ration Card / Member Addition",
    docs: [
      "Head of Family & Member Aadhaar Cards",
      "Bihar Residential & Income Certificates (RTPS)",
      "Bank Passbook Copy & Family Photo",
      "Affidavit / Marriage or Birth Certificate (for member add)",
    ],
  },
  "edu-pms-bihar": {
    title: "Bihar Post Matric Scholarship (PMS)",
    docs: [
      "Aadhaar Card & Bank Passbook (NPCI Aadhaar-seeded)",
      "10th/12th/Last Exam Marksheet",
      "Bonafide Certificate & Fee Receipt from College",
      "Bihar Caste, Income & Residential Certificates (RTPS)",
    ],
  },
  "edu-medhasoft": {
    title: "Bihar Medhasoft (Protsahan / Kanya Utthan)",
    docs: [
      "10th / 12th / Graduation Marksheet & Admit Card",
      "Aadhaar Card (matching marksheet name & DOB)",
      "Aadhaar-seeded Bank Account Passbook",
      "Income / Caste Certificate (where applicable)",
    ],
  },
  "edu-bscc": {
    title: "Bihar Student Credit Card (7 Nishchay)",
    docs: [
      "Aadhaar Card & PAN Card (Applicant & Co-applicant)",
      "10th & 12th Marksheets + Admission Letter",
      "College Fee Structure & Bonafide Certificate",
      "Residential Certificate & 2 Passport Photos",
    ],
  },
  "scheme-pmkisan": {
    title: "PM Kisan Samman Nidhi (Registration / e-KYC)",
    docs: [
      "Aadhaar Card (linked to Mobile & Bank NPCI)",
      "Land Ownership Papers (LPC / Jamabandi / Khatiyan)",
      "Bank Account Passbook (Aadhaar seeded)",
      "Ration Card Number",
    ],
  },
  "scheme-sspmis": {
    title: "Bihar Social Security Pension (SSPMIS)",
    docs: [
      "Aadhaar Card (Age 60+ for Old Age Pension)",
      "Bank Passbook Copy",
      "Voter ID / Age Proof",
      "Death Certificate (for Widow) / UDID Card (for Divyang)",
    ],
  },
  "scheme-ayushman-beneficiary": {
    title: "Ayushman Bharat Card (PM-JAY)",
    docs: [
      "Aadhaar Card & Registered Mobile OTP",
      "Ration Card (NFSA / Bihar EPDS) for Family Verification",
    ],
  },
  "scheme-eshram": {
    title: "e-Shram Card Registration",
    docs: [
      "Aadhaar Card (Mobile OTP or Biometric)",
      "Bank Account Number & IFSC Code",
      "Nominee Details & Occupation Type",
    ],
  },
  "scheme-bocw-bihar": {
    title: "Bihar Labour Card (BOCW)",
    docs: [
      "Aadhaar Card & Bank Passbook",
      "Passport-size Photo",
      "90 Days Construction Work Experience Certificate / Self-Declaration",
      "Family Details & Mobile Number",
    ],
  },
  "trans-sarathi": {
    title: "Driving Licence (Sarathi Parivahan)",
    docs: [
      "Aadhaar Card (for contactless e-KYC)",
      "Passport-size Photo & Signature Scan",
      "Age & Address Proof (10th Marksheet / PAN / Passport)",
      "Form 1 / Form 1A Medical Certificate (if age 40+ or Transport DL)",
    ],
  },
  "fin-epfo-member": {
    title: "EPFO Member Portal (UAN / PF Claim)",
    docs: [
      "12-Digit UAN Number & Password",
      "Aadhaar-linked Mobile Number for OTP",
      "Verified Bank Account / Cancelled Cheque (for Form 31/19)",
      "PAN Card (if service < 5 years)",
    ],
  },
  "fin-udyam": {
    title: "Udyam MSME Registration",
    docs: [
      "Aadhaar Card of Proprietor / Partner",
      "PAN Card & Bank Account Details",
      "Business Name, Address & NIC Activity Code",
    ],
  },
  "other-fssai": {
    title: "FSSAI Food License / Registration (FoSCoS)",
    docs: [
      "Aadhaar Card & PAN Card of Owner",
      "Passport-size Photo",
      "Shop Address Proof (Electricity Bill / Rent Agreement + NOC)",
    ],
  },
};
