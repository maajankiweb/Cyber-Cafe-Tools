# Component Specs: Cyber Cafe Tools

Button
  variants  primary (bg accent, text on-accent), secondary (bg surface, border, text), ghost, warning-pill (bg warning-bg, text warning-text)
  sizes     sm 32px, md 40px, lg 48px
  states    default, hover, active, focus-visible (2px ring accent), disabled, loading
  used on   S01, S02, S03, S04, S05

SearchBar
  variants  hero-wide (white pill with embedded emerald Search button), inline
  states    empty, typing, clearable, no-results
  a11y      aria-label="Search cyber cafe tools", Enter submits, Escape clears
  used on   S01, S02

ToolCard
  variants  standard, badge-new (emerald NEW pill), badge-popular (amber POPULAR pill)
  states    default, hover (elevated shadow + border-emerald), focus-visible
  layout    centered pastel rounded icon box, bold title, 2-line muted description
  used on   S01, S02

PortalCard
  variants  standard
  states    default, hover, focus-visible
  layout    horizontal: colorful rounded square icon left, title + subtitle + 1-line desc center, emerald "Open ->" pill right
  used on   S01

FilterTab
  variants  active-emerald (bg accent, text on-accent), inactive-outline (bg surface, border, text)
  states    active, inactive, hover, focus-visible
  used on   S01, S02

FaqAccordion
  variants  single-expand
  states    collapsed, expanded, focus-visible
  a11y      <button aria-expanded>, chevron rotation, keyboard Enter/Space toggle
  used on   S01, S05
