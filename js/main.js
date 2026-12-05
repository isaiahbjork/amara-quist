// Site custom code. In Webflow this is the project-level "Footer code" plus the
// per-page embeds; GSAP + ScrollTrigger are enabled from Site settings > GSAP.
import { initBooking, initDialogs } from './booking.js';
import { lockScroll, unlockScroll } from './lock.js';

const html = document.documentElement;
const motion = html.classList.contains('w-mod-motion');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- nav ---------- */
const nav = document.querySelector('[data-nav-root]');
const toggle = nav?.querySelector('.nav_toggle');
const drawer = nav?.querySelector('.nav_drawer');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  drawer.hidden = open;
  toggle.querySelector('.nav_toggle-label').textContent = open ? 'Menu' : 'Close';
  nav.classList.toggle('is-open', !open);
  // while the sheet is open, the page behind it is out of reach for Tab and screen readers
  document.querySelectorAll('.page-wrapper > :not([data-nav-root])').forEach((el) => { el.inert = !open; });
  if (open) unlockScroll(); else { nav.classList.remove('is-hidden'); lockScroll(); }
});
// Tab from the sheet's last link comes back round to Close
drawer?.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab' || e.shiftKey) return;
  const items = [...drawer.querySelectorAll('a[href], button')];
  if (document.activeElement === items[items.length - 1]) { e.preventDefault(); toggle.focus(); }
});
// the sheet only exists below 992px: close it if the window grows past that
matchMedia('(min-width: 992px)').addEventListener('change', (e) => {
  if (e.matches && toggle?.getAttribute('aria-expanded') === 'true') toggle.click();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') { toggle.click(); toggle.focus(); }
});
const onScroll = () => nav?.classList.toggle('is-scrolled', window.scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- self-drawing strokes ---------- */
requestAnimationFrame(() => requestAnimationFrame(() => {
  document.querySelectorAll('.section_hero, .section_page-hero, .page-hero_aside, .post_hero, [data-draw-now-group]').forEach((el) => el.classList.add('is-drawn-now'));
  document.querySelectorAll('.post_art').forEach((el) => el.classList.add('is-drawn'));
}));
const drawIO = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) { e.target.classList.add('is-in'); drawIO.unobserve(e.target); }
  }
}, { rootMargin: '0px 0px -12% 0px' });
document.querySelectorAll('.familiar_list, .book_list, .footer_sign, [data-draw-group]').forEach((el) => drawIO.observe(el));

/* ---------- scroll-drawn ink figures (About, Coaching) ---------- */
if (motion && [...document.querySelectorAll('[data-ink-line]')].some((f) => f.getClientRects().length)) import('./ink-line.js').then((m) => m.initInkLines());

document.querySelectorAll('[data-print]').forEach((b) => b.addEventListener('click', () => window.print()));

/* ---------- booking + dialogs ---------- */
// build the calendar only when it nears the viewport (keeps first-load main thread free)
const bookingCard = document.querySelector('[data-booking]');
if (bookingCard) {
  const bio = new IntersectionObserver((es) => {
    if (es.some((e) => e.isIntersecting)) { bio.disconnect(); initBooking(); }
  }, { rootMargin: '800px 0px' });
  bio.observe(bookingCard);
}
initDialogs();
// every dialog locks the page behind it while open
document.querySelectorAll('dialog').forEach((d) => {
  let was = d.open;
  new MutationObserver(() => {
    if (d.open === was) return;
    was = d.open;
    if (d.open) lockScroll(); else unlockScroll();
  }).observe(d, { attributes: true, attributeFilter: ['open'] });
});

/* ---------- newsletter (no data leaves the page; the ESP form action replaces this) ---------- */
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode: fine */ } },
};
if (document.body.dataset.current === 'thanks') store.set('aq-subscribed', '1');
if (store.get('aq-subscribed')) {
  document.querySelectorAll('[data-newsletter-form]').forEach((form) => {
    const done = form.parentElement.querySelector('[data-nl-done]');
    if (!done) return;
    form.hidden = true;
    done.hidden = false;
    form.parentElement.querySelector('.newsletter_note, .nl_inline-note')?.setAttribute('hidden', '');
  });
}
document.querySelectorAll('[data-newsletter-form]').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const err = form.querySelector('[data-form-error]');
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
    input.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (!ok) { err.textContent = input.value.trim() ? 'That email doesn’t look right. Check for a typo?' : 'Add your email first.'; input.focus(); return; }
    location.href = form.getAttribute('action');
  });
});

