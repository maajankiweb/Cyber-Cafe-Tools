# Design System Guidance: Cyber Cafe Tools

> **Design Intent:** Deliver a fast, structured, WCAG 2.2 AA-compliant, token-driven marketing and utility interface for **Cyber Cafe Tools** that enables cyber café operators and citizens to locate and run print, PDF, ID, and UPI QR tools with zero friction.

---

## 1. Context and Goals

- **Product / Brand:** Cyber Cafe Tools (`cyber-cafe-tools`)
- **Surface:** Marketing directory + client-side browser utility workspaces
- **Audience:** Cyber café operators, Xerox desk owners, CSC centers, and citizens
- **Page Component Density Baseline:** Links (~110), Buttons (~48), Cards (~48), Navigation regions (4), Inputs (3), Lists (3), Tables (1)

---

## 2. Design Tokens and Foundations

All components **must** consume semantic CSS custom properties from [tokens.css](file:///d:/My%20Cafe%20Tools%20Site/Cyber%20Cafe%20Website/replica/design/tokens.css) and [tokens.json](file:///d:/My%20Cafe%20Tools%20Site/Cyber%20Cafe%20Website/replica/design/tokens.json), never raw hex values.

### Typography (`IBM Plex Sans`)
- `font.family.primary`: `IBM Plex Sans`
- `font.family.stack`: `IBM Plex Sans, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif`
- `font.size.base`: `15px` | `font.weight.base`: `400` | `font.lineHeight.base`: `23.25px`
- Scale: `xs=11px`, `sm=12px`, `md=12.48px`, `lg=12.8px`, `xl=13px`, `2xl=13.12px`, `3xl=13.6px`, `4xl=13.76px`

### Semantic Color Roles
- `color.text.primary`: `#0f172a` | `color.text.secondary`: `#64748b` | `color.text.tertiary`: `#1e293b` | `color.text.inverse`: `#8da4a1`
- `color.surface.base`: `#000000` | `color.surface.muted`: `#ffffff` | `color.surface.raised`: `#0a2e29` | `color.surface.strong`: `#ecfdf5`
- `color.border.default`: `#e2e8f0` | `color.border.input`: `#64748b` | `color.accent`: `#047857` | `color.on-accent`: `#ffffff`

### Spacing, Radius, Shadow & Motion
- **Spacing:** `2px`, `3px`, `4px`, `4.48px`, `5.6px`, `6px`, `7.2px`, `8px` (and standard 4px multiples `12px`, `16px`, `24px`, `32px`, `48px`)
- **Radius:** `xs=8px`, `sm=10px`, `md=12px`, `lg=14px`, `xl=26px`, `2xl=50px`, `pill=9999px`
- **Shadow:**
  - `shadow.1`: `0 1px 3px 0 rgba(0,0,0,0.06), 0 1px 2px 0 rgba(0,0,0,0.04)`
  - `shadow.2`: `0 1px 3px 0 rgba(0,0,0,0.05), 0 1px 2px 0 rgba(0,0,0,0.03)`
  - `shadow.3`: `0 1px 2px 0 rgba(0,0,0,0.04)`
  - `shadow.4`: `0 8px 24px 0 rgba(37,211,102,0.45)`
- **Motion:** `instant=150ms`, `fast=180ms`, `normal=200ms`, `slow=250ms`

---

## 3. Component-Level Rules

Every interactive component **must** implement all 7 states: `default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`, and `error`.

| Component | Anatomy & Variants | Keyboard / Pointer / Touch | Responsive & Edge Cases |
| --- | --- | --- | --- |
| **Navbar** | Sticky `64px` bar: brand mark, 5 nav links (`All Tools` dropdown), action pills | `Tab` moves linearly; `Enter`/`Space` toggles dropdown & mobile drawer | Collapses to drawer `< 768px`; dropdown never clips viewport |
| **Hero Search** | Rounded container, search icon, text input, clear button, primary submit | `Enter` submits, `Escape`/button clears; touch target `>= 40px` | Wraps cleanly at `390px`; empty results show reset CTA |
| **Tool Card** | Pastel icon box, optional `NEW`/`POPULAR` badge, title, 2-line description | Entire card is a single `<a>` with `focus-visible` 2px ring | `6 cols` desktop -> `3 cols` tablet -> `1-2 cols` mobile; `line-clamp-2` prevents overflow |
| **Portal Card** | Left square monogram, title/subtitle/description, right `Open` pill link | Pointer/touch `Open` pill (`min-h-[32px]`), keyboard-focusable | `truncate` on long titles/subtitles; `3 cols` -> `1 col` mobile |
| **Filter Tabs** | Horizontal pill group (`All Portals`, `Identity & Cards`, etc.) | `Tab` + `Enter`/`Space` switches active state | `flex-wrap` prevents horizontal scroll on `390px` |
| **Comparison Table** | 3-column table (`Workflow Feature`, `Manual`, `Cyber Cafe Tools`) | Horizontal scroll container on narrow viewports | `overflow-x-auto` prevents page-level overflow |
| **FAQ Accordion** | `<button aria-expanded>` header + chevron + collapsible answer panel | `Enter`/`Space` toggles; `aria-expanded` updates synchronously | Long questions wrap cleanly without colliding with chevron |

---

## 4. Accessibility Requirements (WCAG 2.2 AA)

1. **Contrast:** All text pairs **must** pass `>= 4.5:1` (normal text) and `>= 3:1` (large text & UI borders). Verified via `contrast.py` (`14 pairs, 0 failing AA`).
2. **Focus Indicators:** Every interactive element **must** display a visible `2px solid var(--color-accent)` outline with `2px` offset on `:focus-visible`.
3. **Keyboard Navigation:** All flows (tool search, portal tab filtering, FAQ accordion, tool workspaces) **must** be operable using keyboard only.
4. **Semantic Landmarks:** Pages **must** use `<header>`, `<nav>`, `<main>`, `<section>`, and `<footer>` with a single `<h1>` per route.

---

## 5. Content and Tone Standards

- **Tone:** Concise, confident, implementation-focused.
- **Action Labels:** Use specific verb-noun labels (`"Search"`, `"Download PNG"`, `"Merge PDFs"`, `"Print Tent Card"`). Never use ambiguous labels like `"Click here"` or `"Submit"`.

---

## 6. Anti-Patterns and Prohibited Implementations

- **Must not** hardcode raw hex colors or one-off font sizes outside the token scale.
- **Must not** suppress `:focus-visible` outlines (`outline: none` without replacement).
- **Must not** upload customer photos/IDs to external servers in browser-only tools.
- **Must not** ship interactive cards or buttons without hover, focus-visible, and disabled/loading states.

---

## 7. QA Checklist

- [ ] `IBM Plex Sans` loaded and applied as primary font (`15px` / `23.25px` base).
- [ ] `python contrast.py replica/design/tokens.json` exits `0` with `0 failing AA`.
- [ ] All interactive elements reachable via `Tab` with visible `focus-visible` ring.
- [ ] No horizontal overflow at `390px` mobile and `1440px` desktop.
- [ ] `npm run build` completes with zero TypeScript or ESLint errors.
