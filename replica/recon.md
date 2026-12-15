# Recon map: Cyber Cafe Tools (Web)

Scope: Full home landing page, tool directory, search & portal shortcuts, FAQ, and core interactive browser-based cyber cafe utilities (Passport Photo Maker, PVC / ID Card Print, Image Compressor / Resizer, Image-to-PDF & Merge PDF, UPI Payment QR Generator, Biodata/Resume Maker).
For: Indian Cyber Cafes, Xerox Desks, CSC Centers, and individual citizens ("Cyber Cafe Tools").
Date: 2026-12-14

## Sources

| # | source | URL | notes |
| --- | --- | --- | --- |
| 1 | Reference home screenshot | `replica/screens/S01-home.jpg` | Full-page screenshot provided by user (252x1024; layout, colors, and section hierarchy verified; some small card copy inferred due to image compression) |

## Core loop

A cyber cafe operator opens Cyber Cafe Tools, searches or picks a print/PDF/ID utility or government portal shortcut, processes documents/photos 100% locally in the browser with ready-to-print presets, and prints or downloads immediately.

## Screens

| ID | screen | route / how to reach | purpose | key components | states seen |
| --- | --- | --- | --- | --- | --- |
| S01 | Home / Tool Directory | `/` | Main landing page with hero search, trust strip, 4 tool category grids, portal shortcuts with tabs, why-trust features, comparison table, FAQ, footer | TopNav, HeroBanner, SearchBar, TrustStrip, ToolCategoryGrid (x4), PortalShortcutsSection, WhyTrustGrid, ComparisonTable, FaqAccordion, Footer, FloatingActions | default, search-filtered, tab-switched, faq-expanded, mobile |
| S02 | All Tools Directory | `/tools` | Browse and filter all cyber cafe tools by category | TopNav, SearchBar, CategoryFilter, ToolGrid, Footer | default, filtered, empty |
| S03 | Tool Workspace | `/tools/[slug]` | Interactive client-side tool execution (Passport Photo, ID Card Print, Image Resize/Compress, PDF Converter/Merge, UPI QR Generator, Resume/Biodata Maker) | TopNav, Breadcrumb, ToolHeader, UploadOrInputPanel, PresetControls, LivePreviewCanvas, DownloadPrintBar, Footer | empty, processing, ready, error, mobile |
| S04 | Payment QR Generator | `/payment-qr` | Dedicated UPI Payment QR & Counter Tent Card generator | TopNav, UpiForm, TentCardPreview, PrintDownloadActions, Footer | empty, generated, error |
| S05 | Pricing | `/pricing` | Free vs Pro cafe suite plans | TopNav, PricingCards, ComparisonTable, FaqAccordion, Footer | default |
| S06 | Blog / Guides | `/blog` | Guides for cyber cafe & CSC workflows | TopNav, ArticleGrid, Footer | default |

## Flows

```
F01 Search and launch a cyber cafe tool
    S01 (type in hero search or click tool card) -> S03 (tool workspace) -> upload/configure -> download/print
    happy path clicks: 2
    edge: empty search query, no matching tools, unsupported file type, large file

F02 Filter and open a citizen portal shortcut
    S01 (click category tab e.g. Identity & Cards) -> click "Open ->" on portal card -> opens portal info/external link
    happy path clicks: 2
    edge: tab with 0 items, long portal description

F03 Generate a Counter UPI Payment QR
    S01 (click Payment QR in nav or card) -> S04 -> enter UPI ID, shop name, amount -> download/print tent card
    happy path clicks: 3
    edge: invalid UPI ID format, empty shop name

F04 Browse FAQ & Contact Support
    S01 (scroll to FAQ) -> click accordion item -> read answer -> optional WhatsApp/Support click
    happy path clicks: 1
    edge: multiple items toggled, keyboard navigation
```

## Components

| component | variants | states | used on |
| --- | --- | --- | --- |
| Button | primary (emerald), secondary (outline), ghost, warning-pill (yellow) | default, hover, focus-visible, disabled, loading | S01, S02, S03, S04, S05 |
| SearchBar | hero-wide, inline | empty, typing, clearable, submitted | S01, S02 |
| ToolCard | standard, with-new-badge, with-popular-badge | default, hover, focus-visible | S01, S02 |
| PortalCard | standard | default, hover, focus-visible | S01 |
| FilterTab | active-emerald, inactive-outline | active, inactive, hover, focus-visible | S01, S02 |
| FeatureCard | 2x2-grid | default, hover | S01 |
| ComparisonTable | 3-column | default, mobile-scroll | S01, S05 |
| FaqAccordion | single/multi | collapsed, expanded, focus-visible | S01, S05 |
| Footer | 4-column-dark | default, mobile-stacked | S01-S06 |
| FloatingButtons | whatsapp-green, scroll-top-teal | default, hover, visible-on-scroll | S01-S06 |

## Inferred data model

```
Tool        id, slug, title, description, category_id, icon_name, icon_bg, icon_color,
            badge (null | 'NEW' | 'POPULAR'), is_interactive, route
            evidence: S01 4 category grids (23 tool cards total)
            confidence: high

Category    id, title, badge_text, sort_order
            evidence: S01 section headers ("Essential & Quick Services", "Photo & Print Utilities", "Smart PDF & Document Converters", "Creative & ID Design Studio")
            confidence: high

PortalLink  id, title, subtitle, description, category_tab, badge_bg, url
            evidence: S01 "Daily Citizen & Portal Helper Shortcuts" 3-column grid (15+ cards) and 5 filter tabs
            confidence: high

FaqItem     id, question, answer, sort_order
            evidence: S01 "Frequently Asked Questions" 7 accordion rows
            confidence: high
```

Relationships: `Category 1-n Tool`, `PortalTab 1-n PortalLink`.

## Feature matrix

See `features.csv`. Must: 14, should: 5, could: 2, skip: 1.

## Out of scope (cannot or should not be cloned)

- Original site's proprietary logo artwork and trademarked brand name (replaced with "Cyber Cafe Tools" per user request).
- Server-side paid SaaS billing / live payment gateway (no backend payments needed for local static/client-side clone).

## Size

Screens: 6, flows: 4, entities: 4. Hard parts: client-side canvas passport photo & ID card layout generation, client-side PDF/image processing, exact visual & color parity with reference. Size: S (weekend).
