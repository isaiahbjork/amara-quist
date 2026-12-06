# Amara Quist

A personal-brand site for a Philadelphia coach who works with engineers who now manage engineers. It sells 1:1 coaching, a six-week cohort and a free weekly letter (Monday Notes), and every path ends in a free 20-minute call or a newsletter sign-up.

![The magazine-cover hero, the hand-drawn line threading the four chapters as you scroll, and a booking slot circled in ink](docs/scroll.gif)

**Case study (51 s)** · click the frame to play

[![Amara Quist case study video, 51 seconds](docs/case-study-poster.jpg)](https://isaiahbjork.github.io/amara-quist/case-study.mp4)

**Live site:** https://isaiahbjork.github.io/amara-quist/

## What's inside

- **The drawing that draws itself.** One hand-drawn line starts as the underline under "four chapters", winds down the page, circles each chapter's ink drawing and ends in an arrow at the call to action. On wide screens it threads the four drawings left to right, keyed so every loop has closed by the time the row reaches the middle of the screen. On phones it runs down the left gutter. The coaching page draws "the shape of a month" the same way, and About draws fifteen years as one wobbly line.
- **The circled option.** The booking card is a real week view with taken slots, a cohort day, rolling availability and holidays closed. Tapping a time circles it in ink, slightly off-centre like a pen would, and the form opens on its own. If you close the form, the time stays circled. Times show in the visitor's own time zone first, with Eastern beside them.
- **A hero that reads like a magazine cover.** Fraunces display type, the coach's portrait in the arch of a cover print, and one margin note circled in ink. A working newsletter field sits in the first screen.
- **Monday Notes.** Eleven issues are generated from `content/posts-*.mjs`, each with an "In this issue" rail, a Copy button on every script and forward-by-email. An archive has a "Most forwarded" row.
- **The lead magnet.** *Your First Quarter* is a real 10-page PDF, rendered with the site's own fonts by `tools/guide.mjs`. The thank-you page delivers it.
- Pages for 1:1 coaching, the cohort (a seat map with 16 seats around one table), speaking, a speaker kit, about, booking, the thank-you page and a 404.

## Screens

| Desktop | |
|---|---|
| ![Hero](docs/screens/desktop-1.jpg) | ![Four chapters](docs/screens/desktop-2.jpg) |
| ![Booking card](docs/screens/desktop-3.jpg) | ![The shape of a month](docs/screens/desktop-4.jpg) |

| Mobile | | | |
|---|---|---|---|
| ![Hero](docs/screens/mobile-1.jpg) | ![Chapters](docs/screens/mobile-2.jpg) | ![Coaching](docs/screens/mobile-3.jpg) | ![Monday Notes](docs/screens/mobile-4.jpg) |

## Stack

Vite 6 (multi-page), vanilla JavaScript, GSAP 3 with ScrollTrigger and Lenis (home page only). Fonts are self-hosted through Fontsource. Python handles the photo grade and the paper texture.

## How it's built

- **Ink lines without a library.** `js/ink-line.js` draws each SVG path with `stroke-dashoffset` as you scroll, finishes by the time the figure's middle reaches the middle of the viewport, and stays drawn. It needs no GSAP, so the inner pages ship no motion library at all.
- **The motion layer loads on idle**, and only on the home page. The H1 text is the LCP element. Four subset font files are self-hosted, with both Fraunces faces preloaded.
- **Upright digits inside Fraunces.** Fraunces' light "1" reads as "l", so a `unicode-range` face maps digits to Manrope, with no extra download.
- **Content as collections.** `scripts/gen-posts.mjs` turns `content/posts-*.mjs` into the issue pages, the archive and `sitemap.xml` before every build. Class names follow Client-First, and [docs/webflow-port.md](docs/webflow-port.md) maps each block to its Webflow equivalent.
- **One photo grade.** `tools/photos.py` crops and grades the portrait session once (saturation down, blacks lifted to the ink green, whites capped at bone) and exports AVIF, WebP and JPEG at 480 to 960 px. The cover photo is a 9 KB AVIF. `tools/paper.py` generates the seamless paper grain from FFT-filtered noise.
- **Dialogs and the phone menu lock the page** (`js/lock.js`). The body is fixed at −scrollY so the lock holds on iOS, Lenis is stopped, and the position is restored on close. The page behind the menu is `inert`.
- **Accessibility.** Real `<dialog>` and buttons, a label-in-name on every slot, `aria-live` for week changes, AA contrast (terracotta text uses a deeper #9E4A2C) and 44 px targets. Reduced motion shows every drawing in its final state and never loads Lenis.

## Performance

Lighthouse 12.8, mobile, on the live home page (measured 2026-12-05, median of three runs):

| Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|
| 100 | 100 | 100 | 100 | 1.4 s | 0 ms | 0 |

## Run locally

```bash
npm ci
npm run dev      # generates the Monday Notes pages, then starts Vite
npm run build    # dist/ with base /amara-quist/
```

`tools/deploy.sh` publishes the build to `gh-pages`. `node tools/livecheck.mjs` loads every live page at 1440 and 390 px and reports console errors and failed requests.

## Credits

The portraits are one Unsplash session by Vitaly Gariev (Unsplash License). Fraunces, Manrope and Caveat are SIL OFL. The drawings, paper texture and share cards are original work. See [CREDITS.md](CREDITS.md).

Designed and built by [Isaiah Bjorklund](https://isaiahbjork.com).
