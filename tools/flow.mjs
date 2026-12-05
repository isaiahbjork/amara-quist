// Exercises the booking flow and writing-archive empty state; saves screenshots.
import { chromium } from 'playwright';
const base = process.argv[2] || 'http://localhost:4417/amara-quist/';
const out = process.argv[3] || 'scratch/flow';
const b = await chromium.launch();
const errs = [];
for (const [w, h, tag] of [[1440, 900, 'd'], [390, 844, 'm']]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  p.on('console', (m) => m.type() === 'error' && errs.push(tag + ' ' + m.text()));
  p.on('pageerror', (e) => errs.push(tag + ' ' + e));
  await p.goto(base + 'book/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(800);
  await p.locator('[data-week-next]').click();
  await p.waitForTimeout(500);
  await p.locator('.booking_slot:not(.is-taken)').nth(4).click();
  await p.waitForTimeout(380);
  await p.locator('.booking_card').screenshot({ path: `${out}-${tag}-picked.png` });
  // picking a time opens the form by itself (no Continue click)
  await p.locator('dialog[open] [data-booking-form]').waitFor({ timeout: 3000 });
  await p.waitForTimeout(600);
  await p.locator('[data-booking-form] button[type=submit]').click();
  await p.waitForTimeout(300);
  await p.screenshot({ path: `${out}-${tag}-error.png` });
  await p.fill('#bk-name', 'Noor');
  await p.fill('#bk-email', 'noor@example.com');
  await p.locator('[data-booking-form] button[type=submit]').click();
  await p.waitForTimeout(1800);
  await p.screenshot({ path: `${out}-${tag}-done.png` });
  await p.keyboard.press('Escape');
  await p.goto(base + 'writing/', { waitUntil: 'networkidle' });
  await p.fill('[data-archive-search]', 'kubernetes');
  await p.waitForTimeout(300);
  await p.screenshot({ path: `${out}-${tag}-empty.png` });
  await p.close();
}
console.log(errs.length ? errs : 'no console errors');
await b.close();
