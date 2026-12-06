# Porting Amara Quist to Webflow

The static build is written the way a Webflow project exports, so each piece maps one-to-one onto Designer elements.

## Structure
- **Client-First naming.** `page-wrapper > main-wrapper > section_* > padding-global > container-large > padding-section-*`, components as `*_component`, combo classes as `is-*` (`button is-secondary`, `offer_card is-feature`).
- **Style Guide page.** `css/webflow.css` holds the global utilities (`padding-global`, `container-*`, `text-size-*`, `icon-1x1-*`, `hide`). `css/amara-quist.webflow.css` holds components. Variables at the top of the file become Webflow **Variables** (colours: bone, ink, terra, terra-deep, terra-light, sage, grey; spacing: gutter, section-m, section-l).
- **Symbols / Components.** `partials/nav.html`, `footer.html`, `newsletter.html`, `booking.html`, `nl-inline.html` (subscribe card), `guide-cover.html` (the Your First Quarter guide object), `avatar.html` and `sprite.html` are the Webflow Components. Vite inlines them at build time (`<!-- @include nav -->`).
- **Fonts.** Upload the four WOFF2 files in `public/fonts/` as custom fonts (Fraunces 300–500 + light italic, Manrope variable, Caveat). They are subset and pinned (opsz 144, SOFT 50) so the whole set is 87 KB.
- **Pages.** Home, 1:1 Coaching (`/coaching`), The Cohort (`/cohort`), Writing (`/writing`, CMS template), Speaking, About, Book a call (`/book`), Newsletter thank-you (`/thanks`), 404.

## CMS collections
| Collection | Fields |
|---|---|
| **Newsletter Issues** (Monday Notes) | Name (title), Slug, Issue number (Number), Published on (Date), Dek (Plain text), Topic (Option: 1:1s, Delegation, Feedback, Hiring, Leading leaders, Managing up, Promotions, Reorgs, Your time), Read time in minutes (Number), Body (Rich text), Featured on home (Switch) |
| **Testimonials** | Name, Role & company (Plain text), Quote (Plain text), Size (Option: large, regular, small, ink), Program (Option: Cohort, 1:1, Newsletter), Cohort number (Number), Video URL (Video link, optional), Transcript (Rich text, optional), Sort order (Number) |
| **Chapters** | Name, Chapter number (Number), Summary (Plain text), Topics (Plain text, 3 lines), Margin note (Plain text), Ink illustration (Image, SVG) |
| **Cohorts** | Name (e.g. Cohort 15), Start date (Date), End date (Date), Seats total (Number), Seats taken (Number), Price (Number), Team price (Number), Status (Option: open, waitlist, full) |
| **Talks** | Name, Format (Option: Keynote, Talk, Workshop, Fireside), Length (Plain text), Description (Plain text), Featured (Switch) |

The seat dots under "9 of 16 left" are rendered from **Cohorts › Seats taken / Seats total** with a small embed, so the count stays honest and never resets on reload.

## Interactions: native vs custom code
| Moment | How it's built in Webflow |
|---|---|
| Hand-drawn line through the four chapters (signature) | **GSAP custom code** (`js/chapters-line.js`, page footer code). ScrollTrigger drives it; the path is rebuilt from live element positions, so CMS text of any length works. |
| Hero circle / underline / arrow drawing in on load | Native **Webflow Interaction** (page load: stroke-dashoffset 1 → 0) or the 6-line CSS shipped here |
| Tick marks, signature wipe, booking checkmark draw-in | Native **Scroll into view** interactions on `[data-draw]` |
| Notebook cards hover, offer card lift, nav underline | Native hover states (Designer) |
| Portrait parallax | Native **While page is scrolling** interaction (move Y −6%, rotate −0.6°) |
| Smooth scroll | Lenis in site footer code (lerp 0.1), off under reduced motion |
| Magnetic CTA buttons | GSAP custom code (`quickTo`), mouse pointers only |
| Booking card | Replace with the **Cal.com inline embed** in the same `booking_card` wrapper; the static week view shows the layout and states |
| Video testimonial | Native Lightbox or a `<dialog>` embed with the transcript |
| Newsletter form | Native Webflow form, or the ConvertKit/Beehiiv form action; redirect to `/thanks` |
| Writing archive filter + search | Finsweet CMS Filter (free attributes), same chip markup |
| Booking times in the visitor's zone | Cal.com shows the visitor's zone natively; the static card does the same with `Intl` (`js/booking.js`) |
| Speaking inquiry | Native Webflow form (date, audience size, format, budget, note) with the drawn confirmation as its success state |
| Phone timelines (Coaching, Cohort, About) | Plain CMS-free lists; the ink line and rings are CSS on `.ink_list`, drawn in with a native Scroll into view interaction |
| RSS | Webflow CMS collection RSS feed for Newsletter Issues (replaces the generated `/feed.xml`) |
| Footer opening line | A Component property (text) set per page |

## Reduced motion
`w-mod-motion` is added to `<html>` only when the visitor has not asked for reduced motion. Every hidden or undrawn state is scoped under that class, so with reduced motion the line, ink drawings and notes render in their final state and Lenis, parallax and magnetic buttons never load.
