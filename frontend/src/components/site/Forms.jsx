import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { BOOK, SHORT_NAME, TURNSTILE_SITE_KEY, mailto } from "@/data/site";
import { SeedOfLife } from "@/components/site/Geometry";

// The site's forms send from the server (worker/forms.js): session requests
// and messages are emailed to her, and the newsletter saves sign-ups. If that
// isn't set up yet (or can't be reached), each form falls back to opening a
// pre-filled email instead, so nothing is ever lost. (Soleil's forms.)

// "ok", "fallback" (open the email instead) or "error" (with a message)
export async function sendForm(path, data) {
  try {
    const res = await fetch(path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
    if (res.ok) return { status: "ok" };
    if (res.status === 503 || res.status === 404 || res.status === 405) return { status: "fallback" };
    const body = await res.json().catch(() => ({}));
    if (res.status >= 500) return { status: "fallback" };
    return { status: "error", message: body.error || "Something went wrong. Please try again." };
  } catch (e) {
    return { status: "fallback" };
  }
}

export const fieldClass =
  "w-full rounded-xl border border-white/15 bg-[#0b0d1f]/55 px-4 py-3 font-body text-[0.95rem] text-white placeholder:text-white/45 focus:border-[var(--g-gold)]/70 focus:outline-none";
const labelClass = "mb-1.5 block font-caps text-[0.62rem] text-[var(--g-gold)]/85";

// A field bots fill in and people never see.
export const Honeypot = ({ value, onChange }) => (
  <input
    type="text"
    name="website"
    tabIndex={-1}
    autoComplete="off"
    aria-hidden
    value={value}
    onChange={(e) => onChange(e.target.value)}
    style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
  />
);

let turnstileScript = null;
export const Turnstile = ({ onToken }) => {
  const box = useRef(null);
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return;
    let widget = null;
    let gone = false;
    if (!turnstileScript) {
      turnstileScript = new Promise((resolve) => {
        const s = document.createElement("script");
        s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        s.async = true;
        s.onload = resolve;
        document.head.appendChild(s);
      });
    }
    turnstileScript.then(() => {
      if (gone || !box.current || !window.turnstile) return;
      widget = window.turnstile.render(box.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: "dark",
        appearance: "interaction-only",
        callback: onToken,
        "expired-callback": () => onToken(""),
      });
    });
    return () => {
      gone = true;
      if (widget != null && window.turnstile) window.turnstile.remove(widget);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return TURNSTILE_SITE_KEY ? <div ref={box} className="flex justify-center" /> : null;
};

const Done = ({ title, text }) => (
  <div role="status" className="glass rounded-2xl px-6 py-10 text-center">
    <SeedOfLife className="breathe mx-auto h-12 w-12 text-[var(--g-gold)]" />
    <p className="font-display mt-4 text-3xl">{title}</p>
    <p className="mx-auto mt-3 max-w-sm text-sm text-white/70">{text}</p>
  </div>
);

const Submit = ({ sending, children, sendingLabel = "Sending…" }) => (
  <button type="submit" disabled={sending} className="btn-gold mt-2 w-full disabled:opacity-60">
    {sending ? sendingLabel : children}
  </button>
);

// ---- Book a session (request form; swaps for a booking embed once she has one) ----
export const BookingForm = () => {
  const [f, setF] = useState({ name: "", email: "", phone: "", location: "", dates: "", contribution: "", heard: "", message: "", website: "", turnstile: "" });
  const [state, setState] = useState({ status: "idle", message: "" });
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    if (!f.name.trim() || !f.email.trim()) return setState({ status: "error", message: "Please add your name and email." });
    if (!f.location) return setState({ status: "error", message: "Please choose where you'd like your session." });
    setState({ status: "sending", message: "" });
    const r = await sendForm("/api/contact", { ...f, kind: "booking" });
    if (r.status === "ok") return setState({ status: "done", message: "" });
    if (r.status === "fallback") {
      setState({ status: "idle", message: "" });
      const body = [`Name: ${f.name}`, `Email: ${f.email}`, f.phone && `Phone: ${f.phone}`, `Where: ${f.location}`, f.dates && `Preferred dates: ${f.dates}`, f.contribution && `Sliding scale offering: ${f.contribution}`, f.heard && `Heard about me from: ${f.heard}`, f.message && `\n${f.message}`]
        .filter(Boolean)
        .join("\n");
      window.location.href = mailto(`QHHT session request: ${f.name}`, body);
      return;
    }
    setState({ status: "error", message: r.message });
  };
  if (state.status === "done") return <Done title="Mahalo." text={`Your request came through. ${SHORT_NAME} will reply personally to find a time together.`} />;
  return (
    <form onSubmit={submit} noValidate className="space-y-4" aria-label="Request a QHHT session">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="b-name" className={labelClass}>Name</label>
          <input id="b-name" className={fieldClass} autoComplete="name" value={f.name} onChange={set("name")} maxLength={120} required />
        </div>
        <div>
          <label htmlFor="b-email" className={labelClass}>Email</label>
          <input id="b-email" type="email" className={fieldClass} autoComplete="email" value={f.email} onChange={set("email")} maxLength={200} required />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="b-phone" className={labelClass}>Phone (optional)</label>
          <input id="b-phone" type="tel" inputMode="tel" className={fieldClass} autoComplete="tel" value={f.phone} onChange={set("phone")} maxLength={40} />
        </div>
        <div>
          <label htmlFor="b-location" className={labelClass}>Where</label>
          <select id="b-location" className={`${fieldClass} appearance-none`} value={f.location} onChange={set("location")} required>
            <option value="">Choose a location…</option>
            {(BOOK.locations || []).map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="b-dates" className={labelClass}>Preferred dates</label>
        <input id="b-dates" className={fieldClass} placeholder="e.g. any weekday in March" value={f.dates} onChange={set("dates")} maxLength={300} />
      </div>
      <div>
        <label htmlFor="b-contribution" className={labelClass}>Your offering on the sliding scale ($333–$888, optional)</label>
        <input id="b-contribution" className={fieldClass} placeholder="What you are able to give within that range" value={f.contribution} onChange={set("contribution")} maxLength={120} />
      </div>
      <div>
        <label htmlFor="b-heard" className={labelClass}>How did you hear about me? (optional)</label>
        <input id="b-heard" className={fieldClass} value={f.heard} onChange={set("heard")} maxLength={200} />
      </div>
      <div>
        <label htmlFor="b-message" className={labelClass}>Anything you'd like me to know (optional)</label>
        <textarea id="b-message" rows={4} className={fieldClass} value={f.message} onChange={set("message")} maxLength={5000} />
      </div>
      <Honeypot value={f.website} onChange={(v) => setF((x) => ({ ...x, website: v }))} />
      <Turnstile onToken={(t) => setF((x) => ({ ...x, turnstile: t }))} />
      {state.status === "error" && <p role="alert" className="text-sm text-[#f3b3a1]">{state.message}</p>}
      <Submit sending={state.status === "sending"}>Send My Request</Submit>
    </form>
  );
};

// ---- Contact ----
export const ContactForm = () => {
  const [f, setF] = useState({ name: "", email: "", message: "", website: "", turnstile: "" });
  const [state, setState] = useState({ status: "idle", message: "" });
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    if (!f.name.trim() || !f.email.trim() || !f.message.trim()) return setState({ status: "error", message: "Please add your name, email and a message." });
    setState({ status: "sending", message: "" });
    const r = await sendForm("/api/contact", { ...f, kind: "contact" });
    if (r.status === "ok") return setState({ status: "done", message: "" });
    if (r.status === "fallback") {
      setState({ status: "idle", message: "" });
      window.location.href = mailto(`Message from ${f.name}`, f.message);
      return;
    }
    setState({ status: "error", message: r.message });
  };
  if (state.status === "done") return <Done title="Thank you." text={`Your message came through, and ${SHORT_NAME} will be in touch soon.`} />;
  return (
    <form onSubmit={submit} noValidate className="space-y-4" aria-label="Send Gunavati a message">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className={labelClass}>Name</label>
          <input id="c-name" className={fieldClass} autoComplete="name" value={f.name} onChange={set("name")} maxLength={120} required />
        </div>
        <div>
          <label htmlFor="c-email" className={labelClass}>Email</label>
          <input id="c-email" type="email" className={fieldClass} autoComplete="email" value={f.email} onChange={set("email")} maxLength={200} required />
        </div>
      </div>
      <div>
        <label htmlFor="c-message" className={labelClass}>Message</label>
        <textarea id="c-message" rows={5} className={fieldClass} value={f.message} onChange={set("message")} maxLength={5000} required />
      </div>
      <Honeypot value={f.website} onChange={(v) => setF((x) => ({ ...x, website: v }))} />
      <Turnstile onToken={(t) => setF((x) => ({ ...x, turnstile: t }))} />
      {state.status === "error" && <p role="alert" className="text-sm text-[#f3b3a1]">{state.message}</p>}
      <Submit sending={state.status === "sending"}>Send Message</Submit>
    </form>
  );
};

