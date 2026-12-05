// Share cards (1200x630 JPG) for og:image: the site card (portrait in the arch + the H1) and one card
// per Monday Notes issue (number, title with its italic ending, that topic's ink drawing).
// Run after tools/photos.py: node tools/og.mjs  -> public/og/home.jpg, public/og/no-<n>.jpg
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import A from '../content/posts-a.mjs';
import B from '../content/posts-b.mjs';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = resolve(ROOT, 'public/og');
mkdirSync(OUT, { recursive: true });
// inline every asset as a data: URL (a page set from a string can't load file:// URLs)
const MIME = { woff2: 'font/woff2', webp: 'image/webp', jpg: 'image/jpeg' };
const u = (p) => `data:${MIME[p.split('.').pop()]};base64,${readFileSync(resolve(ROOT, p)).toString('base64')}`;
const INK = [...readFileSync(resolve(ROOT, 'index.html'), 'utf8').matchAll(/<div class="chapter_art" data-chapter-art>\s*(<svg[\s\S]*?<\/svg>)/g)].map((m) => m[1]);
const TOPIC_INK = { Delegation: 0, Conversations: 1, Mailbag: 1, Teams: 2, Careers: 3 };
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const smart = (s) => s.replace(/(^|[\s(\[—*_])"/g, '$1“').replace(/"/g, '”').replace(/(^|[\s(\[—*_])'/g, '$1‘').replace(/'/g, '’');

const base = `<style>
@font-face{font-family:F;src:url(${u('public/fonts/fraunces-normal.woff2')})}
@font-face{font-family:F;font-style:italic;src:url(${u('public/fonts/fraunces-italic.woff2')})}
@font-face{font-family:M;src:url(${u('public/fonts/manrope.woff2')});font-weight:200 800}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#F4EFE6 url(${u('public/images/paper.webp')}) 0 0/384px;color:#1C2B24;font-family:M,sans-serif;position:relative;overflow:hidden}
.cap{font-size:15px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6B655C}
.rule{position:absolute;left:72px;right:72px;top:96px;border-top:2px solid #1C2B24}
h1{font-family:F,serif;font-weight:300;letter-spacing:-.015em;line-height:1.02}
em{font-style:italic;color:#B65A3A}
.ink *{fill:none;stroke:#1C2B24;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.ink .is-accent{stroke:#B65A3A}.ink .is-fill{fill:#B65A3A}
</style>`;

const home = `${base}
<div class="cap" style="position:absolute;left:72px;top:56px">Amara Quist · Coaching for first-time engineering managers</div><div class="rule" style="right:72px"></div>
<h1 style="position:absolute;left:72px;top:142px;width:640px;font-size:66px">You were promoted for your code. Let’s make you great at the job you <em>actually</em> have.</h1>
<div class="cap" style="position:absolute;left:72px;bottom:56px;color:#9E4A2C">1:1 coaching · The Cohort · Monday Notes</div>
<div style="position:absolute;right:84px;top:128px;width:360px;height:458px;background:#E9E1D3;transform:rotate(1.2deg);box-shadow:0 24px 48px -28px rgba(28,43,36,.5);overflow:hidden">
  <div style="position:absolute;right:-10px;top:30px;width:120px;height:120px;border-radius:50%;background:#B65A3A"></div>
  <div style="position:absolute;left:44px;right:44px;top:62px;bottom:0;border-radius:999px 999px 0 0;overflow:hidden;background:#C9D3C0"><img src="${u('public/images/photos/amara-a-720.jpg')}" style="width:100%;height:100%;object-fit:cover;object-position:50% 20%"></div>
</div>`;

const posts = [...A, ...B];
const issue = (p) => `${base}
<div class="cap" style="position:absolute;left:72px;top:56px">Monday Notes · No. ${p.no} · ${esc(p.tag)}</div><div class="rule"></div>
<h1 style="position:absolute;left:72px;top:146px;width:720px;font-size:${p.plain.length > 48 ? 64 : 76}px">${esc(smart(p.title)).replace(/\*(.+?)\*/, '<em>$1</em>')}</h1>
<div class="ink" style="position:absolute;right:80px;top:170px;width:300px">${INK[TOPIC_INK[p.tag]].replace('filter="url(#rough)"', '')}</div>
<div style="position:absolute;left:72px;bottom:52px;display:flex;align-items:center;gap:16px">
  <img src="${u('public/images/photos/amara-face-160.jpg')}" style="width:52px;height:52px;border-radius:50%;box-shadow:0 0 0 2px #FBF8F2,0 0 0 3px rgba(28,43,36,.5)">
  <div><div style="font-weight:700;font-size:19px">Amara Quist</div><div style="font-size:15px;color:#6B655C">A free letter for new engineering managers</div></div>
</div>`;

const b = await chromium.launch();
const page = await b.newPage({ viewport: { width: 1200, height: 630 } });
const shot = async (html, name) => {
  await page.setContent(`<!doctype html><html><body>${html}</body></html>`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  await page.screenshot({ path: resolve(OUT, `${name}.jpg`), type: 'jpeg', quality: 82 });
};
await shot(home, 'home');
for (const p of posts) await shot(issue(p), `no-${p.no}`);
await b.close();
console.log('og cards:', 1 + posts.length);
