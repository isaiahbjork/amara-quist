// Monday Notes "CMS": writes writing/<slug>/index.html for every post, the archive list and topic
// index in writing/index.html, the latest three issues in partials/newsletter.html, and
// public/sitemap.xml + robots.txt. In Webflow this is the "Posts" CMS collection + its Collection
// Template page.
//
// Post body mini-markup (blocks separated by blank lines):
//   ## Heading              -> h2 (also listed in the "In this issue" rail)
//   > text                  -> pull quote (drawn rule)
//   ~ text                  -> handwritten margin note on the previous block (max 1 per issue)
//   - item / 1. item        -> lists
//   ::letter Who ... ::     -> a reader's question, with an anonymised role line
//   ::was Label ... ::      -> earlier advice, struck through by a drawn line
//   ::script Label ... ::   -> "steal this script" block (one line per sentence)
//   ::try ... ::            -> "Before Friday" block
//   **strong**, *em*        -> inline; "No. 141" links to that issue when it is on the site
// Post fields: dropcap (default true), sign (sign-off), ps (optional P.S.), related (issue numbers)
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import A from '../content/posts-a.mjs';
import B from '../content/posts-b.mjs';

const ROOT = resolve(import.meta.dirname, '..');
const SITE = 'https://isaiahbjork.github.io/amara-quist/';
const posts = [...A, ...B].sort((a, b) => b.no - a.no);
const bySlug = Object.fromEntries(posts.map((p) => [p.slug, p]));
const byNo = Object.fromEntries(posts.map((p) => [p.no, p]));