// ---- Newsletter (her audience list) ----
const OPEN = "gunavati:newsletter";
export const openSignup = (source) => window.dispatchEvent(new CustomEvent(OPEN, { detail: source }));

export const NewsletterForm = ({ source, compact = false }) => {
  const [f, setF] = useState({ name: "", email: "", website: "", turnstile: "" });
  const [state, setState] = useState({ status: "idle", message: "" });
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    if (!f.email.trim()) return setState({ status: "error", message: "Please add your email." });
    setState({ status: "sending", message: "" });
    const r = await sendForm("/api/signup", { ...f, source });
    if (r.status === "ok") return setState({ status: "done", message: "" });
    if (r.status === "fallback") {
      setState({ status: "idle", message: "" });
      window.location.href = mailto("Please add me to your newsletter", `Name: ${f.name}\nEmail: ${f.email}`);
      return;
    }
    setState({ status: "error", message: r.message });
  };
  if (state.status === "done") return <Done title="Welcome." text="You're on the list. Letters will arrive now and then, never too often." />;
  return (
    <form onSubmit={submit} noValidate className={`space-y-3 ${compact ? "" : "sm:space-y-0 sm:flex sm:gap-3"}`} aria-label="Join the newsletter">
      <label className="sr-only" htmlFor={`n-name-${source}`}>First name</label>
      <input id={`n-name-${source}`} className={fieldClass} autoComplete="given-name" placeholder="First name" value={f.name} onChange={set("name")} maxLength={120} />
      <label className="sr-only" htmlFor={`n-email-${source}`}>Email</label>
      <input id={`n-email-${source}`} type="email" className={fieldClass} autoComplete="email" placeholder="Email" value={f.email} onChange={set("email")} maxLength={200} required />
      <Honeypot value={f.website} onChange={(v) => setF((x) => ({ ...x, website: v }))} />
      <Turnstile onToken={(t) => setF((x) => ({ ...x, turnstile: t }))} />
      <button type="submit" disabled={state.status === "sending"} className={`btn-gold shrink-0 disabled:opacity-60 ${compact ? "w-full" : "w-full sm:w-auto"}`}>
        {state.status === "sending" ? "Joining…" : "Join"}
      </button>
      {state.status === "error" && <p role="alert" className="text-sm text-[#f3b3a1] sm:basis-full">{state.message}</p>}
    </form>
  );
};

