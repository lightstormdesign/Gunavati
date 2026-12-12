// Everything the pages say lives in src/content/*.json, which Gunavati edits
// herself at /edit (the site editor, src/admin). This file reads those files
// and adds the few code-level settings (navigation, form keys).

import home from "@/content/home.json";
import world from "@/content/world.json";
import journey from "@/content/journey.json";
import about from "@/content/about.json";
import testimonials from "@/content/testimonials.json";
import faq from "@/content/faq.json";
import book from "@/content/book.json";
import questions from "@/content/questions.json";
import links from "@/content/links.json";

export const ARTIST_NAME = "Gunavati Gobbi";
export const SHORT_NAME = "Gunavati";

export const HOME = home;
export const WORLD = world;
export const JOURNEY = journey;
export const ABOUT = about;
export const TESTIMONIALS = testimonials;
export const FAQ = faq;
export const BOOK = book;
export const QUESTIONS = questions;
export const LINKS = links;

export const CONTACT_EMAIL = links.contactEmail;

// The menu. `icon` names a symbol in components/site/Geometry.jsx.
export const NAV_LINKS = [
  { to: "/", label: "Home", long: "Home / What is QHHT?", icon: "seed" },
  { to: "/journey", label: "Your Journey", long: "Your QHHT Journey", icon: "triangle" },
  { to: "/meet-gunavati", label: "Meet Gunavati", icon: "lotus" },
  { to: "/testimonials", label: "Testimonials", icon: "vesica" },
  { to: "/faq", label: "FAQ", long: "Frequently Asked Questions", icon: "metatron" },
  { to: "/preparing-your-questions", label: "Your Questions", long: "Preparing Your Questions", icon: "hexagram" },
];
export const BOOK_LINK = { to: "/book", label: "Contact & Book", icon: "sriyantra" };

// The printable guide (generated from questions.json: see tools/make-questions-pdf.js)
export const QUESTIONS_PDF = "/gunavati-preparing-your-questions.pdf";

// Cloudflare Turnstile's public site key, once it's set up (optional)
export const TURNSTILE_SITE_KEY = "";

// If the server forms aren't set up yet, forms open a pre-filled email.
export const mailto = (subject, body = "") =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
