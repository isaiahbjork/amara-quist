// usage: node tools/shot.mjs <url> <outprefix> [--reduce]
import { chromium } from 'playwright';
const [url, out, flag] = process.argv.slice(2);
const b = await chromium.launch();
for (const [w, h, tag] of [[1440, 900, 'd'], [390, 844, 'm']]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: flag === '--reduce' ? 'reduce' : 'no-preference', isMobile: tag === 'm', hasTouch: tag === 'm' });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.waitForTimeout(2500);
  // scroll through so scroll-driven drawing completes, then capture full page
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 400) { if (tag === "d") await p.mouse.wheel(0, 400); else await p.evaluate((yy) => window.scrollTo(0, yy), y); await p.waitForTimeout(60); }
  await p.waitForTimeout(1200);
  await p.screenshot({ path: `${out}-${tag}-full.png`, fullPage: true });
  console.log(tag, 'errors:', errs.length ? errs : 'none');
  await ctx.close();
}
await b.close();
