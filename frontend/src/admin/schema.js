// This site's settings for the editor: which GitHub repo holds it, and
// what to call it. Everything else in src/admin is the same on every
// LightStorm site; only this file changes.

export const SITE = {
  name: "Gunavati",
  logo: "/gunavati-logo.svg",
  repo: "lightstormdesign/Gunavati",
  branch: "main",
};

// What the site editor (/edit) lets her change: one entry per content file
// in src/content/. The layout is locked; only the words, links and photos
// change.
//
// Writing tips shown in the editor for long text: each line is a
// paragraph; start a line with "- " for a bullet or "## " for a small
// heading.

const PARA_HINT = 'Each box is a paragraph. Start one with "- " for a bullet, or "## " for a small heading.';

export const PAGES = [
  {
    file: "world",
    title: "Opening Journey",
    blurb: "The words that fade in during the red bird, triangle, beautiful place and cloud",
    fields: [
      { key: "_n", type: "note", text: "These are placeholder lines until you send the induction text. Keep each one short: one breath." },
      { key: "enterPrompt", label: "First words", type: "text" },
      { key: "enterButton", label: "Begin button", type: "text" },
      { key: "birdLine", label: "The red bird", type: "text" },
      { key: "triangleLine", label: "The triangle of light", type: "text" },
      { key: "placeLine", label: "The beautiful place", type: "text" },
      { key: "cloudLine", label: "Rising on the cloud", type: "text" },
      { key: "arrivalLine", label: "Arrival", type: "text" },
      { key: "skipLabel", label: "Skip link", type: "text" },
    ],
  },
  {
    file: "home",
    title: "Home",
    blurb: "Your headline, What is QHHT, and the Meet Gunavati preview",
    fields: [
      { key: "heroKicker", label: "Small line above the headline", type: "text" },
      { key: "heroLines", label: "Headline", type: "list", max: 3, addLabel: "Add line", hint: "Three short lines." },
      { key: "heroSubline", label: "Line under the headline", type: "text" },
      { key: "primaryCta", label: "Main button", type: "text" },
      { key: "secondaryCta", label: "Second button", type: "text" },
      { key: "whatIsTitle", label: "What is QHHT: title", type: "text" },
      { key: "whatIs", label: "What is QHHT: paragraphs", type: "list", multiline: true, addLabel: "Add paragraph" },
      { key: "exploreTitle", label: "Topics: title", type: "text" },
      { key: "exploreTopics", label: "Topics", type: "list", addLabel: "Add topic" },
      { key: "whatIsClosing", label: "Topics: closing line", type: "textarea" },
      { key: "meetKicker", label: "Meet Gunavati: small label", type: "text" },
      { key: "meetTitle", label: "Meet Gunavati: title", type: "text" },
      { key: "meetText", label: "Meet Gunavati: text", type: "textarea" },
      { key: "meetButton", label: "Meet Gunavati: button", type: "text" },
      { key: "meetPhotoAlt", label: "Photo description (for screen readers)", type: "text" },
      { key: "journeyTeaserTitle", label: "Journey preview: title", type: "text" },
      { key: "journeyTeaserText", label: "Journey preview: text", type: "textarea" },
    ],
  },
  {
    file: "journey",
    title: "Your QHHT Journey",
    blurb: "The four parts of a session and the recording",
    fields: [
      { key: "kicker", label: "Small label", type: "text" },
      { key: "title", label: "Title", type: "text" },
      { key: "intro", label: "Introduction", type: "list", multiline: true, addLabel: "Add paragraph" },
      {
        key: "steps",
        label: "The four parts",
        type: "items",
        addLabel: "Add part",
        summary: (it) => [it.number, it.title].filter(Boolean).join(" · ") || "New part",
        fields: [
          { key: "number", label: "Number", type: "text", placeholder: "e.g. 01" },
          { key: "title", label: "Title", type: "text" },
          {
            key: "symbol",
            label: "Symbol",
            type: "select",
            options: [
              { value: "seed", label: "Seed of Life" },
              { value: "triangle", label: "Triangle of light" },
              { value: "sriyantra", label: "Sri Yantra" },
              { value: "flower", label: "Flower of Life" },
              { value: "lakshmi", label: "Lakshmi yantra" },
              { value: "lotus", label: "Lotus" },
              { value: "vesica", label: "Vesica piscis" },
              { value: "hexagram", label: "Hexagram" },
            ],
          },
          { key: "body", label: "Text", type: "list", multiline: true, addLabel: "Add paragraph", hint: PARA_HINT },
        ],
      },
      { key: "recordingTitle", label: "Recording: title", type: "text" },
      { key: "recording", label: "Recording: text", type: "list", multiline: true, addLabel: "Add paragraph" },
      { key: "closingTitle", label: "Closing: title", type: "text" },
      { key: "closingText", label: "Closing: text", type: "textarea" },
    ],
  },
  {
    file: "about",
    title: "Meet Gunavati",
    blurb: "Your story, in chapters",
    fields: [
      { key: "kicker", label: "Small label", type: "text" },
      { key: "title", label: "Title", type: "text" },
      { key: "photoAlt", label: "Photo description (for screen readers)", type: "text" },
      {
        key: "chapters",
        label: "Chapters",
        type: "items",
        addLabel: "Add chapter",
        summary: (it) => it.title || "New chapter",
        fields: [
          { key: "title", label: "Title", type: "text" },
          { key: "body", label: "Paragraphs", type: "list", multiline: true, addLabel: "Add paragraph", hint: PARA_HINT },
        ],
      },
      { key: "neverChangedTitle", label: "Closing: title", type: "text" },
      { key: "neverChangedIntro", label: "Closing: first line", type: "textarea" },
      { key: "questions", label: "Closing: the big questions", type: "list", addLabel: "Add question" },
      { key: "neverChangedClosing", label: "Closing: last line", type: "textarea" },
    ],
  },
  {
    file: "testimonials",
    title: "Testimonials",
    blurb: "Your clients' words and photos",
    fields: [
      { key: "kicker", label: "Small label", type: "text" },
      { key: "title", label: "Title", type: "text" },
      { key: "intro", label: "Introduction", type: "textarea" },
      { key: "featuredQuote", label: "Home page: featured words", type: "textarea", hint: "A short line from one testimonial, shown on the home page." },
      { key: "featuredName", label: "Home page: featured name", type: "text" },
      {
        key: "items",
        label: "Testimonials",
        hint: "Drag to reorder. Add each person's photo when you have it; until then their initials show.",
        type: "items",
        addLabel: "Add testimonial",
        newItem: () => ({ placeholder: false, name: "", place: "", photo: "", quote: "" }),
        summary: (it) => (it.placeholder ? "Placeholder" : it.name || "New testimonial"),
        badge: (it) => (it.placeholder ? "Placeholder" : ""),
        fields: [
          { key: "quote", label: "Their words", type: "textarea" },
          { key: "name", label: "Name", type: "text" },
          { key: "place", label: "Where they're from (optional)", type: "text" },
          { key: "photo", label: "Their photo", type: "image" },
        ],
      },
    ],
  },
  {
    file: "faq",
    title: "FAQ",
    blurb: "Every question and answer, in groups",
    fields: [
      { key: "kicker", label: "Small label", type: "text" },
      { key: "title", label: "Title", type: "text" },
      { key: "intro", label: "Introduction", type: "textarea" },
      {
        key: "groups",
        label: "Groups",
        type: "items",
        addLabel: "Add group",
        summary: (it) => it.title || "New group",
        fields: [
          { key: "title", label: "Group title", type: "text" },
          {
            key: "items",
            label: "Questions",
            type: "items",
            addLabel: "Add question",
            summary: (it) => it.q || "New question",
            fields: [
              { key: "q", label: "Question", type: "text" },
              { key: "a", label: "Answer", type: "list", multiline: true, addLabel: "Add paragraph", hint: PARA_HINT },
            ],
          },
        ],
      },
    ],
  },
  {
    file: "book",
    title: "Contact & Book",
    blurb: "Session details, booking, contact and newsletter text",
    fields: [
      { key: "kicker", label: "Small label", type: "text" },
      { key: "title", label: "Title", type: "text" },
      { key: "intro", label: "Introduction", type: "textarea" },
      {
        key: "facts",
        label: "Session details",
        type: "items",
        addLabel: "Add detail",
        summary: (it) => it.label || "New detail",
        fields: [
          { key: "label", label: "Label", type: "text", placeholder: "e.g. Where" },
          { key: "value", label: "Text", type: "textarea" },
        ],
      },
      { key: "bookingTitle", label: "Booking: title", type: "text" },
      { key: "bookingText", label: "Booking: text", type: "textarea" },
      {
        key: "bookingEmbedUrl",
        label: "Booking embed link",
        type: "url",
        hint: "Once you use a booking tool (Calendly, Acuity…), paste its embed link here and it replaces the request form. Leave empty to keep the form.",
      },
      { key: "locations", label: "Locations in the request form", type: "list", addLabel: "Add location" },
      { key: "contactTitle", label: "Contact: title", type: "text" },
      { key: "contactText", label: "Contact: text", type: "textarea" },
      { key: "newsletterTitle", label: "Newsletter: title", type: "text" },
      { key: "newsletterText", label: "Newsletter: text", type: "textarea" },
    ],
  },
  {
    file: "questions",
    title: "Preparing Your Questions",
    blurb: "Your guide (also the printable PDF)",
    fields: [
      { key: "_n", type: "note", text: 'Lines starting "Instead of:" followed by "Consider asking:" are shown as a pair. After changes, LightStorm regenerates the PDF.' },
      { key: "kicker", label: "Small label", type: "text" },
      { key: "title", label: "Title", type: "text" },
      { key: "subtitle", label: "Subtitle", type: "text" },
      { key: "intro", label: "Introduction", type: "list", multiline: true, addLabel: "Add paragraph" },
      { key: "downloadLabel", label: "Download button", type: "text" },
      {
        key: "sections",
        label: "Sections",
        type: "items",
        addLabel: "Add section",
        summary: (it) => it.title || "New section",
        fields: [
          { key: "title", label: "Title", type: "text" },
          { key: "body", label: "Text", type: "list", multiline: true, addLabel: "Add paragraph", hint: PARA_HINT },
        ],
      },
      { key: "signoff", label: "Sign-off", type: "text" },
      { key: "signature", label: "Signature", type: "text" },
    ],
  },
  {
    file: "links",
    title: "Links & Contact",
    blurb: "Email, socials, location and footer",
    fields: [
      { key: "contactEmail", label: "Your email", type: "email" },
      { key: "location", label: "Where you are", type: "text" },
      {
        key: "socials",
        label: "Social links",
        type: "items",
        addLabel: "Add link",
        summary: (it) => it.label || "New link",
        fields: [
          { key: "label", label: "Name", type: "text", placeholder: "e.g. Instagram" },
          { key: "href", label: "Link", type: "url", placeholder: "https://…" },
        ],
      },
      { key: "footerLine", label: "Footer line", type: "text" },
      { key: "footerNote", label: "Footer note", type: "textarea" },
    ],
  },
];
