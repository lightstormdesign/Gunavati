// The site's forms, sent from the server (worker/index.js routes here).
// Soleil's forms, reshaped for QHHT sessions:
//
//   POST /api/contact      the Contact form and the Book a Session request:
//                          emailed to her through Resend, with reply-to set
//                          to the visitor (she just hits reply), and a short
//                          "got it" email back to the visitor
//   POST /api/signup       the newsletter: saved in the D1 database (one row
//                          per email; signing up again updates it), and she
//                          gets an email for each new sign-up
//   GET  /api/signups      the list, for her list page (/admin; needs the
//                          ADMIN_KEY password)
//   GET  /api/signups.csv  the whole list as a spreadsheet (same password)
//
// Settings (wrangler.jsonc vars, and secrets in the Cloudflare dashboard):
//   RESEND_API_KEY   secret: Resend's API key
//   FORM_FROM        the sender, on a domain verified in Resend
//   CONTACT_TO       where contact messages and sign-up notices go
//   BOOKING_TO       where session requests go (defaults to CONTACT_TO)
//   TURNSTILE_SECRET secret, optional: Cloudflare Turnstile spam check
//   ADMIN_KEY        secret: the password for her list page and spreadsheet
//   DB               the D1 database binding (for the list)
//
// Until Resend (forms) or the database (sign-ups) is set up, these answer
// 503 and the site falls back to opening a pre-filled email, so nothing is
// lost.

const RESEND = "https://api.resend.com";
const LIMITS = { name: 120, email: 200, phone: 40, location: 120, dates: 300, contribution: 120, heard: 200, message: 5000, source: 60 };

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

const clean = (v, max) => (typeof v === "string" ? v.replace(/\u0000/g, "").trim().slice(0, max) : "");
const isEmail = (e) => /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(e);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

async function readBody(request) {
  if (request.method !== "POST") return null;
  if ((Number(request.headers.get("content-length")) || 0) > 20000) return null;
  try {
    return await request.json();
  } catch (e) {
    return null;
  }
}

// Spam: a hidden "website" field people never fill, and Cloudflare Turnstile
// when it's set up.
async function human(body, request, env) {
  if (body.website) return false;
  if (!env.TURNSTILE_SECRET) return true;
  const form = new FormData();
  form.append("secret", env.TURNSTILE_SECRET);
  form.append("response", clean(body.turnstile, 4000));
  const ip = request.headers.get("cf-connecting-ip");
  if (ip) form.append("remoteip", ip);
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
    return (await res.json()).success === true;
  } catch (e) {
    return false;
  }
}

async function sendEmail(env, { to, replyTo, subject, html, text }) {
  const res = await fetch(`${env.RESEND_API_BASE || RESEND}/emails`, {
    method: "POST",
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({ from: env.FORM_FROM, to: [to], reply_to: replyTo, subject, html, text }),
  });
  if (!res.ok) throw new Error(`resend ${res.status}`);
}

const table = (rows) =>
  `<table cellpadding="6" style="border-collapse:collapse;font:14px/1.5 -apple-system,Segoe UI,sans-serif;color:#222">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="color:#888;vertical-align:top;white-space:nowrap">${esc(k)}</td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;
const plain = (rows) => rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");

// ---- /api/contact ----

export async function contact(request, env, ctx) {
  const body = await readBody(request);
  if (!body) return json({ error: "bad request" }, 400);
  if (!env.RESEND_API_KEY || !env.FORM_FROM || !env.CONTACT_TO) return json({ error: "forms not set up" }, 503);
  if (!(await human(body, request, env))) return json({ error: "spam check failed" }, 400);
  const f = Object.fromEntries(Object.entries(LIMITS).map(([k, max]) => [k, clean(body[k], max)]));
  if (!f.name || !isEmail(f.email)) return json({ error: "Please add your name and a valid email." }, 400);
  const booking = body.kind === "booking";
  if (booking && !f.location) return json({ error: "Please choose where you'd like your session." }, 400);
  if (!booking && !f.message) return json({ error: "Please write a message." }, 400);

  const rows = booking
    ? [
        ["Name", f.name],
        ["Email", f.email],
        ["Phone", f.phone],
        ["Where", f.location],
        ["Preferred dates", f.dates],
        ["Sliding scale offering", f.contribution],
        ["Heard about QHHT / me from", f.heard],
        ["Note", f.message],
      ]
    : [["Name", f.name], ["Email", f.email], ["Message", f.message]];
  const subject = booking ? `QHHT session request: ${f.name} (${f.location})` : `New message from ${f.name}`;
  try {
    await sendEmail(env, {
      to: booking ? env.BOOKING_TO || env.CONTACT_TO : env.CONTACT_TO,
      replyTo: f.email,
      subject,
      html: `<p style="font:14px -apple-system,Segoe UI,sans-serif;color:#555">${booking ? "A session request" : "A message"} from your website. Reply to this email to answer ${esc(f.name)} directly.</p>${table(rows)}`,
      text: `${booking ? "A session request" : "A message"} from your website. Reply to this email to answer ${f.name} directly.\n\n${plain(rows)}`,
    });
  } catch (e) {
    return json({ error: "couldn't send" }, 502);
  }
  const first = f.name.split(/\s+/)[0];
  ctx.waitUntil(
    sendEmail(env, {
      to: f.email,
      replyTo: env.CONTACT_TO,
      subject: booking ? "Your QHHT session request" : "Gunavati received your message",
      html: `<p style="font:15px/1.6 -apple-system,Segoe UI,sans-serif;color:#222">Aloha ${esc(first)},<br><br>Thank you for reaching out. Your ${booking ? "session request" : "message"} came through, and I'll be in touch soon.<br><br>In gratitude,<br>Gunavati</p>`,
      text: `Aloha ${first},\n\nThank you for reaching out. Your ${booking ? "session request" : "message"} came through, and I'll be in touch soon.\n\nIn gratitude,\nGunavati`,
    }).catch(() => {})
  );
  return json({ ok: true });
}

