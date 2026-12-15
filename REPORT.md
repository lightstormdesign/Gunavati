# Gunavati website: build report

**Status:** the full site is built and checked locally. The next step is deploying it to Cloudflare (see `DEPLOY.md`). It was **not** deployed from this build, because that needs her Cloudflare account, so there's no preview link yet.

Base: the Soleil site (the newest in the Animated World line). It brings the Cloudflare Worker forms, the newsletter list, the `/admin` list page and the `/edit` self-editor. Soleil's repo was only read, never changed.

## What's done

- **Opening world** (Home), code-drawn and following the QHHT induction as you scroll: a red bird → the protective triangle of light (draws itself, then opens like a doorway) → a beautiful place on Maui (Haleakalā, ridges, palms, sea, bamboo and plumeria) → rising on a cloud as day turns to a starry cosmos with the Flower of Life, Sri Yantra and Metatron's Cube → the arrival line → her welcome.
  - A "Begin the journey" button glides visitors through it gently, and a "Skip" link jumps straight to the welcome.
  - Visitors coming back in the same visit skip straight to the end.
  - Visitors with reduced motion turned on get a calm still image instead.
- **7 pages plus Privacy:** Home / What is QHHT, Your QHHT Journey (4 steps), Meet Gunavati (her story in her words), Testimonials, FAQ (accordion grouped into About QHHT / Your Session / Preparing / After Your Session), Contact & Book (session request form, contact form, newsletter), Preparing Your Questions.
- **Printable guide:** `frontend/public/gunavati-preparing-your-questions.pdf`, 8 pages with her branding and writing lines. The page also has a Print button.
- **Her words:** the copy comes from her *Gunavati website ideas* document, kept verbatim wherever she wrote it.
  - QHHT only: there are no oils or Ayurveda offerings. Her bio does still mention her Ayurvedic/naturopathic background, in her own wording, as her story.
  - No medical claims.
- **Look:** a night-sky indigo base with gold and sacred geometry. The earth tones come from her bamboo photo (moss, sand, rose clay). Type is Cormorant Garamond, Marcellus and Outfit. The logo mark is a Flower of Life.
- **Forms:** booking requests and contact messages are emailed to gunavatidevi@gmail.com, and every visitor gets an "Aloha" reply. If email isn't set up yet, the forms open a pre-filled email so nothing is lost. A honeypot catches spam bots, and Turnstile is ready to switch on.
- **Newsletter:** an email-only sign-up (footer, Book page and a pop-up dialog) feeds a private list at `/admin` with CSV download.
- **Self-editing:** every word on every page can be edited at `/edit`.
- **SEO:** each page has its own title, description and link-preview image (rendered by the Worker), plus a sitemap and robots.txt.

## Checks

- Lighthouse, mobile, on the Home page: **Performance 99, Accessibility 100, Best Practices 100, SEO 92**. SEO lost points only because the local test server had no robots.txt; the Worker serves one in production.
  - Timings: FCP 0.8s, LCP 2.1s, TBT ~70ms, CLS 0.02.
- No console errors on any page at phone (390px) or desktop (1440px) widths.
- Keyboard and screen-reader basics: skip link, labelled forms, accessible FAQ accordion and mobile menu, alt text on photos.
- Reduced motion: the world is replaced by a still, and all animation stops.
- No secrets in the code. All keys go in Cloudflare (see the checklist in `DEPLOY.md`).

## From her intake (added Dec 15)

