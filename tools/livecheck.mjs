// Loads every live page at 1440 and 390, reports console errors / failed requests.
import { chromium } from 'playwright';
const base = process.argv[2] || 'https://isaiahbjork.github.io/amara-quist/';
import { readFileSync } from 'node:fs';
// every page in the sitemap (all Monday Notes issues included), plus thanks/ and a 404 probe
const fromMap = [...readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>[^<]*?amara-quist\/([^<]*)<\/loc>/g)].map((m) => m[1]);
const pages = [...fromMap, 'thanks/', 'nope-404-check/'];
const b = await chromium.launch();
let bad = 0;
for (const [w, h] of [[1440, 900], [390, 844]]) {
  for (const path of pages) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    const errs = [];
    p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
    p.on('pageerror', (e) => errs.push(String(e)));
    p.on('requestfailed', (r) => errs.push('FAILED ' + r.url()));
    p.on('response', (r) => { if (r.status() >= 400 && !r.url().includes('nope-404')) errs.push(r.status() + ' ' + r.url()); });
    const res = await p.goto(base + path, { waitUntil: 'networkidle' });
    await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
    await p.waitForTimeout(800);
    const title = await p.title();
    if (errs.length) bad++;
    console.log(w, path || '/', res.status(), title.slice(0, 40), errs.length ? errs : 'ok');
    await p.close();
  }
}
await b.close();
process.exit(bad ? 1 : 0);
