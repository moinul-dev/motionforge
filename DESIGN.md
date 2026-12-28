# MotionForge design system

Chosen using the UI UX Pro Max catalog/checklist (MIT,
github.com/nextlevelbuilder/ui-ux-pro-max-skill) as design intelligence,
combined with current editorial/awwwards-style practice. Original execution;
no third-party prompts or designs copied.

- **Style:** Brutalism × editorial magazine — warm paper, ink rules, index
  numbers, hard offset shadows, rotated sticker/tape elements, printed-plate
  cards. Deliberately not the generic dark AI gradient-card template.
- **Palette:** paper `#f2ede1`, ink `#16130d`, ember `#b44302` (4.8:1 on
  paper, white text on ember 5.6:1), amber `#f5b301`, muted `#5f5745`
  (6.1:1). Anti-pattern avoided: AI purple/pink gradients.
- **Type pairing:** tight Helvetica/Arial sans (900, uppercase, -0.04em)
  with Georgia serif-italic accent words and mono labels — the editorial
  pairing mood from the catalog, using system fonts for $0/no external calls.
- **Motion:** tilted marquee tape, sticker wobble, live animated previews,
  scroll reveals; `prefers-reduced-motion` respected.
- **Pre-delivery checklist:** no emoji icons (SVG/text badges), cursor-pointer
  on clickables, visible `:focus-visible`, contrast ≥4.5:1 for body text,
  chips wrap with `aria-pressed`, badge meaning not color-alone, responsive
  verified at 360/390/desktop with screenshots.
