// Signature interaction: one hand-drawn line that starts as the underline under
// "four chapters", winds down the page, circles each chapter's ink illustration
// and ends in an arrow at the call-to-action.
// The pen tip follows the reader: whatever the line has drawn stays level with
// ~86% of the viewport height, so it never jumps ahead of the scroll. On wide screens
// (1200px+) the chapters sit in one row and the line threads the four drawings left to
// right; there the pace is keyed so every loop is closed by the time the row is mid-screen.
// Webflow port: this file is page custom code (before </body>); the path is
// rebuilt from live element positions, so CMS-length text never breaks it.

const NS = 'http://www.w3.org/2000/svg';

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Catmull-Rom spline through points -> cubic Bezier segments (and path data)
function spline(pts) {
  const segs = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    segs.push([p1, [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6], p2]);
  }
  const f = (n) => n.toFixed(1);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (const [, c1, c2, e] of segs) d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(e[0])} ${f(e[1])}`;
  return { d, segs };
}

// Sample the curve ourselves (getPointAtLength in a loop is slow on mobile CPUs)
function sampleSegments(segs, extra) {
  const out = [];
  let len = 0;
  let prev = null;
  const push = (x, y) => {
    if (prev) len += Math.hypot(x - prev[0], y - prev[1]);
    out.push([len, x, y]);
    prev = [x, y];
  };
  for (const [a, b, c, e] of segs) {
    for (let k = prev ? 1 : 0; k <= 20; k++) {
      const t = k / 20;
      const u = 1 - t;
      push(u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * e[0],
           u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * e[1]);
    }
  }
  for (const [x, y] of extra) push(x, y);
  return out;
}

export function initChaptersLine({ animate, gsap, ScrollTrigger }) {
  const comp = document.querySelector('[data-chapters]');
  if (!comp) return;
  const svg = comp.querySelector('[data-chapters-svg]');
  const path = comp.querySelector('[data-line-path]');
  const ghost = comp.querySelector('[data-line-ghost]');
  const pen = comp.querySelector('[data-line-pen]');
  const startEl = document.querySelector('[data-line-start]');
  const endEl = comp.querySelector('[data-line-end]');
  const chapters = [...comp.querySelectorAll('[data-chapter]')];
  const arts = chapters.map((c) => c.querySelector('[data-chapter-art]'));
  // a paper-coloured halo under each drawing, so the thread passes behind the drawings instead of through them
  for (const art of arts) {
    const ink = art.querySelector('.chapter_ink');
    if (!ink || art.querySelector('.chapter_halo')) continue;
    const halo = ink.cloneNode(true);
    halo.setAttribute('class', 'chapter_halo');
    halo.querySelectorAll('[class]').forEach((el) => el.removeAttribute('class'));
    ink.before(halo);
  }

  let total = 0;
  let table = []; // [length, x, y, cumulativeMaxY]
  let reveal = []; // length at which each chapter counts as "reached"
  let keys = null; // wide screens (one row of chapters): [[scrollY of comp top, length], ...]
  const state = { l: 0 };
  let setL = null;

  function build() {
    const r = comp.getBoundingClientRect();
    const W = r.width;
    // phones match the CSS breakpoint: single column, line runs down the left gutter
    const mobile = window.innerWidth < 768;
    // wide screens set the four chapters in one row: the line threads the drawings left to right
    const row = !mobile && arts.length > 1 && Math.abs(arts[1].getBoundingClientRect().top - arts[0].getBoundingClientRect().top) < 4;
    const rel = (el) => {
      const b = el.getBoundingClientRect();
      return { x: b.left - r.left, y: b.top - r.top, w: b.width, h: b.height };
    };
    svg.setAttribute('viewBox', `0 0 ${W.toFixed(0)} ${r.height.toFixed(0)}`);

    const pts = [];
    const marks = [];
    let rowDrop = 0;
    const gutter = 8;
    if (mobile) {
      // the heading wraps edge to edge on phones, so an underline under "four chapters" would
      // hook through the intro paragraph and off the right edge: start below the intro instead
      const head = rel(startEl.closest('.chapters_header') || startEl);
      const y0 = head.y + head.h + 14;
      pts.push([gutter + 7, y0], [gutter + 3, y0 + 34]);
    } else {
      const s = rel(startEl);
      const uy = s.y + s.h * 1.02 + 6;
      if (row) {
        // the first drawing sits below the start of the phrase, so the underline runs back from
        // the full stop and carries on down into the first loop: no U-turn under the heading
        pts.push([s.x + s.w + 6, uy - 3], [s.x + s.w * 0.5, uy], [s.x - 8, uy + 4]);
      } else {
        // the underline, slightly uphill like a real pen stroke
        pts.push([s.x - 4, uy + 2], [s.x + s.w * 0.5, uy + 1], [s.x + s.w + 6, uy - 2]);
        // hook down off the end of the underline, then round the intro paragraph rather than through it
        pts.push([s.x + s.w + 30, uy + 34]);
        const intro = startEl.closest('.chapters_header')?.querySelector('.text-size-medium');
        if (intro) {
          const pr = rel(intro);
          if (pr.x + pr.w + 28 > s.x + s.w + 30) pts.push([pr.x + pr.w + 28, pr.y + pr.h * 0.6]);
          pts.push([pr.x + pr.w + 10, pr.y + pr.h + 22]);
        }
      }
    }

    arts.forEach((art, i) => {
      const a = rel(row ? art.querySelector('svg') || art : art);
      const cx = a.x + a.w / 2;
      const cy = a.y + a.h / 2;
      const rx = a.w * (mobile ? 0.5 : row ? 0.54 : 0.45);
      const ry = a.h * (mobile ? 0.5 : row ? 0.52 : 0.44);
      const rand = rng(11 + i * 7);
      const prev = pts[pts.length - 1];

      if (row) {
        // between drawings the thread dips under or over the band, alternately
        if (i > 0) pts.push([(prev[0] + a.x) / 2 + 10, cy + (i % 2 ? 1 : -1) * ry * (0.95 + rand() * 0.2)]);
      } else if (mobile) {
        pts.push([gutter + rand() * 4, Math.max(prev[1] + 40, a.y - 70)]);
      } else if (i > 0) {
        pts.push([W / 2 + (rand() - 0.5) * 60, a.y - 30 - rand() * 40]);
      }

      // the loop: start where the line arrives, go round ~1.12 turns, spiral out a touch
      const from = pts[pts.length - 1];
      const a0 = Math.atan2((from[1] - cy) / ry, (from[0] - cx) / rx);
      const dir = mobile || row ? -1 : i % 2 === 0 ? 1 : -1;
      const steps = 16;
      const turns = 1.12;
      marks.push(pts.length);
      for (let k = 0; k <= steps; k++) {
        const t = k / steps;
        const ang = a0 + dir * t * turns * Math.PI * 2;
        // spiral in from outside, then drift out a little: a hand never closes a circle
        const grow = (t < 0.12 ? 1.28 - (t / 0.12) * 0.36 : 0.92 + 0.12 * ((t - 0.12) / 0.88)) + (rand() - 0.5) * 0.05;
        const tilt = 0.12; // ellipse leans like a quick hand-drawn circle
        const ex = Math.cos(ang) * rx * grow;
        const ey = Math.sin(ang) * ry * grow;
        pts.push([cx + ex * Math.cos(tilt) - ey * Math.sin(tilt), cy + ex * Math.sin(tilt) + ey * Math.cos(tilt)]);
      }
      // leave the loop heading down
      const last = pts[pts.length - 1];
      const content = rel(chapters[i]);
      if (row) {
        if (i === arts.length - 1) {
          // drop down the gutter before the last column, to the call-to-action under it
          const left = rel(chapters[i - 1]);
          rowDrop = (left.x + left.w + content.x) / 2;
          pts.push([rowDrop + 6, a.y + a.h + 40]);
        }
      } else if (mobile) {
        pts.push([gutter + 2, Math.max(last[1] + 30, a.y + a.h + 30)]);
        pts.push([gutter + rand() * 5, content.y + content.h - 20]);
      } else {
        pts.push([last[0] + (cx > W / 2 ? -1 : 1) * 30, a.y + a.h + 24 + rand() * 20]);
      }
    });

    const e = rel(endEl);
    const head = endEl.firstElementChild ? rel(endEl.firstElementChild) : e;
    const tipX = (mobile ? e.x + 20 : head.x - 14);
    const tipY = head.y + head.h * 0.55;
    if (mobile) {
      pts.push([gutter, tipY - 36], [tipX - 8, tipY]);
    } else if (row) {
      pts.push([rowDrop - 3, tipY - 70], [rowDrop + 4, tipY - 22], [tipX - 10, tipY - 1], [tipX, tipY]);
    } else {
      pts.push([tipX - 70, tipY - 50], [tipX - 26, tipY - 4], [tipX, tipY]);
    }
    const { d: body, segs } = spline(pts);
    const T = `${tipX.toFixed(1)} ${tipY.toFixed(1)}`;
    const d = `${body}M${T}l-11 -8M${T}l-12 6`;
    path.setAttribute('d', d);
    ghost.setAttribute('d', d);
    ghost.setAttribute('transform', 'translate(1.6 1.1)');

    total = path.getTotalLength();
    path.style.strokeDasharray = ghost.style.strokeDasharray = `${total} ${total}`;

    // arrowhead strokes are drawn last; treat them as a short tail in the table
    const raw = sampleSegments(segs, [[tipX - 11, tipY - 8], [tipX - 12, tipY + 6]]);
    const k = total / (raw[raw.length - 1][0] || 1);
    table = [];
    let maxY = -Infinity;
    for (const [l, x, y] of raw) {
      maxY = Math.max(maxY, y);
      table.push([l * k, x, y, maxY]);
    }
    // the length where each loop begins = where that chapter is "reached"
    const lenAtPoint = (idx) => {
      const [px, py] = pts[idx];
      let best = 0;
      let bd = Infinity;
      for (const row of table) {
        const dd = (row[1] - px) ** 2 + (row[2] - py) ** 2;
        if (dd < bd) { bd = dd; best = row[0]; }
      }
      return best;
    };
    reveal = marks.map((m) => lenAtPoint(m));
    keys = null;
    if (row) {
      // pace: the underline starts as it reaches 90% of the screen, all four loops are closed by the
      // time the drawings reach the middle, and the arrow lands as the call-to-action passes 75%
      const vh = window.innerHeight;
      const top = r.top + window.scrollY;
      const s0 = rel(startEl);
      const band = rel(arts[0]);
      const endLoop = lenAtPoint(marks[marks.length - 1] + 16); // the last loop has 17 points
      keys = [
        [top + s0.y - vh * 0.9, 0],
        [top + band.y + band.h / 2 - vh * 0.5, endLoop],
        [top + head.y + head.h - vh * 0.75, total],
      ];
      for (let k = 1; k < keys.length; k++) keys[k][0] = Math.max(keys[k][0], keys[k - 1][0] + 1);
    }
    render();
  }

  function sampleAt(l) {
    let lo = 0;
    let hi = table.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (table[mid][0] <= l) lo = mid; else hi = mid - 1;
    }
    return table[lo];
  }

  function render() {
    const l = Math.min(total, Math.max(0, state.l));
    const off = total - l;
    path.style.strokeDashoffset = off;
    ghost.style.strokeDashoffset = off;
    const p = sampleAt(l);
    if (p) { pen.setAttribute('cx', p[1].toFixed(1)); pen.setAttribute('cy', p[2].toFixed(1)); }
    comp.classList.toggle('is-drawing', l > 8 && l < total - 8);
    chapters.forEach((c, i) => c.classList.toggle('is-drawn', l >= reveal[i] - 4));
  }

  // which length keeps the pen level with the reading line
  function targetLength() {
    if (keys) {
      const y = window.scrollY;
      if (y <= keys[0][0]) return 0;
      for (let k = 1; k < keys.length; k++) {
        if (y <= keys[k][0]) return keys[k - 1][1] + (keys[k][1] - keys[k - 1][1]) * (y - keys[k - 1][0]) / (keys[k][0] - keys[k - 1][0]);
      }
      return total;
    }
    const r = comp.getBoundingClientRect();
    // the pen runs a little ahead of the reader, so each loop is closed by the time its drawing is centred
    const y = window.innerHeight * 0.86 - r.top;
    if (!table.length || y <= table[0][3]) return 0;
    let lo = 0;
    let hi = table.length - 1;
    if (y >= table[hi][3]) return total;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (table[mid][3] <= y) lo = mid; else hi = mid - 1;
    }
    return table[lo][0];
  }

  build();

  if (!animate) {
    state.l = total;
    render();
    new ResizeObserver(() => { build(); state.l = total; render(); }).observe(comp);
    return;
  }

  setL = gsap.quickTo(state, 'l', { duration: 0.6, ease: 'power3.out', onUpdate: render });
  // what's drawn stays drawn: scrolling back up never rubs the line out (kept as a fraction, so a resize keeps it)
  let reached = 0;
  const target = () => {
    const t = targetLength();
    reached = Math.max(reached, total ? t / total : 0);
    return reached * total;
  };
  const update = () => setL(target());
  ScrollTrigger.create({
    trigger: comp,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: update,
    onRefresh: () => { build(); state.l = target(); render(); },
  });
  let raf = 0;
  let size = '';
  new ResizeObserver(([e]) => {
    const now = `${Math.round(e.contentRect.width)}x${Math.round(e.contentRect.height)}`;
    if (now === size) return;
    const first = !size;
    size = now;
    if (first) return;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => { build(); state.l = target(); render(); });
  }).observe(comp);
  state.l = target();
  render();
}