// issue numbers must run without gaps, so "issues 147 to 137" on the archive is true
posts.forEach((p, i) => { if (i && posts[i - 1].no !== p.no + 1) throw new Error(`gap before No. ${p.no}`); });

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmt = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${MONTHS[m - 1]} ${d}, ${y}`; };
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = (s) => esc(s).replace(/"/g, '&quot;');
// straight quotes -> curly. A quote after whitespace, an opening bracket, a dash or the ** of
// bold opens; everything else closes (so **"What's on your mind?"** opens correctly).
const smart = (s) => s
  .replace(/(^|[\s(\[—*_])"/g, '$1“').replace(/"/g, '”')
  .replace(/(^|[\s(\[—*_])'/g, '$1‘').replace(/'/g, '’');
const slugify = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[’'“”"]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
let current = null;
const inline = (s) => esc(smart(s))
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\*(.+?)\*/g, '<em>$1</em>')
  .replace(/No\. (\d{3})\b/g, (m, n) => {
    const p = byNo[n];
    return p && p !== current ? `<a href="%BASE%writing/${p.slug}/">${m}</a>` : m;
  });

// reuse the home page's four chapter ink drawings as each topic's header art
const INK = [...readFileSync(resolve(ROOT, 'index.html'), 'utf8').matchAll(/<div class="chapter_art" data-chapter-art>\s*(<svg[\s\S]*?<\/svg>)/g)].map((m) => m[1]);
if (INK.length !== 4) throw new Error('chapter ink drawings not found in index.html');
const TOPICS = ['Conversations', 'Delegation', 'Teams', 'Careers', 'Mailbag'];
const TOPIC_INK = { Delegation: 0, Conversations: 1, Mailbag: 1, Teams: 2, Careers: 3 };
for (const p of posts) if (!TOPICS.includes(p.tag)) throw new Error(`No. ${p.no}: unknown topic ${p.tag}`);
const words = (p) => p.body.replace(/::\w+[^\n]*|[#>*~:-]/g, ' ').split(/\s+/).filter(Boolean).length;
const minutes = (p) => Math.max(2, Math.round(words(p) / 230));

const ARROWS = [
  'M70 8c-18 4-38 14-56 34M14 42c1-7 1-13 0-19M14 42c7-1 13-3 19-6',
  'M72 6c-22 2-42 12-58 30M14 36c0-6 1-12 3-17M14 36c6 0 12-1 18-4',
  'M68 10c-20 8-36 18-52 34M16 44c-1-6 0-12 2-18M16 44c6-1 12-4 17-7',
];

function body(p) {
  current = p;
  const blocks = p.body.trim().split(/\n\s*\n/);
  const out = []; const toc = [];
  let first = p.dropcap !== false, notes = 0;
  for (let i = 0; i < blocks.length; i++) {
    let b = blocks[i].trim();
    const fence = b.match(/^::(script|try|letter|was)\b ?(.*)/);
    if (fence) {
      while (!/\n::\s*$/.test(b) && i + 1 < blocks.length) b += '\n\n' + blocks[++i];
      const lines = b.split('\n').slice(1, -1).filter((l) => l.trim());
      const [, kind, label] = fence;
      if (kind === 'script') {
        out.push(`<figure class="post_script" data-draw-group><figcaption><span class="post_script-kicker">Steal this script</span><span class="post_script-label">${inline(label || 'The script')}</span><button type="button" class="post_script-copy" data-copy-script>Copy</button></figcaption>${lines.map((l) => `<p>${inline(l)}</p>`).join('')}<svg class="post_script-bracket" viewBox="0 0 24 200" preserveAspectRatio="none" aria-hidden="true"><path d="M18 4C8 30 9 64 10 100s-2 70 8 96" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg></figure>`);
      } else if (kind === 'try') {
        out.push(`<section class="post_try" aria-labelledby="try-title" data-draw-group><h2 id="try-title" class="post_try-label"><span>Before Friday</span><svg viewBox="0 0 320 96" aria-hidden="true"><path data-draw pathLength="1" d="M196 9C118 1 26 12 12 44c-11 27 63 44 152 42 86-2 146-19 144-43-2-21-58-34-128-32-29 1-53 5-70 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></h2>${lines.map((l) => `<p>${inline(l)}</p>`).join('')}</section>`);
      } else if (kind === 'letter') {
        out.push(`<figure class="post_letter"><p class="post_letter-kicker">The question</p><blockquote>${lines.map((l) => `<p>${inline(l)}</p>`).join('')}</blockquote><figcaption>${inline(label)}</figcaption></figure>`);
        first = false;
      } else {
        out.push(`<figure class="post_was" data-draw-group><figcaption>${inline(label)}</figcaption><blockquote>${lines.map((l) => `<p><s>${inline(l)}</s></p>`).join('')}</blockquote></figure>`);
        first = false;
      }
      continue;
    }
    if (b.startsWith('## ')) {
      const id = slugify(b.slice(3));
      toc.push([id, inline(b.slice(3))]);
      out.push(`<h2 id="${id}">${inline(b.slice(3))}</h2>`);
      continue;
    }
    if (b.startsWith('> ')) {
      out.push(`<blockquote class="post_pull" data-draw-group><svg class="post_pull-mark" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M3 12c40-5 92-8 150-6 50 2 96 4 144-3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg><p>${inline(b.slice(2))}</p></blockquote>`);
      continue;
    }
    if (b.startsWith('~ ')) {
      if (++notes > 1) throw new Error(`No. ${p.no}: one margin note per issue`);
      // the note follows the block it comments on (so phones read it after), and sits in the right margin on desktop
      out.push(`<div class="post_noted">${out.pop()}<aside class="post_note" data-draw-group><svg viewBox="0 0 80 50" aria-hidden="true"><path data-draw pathLength="1" d="${ARROWS[p.no % 3]}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><p class="hand">${inline(b.slice(2))}</p></aside></div>`);
      continue;
    }
    const lines = b.split('\n');
    if (lines.every((l) => /^- /.test(l))) { out.push(`<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`); continue; }
    if (lines.every((l) => /^\d+\. /.test(l))) { out.push(`<ol>${lines.map((l) => `<li>${inline(l.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`); continue; }
    out.push(`<p${first ? ' class="post_lede"' : ''}>${inline(b.replace(/\n/g, ' '))}</p>`);
    first = false;
  }
  current = null;
  return { html: out.join(''), toc };
}

const title = (p) => esc(smart(p.title)).replace(/\*(.+?)\*/, '<em class="post_em">$1</em>');

function related(p) {
  const picked = (p.related || []).map((n) => byNo[n]).filter(Boolean);
  const rest = posts.filter((x) => x !== p && !picked.includes(x) && x.tag === p.tag);
  const recent = posts.filter((x) => x !== p && !picked.includes(x) && !rest.includes(x));
  return [...picked, ...rest, ...recent].slice(0, 3);
}

function page(p) {
  const url = `${SITE}writing/${p.slug}/`;
  const plain = p.plain;
  const { html, toc } = body(p);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article', headline: plain, description: p.dek, datePublished: p.date, dateModified: p.date,
        url, mainEntityOfPage: url, articleSection: p.tag, wordCount: words(p), inLanguage: 'en-US',
        isPartOf: { '@type': 'Periodical', name: 'Monday Notes', url: `${SITE}writing/` },
        author: { '@type': 'Person', name: 'Amara Quist', url: `${SITE}about/` },
        publisher: { '@type': 'Organization', name: 'Amara Quist Coaching', url: SITE },
      },
      {
        '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Monday Notes', item: `${SITE}writing/` },
          { '@type': 'ListItem', position: 3, name: plain, item: url },
        ],
      },
    ],
  };
  const topicUrl = `%BASE%writing/?topic=${encodeURIComponent(p.tag)}`;
  return `<!DOCTYPE html>
<html lang="en" data-wf-page="aq-post" data-wf-site="aq-site">
<head>
<meta charset="utf-8">
<title>${esc(plain)} · Monday Notes No. ${p.no} · Amara Quist</title>
<meta name="description" content="${attr(p.dek)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Amara Quist">
<meta property="og:title" content="${attr(plain)}">
<meta property="og:description" content="${attr(p.dek)}">
<meta property="og:url" content="${url}">
<meta property="article:published_time" content="${p.date}">
<meta property="article:section" content="${attr(p.tag)}">
<meta property="og:image" content="${SITE}og/no-${p.no}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<!-- @include head -->
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body data-current="writing">
<!-- @include sprite -->
<div class="page-wrapper">
<!-- @include nav -->
<main class="main-wrapper" id="main">
  <article class="post" aria-labelledby="post-title">
    <header class="section_page-hero paper post_hero">
      <div class="padding-global">
        <div class="container-large">
          <div class="post_grid post_hero-grid">
            <div class="post_art" aria-hidden="true">${INK[TOPIC_INK[p.tag]]}</div>
            <div class="post_hero-text">
              <p class="post_kicker"><a href="%BASE%writing/">Monday Notes</a><span aria-hidden="true">·</span><span>No. ${p.no}</span><span aria-hidden="true">·</span><a href="${topicUrl}">${esc(p.tag)}</a></p>
              <h1 id="post-title" class="heading-style-h1 post_title">${title(p)}</h1>
              <p class="text-size-large post_dek">${inline(p.dek)}</p>
              <p class="post_byline"><!-- @include avatar --><span><strong>Amara Quist</strong> · <time datetime="${p.date}">${fmt(p.date)}</time> · ${minutes(p)} min read</span></p>
            </div>
          </div>
        </div>
      </div>
    </header>
    <div class="padding-global">
      <div class="container-large">
        <div class="post_grid post_layout">
          <nav class="post_rail" aria-label="In this issue">
            ${toc.length > 1 ? `<p class="post_rail-label">In this issue</p>
            <ol role="list">${toc.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol>` : ''}
            <a class="text-link post_rail-back" href="%BASE%writing/"><svg class="icon-1x1-small" aria-hidden="true" style="transform:scaleX(-1)"><use href="#i-arrow"/></svg> The archive</a>
            <a class="text-link post_rail-sub" href="#subscribe" data-jump-subscribe>Get it every Monday <svg class="icon-1x1-small" aria-hidden="true"><use href="#i-arrow"/></svg></a>
          </nav>
          <div class="post_body prose${p.dropcap === false ? '' : ' has-dropcap'}">
            ${html}
            <div class="post_sign">
              <p>${inline(p.sign || 'See you next Monday,')}</p>
              <p class="post_sign-name">Amara</p>
              ${p.ps ? `<p class="post_sign-ps"><strong>P.S.</strong> ${inline(p.ps)}</p>` : ''}
            </div>
            <div class="nl_inline post_subscribe" id="subscribe" data-nl-inline>
<!-- @include guide-cover -->
              <div class="nl_inline-head">
<!-- @include avatar -->
                <div><p class="nl_inline-title">Monday Notes</p><p class="nl_inline-meta">Free · every Monday, 6am ET</p></div>
              </div>
              <p class="nl_inline-lead">${p === posts[0] ? `This was No. ${p.no}. No. ${p.no + 1} arrives next Monday.` : `This was No. ${p.no}, from ${fmt(p.date)}. No. ${posts[0].no + 1} arrives next Monday.`}</p>
              <form class="nl_inline-form" data-newsletter-form action="%BASE%thanks/" novalidate>
                <label for="nli-email" class="sr-only">Your email</label>
                <div class="nl_inline-row">
                  <input id="nli-email" type="email" name="email" autocomplete="email" placeholder="you@company.com" required aria-describedby="nli-note nli-err">
                  <button type="submit" class="button">Send me Monday Notes</button>
                </div>
                <p class="form_error" id="nli-err" data-form-error role="alert"></p>
                <p class="nl_inline-note" id="nli-note">8,400 readers · 4-minute read · <strong>Your First Quarter</strong> PDF when you sign up · one-click unsubscribe</p>
              </form>
              <p class="nl_inline-done" data-nl-done hidden>You’re subscribed. Reply to any issue with your question.</p>
            </div>
            <p class="post_forward"><span class="post_forward-label">Know a new manager who needs this?</span><a href="mailto:?subject=${encodeURIComponent(plain)}&amp;body=${encodeURIComponent(p.dek + '\n\n' + url)}">Forward it by email</a><button type="button" class="post_script-copy" style="position:static" data-copy-link="${url}">Copy link</button></p>
          </div>
        </div>
      </div>
    </div>
  </article>
  <section class="post_more" aria-labelledby="more-title">
    <div class="padding-global">
      <div class="container-large">
        <div class="post_more-head">
          <h2 id="more-title" class="heading-style-h3">Keep reading</h2>
          <a class="text-link" href="%BASE%writing/">The archive <svg class="icon-1x1-small" aria-hidden="true"><use href="#i-arrow"/></svg></a>
        </div>
        <ol class="post_related" role="list">
          ${related(p).map((r) => `<li><a href="%BASE%writing/${r.slug}/"><span class="post_related-no">No. ${r.no} · ${esc(r.tag)}</span><span class="post_related-title">${esc(smart(r.plain))}</span><span class="post_related-dek">${esc(smart(r.dek))}</span></a></li>`).join('\n          ')}
        </ol>
      </div>
    </div>
  </section>
<!-- @include newsletter -->
</main>
<!-- @include footer -->
</div>
<script type="module" src="/js/main.js"></script>
</body>
</html>
`;
}

// 1. post pages (clear stale ones first)
const W = resolve(ROOT, 'writing');
for (const d of readdirSync(W, { withFileTypes: true })) if (d.isDirectory() && !bySlug[d.name]) rmSync(resolve(W, d.name), { recursive: true });
for (const p of posts) {
  mkdirSync(resolve(W, p.slug), { recursive: true });
  writeFileSync(resolve(W, p.slug, 'index.html'), page(p));
}

// 2. archive: topic index with counts, then the list
const swap = (file, tag, html) => {
  const f = resolve(ROOT, file);
  const src = readFileSync(f, 'utf8');
  const re = new RegExp(`(<!-- ${tag}:start -->)[\\s\\S]*?(\\s*<!-- ${tag}:end -->)`);
  if (!re.test(src)) throw new Error(`${file}: missing ${tag} markers`);
  writeFileSync(f, src.replace(re, `$1\n${html}$2`));
};
const count = (t) => posts.filter((p) => p.tag === t).length;
swap('writing/index.html', 'topics', [
  `              <button type="button" class="archive_topic" data-filter="all" aria-pressed="true">All<sup>${posts.length}</sup></button>`,
  ...TOPICS.filter(count).map((t) => `              <button type="button" class="archive_topic" data-filter="${attr(t)}" aria-pressed="false">${esc(t)}<sup>${count(t)}</sup></button>`),
].join('\n'));
swap('writing/index.html', 'posts', posts.map((p) => `              <li class="archive_item" id="n${p.no}" data-tag="${attr(p.tag)}">
                <p class="archive_no">No. ${p.no}<time datetime="${p.date}">${fmt(p.date)}</time></p>
                <div class="archive_text"><h3><a class="archive_link" href="%BASE%writing/${p.slug}/">${esc(smart(p.plain))}</a></h3><p>${esc(smart(p.dek))}</p></div>
                <p class="archive_meta"><button type="button" class="archive_tag" data-filter-tag="${attr(p.tag)}" aria-label="Show all ${attr(p.tag)} issues">${esc(p.tag)}</button><span>${minutes(p)} min</span></p>
              </li>`).join('\n'));
const START = [[141, 1], [147, 3], [143, 0]]; // issue number, chapter drawing
swap('writing/index.html', 'start', `          <div class="start_head"><h2 class="eyebrow" style="margin:0">Most forwarded · start here</h2></div>
          <ol class="start_list" role="list">
${START.map(([n, ink]) => { const q = byNo[n]; return `            <li><a class="start_card" href="%BASE%writing/${q.slug}/"><span class="start_no">No. ${q.no} · ${esc(q.tag)}</span><span class="start_title">${esc(smart(q.plain))}</span><span class="start_dek">${esc(smart(q.dek))}</span><span class="start_art" aria-hidden="true">${INK[ink]}</span></a></li>`; }).join('\n')}
          </ol>`);
swap('writing/index.html', 'range', `          <p class="archive_more">Issues ${posts[0].no} to ${posts.at(-1).no} are here to read. The ${posts.at(-1).no - 1} before them arrive as one searchable PDF the day you subscribe.</p>`);

// 3. newsletter partial: latest three (shown on the home page)
swap('partials/newsletter.html', 'latest', posts.slice(0, 3).map((p) => `              <li class="newsletter_issue">
                <a href="%BASE%writing/${p.slug}/" class="newsletter_issue-link">
                  <span class="newsletter_issue-no">No. ${p.no}</span>
                  <span class="newsletter_issue-title">${esc(smart(p.plain))}</span>
                  <span class="newsletter_issue-date">${fmt(p.date)}</span>
                </a>
              </li>`).join('\n'));

// 4. sitemap + robots
const pages = ['', 'coaching/', 'cohort/', 'writing/', 'speaking/', 'speaking/kit/', 'about/', 'book/'];
const sm = [...pages.map((u) => ({ u, d: '2026-12-04' })), ...posts.map((p) => ({ u: `writing/${p.slug}/`, d: p.date }))];
writeFileSync(resolve(ROOT, 'public/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sm.map(({ u, d }) => `  <url><loc>${SITE}${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')}
</urlset>
`);
writeFileSync(resolve(ROOT, 'public/robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);

// 5. RSS feed of the public issues (linked from every page head, the footer and the newsletter band)
const rfc = (iso) => new Date(`${iso}T11:00:00Z`).toUTCString();
const cdata = (s) => `<![CDATA[${s.replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;
writeFileSync(resolve(ROOT, 'public/feed.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
<channel>
  <title>Monday Notes · Amara Quist</title>
  <link>${SITE}writing/</link>
  <atom:link href="${SITE}feed.xml" rel="self" type="application/rss+xml"/>
  <description>A free four-minute letter every Monday for engineers who now manage engineers.</description>
  <language>en-us</language>
  <lastBuildDate>${rfc(posts[0].date)}</lastBuildDate>
${posts.map((p) => {
    const url = `${SITE}writing/${p.slug}/`;
    const { html } = body(p);
    return `  <item>
    <title>${esc(smart(p.plain))}</title>
    <link>${url}</link>
    <guid isPermaLink="true">${url}</guid>
    <pubDate>${rfc(p.date)}</pubDate>
    <category>${esc(p.tag)}</category>
    <description>${esc(smart(p.dek))}</description>
    <content:encoded>${cdata(html.replaceAll('%BASE%', SITE).replace(/<button[^>]*>[^<]*<\/button>/g, '').replace(/<svg[\s\S]*?<\/svg>/g, ''))}</content:encoded>
  </item>`;
  }).join('\n')}
</channel>
</rss>
`);
console.log(`gen-posts: ${posts.length} posts`, posts.map((p) => `${p.no}:${words(p)}w/${minutes(p)}m`).join(' '));
