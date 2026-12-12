// Prints the Preparing Your Questions page (/preparing-your-questions) to
// frontend/public/gunavati-preparing-your-questions.pdf, using the page's
// own print layout (frontend/src/index.css @media print). The PDF is always
// made from the same words as the page (content/questions.json).
//
// Run after editing the guide: build the site, serve frontend/build, then
//   node tools/make-questions-pdf.js http://localhost:5055
// (needs Playwright: npm i -D playwright, or a global install)
const path = require("path");
const { chromium } = require("playwright");

(async () => {
  const base = process.argv[2] || "http://localhost:5055";
  const out = path.join(__dirname, "..", "frontend", "public", "gunavati-preparing-your-questions.pdf");
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${base}/preparing-your-questions`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  // let every scroll reveal run
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(800);
  await page.pdf({
    path: out,
    format: "Letter",
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate:
      '<div style="width:100%;font:8px Georgia,serif;color:#9a7433;text-align:center;letter-spacing:2px">PREPARING YOUR QUESTIONS · GUNAVATI · <span class="pageNumber"></span></div>',
    margin: { top: "0.6in", bottom: "0.7in", left: "0.75in", right: "0.75in" },
  });
  await browser.close();
  console.log("wrote", out);
})();
