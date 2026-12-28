# MotionForge — Animated Website Prompts That Ship

**Live:** https://motionforge.moinulstudio.xyz

MotionForge is a library of 32 premium, copy-paste design prompts for animated
websites. Preview every design live, paste the prompt into Claude, Cursor,
Lovable, Bolt or v0, and ship a landing page that moves.

- **8 prompts free** — full design specs, copy instantly, commercial license.
- **Light + dark mode** — editorial paper by day, ink paper by night;
  toggle in the nav, remembered on your device, follows your system first visit.
- **Pro $19 lifetime** — all 32 prompts plus every future monthly drop.
  No subscription. Pay by Binance USDT (BEP20), bKash / Nagad / Rocket / Upay,
  or Payoneer (contact first). Activation is manual: submit your transaction
  ID on the site and receive an unlock code by email, usually within 24 hours.

## Categories

Agency · SaaS · Portfolio · Fintech · Restaurant · Fitness · E-commerce ·
Real Estate · Health · Education · Travel · AI Product

## How it works

1. **Preview it live** — every card is an animated preview of the design.
2. **Copy the prompt** — layout, typography, exact colors, motion system,
   sections and responsive rules in one spec.
3. **Paste & ship** — drop it into your AI builder and swap in your words.

## Tech

Static site + Cloudflare Pages Functions worker (`_worker.js`) on the free
tier. Pro prompt texts are stored server-side in Cloudflare KV and released
only to a valid unlock code — they are intentionally not in this repo.
Claims and unlock codes also live in KV; the owner admin is at `/#owner`.

## License

The site code is MIT. The prompts themselves are a commercial product:
buyers may build and sell finished websites with them, but may not resell or
redistribute the prompt texts.

Built by [Moinul Studio](https://moinulstudio.xyz) in Bangladesh, for builders
everywhere. Contact: hello@moinulstudio.xyz

## Design intelligence credit

MotionForge's design system was chosen with guidance from
[UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
(MIT License) — its style catalog, anti-pattern rules and pre-delivery UX
checklist. See `DESIGN.md` for the chosen style, palette, type pairing and
the checklist results. All MotionForge prompts, copy and layouts are original.