// ---- /api/signup (the newsletter) ----

const SCHEMA = `CREATE TABLE IF NOT EXISTS signups (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  source TEXT,
  country TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
)`;

export async function signup(request, env, ctx) {
  const body = await readBody(request);
  if (!body) return json({ error: "bad request" }, 400);
  const canEmail = env.RESEND_API_KEY && env.FORM_FROM && env.CONTACT_TO;
  if (!env.DB && !canEmail) return json({ error: "list not set up" }, 503);
  if (!(await human(body, request, env))) return json({ error: "spam check failed" }, 400);
  const name = clean(body.name, LIMITS.name);
  const email = clean(body.email, LIMITS.email).toLowerCase();
  if (!isEmail(email)) return json({ error: "Please check your email address." }, 400);
  const source = clean(body.source, LIMITS.source);
  const now = new Date().toISOString();
  const country = (request.cf && request.cf.country) || "";

  let isNew = true;
  if (env.DB) {
    try {
      await env.DB.prepare(SCHEMA).run();
      const existing = await env.DB.prepare("SELECT id FROM signups WHERE email = ?1 LIMIT 1").bind(email).first();
      if (existing) {
        isNew = false;
        await env.DB.prepare("UPDATE signups SET name = COALESCE(NULLIF(?2, ''), name), updated_at = ?3 WHERE id = ?1")
          .bind(existing.id, name, now)
          .run();
      } else {
        await env.DB.prepare("INSERT INTO signups (email, name, source, country, created_at, updated_at) VALUES (?1, ?2, ?3, ?4, ?5, ?5)")
          .bind(email, name, source, country, now)
          .run();
      }
    } catch (e) {
      if (!canEmail) return json({ error: "couldn't save" }, 502);
    }
  }
  if (canEmail && isNew) {
    const rows = [["Name", name], ["Email", email], ["Signed up on", source]];
    const send = sendEmail(env, {
      to: env.CONTACT_TO,
      replyTo: email,
      subject: `New newsletter sign-up: ${name || email}`,
      html: `<p style="font:14px -apple-system,Segoe UI,sans-serif;color:#555">Someone just joined your newsletter from your website.</p>${table(rows)}`,
      text: `Someone just joined your newsletter from your website.\n\n${plain(rows)}`,
    });
    // without the database, the email is the only record: it has to go through
    if (!env.DB) {
      try {
        await send;
      } catch (e) {
        return json({ error: "couldn't save" }, 502);
      }
    } else ctx.waitUntil(send.catch(() => {}));
  }
  return json({ ok: true });
}

// ---- her list: /api/signups (the list page) and /api/signups.csv ----

const allowed = (request, env) => {
  const key = env.ADMIN_KEY || "";
  if (!key) return false;
  const url = new URL(request.url);
  const given = request.headers.get("x-admin-key") || url.searchParams.get("key") || "";
  return given.length === key.length && given === key;
};
const COLS = ["name", "email", "source", "country", "created_at", "updated_at"];

async function listRows(env) {
  await env.DB.prepare(SCHEMA).run();
  const { results } = await env.DB.prepare(`SELECT ${COLS.join(", ")} FROM signups ORDER BY created_at DESC`).all();
  return results;
}

export async function signupsJson(request, env) {
  if (!allowed(request, env)) return json({ error: "wrong password" }, 401);
  if (!env.DB) return json({ error: "The list isn't switched on yet." }, 503);
  return json({ signups: await listRows(env) });
}

export async function signupsCsv(request, env) {
  if (!allowed(request, env)) return new Response("Not found", { status: 404 });
  if (!env.DB) return new Response("The list isn't set up yet.", { status: 503 });
  const results = (await listRows(env)).reverse();
  const head = ["Name", "Email", "Signed up on", "Country", "Joined", "Last updated"];
  const cell = (v) => {
    let s = v == null ? "" : String(v);
    if (/^[=+\-@]/.test(s)) s = `'${s}`;
    return `"${s.replace(/"/g, '""')}"`;
  };
  const rows = results.map((r) => COLS.map((c) => cell(r[c])).join(","));
  const csv = [head.map(cell).join(","), ...rows].join("\r\n");
  return new Response(`﻿${csv}`, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="gunavati-newsletter-${new Date().toISOString().slice(0, 10)}.csv"`,
      "cache-control": "no-store",
    },
  });
}