- **Testimonials:** all six of her clients' testimonials are now live (Amy R., Tapomayi R., Jenn W., Sundew M., Lindsey M., Dana Dharma Devi). She has permission to use their names. They're word for word, apart from one typo fix ("My session was Gunavati was" → "My session with Gunavati was"). Each card shows the person's initials until their photo is added. A short line from Lindsey M. is featured on the Home page.
- **Colors:** she loves turquoise, teal and gold. Turquoise now runs through the sacred geometry, the cosmic glow, the cards and the hover states, alongside the gold.
- **Meet Gunavati:** two new chapters in her own words: *My Approach* (the timelessness and future-self bridge, held in a grounded, safe space shaped by her trauma work) and *Who I Love to Work With* (higher dimensions and readiness to look deeply).
- **Links:** Instagram is confirmed, and Facebook has been added.
- **Already matched her intake:** the $333–$888 sliding scale, in-person sessions on Maui with travel to CA and CO, and booking by email (the request form).
- **Kept private:** her phone number is not on the site; she asked for email only.

## Waiting on Gunavati ⏳

| # | What | Where it goes | Now |
|---|---|---|---|
| 1 | **Her exact induction wording** (she offered to send it) | /edit → Opening Journey | Placeholder lines that follow the induction's shape |
| 2 | **Photos of each testimonial client** (she offered them) | /edit → Testimonials → each person's photo | Initials |
| 3 | **Approve the two new About chapters**, which were lightly shaped from her intake answers | /edit → Meet Gunavati | Live |
| 4 | **Footer note wording** (added by us): *"QHHT is a guided exploration of consciousness. It is not a substitute for medical or psychological care."* | /edit → Links & Contact | Live. Please confirm |
| 5 | **More photos** (Maui, her session space). The intake's photos were the same four we already had | `frontend/public/images/` | Bamboo portrait, selfie, rainbow, mandala art |
| 6 | The privacy notes document she mentioned ("I have included that in the document that I will send") | — | Not received |
| 7 | A booking tool later, if she wants one | /edit → Contact & Book → Booking embed link | Email request form, as she asked |
| 8 | **Domain:** she wants **gunavati.com**. Check it's available and buy it in her name | `DEPLOY.md` step 5 | — |

## Setup still to do (LightStorm)

1. Connect the repo in her Cloudflare account and send her the workers.dev preview link.
2. Resend: verify the sending domain and add `RESEND_API_KEY`.
3. D1: create `gunavati-list`, add the binding, and set `ADMIN_KEY`.
4. GitHub OAuth app for `/edit`, and add her as a collaborator.
5. Connect her domain.

## Screenshots

All in `docs/screenshots/`.

| Page | Phone | Desktop |
|---|---|---|
| Opening world (stages) | [world-mobile](docs/screenshots/world-mobile.webp) | [world-desktop](docs/screenshots/world-desktop.webp) |
| Home (below the world) | [mobile-home-below](docs/screenshots/mobile-home-below.webp) | [desktop-home-below](docs/screenshots/desktop-home-below.webp) |
| Your QHHT Journey | [mobile-journey](docs/screenshots/mobile-journey.webp) | [desktop-journey](docs/screenshots/desktop-journey.webp) |
| Meet Gunavati | [mobile-meet-gunavati](docs/screenshots/mobile-meet-gunavati.webp) | [desktop-meet-gunavati](docs/screenshots/desktop-meet-gunavati.webp) |
| Testimonials | [mobile-testimonials](docs/screenshots/mobile-testimonials.webp) | [desktop-testimonials](docs/screenshots/desktop-testimonials.webp) |
| FAQ | [mobile-faq](docs/screenshots/mobile-faq.webp) | [desktop-faq](docs/screenshots/desktop-faq.webp) |
| Contact & Book | [mobile-book](docs/screenshots/mobile-book.webp) | [desktop-book](docs/screenshots/desktop-book.webp) |
| Preparing Your Questions | [mobile-preparing-your-questions](docs/screenshots/mobile-preparing-your-questions.webp) | [desktop-preparing-your-questions](docs/screenshots/desktop-preparing-your-questions.webp) |
| Mobile menu | [mobile-menu](docs/screenshots/mobile-menu.webp) | — |
| Reduced-motion still | [mobile-reduced-motion](docs/screenshots/mobile-reduced-motion.webp) | — |
