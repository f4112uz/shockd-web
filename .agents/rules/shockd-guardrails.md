---
trigger: always_on
---
# shockd Project Guardrails

## Visual & Brand Identity
- Keep the official **shockd** brand name and logo (`public/logo-shockd.png`).
- Preserve the color system: Warm Alabaster `#F4F2EC` / Deep Obsidian `#0D0D0F`, Ink `#141413` / `#F4F2EC`, Accent International Vermilion `#E63900` (light) / `#FF5520` (dark).
- Typography: `Instrument Serif`, `Bricolage Grotesque`, `Plus Jakarta Sans`.
- Keep native cursor and ergonomic boxed inputs (no custom mouse cursor overrides).

## Copywriting & UX Constraints
- Never use em-dashes anywhere in UI copy, comments, or docs.
- Use warm, peer-level Indonesian `"kamu"` (avoid stiff bureaucratic Indonesian and avoid `"lu/gua"` slang).
- Keep full ID | EN bilingual parity and Dark | Light mode parity on every change.
- Never invent fake testimonials, stock headshots, or fabricated metrics.

## Security & Privacy Invariants
- Never expose `submitter_email` in any public `GET` API response or frontend payload.
- Keep `isAllowedPostOrigin`, `checkRateLimit`, `readBoundedJson`, and `checkAndSanitizeText` active on all `POST` API routes.
- Stay strictly within Rp0/month free-tier infrastructure (Next.js + Supabase + Vercel).
