// Captures raw screens from the live site, then composes cover.png and shot-1..5.png (1600x1200).
// The browser is set to Pacific time so the booking card shows the visitor's-own-zone view (with Eastern second).
import { chromium } from 'playwright';
import { resolve } from 'node:path';
import { writeFileSync } from 'node:fs';
const BASE = 'https://isaiahbjork.github.io/amara-quist/';
const R = (f) => resolve('media/raw', f);
const b = await chromium.launch();

async function scrollTo(p, y) {
  await p.evaluate((yy) => window.scrollTo(0, yy), y);
  await p.waitForTimeout(300);
  await p.mouse.wheel(0, 2);
  await p.waitForTimeout(2000);
}
const top = (p, sel) => p.evaluate((s) => document.querySelector(s).getBoundingClientRect().top + window.scrollY, sel);

// desktop
{
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, timezoneId: 'America/Los_Angeles' });
  await p.goto(BASE, { waitUntil: 'networkidle' });
  await p.mouse.move(1300, 850);
  await p.waitForTimeout(3200);
  await p.screenshot({ path: R('d-hero.png') });
  const ch = await p.evaluate(() => { const a = document.querySelectorAll('[data-chapter-art]')[1].getBoundingClientRect(); return a.top + window.scrollY + a.height / 2; });
  await scrollTo(p, ch - 400);
  await p.screenshot({ path: R('d-chapters.png') });
  await scrollTo(p, (await top(p, '.section_offers')) + 190);
  await p.screenshot({ path: R('d-offers.png') });
  await p.goto(BASE + 'about/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  await p.screenshot({ path: R('d-about.png') });
  await p.goto(BASE, { waitUntil: 'networkidle' });
  await p.waitForTimeout(800);
  await scrollTo(p, (await top(p, '.section_results')) + 40);
  await p.screenshot({ path: R('d-results.png') });
  await p.goto(BASE + 'book/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  // tapping a time circles it, then the form opens by itself about half a second later
  await p.locator('.booking_slot:not(.is-taken)').nth(3).click();
  await p.mouse.move(10, 10);
  await p.waitForTimeout(120);
  await p.locator('.booking_card').screenshot({ path: R('d-card.png'), animations: 'disabled' });
  await p.screenshot({ path: R('d-book-picked.png') });
  await p.locator('[data-booking-modal] #bk-name').waitFor({ state: 'visible' });
  await p.fill('#bk-name', 'Noor');
  await p.fill('#bk-email', 'noor@example.com');
  await p.fill('#bk-note', 'Five months in, two seniors who disagree on everything.');
  await p.waitForTimeout(400);
  await p.screenshot({ path: R('d-book-form.png') });
  await p.locator('[data-booking-modal] .booking_modal-inner').screenshot({ path: R('d-form.png') });
  await p.locator('[data-booking-form] button[type=submit]').click();
  await p.waitForTimeout(2000);
  await p.screenshot({ path: R('d-book-done.png') });
  await p.locator('[data-booking-modal] .booking_modal-inner').screenshot({ path: R('d-done.png') });
  // Monday Notes: one issue (hero + the struck-through correction) and the archive
  await p.goto(BASE + 'writing/i-got-the-reorg-advice-wrong/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1800);
  await scrollTo(p, 330);
  await p.screenshot({ path: R('d-article.png') });
  await p.goto(BASE + 'writing/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1200);
  await scrollTo(p, 420);
  await p.screenshot({ path: R('d-archive.png') });
  await p.close();
}
// mobile
{
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, timezoneId: 'America/Los_Angeles' });
  await p.goto(BASE, { waitUntil: 'networkidle' });
  await p.waitForTimeout(3000);
  await p.screenshot({ path: R('m-hero.png') });
  const ch = await p.evaluate(() => { const a = document.querySelectorAll('[data-chapter-art]')[1].getBoundingClientRect(); return a.top + window.scrollY; });
  await scrollTo(p, ch - 380);
  await p.screenshot({ path: R('m-chapters.png') });
  await scrollTo(p, (await top(p, '.booking_card')) - 24);
  await p.locator('.booking_slot:not(.is-taken)').nth(2).click();
  await p.waitForTimeout(1400);
  await p.screenshot({ path: R('m-book.png') });
  await p.close();
}

// compose
const inter = resolve('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2');
const css = `@font-face{font-family:Inter;src:url(file://${inter});font-weight:100 900}
*{box-sizing:border-box;margin:0}body{width:1600px;height:1200px;background:#0E0E10;position:relative;overflow:hidden;font-family:Inter}
.br{position:absolute;border-radius:14px;overflow:hidden;background:#1d1d21;box-shadow:0 40px 90px -30px rgba(0,0,0,.8),0 0 0 1px rgba(255,255,255,.07)}
.br .bar{height:40px;display:flex;align-items:center;gap:8px;padding:0 16px;background:#202024}
.br .bar i{width:11px;height:11px;border-radius:50%;background:#3a3a40}
.br .url{margin-left:18px;flex:1;max-width:520px;height:24px;border-radius:6px;background:#2a2a2f;color:#9a9aa3;font-size:13px;display:flex;align-items:center;padding-left:12px}
.br img,.ph img{display:block;width:100%}
.ph{position:absolute;border-radius:46px;padding:12px;background:#18181b;box-shadow:0 40px 80px -24px rgba(0,0,0,.85),0 0 0 1.5px rgba(255,255,255,.1)}
.ph img{border-radius:34px}
.t{position:absolute;left:72px;bottom:52px;color:#fff;font-weight:600;font-size:26px;letter-spacing:-.01em}
.t span{color:#8b8b94;font-weight:500}`;
const browser = (x, y, w, img, crop = '') => `<div class="br" style="left:${x}px;top:${y}px;width:${w}px"><div class="bar"><i></i><i></i><i></i><div class="url">isaiahbjork.github.io/amara-quist</div></div><img src="file://${R(img)}" style="${crop}"></div>`;
const phone = (x, y, w, img) => `<div class="ph" style="left:${x}px;top:${y}px;width:${w}px"><img src="file://${R(img)}"></div>`;
const card = (x, y, w, img) => `<img src="file://${R(img)}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;border-radius:12px;box-shadow:0 40px 90px -30px rgba(0,0,0,.85)">`;
const title = (a, s) => `<div class="t">${a} <span>· ${s}</span></div>`;
const pages = {
  cover: browser(72, 64, 1240, 'd-hero.png') + phone(1150, 330, 330, 'm-chapters.png') + title('Amara Quist', 'Webflow coaching site'),
  'shot-1': browser(72, 64, 1456, 'd-chapters.png') + title('Signature', 'a hand-drawn line that draws itself through four chapters'),
  'shot-2': card(72, 110, 820, 'd-card.png') + card(930, 64, 560, 'd-form.png') + card(1010, 640, 520, 'd-done.png') + title('Booking card', 'times in your own zone first, confirm in two steps'),
  'shot-3': phone(110, 70, 400, 'm-hero.png') + phone(600, 70, 400, 'm-chapters.png') + phone(1090, 70, 400, 'm-book.png') + title('Mobile', 'email in the first screen, chapters, booking at 390 px'),
  'shot-4': browser(72, 64, 1000, 'd-about.png') + browser(560, 420, 968, 'd-results.png') + title('About & proof', 'one photographed coach across the site, a testimonial wall'),
  'shot-5': browser(72, 64, 1000, 'd-archive.png') + browser(560, 420, 968, 'd-article.png') + title('Monday Notes', 'eleven issues, a contents rail, reader questions and a correction'),
};
const p = await b.newPage({ viewport: { width: 1600, height: 1200 } });
for (const [name, body] of Object.entries(pages)) {
  const f = resolve('scratch', `${name}.html`);
  writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`);
  await p.goto('file://' + f);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(300);
  await p.screenshot({ path: `${name}.png` });
}
await b.close();
console.log('done');
