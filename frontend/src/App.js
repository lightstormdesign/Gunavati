import "@/App.css";
import { Component, lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Home from "@/pages/Home";
import { Navbar } from "@/components/site/Navbar";
import { CosmicBackdrop } from "@/components/site/CosmicBackdrop";
import { SignupDialog } from "@/components/site/Forms";
import { seoFor } from "@/data/seo";

// Home ships in the main bundle; every other page loads on its own and is
// fetched in the background once Home has settled (Soleil's / Burnell's).
const PAGES = {
  qhht: () => import("@/pages/WhatIsQHHT"),
  session: () => import("@/pages/Session"),
  journey: () => import("@/pages/Journey"),
  about: () => import("@/pages/About"),
  testimonials: () => import("@/pages/Testimonials"),
  faq: () => import("@/pages/FAQ"),
  book: () => import("@/pages/Book"),
  questions: () => import("@/pages/Questions"),
  privacy: () => import("@/pages/Privacy"),
};
const WhatIsQHHT = lazy(PAGES.qhht);
const Session = lazy(PAGES.session);
const Journey = lazy(PAGES.journey);
const About = lazy(PAGES.about);
const Testimonials = lazy(PAGES.testimonials);
const FAQ = lazy(PAGES.faq);
const Book = lazy(PAGES.book);
const Questions = lazy(PAGES.questions);
const Privacy = lazy(PAGES.privacy);
// her list page: its own screen, never prefetched with the site
const Admin = lazy(() => import("@/pages/Admin"));
const PREFETCH_DELAY_MS = 8000;

// The site editor (/edit): its own screen, none of the site's effects. A tab
// opened before a new deploy asks for the old file, which no longer exists,
// so a failed load reloads the page once to pick up the current one.
const RELOADED_KEY = "editor-reloaded-at";
const EditorApp = lazy(() =>
  import("@/admin/AdminApp").catch((err) => {
    try {
      const last = Number(sessionStorage.getItem(RELOADED_KEY)) || 0;
      if (Date.now() - last > 30000) {
        sessionStorage.setItem(RELOADED_KEY, String(Date.now()));
        window.location.reload();
        return new Promise(() => {});
      }
    } catch {}
    throw err;
  }),
);
const editorScreen = "flex min-h-screen flex-col items-center justify-center gap-4 bg-[#0b0d1f] px-6 text-center text-white/70";

class EditorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className={editorScreen}>
        <p>The editor didn't load. This usually fixes itself with a reload.</p>
        <button type="button" onClick={() => window.location.reload()} className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black">
          Reload
        </button>
      </div>
    );
  }
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

function PageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const seo = seoFor(pathname);
    document.title = seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", seo.description);
  }, [pathname]);
  return null;
}

function Site() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname.startsWith("/edit")) return undefined;
    const t = setTimeout(() => Object.values(PAGES).forEach((load) => load().catch(() => {})), PREFETCH_DELAY_MS);
    return () => clearTimeout(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (pathname === "/edit" || pathname.startsWith("/edit/")) {
    return (
      <EditorBoundary>
        <Suspense fallback={<div className={editorScreen}>Loading the editor…</div>}>
          <Routes>
            <Route path="/edit/*" element={<EditorApp />} />
          </Routes>
        </Suspense>
      </EditorBoundary>
    );
  }
  if (pathname === "/admin") {
    return (
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <Admin />
      </Suspense>
    );
  }
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollToTop />
      <PageMeta />
      <CosmicBackdrop />
      <Navbar />
      <SignupDialog />
      <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/what-is-qhht" element={<WhatIsQHHT />} />
          <Route path="/session" element={<Session />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/meet-gunavati" element={<About />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/book" element={<Book />} />
          <Route path="/preparing-your-questions" element={<Questions />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Site />
      </BrowserRouter>
    </div>
  );
}
