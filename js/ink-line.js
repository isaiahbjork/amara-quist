// Scroll-drawn ink figures (About: "the line", Coaching: "the shape of a month").
// Same idea as the home page's chapter line: the pen follows the reader. It starts as the figure
// comes into view, finishes by the time the figure's centre reaches the centre of the screen,
// and never un-draws when you scroll back up. Each note appears as the pen reaches it.
// Reduced motion: the figure is shown finished (CSS default), and this never runs.
// Webflow port: page custom code; each figure is an Embed with data-ink-line on its wrapper.

export function initInkLines() {
  // only figures that are rendered at this width (phones get a compact list instead of the wide drawing)
  const figs = [...document.querySelectorAll('[data-ink-line]')].filter((f) => f.getClientRects().length);
  if (!figs.length) return;
  const items = figs.map((fig) => {
    const path = fig.querySelector('[data-ink-path]');
    const pen = fig.querySelector('[data-ink-pen]');
    const head = fig.querySelector('[data-ink-head]');
    const len = path.getTotalLength();
    const N = 240;
    const pts = Array.from({ length: N + 1 }, (_, i) => path.getPointAtLength((len * i) / N));
    // each note shows when the pen passes the point of the path nearest its anchor
    const notes = [...fig.querySelectorAll('[data-near]')].map((el) => {
      const [x, y] = el.dataset.near.split(',').map(Number);
      let best = 0, bd = Infinity;
      pts.forEach((p, i) => { const d = (p.x - x) ** 2 + (p.y - y) ** 2; if (d < bd) { bd = d; best = i; } });
      return { el, at: best / N };
    });
    fig.classList.add('is-live');
    return { fig, path, pen, head, pts, N, notes, p: -1 };
  });

  let raf = 0;
  const update = () => {
    raf = 0;
    const vh = innerHeight;
    for (const it of items) {
      if (!it.fig.offsetParent) continue; // the desktop or the phone variant is display:none
      const r = it.fig.getBoundingClientRect();
      // done when the figure's middle reaches the middle of the screen; what's drawn stays drawn
      const p = Math.max(it.p, Math.min(1, Math.max(0, (vh * 0.92 - r.top) / (vh * 0.42 + r.height * 0.5))));
      if (Math.abs(p - it.p) < 0.0005) continue;
      it.p = p;
      it.path.style.strokeDashoffset = String(1 - p);
      const q = it.pts[Math.round(p * it.N)];
      if (it.pen) {
        it.pen.setAttribute('cx', q.x.toFixed(1));
        it.pen.setAttribute('cy', q.y.toFixed(1));
        it.pen.classList.toggle('is-on', p > 0.002 && p < 0.995);
      }
      it.head?.classList.toggle('is-on', p > 0.985);
      for (const n of it.notes) n.el.classList.toggle('is-on', p >= n.at);
    }
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  update();
}
