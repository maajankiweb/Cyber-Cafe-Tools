# Cyber Cafe Tools — Smart Print, Document Utilities & Indian/Bihar Gov Directory

**Cyber Cafe Tools** is an all-in-one Next.js web suite built for **Indian Cyber Cafés, CSC (Common Services Centres), Vasudha Kendras, Online Form Centers, and Xerox shops**. It combines **140+ client-side print & document utilities** with a **142+ portal Government Websites Master Directory** (`/gov-all-site`).

---

## Key Features

### 1. Counter-Ready Print, Photo & PDF Utilities (`/tools`)
- **Smart ID Card Scanner & Print (`/tools/smart-id-card-scanner`)**: Upload Front & Back Aadhaar, PAN, Voter ID, or Driving Licence photos, adjust brightness/contrast, toggle dashed cut lines, and export calibrated **300 DPI** A4, 4×6, or CR80 (`85.6 × 54 mm`) print sheets.
- **Passport & Photo Sheets**: Instant 4×6 and A4 passport photo layouts, joint photo maker, and exam photo/signature KB compressors.
- **PDF & Document Suite**: Merge PDF, split/rotate, JPG to PDF, PDF to JPG/PNG, password protector, watermark, CV/biodata maker, and invoice/receipt generators.
- **Counter Utilities**: UPI Payment QR Tent Card generator (`/payment-qr`), QR/Barcode tools, Hindi typing/conversion helpers, and calculators.
- **100% Client-Side Privacy**: All files are processed locally in browser RAM—no customer Aadhaar, PAN, or PDF documents are ever uploaded to a server.

### 2. Gov All Site — Indian & Bihar Government Directory (`/gov-all-site`)
- **142+ Official Portals across 14 Categories**:
  - Government Jobs & Recruitment (SSC, UPSC, RRB, IBPS, BPSC, CSBC, BSSC, BTSC)
  - Admit Card, Results & Entrance Exams (NTA, JEE, NEET, CUET, BSEB Bihar Board, OFSS, BCECE, DigiLocker)
  - Aadhaar, PAN & Identity Documents (UIDAI, MyAadhaar, Protean, UTIITSL, Income Tax, Passport Seva, Voter ID, Birth & Death)
  - Bihar RTPS & Certificates (ServicePlus, Caste, Income, Residential, EWS, NCL, Lok Shikayat)
  - Bihar Land, Jamabandi & Registry (Bihar Bhumi, Apna Khata, Bhu Naksha, Dakhil Kharij, Bhu-Lagan, Nibandhan)
  - Ration Card & Food Department (Smart PDS `br.smartpds.nic.in`, AePDS `epos.bihar.gov.in`, EPDS, NFSA, ONORC)
  - Scholarship & Education (NSP, Bihar PMS, Medhasoft, Student Credit Card, NIOS, IGNOU, APAAR, ABC)
  - Pension & Government Schemes (SSPMIS, NSAP, PM Kisan, PM Awas, Ayushman Bharat, e-Shram, Bihar BOCW, MGNREGA)
  - Driving Licence & Transport (Parivahan, Sarathi, Vahan, e-Challan, IRCTC, NTES)
  - Banking, PF, GST & Financial Services (GST, EPFO, ESIC, Udyam, MCA, Jeevan Pramaan, PFMS)
  - Electricity & Gas Bill Payments (NBPDCL, SBPDCL, BSPHCL, NPCI/BBPS, IndianOil, BharatGas, HPGas)
  - CSC & Digital Services (CSC Digital Seva, UMANG, GeM, e-GramSwaraj)
  - Complaints, RTI & Other Portals (Cyber Crime, CPGRAMS, RTI Online, e-Courts, Sanchar Saathi, India Post, FSSAI)
  - Master Government Web Directories
- **Operator Power Tools**:
  - **Hindi / Hinglish Smart Search** (`jati`, `aay`, `niwas`, `rashan`, `khata`, `khesra`, `pension`, `bijli`, etc.)
  - **Favorites** (`localStorage`: `gov_all_site_favorites`)
  - **Recently Visited** (`localStorage`: `gov_all_site_recently_visited`, URL deduplicated, max 50, date/time, individual remove & Clear History confirmation modal)
  - **Required Documents Checklist** (`Docs Needed` modal for 29 high-demand services)
  - **1-Click Copy Link & Share on WhatsApp**
  - **Bihar Special vs Central Gov Toggle** + **Add Custom Portal** (`localStorage`: `gov_all_site_custom_portals`)

### 3. SEO & Accessibility
- Dynamic `/robots.txt` and `/sitemap.xml` covering all static, directory, and tool routes.
- Structured JSON-LD (`WebSite`, `CollectionPage`, `BreadcrumbList`, `FAQPage`) and OpenGraph/Twitter metadata.
- Semantic design tokens in `src/app/globals.css`, `prefers-reduced-motion` support, and WCAG 2.2 AA contrast & keyboard navigation.

---

## Tech Stack
- **Framework**: Next.js 15 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 + Semantic CSS Variables
- **Icons**: Lucide React
- **Client-Side Document/Media Libraries**: `pdf-lib`, `pdfjs-dist`, `jspdf`, `jszip`, `qrcode`, `jsqr`, `jsbarcode`

---

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Environment Variables (Optional)
Create a `.env.local` file for production SEO canonical & sitemap URLs:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### Build & Type Check

```bash
npx tsc --noEmit
npm run build
```
