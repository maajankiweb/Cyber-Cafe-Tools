# Architecture: Cyber Cafe Tools

## Stack

| layer | choice | why |
| --- | --- | --- |
| web app | Next.js (App Router) + TypeScript | Fast static/SSR rendering, clean file-based routing for `/tools/[slug]`, `/payment-qr`, `/pricing`, `/blog` |
| styling | Tailwind CSS + CSS custom properties (`tokens.css`) | Exact token-driven styling matching the reference emerald/white/navy palette |
| icons | Lucide React (`lucide-react`) | Clean MIT open-source icon set matching the reference card & nav iconography |
| processing | Client-side Canvas API + `pdf-lib` + `qrcode` | 100% private in-browser image/PDF/QR processing with zero server upload |
| testing | Playwright (`@playwright/test`) | Automated E2E flow verification and screenshot capture for `replica-diff` |
| hosting | Static / Node on Vercel or local Next.js server | Zero-config deployment |

## Routes

| method / route | what it does | flow |
| --- | --- | --- |
| `GET /` | Home page with hero search, trust strip, 4 tool categories, portal shortcuts, trust features, comparison table, FAQ, footer | F01, F02, F04 |
| `GET /tools` | Full searchable/filterable directory of all 23 tools | F01 |
| `GET /tools/[slug]` | Interactive workspace for each tool (Passport Photo, PVC ID Card, Image Compressor/Resizer, Image-to-PDF, Merge PDF, UPI QR, Resume/Biodata, etc.) | F01 |
| `GET /payment-qr` | Dedicated Counter UPI QR & Tent Card generator | F03 |
| `GET /pricing` | Free vs Pro plans and comparison table | - |
| `GET /blog` | Cyber Cafe & CSC workflow guides | - |

## Parts that bite

- **Client-side file size & memory**: Large scanned PDFs/images can spike browser memory; cap preview canvas dimensions and revoke object URLs (`URL.revokeObjectURL`) on unmount.
- **Print layout DPI accuracy**: Passport photos and PVC ID cards require exact millimeter/inch ratios at 300 DPI (`4x6` inch = `1200x1800` px, `A4` = `2480x3508` px) for clean printing.
- **Color & Contrast parity**: Exact emerald green (`#089167` / `#109E72` / `#23BB8A`) must pass WCAG AA contrast with white `#FFFFFF` text.

## Build order

1. **Shell + Design System**: Next.js App Router + `tokens.css` + Tailwind theme + TopNav + Footer + FloatingButtons.
2. **Vertical Slice (S01 Home + S03 Passport Photo)**: Complete Home page matching `S01-home.jpg` + working Passport Photo Maker end-to-end.
3. **Interactive Workspaces**: PVC ID Card Print, Image Compressor/Resizer, Image-to-PDF, Merge PDF, UPI Payment QR (`/payment-qr`), and generic preset workspaces for remaining tools.
4. **Secondary Pages & QA**: `/tools`, `/pricing`, `/blog`, Playwright E2E tests (`replica-test`), parity & layout diff (`replica-diff`), and brand sweep (`replica-brand`).
