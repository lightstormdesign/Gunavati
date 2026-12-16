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
import qhht from "@/content/qhht.json";
import offer from "@/content/offer.json";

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
export const QHHT = qhht;
export const OFFER = offer;

export const CONTACT_EMAIL = links.contactEmail;

// The menu. `icon` names a symbol in components/site/Geometry.jsx.
// The path a visitor takes: what QHHT is → the session (the offer) → book.
// Your QHHT Journey and Preparing Your Questions stay linked from those
// pages and the footer.
export const NAV_LINKS = [
  { to: "/", label: "Home", icon: "seed" },
  { to: "/what-is-qhht", label: "What is QHHT?", icon: "triangle" },
  { to: "/session", label: "The Session", long: "The Higher Self Session", icon: "flower" },
  { to: "/meet-gunavati", label: "Meet Gunavati", icon: "lotus" },
  { to: "/testimonials", label: "Testimonials", icon: "vesica" },
  { to: "/faq", label: "FAQ", long: "Frequently Asked Questions", icon: "metatron" },
];
// Also in the footer's Explore list
export const MORE_LINKS = [
  { to: "/journey", label: "Your QHHT Journey" },
  { to: "/preparing-your-questions", label: "Preparing Your Questions" },
];
export const BOOK_LINK = { to: "/book", label: "Contact & Book", icon: "sriyantra" };

// The printable guide (generated from questions.json: see tools/make-questions-pdf.js)
export const QUESTIONS_PDF = "/gunavati-preparing-your-questions.pdf";

// Cloudflare Turnstile's public site key, once it's set up (optional)
export const TURNSTILE_SITE_KEY = "";

// If the server forms aren't set up yet, forms open a pre-filled email.
export const mailto = (subject, body = "") =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
