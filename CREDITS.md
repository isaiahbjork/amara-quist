# Credits

## Photos (Unsplash License: free to use, credit not required but given)

Every photo of the coach comes from one session by one photographer, so it is the same woman on every page. All of them share one grade, baked into the files by `tools/photos.py` (saturation down 12%, blacks lifted toward the site's ink green, whites capped at its bone), and the site's paper grain sits on top in CSS.

| Used for | Unsplash photo | Photographer |
|---|---|---|
| Home cover (in the arch), avatars (booking card, bylines, newsletter, menu), Cohort "Who runs it", speaker-kit portrait, share cards | https://unsplash.com/photos/1Ie0-EdPyi0 | Vitaly Gariev |
| About hero print | https://unsplash.com/photos/vrs_LGd03UQ | Vitaly Gariev |
| About "How I work" (a session, notebook on her knee) | https://unsplash.com/photos/p-Of4ousFGc | Vitaly Gariev |
| 1:1 Coaching closing section, Speaking hero (tighter crop) | https://unsplash.com/photos/RqR2pnTpmHA | Vitaly Gariev |

The woman in the photos is a model, not a real coach named Amara Quist. The client whose back is in two of the frames is part of the same stock session.

## Everything else

- **Drawings:** the four chapter ink drawings, the About and Coaching ink figures, the Cohort room and "What a Wednesday looks like" figures, the Your First Quarter cover, the icon set, hand-drawn circles, arrows, ticks and the signature flourish are our own SVG/HTML, drawn for this site. The retired illustrated cameo is still in `tools/portrait.py`.
- **Paper texture:** generated with our own script, `tools/paper.py` (periodic NumPy noise and fibres, a seamless 384px tile). No third-party texture.
- **Share cards** (`public/og/`): rendered by `tools/og.mjs` from the site's own fonts, drawings and the photo above.
- **Fonts** (SIL Open Font License 1.1, via Fontsource, self-hosted and subset):
  - Fraunces by Undercase Type (Phaedra Charles, Flavia Zimbardi)
  - Manrope by Mikhail Sharanda (also supplies the upright digits inside Fraunces headings)
  - Caveat by Impallari Type
- **Libraries:** GSAP 3 with ScrollTrigger (GreenSock standard no-charge license), Lenis (MIT), Vite (MIT).
- **Invented people and publications.** Amara Quist is not a real coach. She, every testimonial and Monday Notes name, the reader questions, the "Recent conversations" shows (The Skip-Level, Quiet Pager, Kilobyte Review, Standup & Sit Down, Second/Order, Kitchen Table Engineering) and the speaking rooms were written for this site; the show names were checked against real podcasts and newsletters to avoid collisions. Numbers and quotes are illustrative.
- Live site: https://isaiahbjork.github.io/amara-quist/ · source: https://github.com/isaiahbjork/amara-quist
