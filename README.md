# Gunavati Gobbi: QHHT on Maui

The website for Gunavati Gobbi's QHHT practice. LightStorm Design's Animated World package, built on the Soleil site.

- **The opening world** (`frontend/src/components/site/InductionWorld.jsx`) follows the QHHT induction as you scroll. A red bird leads to the protective triangle of light, then to a beautiful place on Maui, then up on a cloud into a cosmos of sacred geometry, and finally to her welcome. It is drawn entirely in code (SVG, CSS, canvas). Visitors who have reduced motion turned on see a calm still image instead.
- **Pages:** Home / What is QHHT, Your QHHT Journey, Meet Gunavati, Testimonials, FAQ, Contact & Book, Preparing Your Questions (with a printable PDF), Privacy.
- **Content:** every word lives in `frontend/src/content/*.json`. Gunavati can change it at `/edit` (sign in with GitHub). Each save becomes a commit, and Cloudflare redeploys.
- **Forms and list:** a Cloudflare Worker (`worker/`) handles the booking request, contact and newsletter forms (sent through Resend). Newsletter sign-ups go to a D1 list she can see and download at `/admin`.

## Run it locally

```bash
cd frontend && yarn install && yarn start
```

The site opens on http://localhost:3000. The forms need the Worker, so locally they fall back to opening a pre-filled email.

To build everything the way Cloudflare does:

```bash
npm run build
```

## Rebuild the questions PDF

After you change `questions.json`, rebuild the PDF and commit it:

```bash
cd frontend && yarn build && npx serve -s build -l 5055
```

```bash
node tools/make-questions-pdf.js http://localhost:5055   # needs Playwright: npm i -g playwright
```

## Docs

- `DEPLOY.md`: putting the site on her own Cloudflare account and domain.
- `REPORT.md`: what's done, what's still waiting on content, and screenshots.
- `brand/`: her website ideas document. `assets/photos/`: her original photos.