export const SignupDialog = () => {
  const [open, setOpen] = useState(false);
  const [source, setSource] = useState("");
  const [round, setRound] = useState(0);
  useEffect(() => {
    const onOpen = (e) => {
      setSource(e.detail || "");
      setRound((n) => n + 1);
      setOpen(true);
    };
    window.addEventListener(OPEN, onOpen);
    return () => window.removeEventListener(OPEN, onOpen);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[9500] flex items-center justify-center overflow-y-auto bg-black/70 px-5 py-8 backdrop-blur-sm" onClick={() => setOpen(false)} role="presentation">
      <div role="dialog" aria-modal="true" aria-labelledby="signup-title" onClick={(e) => e.stopPropagation()} className="glass relative my-auto w-full max-w-md rounded-2xl px-6 pb-7 pt-9 text-center">
        <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="absolute right-3 top-3 p-2 text-white/60 hover:text-white">
          <X size={18} />
        </button>
        <span className="font-caps text-[0.62rem] text-[var(--g-gold)]">stay connected</span>
        <h2 id="signup-title" className="font-display mt-2 text-3xl">
          {BOOK.newsletterTitle}
        </h2>
        <p className="mx-auto mt-2 max-w-xs text-sm text-white/70">{BOOK.newsletterText}</p>
        <div className="mt-5">
          <NewsletterForm key={round} source={source} compact />
        </div>
      </div>
    </div>
  );
};
