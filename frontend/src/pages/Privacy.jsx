import { LINKS } from "@/data/site";
import { PageHeader } from "@/components/site/PageHeader";
import { Footer } from "@/components/site/Footer";

export default function Privacy() {
  return (
    <main id="main">
      <PageHeader kicker="your privacy" title="Privacy" />
      <article className="prose-g mx-auto max-w-2xl space-y-4 px-6">
        <p>This website collects only what you choose to send: your name, email and the details you write in the session request, contact and newsletter forms.</p>
        <p>Session requests and messages are emailed to Gunavati so she can reply to you. Newsletter sign-ups are kept on a private list that only she can see, and are used only to send you her newsletter. You can unsubscribe at any time by replying to any newsletter or writing to {LINKS.contactEmail}.</p>
        <p>Your information is never sold or shared. The site uses no advertising trackers. It is hosted on Cloudflare, which may keep standard technical logs (such as IP addresses) for security.</p>
        <p>Questions? Write to {LINKS.contactEmail}.</p>
      </article>
      <Footer />
    </main>
  );
}
