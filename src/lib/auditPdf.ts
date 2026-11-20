import { PDFArray, PDFDocument, PDFName, PDFPage, PDFString, StandardFonts, rgb, type PDFFont, type RGB } from 'pdf-lib';
import { CATEGORY_ORDER, CATEGORY_TITLES, hostOf, type AuditAnalysis, type SiteResult } from './auditTypes';
import { EMAIL, PHONE_DISPLAY, WEBSITE, whatsappLink } from './kolaContact';

// Server only. Builds the downloadable audit report: results and diagnosis, no fixes.
// The last block points the reader to Kola Communications to get the issues fixed.

const W = 595.28; // A4
const H = 841.89;
const M = 48; // margin
const CW = W - M * 2; // content width
const FOOTER = 40;

const hex = (h: string): RGB => rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255);
const C = {
  ink: hex('#141414'),
  paper: hex('#F3F0E8'),
  sand: hex('#EAE6DB'),
  line: hex('#D6D1C4'),
  orange: hex('#FF5A36'),
  muted: hex('#6B6860'),
  paperDim: hex('#B9B5AC'),
  good: hex('#3FA06B'),
  warn: hex('#F2C14E'),
  bad: hex('#FF4500'),
  white: rgb(1, 1, 1),
};

const scoreColor = (n: number) => (n >= 80 ? C.good : n >= 50 ? C.warn : C.bad);
const scoreLabel = (n: number) => (n >= 80 ? 'Good' : n >= 40 ? 'Needs attention' : 'At risk');

// Standard PDF fonts only cover WinAnsi; swap or drop anything else.
const clean = (s: string) =>
  String(s ?? '')
    .replace(/[‘’‛]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—−]/g, '-')
    .replace(/…/g, '...')
    .replace(/[   ]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/[^\x20-\x7E\xA1-\xFF]/g, '')
    .trim();

function wrap(text: string, font: PDFFont, size: number, width: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of clean(text).split(' ')) {
    if (!word) continue;
    const next = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) <= width) {
      line = next;
      continue;
    }
    if (line) lines.push(line);
    // Break words longer than the line (long URLs).
    let rest = word;
    while (font.widthOfTextAtSize(rest, size) > width) {
      let i = rest.length;
      while (i > 1 && font.widthOfTextAtSize(rest.slice(0, i), size) > width) i--;
      lines.push(rest.slice(0, i));
      rest = rest.slice(i);
    }
    line = rest;
  }
  if (line) lines.push(line);
  return lines;
}

function addLink(doc: PDFDocument, page: PDFPage, x: number, y: number, w: number, h: number, url: string) {
  const annot = doc.context.register(
    doc.context.obj({
      Type: 'Annot',
      Subtype: 'Link',
      Rect: [x, y, x + w, y + h],
      Border: [0, 0, 0],
      A: { Type: 'Action', S: 'URI', URI: PDFString.of(url) },
    }),
  );
  const existing = page.node.lookup(PDFName.of('Annots'));
  if (existing instanceof PDFArray) existing.push(annot);
  else page.node.set(PDFName.of('Annots'), doc.context.obj([annot]));
}

// SVG arc for the score ring; pdf-lib's SVG paths are y-down from the given origin.
function ringArc(r: number, value: number) {
  const a = (Math.min(Math.max(value, 0), 99.99) / 100) * Math.PI * 2;
  const x = r * Math.sin(a);
  const y = -r * Math.cos(a);
  return `M 0 ${-r} A ${r} ${r} 0 ${a > Math.PI ? 1 : 0} 1 ${x.toFixed(2)} ${y.toFixed(2)}`;
}

