# Cyber Cafe Tools

**156 free, browser-based print & document tools + a 142-portal Indian/Bihar government directory — built for cyber cafe, CSC, Vasudha Kendra and online form-filling operators.**

🌐 **Live:** [cyber-cafe-tool.vercel.app](https://cyber-cafe-tool.vercel.app) · 🛠️ **Tools:** [/tools](https://cyber-cafe-tool.vercel.app/tools) · 🏛️ **Gov directory:** [/gov-all-site](https://cyber-cafe-tool.vercel.app/gov-all-site) · 💳 **Payment QR:** [/payment-qr](https://cyber-cafe-tool.vercel.app/payment-qr)

![Next.js](https://img.shields.io/badge/Next.js-15-black) ![React](https://img.shields.io/badge/React-19-61dafb) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8) ![Tools](https://img.shields.io/badge/tools-156-emerald) ![Gov portals](https://img.shields.io/badge/gov_portals-142-orange)

---

## About

Cyber Cafe Tools is an all-in-one utility platform for the people who run India's digital service counters — **cyber cafe owners, CSC (Common Services Centre) operators, Vasudha Kendra operators, online form-filling centres, photocopy/printing shops, students and government-service operators**.

At a busy counter, the same jobs repeat all day: passport photos in exact size, Aadhaar/PAN cards laid out for PVC printing, exam photos compressed to an exact KB, PDFs merged, split, unlocked or shrunk, signatures cleaned, biodata and invoices typed, UPI QR tent cards printed, and the right government portal found in seconds. This project puts all of that in one fast website — no installation, no sign-up, and **files are processed locally in the browser**, so customer documents are not uploaded to a server.

Every one of the 156 tool pages also carries its own guide below the tool: what it does, key features, step-by-step instructions, practical use cases, supported formats, recommended settings, common problems and solutions, FAQs, privacy notes and related tools — written for each tool individually, in simple English with Hindi terms where they help.

## Highlights

- **156 tools** across photo, ID card, PDF, document, design, calculator, typing, QR/barcode, developer and cafe-operations categories
- **Exact print geometry** — CR80 ID cards (85.6 × 54 mm), passport photos (35 × 45 mm, 30 copies on A4, 8 on 4×6), 300 DPI sheets, exact-size PDF print output
- **Privacy first** — image/PDF processing happens client-side in browser memory; Aadhaar, PAN and customer PDFs never leave the device
- **Honest tools** — no dummy buttons or fake success messages; where a tool has a real limitation (for example, solid-colour background change instead of AI background removal, or text extraction instead of full Word conversion), the page says so plainly
- **142-portal government directory** with Hindi/Hinglish search, official-domain badges, favourites, recently visited, document checklists and custom portal support
- **Fast** — lazy-loaded tool workspaces keep the tool-page First Load JS around 130 kB
- **SEO-ready** — unique title, description, canonical, Open Graph/Twitter metadata, breadcrumbs and structured data (WebApplication, BreadcrumbList, FAQPage) on every tool page, plus a 165-URL sitemap

## Tools

| Category | Examples |
| --- | --- |
| Essential & Quick Services | Smart ID Card Scanner, ID Card Print Layout (PVC), PVC Auto Crop, Passport Photo Maker, Aadhaar/PAN Mask, Aadhaar/PAN Slip, Multiple IDs on A4, 2-Sided Scan Joiner |
| Photo & Print Utilities | Photo Crop & Background Change, 4×6 and A4 photo sheets, Joint Photo Maker, Image Resizer/Compressor (exact KB), Signature Cleaner/Resizer, Exam Photo & Signature presets |
| Smart PDF & Document Converters | Merge, Split/Rotate, Compress, Unlock (known password), Protect, Watermark, JPG↔PDF, PDF→JPG/PNG, PDF to Text, Form Filler, Sign, Crop, Compare, Metadata Viewer/Editor |
| Image Tools | JPG/PNG/WebP converters, Rotator/Flipper, Collage Maker, Watermark, Border Maker, Enhancer, Blur, Grayscale, Colour Picker, DPI Calculator |
| Document & Business | CV/Resume Maker, Biodata Maker, Invoice & Receipt Generators, Certificate Maker, Letter Generator, TXT/HTML/CSV to PDF, Word/Excel text extraction |
| Creative & Design Studio | Visiting Card, ID Card Designer, Invitation/Marriage Card, Poster/Banner, Logo Maker, Shop Rate Card, Printable Calendar |
| Calculators | GST (GST 2.0 slabs 0/3/5/18/40%), Income Tax FY 2025-26, EMI/Loan, Interest, Percentage, CGPA, Salary, Electricity/Fuel, Unit Converter |
| Hindi Typing & Text | Hindi Typing, KrutiDev ↔ Unicode Converter, Phonetic Hindi, Case Converter, Text Cleaner/Sorter, Typing Speed Test, Text Compare |
| QR & Barcode | UPI Payment QR Tent Card, QR Code Generator & Scanner, Barcode Generator |
| Developer & Web | Password Generator/Checker, UUID, Base64/URL/HTML Encoder, JSON/XML Formatter, Code Minifier, Colour & Number Converters |
| Cafe Operations | Printing Cost & Paper/Margin Calculators, Print Page Counter, Income/Expense Tracker, Token/Queue Manager, Job Order Register, Computer Usage Timer, ZIP Creator/Extractor, File Hash Inspector |

> The UPI QR tool intentionally starts empty — it never pre-fills a sample UPI ID, and print/download stays disabled until a valid UPI ID and shop name are entered, so a tent card can never accidentally carry someone else's payment ID.

## Gov All Site — Government Portal Directory

[`/gov-all-site`](https://cyber-cafe-tool.vercel.app/gov-all-site) lists **142 official Indian and Bihar government portals** across jobs & recruitment, admit cards/results, Aadhaar/PAN/identity, Bihar RTPS certificates, land records (Jamabandi, Dakhil Kharij, Bhu Naksha), ration/PDS, scholarships, pension & schemes, transport, banking/GST, electricity/gas, CSC services and complaints/RTI.

Operator features:

- **Hindi / Hinglish / Devanagari search** — try `jati`, `aay`, `niwas`, `rashan`, `khata`, `khesra`, `pension`, `bijli`
- **Domain badges** on every card (Govt website / Official body / verify domain) so unofficial sites are never presented as government portals
- **Favourites** and **Recently Visited** history (browser `localStorage`, max 50, removable)
- **Documents-needed checklists** for high-demand services
- **Bihar vs Central filter**, **Add Custom Portal** (with URL validation), 1-click copy link and WhatsApp share
- Portal URLs are live-verified and corrected to official domains; a few portals geo-block non-Indian IPs, so always confirm on your own connection

## Privacy & Security

- Photo, ID card, PDF and document processing runs **locally in the browser** using Canvas, `pdf-lib`, `pdfjs-dist` and `jspdf` — customer files are not uploaded to any server
- Favourites, history, custom portals and cafe registers stay in the browser's `localStorage` on the operator's own machine
- Uploads are validated (type/size), errors are shown honestly, and success is reported only when the operation actually succeeds
- Never enter a customer's Aadhaar/PAN details into any tool you do not trust — this site is designed so you don't have to

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 with semantic CSS variables, `prefers-reduced-motion` support, keyboard navigation
- **Icons:** Lucide React
- **Client-side libraries:** `pdf-lib`, `pdfjs-dist`, `jspdf`, `jszip`, `qrcode`, `jsqr`, `jsbarcode`
- **Analytics:** Vercel Analytics
- **Hosting:** Vercel

## Project Structure

```text
src/
├── app/
│   ├── page.tsx                  # Home
│   ├── tools/page.tsx            # All-tools listing
│   ├── tools/[slug]/page.tsx     # 156 tool pages (dynamic, SEO metadata)
│   ├── gov-all-site/page.tsx     # Government portal directory
│   ├── payment-qr/page.tsx       # UPI payment QR tent card
│   ├── about/ contact/ privacy-policy/ terms/ refund-policy/
│   ├── robots.ts  sitemap.ts     # SEO routes (165 URLs)
│   └── layout.tsx  globals.css
├── components/
│   ├── workspaces/               # 33 tool workspace components
│   ├── SmartIdScannerPage.tsx
│   ├── GovAllSiteDirectory.tsx
│   ├── ToolPageShell.tsx         # Tool page shell: breadcrumbs, guide, FAQs
│   └── Navbar / Footer / MobileBottomBar / FloatingButtons
├── data/
│   ├── tools.ts  extendedTools.ts # Tool catalogue (156 unique slugs)
│   ├── toolContent/              # Per-tool educational content
│   ├── toolPageContent.ts  faqs.ts
│   └── govWebsites.ts  portals.ts# 142 gov portals + homepage shortcuts
└── lib/                          # pdf.js setup, site URL config
```

## Getting Started

```bash
git clone https://github.com/maajankiweb/Cyber-Cafe-Tools.git
cd Cyber-Cafe-Tools
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables (optional)

Canonical URLs and the sitemap default to the live Vercel domain. When a custom domain is connected, set:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### Build & Type Check

```bash
npx tsc --noEmit
npm run build
npm start
```

## Deployment

The site deploys on **Vercel** from the `main` branch. Every tool route is statically generated; workspaces are lazy-loaded so tool pages stay light.

## Contributing

Issues and pull requests are welcome — especially:

- A government portal URL that has changed or stopped working
- A print size that does not match your printer/PVC card stock
- A tool that fails on a real customer file (please describe the file type/size, never upload a customer's document)

Please keep the project rules: no dummy buttons, no fake processing or success messages, no generic copy-pasted tool content, and no uploading sensitive documents to external services.

## Disclaimer

Cyber Cafe Tools is an independent utility website. It is **not affiliated with the Government of India, Government of Bihar, UIDAI, or any government department**. Portal names belong to their respective owners; always verify fees, deadlines and eligibility on the official portal before submitting any application. Calculator results (GST, income tax, EMI, etc.) are estimates for guidance, not professional advice.

## Author

Built and maintained by **MaaJanki Web Tech** — [maajankiwebtech.com](https://maajankiwebtech.com)

---

⭐ If this saves time at your counter, star the repo and share it with another operator.
