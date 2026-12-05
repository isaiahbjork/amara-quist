# Amara Quist: coaching site for first-time engineering managers

A personal-brand site for Amara Quist, a Philadelphia coach for engineers who now manage engineers. It sells 1:1 coaching, a six-week cohort and a free weekly letter (Monday Notes), and every path ends in a free 20-minute call or a newsletter sign-up. Amara and everyone quoted are invented; her photos are one free Unsplash session (Vitaly Gariev), credited in [CREDITS.md](CREDITS.md).

**Live:** https://isaiahbjork.github.io/amara-quist/
**Repo:** https://github.com/isaiahbjork/amara-quist

## What's in it
- **Signature moment:** one hand-drawn line starts as the underline under "four chapters", winds down the page, circles each chapter's ink drawing and ends in an arrow at the call-to-action. The pen tip runs just ahead of your reading line, so each loop closes as its drawing reaches the center of the screen (`js/chapters-line.js`, GSAP ScrollTrigger + `quickTo`). On phones the line starts below the intro paragraph and runs down the left gutter.
- **Two more ink figures:** About draws Amara's fifteen years as one wobbly line; 1:1 Coaching draws the shape of a month (two sessions, the questions in between). Both draw as you scroll (`js/ink-line.js`, no GSAP). On phones these figures, and the Cohort's "What a Wednesday looks like", become compact lists on one short ink line (a dot per moment, a drawn ring on each session, an arrowhead at the end) instead of a screen-tall drawing.
- **Hero as a magazine cover:** Fraunces display type, her photo set in the arch of the cover print with the terracotta sun half behind it, an ink line that traces the arch after the "actually" underline draws, and a margin note circled in ink. "Book a free 20-min call" is the primary action; beside it (under it on phones) a real email field subscribes to Monday Notes from the first screen, with the same validation and /thanks/ flow as every other form. On phones a small byline with her face sits above the H1.
- **One coach, photographed:** four frames from one session, cropped and graded once (`tools/photos.py`: saturation down, blacks lifted to the ink green, whites capped at bone, paper grain on top in CSS), used on Home, About (hero print and "How I work"), 1:1 Coaching (closing section), the Cohort ("Who runs it"), Speaking (hero) and as a small face in the booking card, issue bylines, the newsletter band and the menu. AVIF/WebP/JPG at 480–960 px; the cover photo is 9 KB AVIF.
- **Newsletter capture where readers are:** the email field in the home cover, the Monday Notes offer card on Home (desktop), the newsletter band, the Writing hero's subscribe card with the guide *Your First Quarter* (drawn in HTML/SVG as an object) on its corner, and the end of every issue ("This was No. 144… No. 148 arrives next Monday"), plus a "Get it every Monday" link in the rail and forward-by-email / copy-link. After sign-up, forms say "You're subscribed" (localStorage, wrapped in try/catch). An RSS feed of the public issues is at `/feed.xml` (linked from every page head, the footer and the band).
- **Inner pages with their real objects:** the Cohort hero draws the room (16 seats around one table, 7 taken), then "What a Wednesday looks like" as a scroll-drawn ink timeline, who it's for, alumni quotes, who runs it and a closing CTA, with a docked "Cohort 15 · $1,450 · Talk to me first" bar on phones (its own ground, so it never sits on a line of copy). Speaking has a photo hero, recent rooms (no logos), what organizers get, its own inquiry form (name, email, event date, audience size, format, budget, what should change afterwards; validates and ends in a drawn confirmation) and a printable speaker kit (`/speaking/kit/`). "Recent conversations" on Home replaces the old logo strip and links each appearance to its issue.
- **Share cards:** `tools/og.mjs` renders a 1200×630 card for the site and for every issue (`public/og/`).
- **Monday Notes, 11 public issues (147 to 137):** generated from `content/posts-*.mjs` by `scripts/gen-posts.mjs` (the Webflow "Posts" CMS collection). Issues vary in shape: some open with a reader's question, one is a short mailbag, one is a correction that strikes through its own earlier advice with a drawn line, and several stories end messily. Each article has a centered 40rem column, an "In this issue" rail that marks where you are, a Copy button on every script, one margin note at most, Article + BreadcrumbList schema, and cross-links to earlier issues by number. The rail marks the section you're reading, including the short last one. The archive has a topic index with counts, search and an empty state; each row's topic is also a chip that filters the list, and on desktop each row puts the title and its summary side by side. Every issue links back to "The archive", which says plainly that 147 to 137 are public and the 136 before them come as a PDF on sign-up.
- **Booking card:** HTML week view with taken slots and a "Cohort day", three weeks of availability, and no Continue step: tapping a time circles it in ink and the form opens by itself (close it and the time stays circled, with a "Continue with…" link to get back in). Times show in the visitor's own time zone first (`Intl.DateTimeFormat().resolvedOptions().timeZone`, e.g. "Your time: Los Angeles (PST)"), with a "Show Eastern" switch, a +1/−1 mark when a slot crosses midnight, and Eastern second in the form header ("That's 1:00 PM ET for me in Philadelphia") and the confirmation. Visitors already on Eastern see one clock. The form validates and ends in a drawn confirmation. On /book/, a named quote and "212 managers coached since 2021" sit under the calendar. In production this is a Cal.com embed.
- **Pages:** Home, 1:1 Coaching, The Cohort, Monday Notes (archive with a "Most forwarded" row + 11 issues), Speaking, Speaker kit, About, Book a call, Newsletter thank-you, 404. `sitemap.xml` and `robots.txt` are generated.
- **Phone header:** once the hero's own button has scrolled away, a small "Book a call" joins the header and the word "Menu" gives way to its two lines (on Monday Notes pages the button says "Subscribe" and jumps to the form). It replaces the floating pill that used to cover a line of copy on every screen.
- **The guide on the band's edge:** on Home (tablet and up), *Your First Quarter* sits on the top edge of the dark newsletter band, between the headline and the latest issues; on phones it sits small beside the line that describes it, inside the band.
- **Footer:** one opening line per page (set in `vite.config.js`, e.g. Book: "None of these times work? Pick the nearest and say so in the note."), and a "Follow along" column with links that work (Monday Notes by email, RSS, Speaking inquiries) instead of social profiles that don't exist yet.
- **Phone pacing:** the home page is about 11.5 screens at 390×844 (it was 16): tighter phone section spacing site-wide, compact "Sound familiar" cards, smaller chapter drawings with the same left-gutter line, the two paid offers (the cover and the band carry the sign-up), one quote plus the story card, and a three-column footer.
- **Scroll lock:** the phone menu (a full-height sheet) and every dialog lock the page behind them (`js/lock.js`: body fixed at −scrollY so it holds on iOS, Lenis stopped, position restored on close). No `scroll-padding-top` on `html`; anchors use `scroll-margin-top`.
- **Type details:** Fraunces' light "1" reads as "l", so upright digits inside Fraunces come from Manrope through a `unicode-range` face (no extra download). Italic terracotta tails are kept to each page's H1, with at most two handwritten notes per page.
- **Accessibility:** landmarks, skip link, visible terracotta focus rings, real buttons and `<dialog>`, label-in-name on every slot, `aria-live` for week changes and archive results, AA contrast (terracotta text uses a deeper #9E4A2C), 44px targets. `prefers-reduced-motion` shows every drawing in its final state and never loads Lenis, parallax or magnetic buttons.
- **Performance:** fonts subset and self-hosted (4 files, both Fraunces faces preloaded), H1 text is the LCP element, and the motion layer (GSAP, ScrollTrigger, Lenis) loads on idle only on the home page, the one page that uses it. Photos are small AVIF/WebP with responsive `sizes`, lazy below the fold.

## Lighthouse (mobile, live URL)
Run 2026-12-05 (after the round-5 deploy) against https://isaiahbjork.github.io/amara-quist/ with Lighthouse 12 (Moto G Power, Slow 4G). Full reports in `lighthouse/` (`r5-live-*`; earlier rounds are `r4-live-*` and `r3-live-*`).

| Page | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Home (2 runs) | 100, 100 | 100 | 100 | 100 | 1.5 s, 1.3 s | 0 | 20 ms, 0 ms |
| Issue No. 147 (2 runs) | 100, 100 | 100 | 100 | 100 | 1.5 s, 1.6 s | 0 | 0 ms |
| Book a call | 100 | 100 | 100 | 100 | 1.7 s | 0 | 0 ms |
| Speaking | 100 | 100 | 100 | 100 | 1.6 s | 0 | 0 ms |
| 1:1 Coaching | 100 | 100 | 100 | 100 | 1.4 s | 0 | 0 ms |

`tools/livecheck.mjs` loads every sitemap page plus the thank-you page and a 404 probe at 1440 and 390 with no console errors or failed assets, and `tools/flow.mjs` books a call end to end on both sizes.

## Build and run
```sh
npm install
npm run dev        # regenerates Monday Notes, then serves at /amara-quist/
npm run build      # static site in dist/
npm run preview
tools/deploy.sh    # builds and force-pushes dist/ to gh-pages as one fresh commit
```
For visual checks use `npm run build && npm run preview`: under `npm run dev` Vite prefixes the base path a second time on the `<picture>` sources, so the photos show as broken there (the built site is fine).

Tools: `tools/photos.py` (crop + grade the portraits), `tools/og.mjs` (share cards), `tools/shot.mjs` (full-page screenshots at 1440 and 390), `tools/flow.mjs` (booking and archive flow test), `tools/livecheck.mjs` (every sitemap URL at 1440 and 390: status, console errors, failed assets), `tools/lh.sh` (Lighthouse), `tools/portrait.py` (cameo path), `tools/paper.py` (paper texture), `tools/media.mjs` (cover and shots), `tools/video.mjs` (site-tour video).

## Port to Webflow
See [WEBFLOW_PORT.md](WEBFLOW_PORT.md): Client-First classes, Components, CMS collections with fields, and which interactions are native Webflow Interactions versus GSAP custom code.