/* ---------- writing archive filter + search ---------- */
const archive = document.querySelector('[data-archive]');
if (archive) {
  const items = [...archive.querySelectorAll('[data-tag]')];
  const chips = [...document.querySelectorAll('[data-filter]')];
  const search = document.querySelector('[data-archive-search]');
  const empty = document.querySelector('[data-archive-empty]');
  const status = document.querySelector('[data-archive-status]');
  let tag = 'all';
  const apply = () => {
    const q = (search?.value || '').trim().toLowerCase();
    let n = 0;
    for (const it of items) {
      const show = (tag === 'all' || it.dataset.tag === tag) && (!q || it.textContent.toLowerCase().includes(q));
      it.hidden = !show;
      if (show) n++;
    }
    empty.hidden = n > 0;
    status.textContent = `${n} issue${n === 1 ? '' : 's'} shown`;
  };
  chips.forEach((c) => c.addEventListener('click', () => {
    tag = c.dataset.filter;
    chips.forEach((x) => x.setAttribute('aria-pressed', String(x === c)));
    apply();
  }));
  search?.addEventListener('input', apply);
  document.querySelector('[data-archive-reset]')?.addEventListener('click', () => {
    search.value = ''; chips[0].click();
  });
  // each row's topic is a chip too: it filters the list to that topic
  archive.addEventListener('click', (e) => {
    const t = e.target.closest('[data-filter-tag]');
    if (!t) return;
    const chip = chips.find((c) => c.dataset.filter === t.dataset.filterTag);
    if (!chip) return;
    chip.click();
    chip.focus({ preventScroll: true });
    const bar = document.querySelector('.archive_bar');
    if (bar && bar.getBoundingClientRect().top < 0) bar.scrollIntoView({ behavior: motion ? 'smooth' : 'auto', block: 'start' });
  });
  // /writing/?topic=Feedback (linked from each post's breadcrumb)
  const want = new URLSearchParams(location.search).get('topic');
  chips.find((c) => c.dataset.filter === want)?.click();
}

/* ---------- cohort: the May list (one field, stays on the page) ---------- */
const wl = document.querySelector('[data-waitlist]');
if (wl) {
  const done = document.querySelector('[data-waitlist-done]');
  const show = () => { wl.hidden = true; done.hidden = false; };
  try { if (localStorage.getItem('aq-may') === '1') show(); } catch {}
  wl.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = wl.elements.email;
    const v = input.value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    input.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (!ok) { wl.querySelector('[data-form-error]').textContent = v ? 'That email doesn’t look right. Check for a typo?' : 'Add your email first.'; input.focus(); return; }
    try { localStorage.setItem('aq-may', '1'); } catch {}
    show();
    done.focus();
  });
}

/* ---------- speaking inquiry: date, audience, format, budget (its own form, not the coaching call) ---------- */
const inq = document.querySelector('[data-inquiry-form]');
if (inq) {
  const err = inq.querySelector('[data-form-error]');
  const done = document.querySelector('[data-inquiry-done]');
  const f = inq.elements;
  inq.addEventListener('submit', (e) => {
    e.preventDefault();
    const checks = [
      [f.name, !!f.name.value.trim(), 'Add your name so I know who’s asking.'],
      [f.email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim()), f.email.value.trim() ? 'That email doesn’t look right. Check for a typo?' : 'Add your email so I can reply.'],
      [f.date, !!f.date.value.trim(), 'Add a date, or the month you have in mind.'],
      [f.size, !!f.size.value, 'Roughly how many people will be in the room?'],
      [f.format, !!f.format.value, 'Pick a format, or “Not sure yet”.'],
    ];
    let first = null;
    for (const [el, ok, msg] of checks) {
      el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (!ok && !first) first = [el, msg];
    }
    if (first) { err.textContent = first[1]; first[0].focus(); return; }
    err.textContent = '';
    const kind = f.format.value === 'Not sure yet' ? 'A talk' : f.format.value;
    done.querySelector('[data-inquiry-name]').textContent = f.name.value.trim().split(' ')[0];
    done.querySelector('[data-inquiry-summary]').textContent = `${kind} for ${f.size.value.toLowerCase()} people, ${f.date.value.trim()}.`;
    inq.hidden = true;
    done.hidden = false;
    requestAnimationFrame(() => done.classList.add('is-drawn-now'));
    done.querySelector('[data-inquiry-title]').focus({ preventScroll: true });
    done.closest('[data-inquiry]').scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
}

/* ---------- Monday Notes: copy a script, and mark where you are in the contents rail ---------- */
document.querySelectorAll('[data-copy-script]').forEach((btn) => btn.addEventListener('click', async () => {
  const text = [...btn.closest('figure').querySelectorAll(':scope > p')].map((p) => p.textContent).join('\n');
  try { await navigator.clipboard.writeText(text); btn.textContent = 'Copied'; } catch { btn.textContent = 'Select to copy'; }
  btn.classList.add('is-done');
  setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('is-done'); }, 2200);
}));
// the section you're in is the last heading above 35% of the screen; the last section is often shorter
// than a screen, so once the sign-off is in view it counts as the one being read
const railLinks = [...document.querySelectorAll('.post_rail ol a[href^="#"]')];
if (railLinks.length) {
  const heads = railLinks.map((a) => document.getElementById(a.getAttribute('href').slice(1)));
  const end = document.querySelector('.post_sign');
  let queued = false;
  const mark = () => {
    queued = false;
    const line = innerHeight * 0.35;
    let cur = -1;
    heads.forEach((h, i) => { if (h && h.getBoundingClientRect().top <= line) cur = i; });
    if (end && end.getBoundingClientRect().top < innerHeight * 0.85) cur = heads.length - 1;
    railLinks.forEach((a, i) => (i === cur ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')));
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(mark); } }, { passive: true });
  mark();
}

