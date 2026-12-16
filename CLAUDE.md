# Gunavati Gobbi: QHHT website (LightStorm Design)

Read before working here:
- `REPORT.md`: status, what's waiting on her, screenshots.
- `docs/CINEMATIC_PLAYBOOK.md`: how LightStorm builds the portal → transition video → parallax world (from Burnell's and Soleil's sites). The portrait cutout is always separate from the plate.
- `DEPLOY.md`: Cloudflare (currently Trevor's account, `gunavati-website.trevornielsen.workers.dev`, production branch `main`).

## Rules (from Trevor)
- QHHT only. No oils or Ayurveda offerings (her background can be mentioned as her story).
- Keep her own wording wherever she wrote it. Never take out content she'd love or intake answers already integrated: reorganise instead.
- No medical claims, no guarantees, no invented testimonials, stats, scarcity or bonuses. Anything new that needs her yes gets flagged in `REPORT.md`.
- Positioning: a stranger understands the brand, what QHHT is and exactly what they get in under 5 seconds. Hormozi-style offer clarity, kept warm rather than salesy.
- Mobile-first, `prefers-reduced-motion` support, Lighthouse mobile 85+, accessible.
- Secrets only in Cloudflare env vars, never committed.
- Never push to the reference repos (Soleil, Burnell). Read only.
- All copy lives in `frontend/src/content/*.json`, and every new field must be editable in `frontend/src/admin/schema.js`.

## Build and check
- `cd frontend && CI=false yarn build`, then serve `frontend/build` with an SPA server and screenshot at 390×844 and 1440×900 with Playwright.
