import { Link } from "react-router-dom";

// Turns the editor's plain lines into tidy text. Each line is a paragraph,
// except:
//   "## Heading"                a small heading
//   "- item"                    a bullet (neighbouring bullets form a list)
//   "Instead of: …" then
//   "Consider asking: …"        shown as a pair
//   "[text](/path)"             a whole-line link
//   "**bold**"                  bold, anywhere in a line

const bold = (text) =>
  text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-medium text-[var(--g-text)]">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    ),
  );

export const RichText = ({ lines = [], className = "" }) => {
  const blocks = [];
  for (let i = 0; i < lines.length; i++) {
    const line = String(lines[i] || "");
    if (!line.trim()) continue;
    if (line.startsWith("- ")) {
      const items = [];
      while (i < lines.length && String(lines[i]).startsWith("- ")) items.push(String(lines[i++]).slice(2));
      i--;
      blocks.push({ type: "ul", items });
    } else if (line.startsWith("## ")) {
      blocks.push({ type: "h", text: line.slice(3) });
    } else if (/^Instead of:/i.test(line) && /^Consider asking:/i.test(String(lines[i + 1] || ""))) {
      blocks.push({ type: "pair", a: line.replace(/^Instead of:\s*/i, ""), b: String(lines[i + 1]).replace(/^Consider asking:\s*/i, "") });
      i++;
    } else if (/^\[[^\]]+\]\([^)]+\)$/.test(line.trim())) {
      const m = line.trim().match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      blocks.push({ type: "link", text: m[1], href: m[2] });
    } else {
      blocks.push({ type: "p", text: line });
    }
  }
  return (
    <div className={`prose-g ${className}`}>
      {blocks.map((b, i) => {
        if (b.type === "ul")
          return (
            <ul key={i} className="my-4 space-y-2.5">
              {b.items.map((it, j) => (
                <li key={j} className="flex gap-3 text-[1.02rem] leading-relaxed text-[var(--g-muted)]">
                  <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--g-gold)]/80" />
                  <span>{bold(it)}</span>
                </li>
              ))}
            </ul>
          );
        if (b.type === "h")
          return (
            <h3 key={i} className="font-display print-gold mt-8 text-[1.45rem] text-[var(--g-gold-light)] first:mt-0">
              {b.text}
            </h3>
          );
        if (b.type === "pair")
          return (
            <div key={i} className="print-avoid-break my-4 grid gap-2 rounded-xl border border-[var(--g-line)] bg-white/[0.03] p-4 sm:grid-cols-2 sm:gap-6">
              <p className="!mt-0 text-sm">
                <span className="font-caps block text-[0.6rem] text-white/50">Instead of</span>
                <span className="italic">{b.a}</span>
              </p>
              <p className="!mt-0 text-sm">
                <span className="font-caps print-gold block text-[0.6rem] text-[var(--g-gold)]">Consider asking</span>
                <span className="text-[var(--g-text)]">{b.b}</span>
              </p>
            </div>
          );
        if (b.type === "link")
          return (
            <p key={i}>
              {b.href.startsWith("/") ? (
                <Link to={b.href} className="text-[var(--g-gold)] underline decoration-[var(--g-gold)]/40 underline-offset-4 hover:decoration-[var(--g-gold)]">
                  {b.text}
                </Link>
              ) : (
                <a href={b.href} className="text-[var(--g-gold)] underline decoration-[var(--g-gold)]/40 underline-offset-4">
                  {b.text}
                </a>
              )}
            </p>
          );
        return <p key={i}>{bold(b.text)}</p>;
      })}
    </div>
  );
};