/* ---------- phone CTA ---------- */
// A small "Book a call" joins the header once the hero's own button (or headline) has scrolled up and away.
// It lives in the header, so it never covers a line of copy. Not on Book a call itself; on the Cohort,
// phones get a docked bar with the price instead, so the header button is for tablets only there.
const sticky = document.querySelector('[data-sticky-cta]');
{
  const hero = document.querySelector('.section_hero, .section_page-hero, .post_hero');
  const mark = hero && (hero.querySelector('.button') || hero.querySelector('h1') || hero);
  const tablet = matchMedia('(min-width: 768px)');
  if (nav && mark && document.body.dataset.current !== 'book') {
    new IntersectionObserver(([e]) => {
      nav.classList.toggle('has-cta', !e.isIntersecting && e.boundingClientRect.top < 80 && (!sticky || tablet.matches));
    }, { rootMargin: '-72px 0px 0px 0px' }).observe(mark);
  }
}
// Cohort: the docked bar hides over the hero, the price card, the closing section and the footer, and while anyone is typing
if (sticky) {
  const hero = document.querySelector('.section_hero, .section_page-hero');
  const hideZones = [...document.querySelectorAll('.section_book, .section_newsletter, .offer_card.is-letter, .nl_inline, .side_card, .section_closer, .footer_component')];
  const vis = new Map();
  let typing = false;
  const sync = () => sticky.classList.toggle('is-visible', !typing && !vis.get(hero) && !hideZones.some((z) => vis.get(z)));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => vis.set(e.target, e.isIntersecting));
    sync();
  }, { threshold: 0.1 });
  [hero, ...hideZones].forEach((el) => el && io.observe(el));
  document.addEventListener('focusin', (e) => { typing = e.target.matches('input, textarea'); sync(); });
  document.addEventListener('focusout', () => { typing = false; sync(); });
}

/* ---------- Monday Notes: "get it every Monday" jumps to the form; forward + copy link ---------- */
// on Monday Notes pages a reader wants the letter before the call, so the phone header offers that instead
{
  const navCta = nav?.querySelector('.nav_cta-m');
  if (navCta && document.body.dataset.current === 'writing' && document.getElementById('subscribe') && !store.get('aq-subscribed')) {
    navCta.textContent = 'Subscribe';
    navCta.setAttribute('href', '#subscribe');
    navCta.dataset.jumpSubscribe = '';
  }
}
document.querySelectorAll('[data-jump-subscribe]').forEach((a) => a.addEventListener('click', (e) => {
  const card = document.querySelector('.nl_inline');
  if (!card) return;
  e.preventDefault();
  const input = card.querySelector('input');
  card.scrollIntoView({ behavior: motion ? 'smooth' : 'auto', block: 'center' });
  setTimeout(() => input?.focus({ preventScroll: true }), motion ? 600 : 0);
}));
document.querySelectorAll('[data-copy-link]').forEach((btn) => btn.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(btn.dataset.copyLink); btn.textContent = 'Link copied'; } catch { btn.textContent = 'Copy failed'; }
  setTimeout(() => { btn.textContent = 'Copy link'; }, 2200);
}));

/* ---------- motion layer (GSAP + ScrollTrigger + Lenis), loaded after first paint ---------- */
async function loadMotion() {
  // only the home page drives anything with GSAP (chapter line, portrait parallax, magnetic CTAs);
  // inner pages and Monday Notes keep native scrolling and skip ~140 KB of script
  if (!document.querySelector('[data-chapters], .hero_portrait, [data-magnetic]')) return;
  const { initChaptersLine } = await import('./chapters-line.js');
  if (!motion) {
    initChaptersLine({ animate: false });
    return;
  }
  const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
    import('lenis'),
  ]);
  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -88 }, prevent: (node) => node.closest?.('[data-lenis-prevent], dialog') });
  window.__aqLenis = lenis;
  if (document.documentElement.classList.contains('is-locked')) lenis.stop();
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.addEventListener('visibilitychange', () => (document.hidden || html.classList.contains('is-locked') ? lenis.stop() : lenis.start()));

  initChaptersLine({ animate: true, gsap, ScrollTrigger });

  // quiet parallax on the cover portrait (desktop only: on phones the cover sits below the copy)
  const portrait = matchMedia('(min-width: 992px)').matches && document.querySelector('.hero_portrait');
  if (portrait) {
    gsap.to(portrait, { yPercent: -6, rotate: -0.6, ease: 'none', scrollTrigger: { trigger: '.section_hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  // magnetic CTAs (mouse only)
  if (finePointer) {
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
      const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
      el.addEventListener('pointermove', (e) => {
        const b = el.getBoundingClientRect();
        x((e.clientX - b.left - b.width / 2) * 0.22);
        y((e.clientY - b.top - b.height / 2) * 0.3);
      });
      el.addEventListener('pointerleave', () => { x(0); y(0); });
    });
  }

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

{
  const go = () => loadMotion();
  if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 1200 }); else setTimeout(go, 200);
}