export async function buildAuditPdf(site: SiteResult, analysis: AuditAnalysis, date = new Date()): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const host = hostOf(site.url);
  doc.setTitle(`Website audit report - ${host}`);
  doc.setAuthor('Kola Communications');
  doc.setSubject('Does ChatGPT know your business?');
  doc.setCreator('Kola Communications website audit');
  doc.setCreationDate(date);

  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const dateText = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  let page = doc.addPage([W, H]);
  let y = H - M;
  const paintBg = (p: PDFPage) => p.drawRectangle({ x: 0, y: 0, width: W, height: H, color: C.paper });
  paintBg(page);

  const newPage = () => {
    page = doc.addPage([W, H]);
    paintBg(page);
    y = H - M;
  };
  const ensure = (needed: number) => {
    if (y - needed < M + FOOTER) newPage();
  };
  const text = (s: string, x: number, yy: number, size: number, font: PDFFont = regular, color: RGB = C.ink) =>
    page.drawText(clean(s), { x, y: yy, size, font, color });
  const paragraph = (s: string, opts: { size?: number; font?: PDFFont; color?: RGB; x?: number; width?: number; lead?: number } = {}) => {
    const { size = 11, font = regular, color = C.ink, x = M, width = CW, lead = size * 1.45 } = opts;
    for (const line of wrap(s, font, size, width)) {
      ensure(lead);
      text(line, x, y - size, size, font, color);
      y -= lead;
    }
  };
  const kicker = (s: string, color: RGB = C.muted, x = M) => {
    text(s.toUpperCase(), x, y - 8, 8, bold, color);
    y -= 18;
  };

  // ---------- Cover band ----------
  const bandH = 250;
  page.drawRectangle({ x: 0, y: H - bandH, width: W, height: bandH, color: C.ink });
  text('KOLA COMMUNICATIONS', M, H - M - 10, 10, bold, C.paper);
  text(dateText, W - M - regular.widthOfTextAtSize(dateText, 10), H - M - 10, 10, regular, C.paperDim);
  text('FREE WEBSITE AUDIT', M, H - M - 58, 8, bold, C.orange);
  let ty = H - M - 92;
  for (const line of wrap('Does ChatGPT know your business?', bold, 30, CW - 150)) {
    text(line, M, ty, 30, bold, C.paper);
    ty -= 34;
  }
  text('Report for', M, H - bandH + 52, 9, regular, C.paperDim);
  text(host, M, H - bandH + 32, 15, bold, C.paper);

  // Score ring in the band
  const cx = W - M - 62;
  const cy = H - bandH + 92;
  page.drawCircle({ x: cx, y: cy, size: 52, borderColor: hex('#3a3a3a'), borderWidth: 11 });
  if (site.score >= 100) page.drawCircle({ x: cx, y: cy, size: 52, borderColor: scoreColor(site.score), borderWidth: 11 });
  else if (site.score > 0)
    page.drawSvgPath(ringArc(52, site.score), { x: cx, y: cy, borderColor: scoreColor(site.score), borderWidth: 11 });
  const scoreStr = String(site.score);
  text(scoreStr, cx - bold.widthOfTextAtSize(scoreStr, 30) / 2, cy - 6, 30, bold, C.paper);
  text('/100', cx - regular.widthOfTextAtSize('/100', 9) / 2, cy - 22, 9, regular, C.paperDim);

  y = H - bandH - 36;

  // ---------- Score overview ----------
  kicker('Your score');
  page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.75, color: C.line });
  CATEGORY_ORDER.forEach((id, i) => {
    const cat = site.categories.find((c) => c.id === id);
    if (!cat) return;
    const rowY = y - 34;
    text(`0${i + 1}`, M, rowY + 4, 11, bold, C.orange);
    text(CATEGORY_TITLES[id], M + 30, rowY + 4, 13, bold);
    const status = scoreLabel(cat.score);
    text(status, M + 30, rowY - 11, 9, regular, C.muted);
    const barX = M + 230;
    const barW = CW - 230 - 60;
    page.drawRectangle({ x: barX, y: rowY + 2, width: barW, height: 8, color: C.sand });
    if (cat.score > 0) page.drawRectangle({ x: barX, y: rowY + 2, width: (barW * cat.score) / 100, height: 8, color: scoreColor(cat.score) });
    const s = `${cat.score}/100`;
    text(s, W - M - bold.widthOfTextAtSize(s, 12), rowY + 1, 12, bold);
    y -= 56;
    page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.75, color: C.line });
  });
  y -= 28;

  // ---------- Summary ----------
  kicker(analysis.source === 'ai' ? 'Summary (AI analysis)' : 'Summary');
  for (const line of wrap(analysis.summary, regular, 12.5, CW).slice(0, 6)) {
    text(line, M, y - 12.5, 12.5);
    y -= 19;
  }

  // ---------- Contact strip at the foot of page 1 ----------
  const stripH = 64;
  const stripY = M + FOOTER - 6;
  page.drawRectangle({ x: M, y: stripY, width: CW, height: stripH, color: C.orange });
  text('Want these issues fixed?', M + 20, stripY + 38, 14, bold, C.ink);
  text('Talk to Kola Communications. Details on the last page.', M + 20, stripY + 20, 10, regular, C.ink);
  const cta = 'WhatsApp us';
  const ctaW = bold.widthOfTextAtSize(cta, 11) + 32;
  page.drawRectangle({ x: W - M - 20 - ctaW, y: stripY + 18, width: ctaW, height: 28, color: C.ink });
  text(cta, W - M - 20 - ctaW + 16, stripY + 28, 11, bold, C.paper);
  addLink(doc, page, W - M - 20 - ctaW, stripY + 18, ctaW, 28, whatsappLink(site));

  // ---------- Homepage snapshot ----------
  newPage();
  const sig = site.signals;
  if (sig) {
    kicker('What AI crawlers see on your homepage');
    const rows: [string, string][] = [
      ['Page title', sig.title || 'Not found'],
      ['Meta description', sig.metaDescription || 'Not found'],
      ['Main heading (H1)', sig.h1Count ? `${sig.h1}${sig.h1Count > 1 ? ` (+${sig.h1Count - 1} more H1)` : ''}` : 'Not found'],
      ['Words readable without JavaScript', String(sig.wordCount)],
      ['Language', sig.lang || 'Not declared'],
      ['Canonical URL', sig.canonical || 'Not found'],
      ['HTTPS', sig.https ? 'Yes' : 'No'],
      ['Sitemap listed in robots.txt', sig.sitemapInRobots ? 'Yes' : 'No'],
    ];
    for (const [k, v] of rows) {
      const lines = wrap(v, regular, 10, CW - 190).slice(0, 2);
      const rowH = Math.max(lines.length, 1) * 14 + 10;
      ensure(rowH);
      page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.5, color: C.line });
      text(k, M, y - 15, 10, bold);
      lines.forEach((l, i) => text(l, M + 190, y - 15 - i * 14, 10, regular, C.muted));
      y -= rowH;
    }
    page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.5, color: C.line });
    y -= 30;
  }

  // ---------- Category detail ----------
  CATEGORY_ORDER.forEach((id, i) => {
    const cat = site.categories.find((c) => c.id === id);
    if (!cat) return;
    const ai = analysis.categories.find((c) => c.id === id);
    // Keep the header, "what this means" and the first checks together.
    ensure(230);
    if (i > 0) y -= 10;

    // Header row
    page.drawRectangle({ x: M, y: y - 44, width: CW, height: 44, color: C.ink });
    text(`0${i + 1}`, M + 16, y - 28, 12, bold, C.orange);
    text(CATEGORY_TITLES[id], M + 46, y - 28, 15, bold, C.paper);
    const s = `${cat.score}/100  ${scoreLabel(cat.score)}`;
    page.drawCircle({ x: W - M - 16 - bold.widthOfTextAtSize(s, 11) - 12, y: y - 24, size: 4.5, color: scoreColor(cat.score) });
    text(s, W - M - 16 - bold.widthOfTextAtSize(s, 11), y - 28, 11, bold, C.paper);
    y -= 62;

    if (ai?.impact) {
      kicker('What this means');
      paragraph(ai.impact, { size: 11.5, lead: 17 });
      y -= 10;
    }

    kicker('Checks');
    for (const item of cat.items) {
      const detail = wrap(item.detail, regular, 9.5, CW - 90);
      const rowH = 18 + detail.length * 13 + 8;
      ensure(rowH);
      page.drawCircle({ x: M + 6, y: y - 9, size: 6, color: item.pass ? C.good : C.bad });
      const tag = item.pass ? 'PASS' : 'FAIL';
      text(tag, W - M - bold.widthOfTextAtSize(tag, 8), y - 12, 8, bold, item.pass ? C.good : C.bad);
      text(item.label, M + 22, y - 12, 11, bold);
      detail.forEach((l, j) => text(l, M + 22, y - 27 - j * 13, 9.5, regular, C.muted));
      y -= rowH;
      page.drawLine({ start: { x: M + 22, y: y + 3 }, end: { x: W - M, y: y + 3 }, thickness: 0.5, color: C.line });
    }

    // Rule-based findings only repeat the checks, so they are shown for the AI analysis only.
    if (analysis.source === 'ai' && ai?.findings.length) {
      y -= 8;
      ensure(40);
      kicker('Findings');
      for (const f of ai.findings) {
        const lines = wrap(f, regular, 10.5, CW - 16);
        ensure(lines.length * 15 + 4);
        page.drawRectangle({ x: M + 1, y: y - 8, width: 4, height: 4, color: C.orange });
        lines.forEach((l, j) => text(l, M + 14, y - 10.5 - j * 15, 10.5));
        y -= lines.length * 15 + 5;
      }
    }
    y -= 14;
  });

  // ---------- Contact block ----------
  const contactH = 222;
  ensure(contactH + 10);
  y -= 6;
  const top = y;
  page.drawRectangle({ x: M, y: top - contactH, width: CW, height: contactH, color: C.ink });
  y = top - 26;
  kicker('Next step', C.orange, M + 24);
  text('Fix this for me', M + 24, y - 22, 24, bold, C.paper);
  y -= 40;
  for (const line of wrap(
    'This report shows what we found on your website. It does not include how to fix it. Kola Communications fixes AI crawler access, schema and llms.txt for you, so ChatGPT, Gemini and Perplexity can find and cite your business.',
    regular,
    11,
    CW - 48,
  )) {
    text(line, M + 24, y - 11, 11, regular, C.paperDim);
    y -= 16;
  }
  y -= 12;

  const links: [string, string, string][] = [
    ['WhatsApp', PHONE_DISPLAY, whatsappLink(site)],
    ['Email', EMAIL, `mailto:${EMAIL}?subject=${encodeURIComponent(`Website audit: ${host} (${site.score}/100)`)}`],
    ['Call', PHONE_DISPLAY, 'tel:+918928984774'],
    ['Website', WEBSITE.replace('https://', ''), WEBSITE],
  ];
  const colW = (CW - 48) / 2;
  links.forEach(([label, value, url], i) => {
    const x = M + 24 + (i % 2) * colW;
    const rowY = y - Math.floor(i / 2) * 36;
    text(label.toUpperCase(), x, rowY - 8, 7.5, bold, C.orange);
    text(value, x, rowY - 23, 11.5, bold, C.paper);
    addLink(doc, page, x, rowY - 28, Math.min(colW - 10, bold.widthOfTextAtSize(clean(value), 11.5) + 4), 26, url);
  });
  y = top - contactH;

  // ---------- Footer on every page ----------
  const pages = doc.getPages();
  pages.forEach((p, i) => {
    const left = `Kola Communications  ·  Website audit for ${host}  ·  ${dateText}`;
    const right = `Page ${i + 1} of ${pages.length}`;
    p.drawText(clean(left), { x: M, y: 24, size: 8, font: regular, color: C.muted });
    p.drawText(right, { x: W - M - regular.widthOfTextAtSize(right, 8), y: 24, size: 8, font: regular, color: C.muted });
  });

  return doc.save();
}
