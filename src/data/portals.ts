export interface PortalSublink {
  title: string;
  desc: string;
  url: string;
}

export interface PortalShortcut {
  id: string;
  title: string;
  subtitle: string;
  short_desc: string;
  category: "identity" | "transport" | "welfare" | "utilities" | "jobs" | "bihar";
  badge: string;
  iconBg: string;
  sublinks: PortalSublink[];
}

export const PORTAL_TABS = [
  { id: "all", label: "All Portals" },
  { id: "identity", label: "Identity & Cards" },
  { id: "transport", label: "Transport & Vehicles" },
  { id: "welfare", label: "Farmer & Welfare" },
  { id: "jobs", label: "Jobs, Exams & Schemes" },
  { id: "bihar", label: "Bihar Special" },
  { id: "utilities", label: "Utilities & Finance" },
] as const;

export const PORTAL_SHORTCUTS: PortalShortcut[] = [
  {
    "id": "aadhaar",
    "title": "Aadhaar Services",
    "subtitle": "UIDAI Portal",
    "short_desc": "Download e-Aadhaar PDF, order PVC card, verify mobile number & update address online.",
    "category": "identity",
    "badge": "UIDAI",
    "iconBg": "#059669",
    "sublinks": [
      {
        "title": "Download e-Aadhaar PDF",
        "desc": "Download official digital Aadhaar with password",
        "url": "https://myaadhaar.uidai.gov.in/gen-aeaadhaar"
      },
      {
        "title": "Order Aadhaar PVC Card",
        "desc": "Order pocket-sized PVC card with hologram",
        "url": "https://myaadhaar.uidai.gov.in/gen-pvc"
      },
      {
        "title": "Verify Aadhaar & Mobile Link",
        "desc": "Check which mobile is linked to Aadhaar number",
        "url": "https://myaadhaar.uidai.gov.in/verify-email-mobile"
      },
      {
        "title": "Update Address Online",
        "desc": "Submit address change request with valid proof",
        "url": "https://myaadhaar.uidai.gov.in/update-address"
      },
      {
        "title": "Lock / Unlock Biometrics",
        "desc": "Secure fingerprints and iris against unauthorized access",
        "url": "https://myaadhaar.uidai.gov.in/lock-unlock-biometrics"
      },
      {
        "title": "Book Appointment at ASK",
        "desc": "Schedule visit to nearest Aadhaar Seva Kendra",
        "url": "https://appointments.uidai.gov.in/bookappointment.aspx"
      },
      {
        "title": "UIDAI Main Portal",
        "desc": "Official Unique Identification Authority of India site",
        "url": "https://uidai.gov.in/"
      }
    ]
  },
  {
    "id": "pan",
    "title": "PAN Card Services",
    "subtitle": "NSDL / UTIITSL",
    "short_desc": "Apply Form 49A, instant e-PAN download, name/DOB correction & Aadhaar link check.",
    "category": "identity",
    "badge": "NSDL/UTI",
    "iconBg": "#0284C7",
    "sublinks": [
      {
        "title": "Apply New PAN (Form 49A)",
        "desc": "Application for new PAN card for Indian citizens",
        "url": "https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html"
      },
      {
        "title": "Correction in PAN Card",
        "desc": "Update name, date of birth, photo or father name",
        "url": "https://www.pan.utiitsl.com/PAN/newAOpportunity.do"
      },
      {
        "title": "Track PAN Application Status",
        "desc": "Check status using 15-digit acknowledgement number",
        "url": "https://tin.tin.nsdl.com/pantan/StatusTrack.html"
      },
      {
        "title": "Link PAN with Aadhaar",
        "desc": "Income Tax e-filing PAN-Aadhaar linking check",
        "url": "https://eportal.incometax.gov.in/iec/foservices/#/pre-login/link-aadhaar-status"
      },
      {
        "title": "Download e-PAN Card",
        "desc": "Instantly download digital e-PAN in PDF format",
        "url": "https://www.onlineservices.nsdl.com/paam/requestAndDownloadEPAN.html"
      }
    ]
  },
  {
    "id": "voter",
    "title": "Voter ID Services",
    "subtitle": "ECI / NVSP Portal",
    "short_desc": "New Form 6 registration, download e-EPIC digital voter card & search electoral roll.",
    "category": "identity",
    "badge": "ECI/NVSP",
    "iconBg": "#7C3AED",
    "sublinks": [
      {
        "title": "New Voter Registration (Form 6)",
        "desc": "Apply for new voter ID card for 18+ citizens",
        "url": "https://voters.eci.gov.in/signup"
      },
      {
        "title": "Correction in Voter ID (Form 8)",
        "desc": "Shift residence or update name/photo/DOB",
        "url": "https://voters.eci.gov.in/"
      },
      {
        "title": "Search Name in Electoral Roll",
        "desc": "Find voter details, polling booth & EPIC number",
        "url": "https://electoralsearch.eci.gov.in/"
      },
      {
        "title": "Download e-EPIC Digital Card",
        "desc": "Download official digital voter ID card PDF",
        "url": "https://voters.eci.gov.in/"
      },
      {
        "title": "Track Voter Application Status",
        "desc": "Check application reference number status",
        "url": "https://voters.eci.gov.in/"
      }
    ]
  },
  {
    "id": "driving",
    "title": "Driving Licence",
    "subtitle": "Sarathi Parivahan",
    "short_desc": "Apply Learner's Licence, permanent DL renewal, address change & RTO test slots.",
    "category": "transport",
    "badge": "Parivahan",
    "iconBg": "#DC2626",
    "sublinks": [
      {
        "title": "Apply for Learner's Licence (LL)",
        "desc": "New learner permit application & online exam",
        "url": "https://sarathi.parivahan.gov.in/"
      },
      {
        "title": "Apply for Driving Licence (DL)",
        "desc": "Permanent driving licence application form",
        "url": "https://sarathi.parivahan.gov.in/"
      },
      {
        "title": "DL Renewal & Address Change",
        "desc": "Renew expired licence or change state address",
        "url": "https://sarathi.parivahan.gov.in/"
      },
      {
        "title": "Book Driving Test Slot",
        "desc": "Schedule RTO appointment for driving test",
        "url": "https://sarathi.parivahan.gov.in/"
      },
      {
        "title": "Check Application Status",
        "desc": "Track status of your LL or DL application",
        "url": "https://sarathi.parivahan.gov.in/"
      }
    ]
  },
  {
    "id": "vehicle",
    "title": "Vehicle & RC Portal",
    "subtitle": "Vahan Parivahan",
    "short_desc": "Check vehicle registration status, pay traffic e-challan & download PUC certificate.",
    "category": "transport",
    "badge": "Parivahan",
    "iconBg": "#0891B2",
    "sublinks": [
      {
        "title": "Vehicle RC Status & Details",
        "desc": "Check registration certificate and owner details",
        "url": "https://vahan.parivahan.gov.in/"
      },
      {
        "title": "Transfer of Ownership (RC Transfer)",
        "desc": "Apply for vehicle ownership transfer online",
        "url": "https://parivahan.gov.in/"
      },
      {
        "title": "Pay E-Challan Online",
        "desc": "Search and pay pending traffic fines & challans",
        "url": "https://echallan.parivahan.gov.in/"
      },
      {
        "title": "PUC Certificate Online",
        "desc": "Check vehicle pollution test validity and download",
        "url": "https://vahan.parivahan.gov.in/puc/"
      },
      {
        "title": "Checkpost Road Tax Payment",
        "desc": "Online commercial vehicle state border tax",
        "url": "https://checkpost.parivahan.gov.in/"
      }
    ]
  },
  {
    "id": "ayushman",
    "title": "Ayushman Bharat",
    "subtitle": "PM-JAY Health Scheme",
    "short_desc": "Download Ayushman golden card, check ₹5 Lakh health cover & empanelled hospitals.",
    "category": "welfare",
    "badge": "PM-JAY",
    "iconBg": "#0D9488",
    "sublinks": [
      {
        "title": "Check Beneficiary Eligibility",
        "desc": "Verify family eligibility for Rs. 5 Lakh health cover",
        "url": "https://beneficiary.nha.gov.in/"
      },
      {
        "title": "Download Ayushman Card",
        "desc": "Download official Ayushman golden card PDF",
        "url": "https://beneficiary.nha.gov.in/"
      },
      {
        "title": "Find Empanelled Hospitals",
        "desc": "Search nearby network hospitals providing free care",
        "url": "https://hospitals.pmjay.gov.in/"
      },
      {
        "title": "Generate ABHA Health ID",
        "desc": "Create 14-digit digital health account number",
        "url": "https://abha.abdm.gov.in/"
      },
      {
        "title": "ABHA Card Download Online",
        "desc": "Instant download of personal ABHA digital health card",
        "url": "https://abha.abdm.gov.in/abha/v3/register"
      },
      {
        "title": "PM-JAY Grievance Portal",
        "desc": "Register and track claims or hospital denial complaints",
        "url": "https://cgrms.pmjay.gov.in/"
      }
    ]
  },
  {
    "id": "eshram",
    "title": "E-Shram Labour",
    "subtitle": "Ministry of Labour",
    "short_desc": "New unorganized worker registration, UAN Shramik card download & e-KYC profile update.",
    "category": "welfare",
    "badge": "Labour",
    "iconBg": "#D97706",
    "sublinks": [
      {
        "title": "New E-Shram Registration",
        "desc": "Register unorganized worker with Aadhaar & mobile",
        "url": "https://eshram.gov.in/"
      },
      {
        "title": "Update Profile & e-KYC",
        "desc": "Update occupation, bank details & mobile number",
        "url": "https://register.eshram.gov.in/"
      },
      {
        "title": "Download UAN Shramik Card",
        "desc": "Download official 12-digit UAN Shramik card PDF",
        "url": "https://eshram.gov.in/"
      },
      {
        "title": "PM Shram Yogi Maandhan Pension",
        "desc": "Register for monthly Rs. 3,000 old age pension scheme",
        "url": "https://maandhan.in/"
      }
    ]
  },
  {
    "id": "kisan",
    "title": "PM Kisan Portal",
    "subtitle": "Samman Nidhi",
    "short_desc": "Check ₹2,000 installment credit, complete farmer e-KYC & verify village beneficiary list.",
    "category": "welfare",
    "badge": "Kisan",
    "iconBg": "#16A34A",
    "sublinks": [
      {
        "title": "Check Beneficiary Status",
        "desc": "Check 2,000 installment credit & Aadhaar seeding",
        "url": "https://pmkisan.gov.in/BeneficiaryStatus_New.aspx"
      },
      {
        "title": "OTP-Based e-KYC",
        "desc": "Mandatory annual e-KYC verification for farmers",
        "url": "https://exlink.pmkisan.gov.in/aadharekyc.aspx"
      },
      {
        "title": "New Farmer Registration",
        "desc": "Submit new landholding farmer application form",
        "url": "https://pmkisan.gov.in/RegistrationFormNew.aspx"
      },
      {
        "title": "Village Beneficiary List",
        "desc": "View complete list of approved farmers in your village",
        "url": "https://pmkisan.gov.in/Rpt_BeneficiaryStatus_pub.aspx"
      },
      {
        "title": "Name Correction as per Aadhaar",
        "desc": "Fix spelling discrepancies in beneficiary records",
        "url": "https://pmkisan.gov.in/UpdateAadharNoByFarmer.aspx"
      }
    ]
  },
  {
    "id": "epfo",
    "title": "EPFO Services",
    "subtitle": "Employees' Provident Fund",
    "short_desc": "Check PF passbook balance, activate 12-digit UAN & track online claim withdrawal.",
    "category": "utilities",
    "badge": "EPFO",
    "iconBg": "#1D4ED8",
    "sublinks": [
      {
        "title": "Member Passbook & Claims",
        "desc": "View PF account balance, contributions & claims",
        "url": "https://passbook.epfindia.gov.in/MemberPassBook/Login"
      },
      {
        "title": "Activate UAN Number",
        "desc": "First-time activation of Universal Account Number",
        "url": "https://unifiedportal-mem.epfindia.gov.in/memberinterface/"
      },
      {
        "title": "Unified Member Portal Login",
        "desc": "Online PF withdrawal, advance & KYC update",
        "url": "https://unifiedportal-mem.epfindia.gov.in/"
      },
      {
        "title": "Track EPF Claim Status",
        "desc": "Real-time tracking of Form 19, 10C, 31 & 10D claims",
        "url": "https://passbook.epfindia.gov.in/MemberPassBook/Login"
      },
      {
        "title": "Know Your UAN",
        "desc": "Look up UAN using Member ID, Aadhaar or PAN number",
        "url": "https://unifiedportal-mem.epfindia.gov.in/memberinterface/"
      }
    ]
  },
  {
    "id": "passport",
    "title": "Passport Seva",
    "subtitle": "Ministry of External Affairs",
    "short_desc": "Apply fresh / tatkaal passport, check PSK appointment availability & track file status.",
    "category": "utilities",
    "badge": "Passport",
    "iconBg": "#4F46E5",
    "sublinks": [
      {
        "title": "Apply Fresh / Reissue Passport",
        "desc": "Fill online application form for regular or tatkaal",
        "url": "https://www.passportindia.gov.in/"
      },
      {
        "title": "Track Passport Status",
        "desc": "Check file number progress and police verification",
        "url": "https://www.passportindia.gov.in/AppOnlineProject/statusTracker/trackStatusInpNew"
      },
      {
        "title": "Check PSK Appointment Availability",
        "desc": "View open appointment dates at nearest Seva Kendra",
        "url": "https://www.passportindia.gov.in/AppOnlineProject/user/appointmentAvailability"
      },
      {
        "title": "Passport Fee Calculator",
        "desc": "Calculate fees for normal, tatkaal, minor & adult",
        "url": "https://www.passportindia.gov.in/AppOnlineProject/fee/feeInput"
      },
      {
        "title": "Police Clearance Certificate (PCC)",
        "desc": "Apply PCC for employment, visa or foreign immigration",
        "url": "https://www.passportindia.gov.in/"
      }
    ]
  },
  {
    "id": "gas",
    "title": "LPG Gas Booking",
    "subtitle": "Indane, HP & Bharat Gas",
    "short_desc": "Book LPG gas cylinder refill online, check DBTL subsidy & apply PM Ujjwala connection.",
    "category": "utilities",
    "badge": "LPG Gas",
    "iconBg": "#E11D48",
    "sublinks": [
      {
        "title": "Indane Gas Booking & Subsidy",
        "desc": "IndianOil customer cylinder booking & DBTL",
        "url": "https://cx.indianoil.in/"
      },
      {
        "title": "HP Gas Online Services",
        "desc": "Hindustan Petroleum LPG refill booking & KYC",
        "url": "https://myhpgas.in/"
      },
      {
        "title": "Bharat Gas Refill Portal",
        "desc": "BPCL cylinder booking, payment & new connection",
        "url": "https://my.ebharatgas.com/"
      },
      {
        "title": "PM Ujjwala Yojana Portal",
        "desc": "Apply for free BPL household LPG connection",
        "url": "https://www.pmuy.gov.in/"
      }
    ]
  },
  {
    "id": "solar",
    "title": "PM Surya Ghar",
    "subtitle": "Muft Bijli Yojana",
    "short_desc": "Apply ₹78,000 rooftop solar subsidy, calculate monthly electricity savings & track status.",
    "category": "utilities",
    "badge": "Solar",
    "iconBg": "#CA8A04",
    "sublinks": [
      {
        "title": "Apply Rooftop Solar Subsidy",
        "desc": "Apply for up to Rs. 78,000 central solar subsidy",
        "url": "https://pmsuryaghar.gov.in/"
      },
      {
        "title": "Solar Subsidy Calculator",
        "desc": "Calculate roof area, KW capacity & electricity savings",
        "url": "https://pmsuryaghar.gov.in/"
      },
      {
        "title": "Track Solar Application",
        "desc": "Track DISCOM feasibility approval & vendor status",
        "url": "https://pmsuryaghar.gov.in/"
      }
    ]
  },
  {
    "id": "ration",
    "title": "Ration Card (NFSA)",
    "subtitle": "Food & Public Distribution",
    "short_desc": "Search NFSA ration card family members, quota allotment & state food portal directory.",
    "category": "welfare",
    "badge": "Ration",
    "iconBg": "#EA580C",
    "sublinks": [
      {
        "title": "National Food Security (NFSA)",
        "desc": "Central government public distribution system",
        "url": "https://nfsa.gov.in/"
      },
      {
        "title": "Search Ration Card Details",
        "desc": "Look up family ration card number & member list",
        "url": "https://nfsa.gov.in/portal/ration_card_variant"
      },
      {
        "title": "State Food Portals Directory",
        "desc": "Direct links to all State food & civil supplies portals",
        "url": "https://nfsa.gov.in/portal/State_UT_Portal"
      },
      {
        "title": "Check Monthly Quota & Allotment",
        "desc": "Check entitlement of food grains under PMGKAY scheme",
        "url": "https://nfsa.gov.in/"
      },
      {
        "title": "Ration Card Aadhaar Seeding Status",
        "desc": "Verify e-PoS biometric Aadhaar link for all members",
        "url": "https://nfsa.gov.in/"
      }
    ]
  },
  {
    "id": "certificate",
    "title": "Birth & Death (CRS)",
    "subtitle": "Civil Registration System",
    "short_desc": "Search civil birth and death records, verify official QR codes & download digital copies.",
    "category": "identity",
    "badge": "CRS",
    "iconBg": "#047857",
    "sublinks": [
      {
        "title": "Civil Registration Portal",
        "desc": "Registrar General & Census Commissioner portal",
        "url": "https://crsorgi.gov.in/"
      },
      {
        "title": "Verify / Download Certificate",
        "desc": "Verify QR code and download official certificate",
        "url": "https://crsorgi.gov.in/"
      },
      {
        "title": "Search Birth Records by Reg No",
        "desc": "Find hospital delivery registration entry and child name",
        "url": "https://crsorgi.gov.in/"
      },
      {
        "title": "State CRS Civil Registry Links",
        "desc": "Directory of state municipal corporation portal logins",
        "url": "https://crsorgi.gov.in/"
      }
    ]
  },
  {
    "id": "scholarship",
    "title": "National Scholarships",
    "subtitle": "NSP Student Portal",
    "short_desc": "Central, UGC & AICTE fresh scholarship registration, merit schemes & renewal login.",
    "category": "utilities",
    "badge": "NSP",
    "iconBg": "#0284C7",
    "sublinks": [
      {
        "title": "Fresh Student Registration",
        "desc": "Apply for central, UGC & AICTE scholarships",
        "url": "https://scholarships.gov.in/"
      },
      {
        "title": "Renewal Student Login",
        "desc": "Submit annual scholarship renewal & institute verification",
        "url": "https://scholarships.gov.in/"
      },
      {
        "title": "Search Scheme Eligibility",
        "desc": "Check pre-matric, post-matric & merit criteria",
        "url": "https://scholarships.gov.in/"
      },
      {
        "title": "Track DBT Payment (PFMS)",
        "desc": "Check bank account disbursement status on PFMS",
        "url": "https://pfms.nic.in/static/NewLayout_TrackDbDetails.aspx"
      }
    ]
  },
  {
    "id": "msme",
    "title": "Udyam MSME Portal",
    "subtitle": "Ministry of MSME",
    "short_desc": "Free micro & small enterprise Udyam registration, certificate download & NIC code update.",
    "category": "utilities",
    "badge": "MSME",
    "iconBg": "#6D28D9",
    "sublinks": [
      {
        "title": "New Udyam Registration",
        "desc": "Free online MSME enterprise registration with Aadhaar",
        "url": "https://udyamregistration.gov.in/Government-India/Ministry-MSME-registration.htm"
      },
      {
        "title": "Print / Download Udyam Certificate",
        "desc": "Instant download of official Government MSME certificate",
        "url": "https://udyamregistration.gov.in/Udyam_User/Udyam_Print_Certificate.aspx"
      },
      {
        "title": "Update / Edit Enterprise Details",
        "desc": "Add business activity, investment, NIC code & bank details",
        "url": "https://udyamregistration.gov.in/Udyam_User/Udyam_Login.aspx"
      },
      {
        "title": "Verify Udyam Registration Number",
        "desc": "Check authenticity and active status of any MSME unit",
        "url": "https://udyamregistration.gov.in/Udyam_Verify.aspx"
      }
    ]
  },
  {
    "id": "npci",
    "title": "GST & Tax Verification",
    "subtitle": "Goods & Services Tax",
    "short_desc": "Verify taxpayer GSTIN details, check GSTR-1 / 3B filing status & login to GST portal.",
    "category": "utilities",
    "badge": "GST/Tax",
    "iconBg": "#BE123C",
    "sublinks": [
      {
        "title": "Search Taxpayer by GSTIN",
        "desc": "Verify GST number, legal business name & status",
        "url": "https://services.gst.gov.in/services/searchtp"
      },
      {
        "title": "GST Portal Login",
        "desc": "Official Goods and Services Tax taxpayer portal",
        "url": "https://www.gst.gov.in/"
      },
      {
        "title": "Track Return Filing by PAN",
        "desc": "Check GSTR-1 & GSTR-3B compliance history",
        "url": "https://services.gst.gov.in/services/searchtpbypan"
      }
    ]
  },
  {
    "id": "cibil",
    "title": "Check CIBIL Score",
    "subtitle": "TransUnion CIBIL",
    "short_desc": "Credit report check on the TransUnion CIBIL website (private credit bureau, not a government portal).",
    "category": "utilities",
    "badge": "Credit",
    "iconBg": "#16A34A",
    "sublinks": [
      {
        "title": "CIBIL Credit Report",
        "desc": "Check credit score and active loans without impact",
        "url": "https://www.cibil.com/freecibilscore"
      },
      {
        "title": "Understand Credit Factors",
        "desc": "Tips to improve credit score above 750 for bank loans",
        "url": "https://www.cibil.com/"
      }
    ]
  },
  {
    "id": "lic",
    "title": "LIC Policy Portal",
    "subtitle": "Life Insurance Corporation",
    "short_desc": "Pay renewal insurance premium without login, track policy bonus & get 80C tax receipts.",
    "category": "utilities",
    "badge": "Insurance",
    "iconBg": "#B45309",
    "sublinks": [
      {
        "title": "Pay LIC Premium Online",
        "desc": "Quick pay renewal premium without login credentials",
        "url": "https://licindia.in/"
      },
      {
        "title": "Customer Portal Login",
        "desc": "View all policy records, bonus details & loan status",
        "url": "https://licindia.in/"
      },
      {
        "title": "Download Premium Receipts",
        "desc": "Download tax-saving IT 80C premium receipt statements",
        "url": "https://licindia.in/"
      }
    ]
  },
  {
    "id": "telecom",
    "title": "Lost Mobile & CEIR",
    "subtitle": "Department of Telecom",
    "short_desc": "Block stolen mobile phone IMEI across all telecom networks & verify second-hand handsets.",
    "category": "utilities",
    "badge": "DoT",
    "iconBg": "#DC2626",
    "sublinks": [
      {
        "title": "Block Lost / Stolen Phone",
        "desc": "Blacklist phone IMEI across all Indian mobile operators",
        "url": "https://www.ceir.gov.in/Request/CeirUserBlockRequestForm.jsp"
      },
      {
        "title": "Unblock Found Mobile",
        "desc": "Restore blocked IMEI after recovering missing device",
        "url": "https://www.ceir.gov.in/Request/CeirUserUnblockRequestForm.jsp"
      },
      {
        "title": "Verify Genuine Phone IMEI",
        "desc": "Check if second-hand phone is genuine before purchase",
        "url": "https://www.ceir.gov.in/Device/CeirIMEIVerification.jsp"
      }
    ]
  },
  {
    "id": "housing",
    "title": "PMAY Housing Scheme",
    "subtitle": "Pradhan Mantri Awas",
    "short_desc": "Search PMAY Gramin & Urban housing subsidy list, sanction order & installment progress.",
    "category": "welfare",
    "badge": "Housing",
    "iconBg": "#0D9488",
    "sublinks": [
      {
        "title": "PMAY-Gramin Beneficiary Search",
        "desc": "Search rural housing scheme financial sanction",
        "url": "https://pmayg.nic.in/"
      },
      {
        "title": "PMAY-Urban Beneficiary Details",
        "desc": "Track urban affordable housing subsidy application",
        "url": "https://pmaymis.gov.in/"
      }
    ]
  },
  {
    "id": "sanitation",
    "title": "Swachh Bharat Mission",
    "subtitle": "Sanitation Portal",
    "short_desc": "Apply ₹12,000 individual household latrine subsidy (IHHL) & track field inspection.",
    "category": "welfare",
    "badge": "Sanitation",
    "iconBg": "#15803D",
    "sublinks": [
      {
        "title": "Apply for Latrine Subsidy (IHHL)",
        "desc": "Online application for Rs. 12,000 household toilet aid",
        "url": "https://sbm.gov.in/"
      },
      {
        "title": "Track Application Status",
        "desc": "Check inspection and payment disbursement status",
        "url": "https://sbm.gov.in/"
      }
    ]
  },
  {
    "id": "disability",
    "title": "UDID Disability Card",
    "subtitle": "Divyangjan Swavlamban",
    "short_desc": "Apply Unique Disability ID card, medical authority verification & download digital e-UDID.",
    "category": "identity",
    "badge": "UDID",
    "iconBg": "#9333EA",
    "sublinks": [
      {
        "title": "Apply Disability Certificate / UDID",
        "desc": "Universal ID card application for person with disability",
        "url": "https://www.swavlambancard.gov.in/"
      },
      {
        "title": "Track UDID Card Status",
        "desc": "Check medical assessment and dispatch status",
        "url": "https://www.swavlambancard.gov.in/"
      },
      {
        "title": "Download e-UDID Card",
        "desc": "Download official digital disability certificate PDF",
        "url": "https://www.swavlambancard.gov.in/"
      }
    ]
  },
  {
    "id": "census",
    "title": "Census & Demographics",
    "subtitle": "ORGI Census of India",
    "short_desc": "Official national population survey data, demographic reports & NPR administrative portal.",
    "category": "identity",
    "badge": "Census",
    "iconBg": "#4338CA",
    "sublinks": [
      {
        "title": "Census of India Official Portal",
        "desc": "Official population survey data, reports and census maps",
        "url": "https://censusindia.gov.in/"
      },
      {
        "title": "National Population Register (NPR)",
        "desc": "NPR demographic framework and state guidelines",
        "url": "https://censusindia.gov.in/"
      }
    ]
  },
  {
    "id": "certificates-state",
    "title": "Caste, Income & Residence",
    "subtitle": "ServicePlus National Portal",
    "short_desc": "Apply online for Caste, Income, Domicile/Residence & Character certificates across Indian states.",
    "category": "identity",
    "badge": "ServicePlus",
    "iconBg": "#0F766E",
    "sublinks": [
      {
        "title": "ServicePlus National Portal",
        "desc": "Unified state e-district & citizen services portal",
        "url": "https://serviceonline.gov.in/"
      },
      {
        "title": "DigiLocker Certificate Fetch",
        "desc": "Download verified Caste, Income & Domicile certificates",
        "url": "https://www.digilocker.gov.in/"
      },
      {
        "title": "e-District Portal Directory",
        "desc": "Access state-wise revenue & certificate portals",
        "url": "https://services.india.gov.in/"
      }
    ]
  },
  {
    "id": "jobs-central",
    "title": "SSC, UPSC & Railway Jobs",
    "subtitle": "Central Govt Recruitment",
    "short_desc": "Official portals for SSC, UPSC, Indian Railways (RRB), National Career Service (NCS) & employment registration.",
    "category": "jobs",
    "badge": "Govt Jobs",
    "iconBg": "#2563EB",
    "sublinks": [
      {
        "title": "SSC Official Portal (ssc.gov.in)",
        "desc": "CGL, CHSL, MTS, GD Constable OTR registration & admit cards",
        "url": "https://ssc.gov.in/"
      },
      {
        "title": "UPSC Online Application",
        "desc": "Civil Services, NDA, CDS & OTR registration portal",
        "url": "https://upsconline.nic.in/"
      },
      {
        "title": "Indian Railways Recruitment (RRB)",
        "desc": "Official RRB regional boards for NTPC, Group D & ALP",
        "url": "https://www.rrbcdg.gov.in/"
      },
      {
        "title": "National Career Service (NCS)",
        "desc": "Central Govt Employment Exchange job seeker registration",
        "url": "https://www.ncs.gov.in/"
      }
    ]
  },
  {
    "id": "admit-results",
    "title": "Admit Cards & Exam Results",
    "subtitle": "Official Result Portals",
    "short_desc": "Direct official links for NTA, CBSE, DigiLocker marksheets, admit cards & government exam notifications.",
    "category": "jobs",
    "badge": "Results",
    "iconBg": "#7C3AED",
    "sublinks": [
      {
        "title": "NTA Exam Portal (JEE, NEET, CUET)",
        "desc": "Download NTA admit cards, answer keys & scorecards",
        "url": "https://www.nta.ac.in/"
      },
      {
        "title": "CBSE Results & Marksheets",
        "desc": "Official Class 10th & 12th board exam results",
        "url": "https://results.cbse.nic.in/"
      },
      {
        "title": "Employment News (Govt Notifications)",
        "desc": "Official weekly government job vacancy notifications",
        "url": "https://employmentnews.gov.in/"
      },
      {
        "title": "DigiLocker Academic Records",
        "desc": "Fetch digital marksheets, passing certificates & migration",
        "url": "https://www.digilocker.gov.in/"
      }
    ]
  },
  {
    "id": "pension-schemes",
    "title": "Pension & Govt Schemes",
    "subtitle": "myScheme & NSAP",
    "short_desc": "Discover central & state welfare schemes, Atal Pension Yojana (APY), old-age/widow pension & labour cards.",
    "category": "welfare",
    "badge": "Schemes",
    "iconBg": "#059669",
    "sublinks": [
      {
        "title": "myScheme Official Directory",
        "desc": "Check eligibility for 1000+ central & state government schemes",
        "url": "https://www.myscheme.gov.in/"
      },
      {
        "title": "National Social Assistance (NSAP)",
        "desc": "Old age, widow & disability pension beneficiary status",
        "url": "https://nsap.nic.in/"
      },
      {
        "title": "Atal Pension Yojana (APY / NPS)",
        "desc": "Check APY PRAN status & e-PRAN statement",
        "url": "https://www.npscra.nsdl.co.in/"
      },
      {
        "title": "EPFO Member Passbook & UAN",
        "desc": "Check PF balance, UAN activation & KYC status",
        "url": "https://unifiedportal-mem.epfindia.gov.in/memberinterface/"
      }
    ]
  },
  {
    "id": "bihar-rtps",
    "title": "RTPS Bihar & ServicePlus",
    "subtitle": "Bihar Online Certificates",
    "short_desc": "Apply & download Bihar Caste, Income, Residence, Character & OBC/EWS certificates via RTPS ServicePlus.",
    "category": "bihar",
    "badge": "RTPS Bihar",
    "iconBg": "#047857",
    "sublinks": [
      {
        "title": "RTPS Bihar ServicePlus Portal",
        "desc": "Apply Caste, Income, Residence & Character Certificate online",
        "url": "https://serviceonline.bihar.gov.in/"
      },
      {
        "title": "Track RTPS Application Status",
        "desc": "Check application status using BRCCO/BICCO/BRCC reference ID",
        "url": "https://serviceonline.bihar.gov.in/"
      },
      {
        "title": "Download RTPS Certificate",
        "desc": "Instant PDF download of digitally signed Bihar certificates",
        "url": "https://serviceonline.bihar.gov.in/"
      }
    ]
  },
  {
    "id": "bihar-bhumi",
    "title": "Bihar Bhumi & Bhulekh",
    "subtitle": "Revenue & Land Reforms",
    "short_desc": "Check Bihar Jamabandi Register-II, Online Mutation (Dakhil Kharij) status, LPC & Bhulekh land records.",
    "category": "bihar",
    "badge": "Bihar Bhumi",
    "iconBg": "#B45309",
    "sublinks": [
      {
        "title": "Bihar Bhumi Official Portal",
        "desc": "Main portal for Bihar land records, Dakhil Kharij & Lagan",
        "url": "https://biharbhumi.bihar.gov.in/Biharbhumi/"
      },
      {
        "title": "Check Jamabandi Register-II",
        "desc": "View Jamabandi Panji by Khata, Khesra or Raiyat name",
        "url": "https://biharbhumi.bihar.gov.in/Biharbhumi/"
      },
      {
        "title": "Mutation (Dakhil Kharij) Status",
        "desc": "Apply online mutation or check case status",
        "url": "https://biharbhumi.bihar.gov.in/Biharbhumi/"
      },
      {
        "title": "Bihar Bhulekh / Bhu-Naksha",
        "desc": "View cadastral land map and Khatian details",
        "url": "https://bhunaksha.bihar.gov.in/"
      }
    ]
  },
  {
    "id": "bihar-board",
    "title": "Bihar Board & DElEd",
    "subtitle": "BSEB Patna Portal",
    "short_desc": "Check Bihar Board 10th (Matric) & 12th (Inter) results, dummy admit cards, DElEd & STET services.",
    "category": "bihar",
    "badge": "BSEB",
    "iconBg": "#DC2626",
    "sublinks": [
      {
        "title": "Bihar Board Official Portal (BSEB)",
        "desc": "Matric (10th), Inter (12th) registration & notifications",
        "url": "https://biharboardonline.bihar.gov.in/"
      },
      {
        "title": "BSEB 10th & 12th Results",
        "desc": "Official Bihar Board Matric & Inter result portal",
        "url": "https://results.biharboardonline.com/"
      },
      {
        "title": "Bihar DElEd Official Portal",
        "desc": "DElEd entrance form, admit card & result",
        "url": "https://www.deledbihar.com/"
      },
      {
        "title": "OFSS Bihar (Inter Admission)",
        "desc": "Class 11th Intermediate online admission portal",
        "url": "https://ofssbihar.net/"
      }
    ]
  },
  {
    "id": "bihar-jobs",
    "title": "BPSC, Bihar Police & Jobs",
    "subtitle": "Bihar State Recruitment",
    "short_desc": "Official portals for BPSC, Bihar Police (CSBC/BPSSC), BSSC & Bihar Government Job notifications.",
    "category": "bihar",
    "badge": "Bihar Jobs",
    "iconBg": "#1D4ED8",
    "sublinks": [
      {
        "title": "BPSC Official Portal (bpsc.bihar.gov.in)",
        "desc": "BPSC CCE, TRE Teacher Recruitment & admit cards",
        "url": "https://www.bpsc.bihar.gov.in/"
      },
      {
        "title": "Bihar Police Constable (CSBC)",
        "desc": "Central Selection Board of Constable recruitment & results",
        "url": "https://csbc.bihar.gov.in/"
      },
      {
        "title": "Bihar Police SI / Daroga (BPSSC)",
        "desc": "Sub-Inspector recruitment notifications & admit cards",
        "url": "https://bpssc.bihar.gov.in/"
      },
      {
        "title": "Bihar SSC (BSSC)",
        "desc": "Bihar Staff Selection Commission Inter & Graduate level jobs",
        "url": "https://bssc.bihar.gov.in/"
      }
    ]
  },
  {
    "id": "bihar-student",
    "title": "Bihar Student & Labour",
    "subtitle": "Credit Card, PMS & BOCW",
    "short_desc": "Bihar Student Credit Card (BSCC), Post Matric Scholarship (PMS Bihar), Medhasoft & Bihar Labour Card.",
    "category": "bihar",
    "badge": "Bihar Welfare",
    "iconBg": "#0891B2",
    "sublinks": [
      {
        "title": "Bihar Student Credit Card (MNSSBY)",
        "desc": "Apply for ₹4 Lakh education loan & Kushal Yuva Program",
        "url": "https://www.7nishchay-yuvaupmission.bihar.gov.in/"
      },
      {
        "title": "Bihar Post Matric Scholarship (PMS)",
        "desc": "SC/ST/BC/EBC scholarship registration & status",
        "url": "https://pmsonline.bih.nic.in/"
      },
      {
        "title": "Medhasoft Bihar Scholarship",
        "desc": "Matric/Inter 1st division Protsahan & Kanya Utthan Yojana",
        "url": "https://medhasoft.bih.nic.in/"
      },
      {
        "title": "Bihar Labour Card (BOCW)",
        "desc": "Bihar Building & Other Construction Workers registration",
        "url": "https://bocw.bihar.gov.in/"
      }
    ]
  }
];
