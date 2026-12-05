// Builds cv.pdf from cv-print.html, the full CV with every bullet. The home
// page #cv is a one-line-per-role summary, so the bullets live only in
// cv-print.html. Run after any CV edit:
//   npm i --no-save playwright && npx playwright install chromium
//   node scripts/cv-pdf.js
// Set CHROMIUM_PATH to use an already installed Chromium instead.
// One column: name, title and contacts on top; per job a bold role and a muted
// "Company ↗ · Place · Dates" line.
const { chromium } = require('playwright');
const fs = require('fs');
const os = require('os');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://romannurgaliev.com';
// Not on the home page any more, so it lives here
const SUBTITLE = 'Senior Product Designer in Almaty, Kazakhstan · Open to remote work or relocation';
// PDF only: on the site the home bio sits right above #cv and does this job
const SUMMARY = 'Product designer in fintech, crypto and health products, often as the first or only designer. I take products from zero to launch and design the hard states: billing, risk, irreversible payments, compliance.';
// Entries that have a case page get a link to it
const CASES = {
  'VPN service': 'vpn', 'Brighty': 'brighty', 'DeDust.io': 'dedust', 'donuts.tg': 'donuts',
  'Antara Health': 'antara-health', 'Дизайн Такой': 'podcast',
};
const CONTACTS = [
  ['Email', 'romannurgaliev@gmail.com', 'mailto:romannurgaliev@gmail.com'],
  ['Website', 'romannurgaliev.com', SITE],
  ['LinkedIn', 'linkedin.com/in/romannurgaliev', 'https://linkedin.com/in/romannurgaliev'],
  ['Telegram', 't.me/romannurgaliev', 'https://t.me/romannurgaliev'],
];

(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const src = await b.newPage();
  await src.goto('file://' + ROOT + '/cv-print.html');
  // Reads hidden sections too (Earlier is hidden in the HTML but belongs in the PDF)
  const data = await src.evaluate(() => {
    const t = (el, s) => (el.querySelector(s)?.textContent || '').trim();
    return [...document.querySelectorAll('#cv .cv-section')].map(sec => ({
      label: t(sec, '.cv-section-label'),
      entries: [...sec.querySelectorAll('.cv-entry')].map(e => ({
        company: t(e, '.cv-entry-company'), period: t(e, '.cv-entry-period'), role: t(e, '.cv-entry-role'),
        bullets: [...e.querySelectorAll('.cv-entry-list li')].map(li => li.textContent.trim()),
        note: t(e, '.cv-entry-note'),
      })),
    }));
  });
  await src.close();

  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  // Case links get a ↗; it comes from full Inter (see @font-face), the site's font has no diagonal arrows
  const link = (text, href) => `<a href="${href}">${esc(text)}<span class="arrow">↗</span></a>`;
  const meta = parts => parts.filter(Boolean).join(' · ');

  // Layout after a one-column CV: bold role, then a muted "Company · Place · Dates" line.
  // Site format "Product Designer · Remote" splits into role and place.
  const entry = (e, label) => {
    const slug = CASES[e.company];
    const company = slug ? link(e.company, `${SITE}/work/${slug}.html`) : esc(e.company);
    const [role, place] = e.role.split(' · ');
    // Entries without bullets (Earlier, Education) take one line: "Role · Company · Year"
    if (!e.bullets.length && !e.note) {
      return `<div class="line"><b>${esc(role)}</b> · ${meta([company, place && esc(place), esc(e.period)])}</div>`;
    }
    return `<div class="entry">
      <div class="title">${esc(role)}</div>
      <div class="meta">${meta([company, place && esc(place), esc(e.period)])}</div>
      <ul>${e.bullets.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      ${e.note ? `<div class="note">${esc(e.note)}</div>` : ''}
    </div>`;
  };
  // Header contacts: email and site as written, profiles by name
  const contacts = CONTACTS.map(([k, v, href]) =>
    `<a href="${href}">${esc(k === 'Email' || k === 'Website' ? v : k)}</a>`).join(' · ');

  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<title>Roman Nurgaliev — CV</title>
<style>
@font-face { font-family: Inter; src: url('file://${ROOT}/fonts/InterVariable.woff2') format('woff2'); font-weight: 100 900; }
@font-face { font-family: Inter; src: url('file://${ROOT}/scripts/inter-arrow.woff2') format('woff2'); font-weight: 100 900; unicode-range: U+2197; }
@page { size: A4; margin: 15mm 20mm 15mm; }
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: Inter, sans-serif; font-size: 9.5pt; line-height: 1.42; color: #111; letter-spacing: 0;
  font-optical-sizing: auto; -webkit-print-color-adjust: exact; }
a { color: inherit; text-decoration: none; }
b { font-weight: 600; }
.arrow { margin-left: 1px; }
header { padding-bottom: 16px; border-bottom: 0.5pt solid #e2e2e2; }
h1 { font-size: 22pt; font-weight: 700; letter-spacing: -0.022em; line-height: 1.15; }
.subtitle { color: #737373; font-size: 11pt; margin-top: 4px; }
.contacts { color: #737373; margin-top: 8px; }
.summary { margin-top: 16px; }
section { padding-top: 16px; }
section + section { margin-top: 16px; border-top: 0.5pt solid #e2e2e2; }
h2 { font-size: 7.5pt; font-weight: 600; color: #9a9a9a; text-transform: uppercase; letter-spacing: 0.02em; margin-bottom: 12px; }
.entry { margin-bottom: 14px; }
.entry:last-child { margin-bottom: 0; }
.title { font-size: 10.5pt; font-weight: 600; letter-spacing: -0.011em; }
.meta { color: #737373; margin-top: 1px; }
.title, .meta { break-after: avoid; }
ul { list-style: none; margin-top: 6px; }
li { padding-left: 10px; text-indent: -10px; margin-top: 2px; break-inside: avoid; }
li::before { content: "–"; display: inline-block; width: 10px; text-indent: 0; }
.note { color: #737373; margin-top: 6px; break-inside: avoid; break-before: avoid; }
.line + .line { margin-top: 5px; }
</style></head><body>
<header>
  <h1>Roman Nurgaliev</h1>
  <div class="subtitle">${esc(SUBTITLE)}</div>
  <div class="contacts">${contacts}</div>
</header>
<p class="summary">${esc(SUMMARY)}</p>
${data.map(s => `<section><h2>${esc(s.label)}</h2>${s.entries.map(e => entry(e, s.label)).join('')}</section>`).join('')}
</body></html>`;
  // Loaded from a file so the page may read the local Inter font
  const tmp = path.join(os.tmpdir(), 'cv-pdf-build.html');
  fs.writeFileSync(tmp, html);
  const p = await b.newPage();
  await p.goto('file://' + tmp, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: ROOT + '/cv.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close();
  console.log('cv.pdf written;', data.map(s => s.label + ':' + s.entries.length).join(' '));
})();
