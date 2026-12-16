// Each page's title and description, for search results and link previews.
// Used by the server (worker/index.js writes them into each page's HTML) and
// by the site (the tab title as visitors move around). Plain JavaScript, no
// imports, so the worker can use it as is.
export const SITE_NAME = "Gunavati · QHHT";
export const DEFAULT_IMAGE = "/gunavati-og.jpg";

export const PAGE_SEO = {
  "/": {
    title: "Gunavati · QHHT Sessions on Maui · Return to Source",
    description:
      "Quantum Healing Hypnosis Technique (QHHT) sessions with Gunavati on Maui, Hawaii, and while traveling. Explore the deeper wisdom within you and connect with your Higher Self.",
  },
  "/what-is-qhht": {
    title: "What is QHHT? Quantum Healing Hypnosis Explained · Gunavati",
    description:
      "QHHT is a deeply relaxing, guided hypnosis session in which you connect with your Higher Self to explore the questions that matter most. How it works, where it comes from, and who it's for.",
  },
  "/session": {
    title: "The Higher Self Session · QHHT with Gunavati on Maui",
    description:
      "A 5–6 hour, in-person QHHT session on Maui: your life-story conversation, the guided journey, time with your Higher Self, integration and a private recording. Sliding scale $333–$888.",
  },
  "/journey": {
    title: "Your QHHT Journey · Gunavati",
    description:
      "What a QHHT session with Gunavati looks like: our conversation, the guided inner journey, connecting with your Higher Self, and integration, with a private recording of your session.",
  },
  "/meet-gunavati": {
    title: "Meet Gunavati · QHHT Practitioner on Maui",
    description:
      "From a degree in Spirituality and Healing, to 22 years of service in India, to off-grid life on Maui: Gunavati's story, and how QHHT became part of the greatest metamorphosis of her life.",
  },
  "/testimonials": {
    title: "Experiences & Testimonials · Gunavati QHHT",
    description: "Experiences from people who have explored their consciousness through QHHT sessions with Gunavati.",
  },
  "/faq": {
    title: "QHHT Frequently Asked Questions · Gunavati",
    description:
      "How QHHT works, who created it, how long a session lasts (5–6 hours), where sessions take place, the sliding scale, how to prepare, and what happens after.",
  },
  "/book": {
    title: "Contact & Book a QHHT Session · Gunavati",
    description:
      "Request an in-person QHHT session with Gunavati on Maui, or in California, Colorado and beyond. Sliding scale $333–$888. Join her newsletter.",
  },
  "/preparing-your-questions": {
    title: "Preparing Your Questions · A QHHT Guide by Gunavati",
    description:
      "A guide to connecting with your Higher Self: how to prepare meaningful questions for your QHHT session, with examples. Download the printable PDF.",
  },
  "/privacy": {
    title: "Privacy · Gunavati",
    description: "What Gunavati's website collects through its forms and newsletter, and how it's used.",
  },
};

export const seoFor = (path) => {
  const clean = path.length > 1 ? path.replace(/\/+$/, "") : path;
  return PAGE_SEO[clean] || PAGE_SEO["/"];
};
