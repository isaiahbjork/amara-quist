// Book-a-call card: week view -> pick a slot -> modal form -> confirmation.
// Static build. In the Webflow build this block is replaced by a Cal.com inline embed
// (see WEBFLOW_PORT.md); the markup and styles stay the same.

const WEEKS = [
  {
    label: 'Dec 7 – 11, 2026',
    days: [
      { d: '2026-12-07', slots: ['9:00 AM*', '10:30 AM', '1:00 PM', '4:30 PM*'] },
      { d: '2026-12-08', slots: ['8:30 AM', '10:30 AM', '12:00 PM*', '3:00 PM'] },
      { d: '2026-12-09', note: 'Cohort day' },
      { d: '2026-12-10', slots: ['9:30 AM', '11:00 AM*', '2:00 PM', '4:00 PM'] },
      { d: '2026-12-11', slots: ['9:00 AM', '11:30 AM', '1:30 PM*'] },
    ],
  },
  {
    label: 'Dec 14 – 18, 2026',
    days: [
      { d: '2026-12-14', slots: ['9:00 AM', '10:30 AM', '2:00 PM', '4:30 PM'] },
      { d: '2026-12-15', slots: ['8:30 AM*', '11:00 AM', '3:00 PM'] },
      { d: '2026-12-16', note: 'Cohort day' },
      { d: '2026-12-17', slots: ['9:30 AM', '1:00 PM', '3:30 PM*'] },
      { d: '2026-12-18', slots: ['10:00 AM', '12:30 PM'] },
    ],
  },
  {
    label: 'Dec 21 – 25, 2026',
    days: [
      { d: '2026-12-21', slots: ['10:00 AM', '1:00 PM'] },
      { d: '2026-12-22', slots: ['9:30 AM'] },
      { d: '2026-12-23', slots: ['11:00 AM*'] },
      { d: '2026-12-24', note: 'Closed' },
      { d: '2026-12-25', note: 'Closed' },
    ],
  },
];

const fmt = (iso, opts) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', opts);

// ---- time zones: Amara keeps her calendar in Eastern; visitors see their own clock first ----
const ET = 'America/New_York';
const TZ = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ET; } catch { return ET; } })();
const to24 = (t) => { const [, h, mi, ap] = t.match(/(\d+):(\d+) (AM|PM)/); return [(+h % 12) + (ap === 'PM' ? 12 : 0), +mi]; };
const parts = (ms, tz, o) => Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, ...o }).formatToParts(ms).map((x) => [x.type, x.value]));
// minutes east of UTC for a zone at a moment (e.g. -300 for New York in December)
const offset = (ms, tz) => {
  const p = parts(ms, tz, { hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' });
  return (Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute) - ms) / 60000;
};
// "2026-12-08" + "10:30 AM" (Eastern wall clock) -> the instant
const instant = (iso, t) => {
  const [y, m, d] = iso.split('-').map(Number);
  const [H, M] = to24(t);
  const guess = Date.UTC(y, m - 1, d, H, M);
  return guess - offset(guess - offset(guess, ET) * 60000, ET) * 60000;
};
const clock = (ms, tz) => new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit' }).format(ms).replace(/\u202f/g, ' ');
const dayOf = (ms, tz) => { const p = parts(ms, tz, { year: 'numeric', month: '2-digit', day: '2-digit' }); return `${p.year}-${p.month}-${p.day}`; };
const zoneShort = (ms, tz) => parts(ms, tz, { timeZoneName: 'short' }).timeZoneName || '';
const city = TZ.includes('/') ? TZ.split('/').pop().replace(/_/g, ' ') : TZ;
const plusMinutes = (t, m) => {
  let [H, M] = to24(t);
  M += m; H += Math.floor(M / 60); M %= 60;
  const ap2 = H >= 12 ? 'PM' : 'AM';
  const h12 = ((H + 11) % 12) + 1;
  return `${h12}:${String(M).padStart(2, '0')} ${ap2}`;
};
// the same wall clock as Eastern on every listed day? Then there is nothing to convert.
const SAME = WEEKS.every((w) => w.days.every((d) => (d.slots || []).every((raw) => {
  const ms = instant(d.d, raw.replace('*', ''));
  return offset(ms, TZ) === offset(ms, ET);
})));

const RING = '<svg class="booking_ring" viewBox="0 0 120 50" aria-hidden="true" preserveAspectRatio="none"><path data-draw-now pathLength="1" d="M70 5C36 3 7 10 5 25c-2 15 26 21 57 20 32-1 54-8 53-21C114 11 90 4 58 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>';

export function initBooking(root = document) {
  const card = root.querySelector('[data-booking]');
  if (!card) return;
  const grid = card.querySelector('[data-week-grid]');
  const label = card.querySelector('[data-week-label]');
  const prev = card.querySelector('[data-week-prev]');
  const next = card.querySelector('[data-week-next]');
  const cont = card.querySelector('[data-booking-continue]');
  const contLabel = card.querySelector('[data-continue-label]');
  const modal = document.querySelector('[data-booking-modal]');
  const form = modal.querySelector('[data-booking-form]');
  const err = form.querySelector('[data-form-error]');
  const stepForm = modal.querySelector('[data-step="form"]');
  const stepDone = modal.querySelector('[data-step="done"]');
  const booked = new Set();
  const motion = document.documentElement.classList.contains('w-mod-motion');
  const tzLine = card.querySelector('[data-tz-line]');
  let week = 0;
  let pick = null; // {d, t}
  let opening = 0;
  let inET = SAME; // which clock the grid shows; the visitor's own unless they switch

  // one slot, as the grid shows it: the visitor's clock (or Eastern), plus a day marker when it crosses midnight
  const view = (d, t) => {
    const ms = instant(d, t);
    const tz = inET ? ET : TZ;
    const shift = Math.round((Date.parse(dayOf(ms, tz)) - Date.parse(d)) / 864e5);
    return { ms, local: clock(ms, tz), shift };
  };
  const longDay = (ms, tz) => new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'long', month: 'long', day: 'numeric' }).format(ms);
  const shortDay = (ms, tz) => new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'short', month: 'short', day: 'numeric' }).format(ms);
  const zoneName = (ms) => (SAME ? 'ET' : `${city} time${zoneShort(ms, TZ) ? ` (${zoneShort(ms, TZ)})` : ''}`);

  function paintTz() {
    if (!tzLine) return;
    const ms = Date.now();
    const lead = SAME ? 'Eastern time (New York), same as yours'
      : inET ? 'Eastern time (New York), where Amara is'
      : `Your time: ${city}${zoneShort(ms, TZ) ? ` (${zoneShort(ms, TZ)})` : ''}`;
    tzLine.innerHTML = `<span>${lead}</span>${SAME ? '' : `<button type="button" class="booking_tz-switch" data-tz-switch>${inET ? 'Show my time' : 'Show Eastern'}</button>`}<span class="booking_tz-count"><span data-slot-count>0</span> open this week</span>`;
    grid.setAttribute('aria-label', `Available times, ${SAME || inET ? 'Eastern Time' : `your time zone (${city})`}`);
    tzLine.querySelector('[data-tz-switch]')?.addEventListener('click', () => {
      inET = !inET;
      paintTz();
      render();
      tzLine.querySelector('[data-tz-switch]')?.focus();
    });
  }

  function render(dir = 0) {
    const w = WEEKS[week];
    label.textContent = w.label;
    prev.disabled = week === 0;
    next.disabled = week === WEEKS.length - 1;
    let open = 0;
    const count = card.querySelector('[data-slot-count]');
    grid.innerHTML = '';
    for (const day of w.days) {
      const col = document.createElement('div');
      col.className = 'booking_day';
      const long = fmt(day.d, { weekday: 'long', month: 'long', day: 'numeric' });
      col.innerHTML = `<p class="booking_day-head"><span class="booking_day-name">${fmt(day.d, { weekday: 'short' })}</span><span class="booking_day-date">${fmt(day.d, { day: 'numeric' })}</span><span class="sr-only">${long}</span></p>`;
      if (day.note) {
        col.insertAdjacentHTML('beforeend', `<p class="booking_empty">${day.note}</p>`);
      }
      for (const raw of day.slots || []) {
        const t = raw.replace('*', '');
        const taken = raw.endsWith('*') || booked.has(`${day.d} ${t}`);
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'booking_slot';
        const v = view(day.d, t);
        const [hm, ap] = v.local.split(' ');
        const isMine = booked.has(`${day.d} ${t}`);
        const tz = inET ? ET : TZ;
        const when = v.shift ? `, ${longDay(v.ms, tz)}` : `, ${long}`;
        const alt = SAME || inET ? ' Eastern' : `, ${t} Eastern`;
        // visible text leads the accessible name (WCAG 2.5.3 label-in-name)
        b.innerHTML = `${hm.replace(':00', '')}<span class="booking_ap">${ap.toLowerCase()}</span>${v.shift ? `<span class="booking_shift" aria-hidden="true">${v.shift > 0 ? '+1' : '−1'}</span>` : ''}<span class="sr-only">${when}${alt}${taken ? (isMine ? ', booked by you' : ', taken') : ''}</span>`;
        if (v.shift) b.title = `${longDay(v.ms, tz)}, ${v.local}`;
        if (taken) {
          b.classList.add('is-taken');
          b.disabled = true;
        } else {
          open++;
          const on = pick && pick.d === day.d && pick.t === t;
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
          b.insertAdjacentHTML('beforeend', RING);
          if (on) b.classList.add('is-drawn-now');
          b.addEventListener('click', () => choose(day.d, t, b));
        }
        col.appendChild(b);
      }
      grid.appendChild(col);
    }
    count.textContent = open;
    if (dir) {
      grid.style.setProperty('--from', `${dir * 18}px`);
      grid.classList.remove('is-switching');
      void grid.offsetWidth;
      grid.classList.add('is-switching');
    }
  }

  function choose(d, t, btn) {
    pick = { d, t };
    grid.querySelectorAll('.booking_slot[aria-pressed]').forEach((s) => {
      s.setAttribute('aria-pressed', 'false');
      s.classList.remove('is-drawn-now');
    });
    btn.setAttribute('aria-pressed', 'true');
    btn.classList.remove('is-pop');
    void btn.offsetWidth;
    btn.classList.add('is-pop');
    requestAnimationFrame(() => btn.classList.add('is-drawn-now'));
    const v = view(d, t);
    contLabel.textContent = `Continue with ${shortDay(v.ms, inET ? ET : TZ)} · ${v.local}`;
    // a time is a single choice, so it moves on by itself: the ring closes, then the form opens
    clearTimeout(opening);
    opening = setTimeout(openForm, motion ? 520 : 0);
  }

  function openForm() {
    if (!pick || modal.open) return;
    const ms = instant(pick.d, pick.t);
    modal.querySelector('[data-modal-when]').textContent = SAME
      ? `${shortDay(ms, ET)} · ${pick.t} ET`
      : `${shortDay(ms, TZ)} · ${clock(ms, TZ)}`;
    const alt = modal.querySelector('[data-modal-alt]');
    alt.hidden = SAME;
    alt.textContent = SAME ? '' : `${zoneName(ms)}. That’s ${pick.t} ET for me in Philadelphia${dayOf(ms, TZ) !== pick.d ? `, ${fmt(pick.d, { weekday: 'long' })}` : ''}.`;
    stepForm.hidden = false;
    stepDone.hidden = true;
    stepDone.classList.remove('is-drawn-now');
    err.textContent = '';
    modal.showModal();
    form.querySelector('input').focus();
  }

  prev.addEventListener('click', () => { clearTimeout(opening); if (week > 0) { week--; render(-1); } });
  next.addEventListener('click', () => { clearTimeout(opening); if (week < WEEKS.length - 1) { week++; render(1); } });

  // closed the form without confirming? The time stays circled and this link reopens it.
  cont.addEventListener('click', openForm);
  // after a booking the grid is redrawn, so the slot that had focus is gone: put focus back on the card
  modal.addEventListener('close', () => {
    cont.hidden = !pick;
    const a = document.activeElement;
    if (a && a !== document.body && a.isConnected && a.offsetParent) return;
    (pick ? cont : next.disabled ? prev : next).focus({ preventScroll: true });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    form.name.setAttribute('aria-invalid', name ? 'false' : 'true');
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    form.email.setAttribute('aria-invalid', okEmail ? 'false' : 'true');
    if (!name || !okEmail) {
      err.textContent = !name ? 'Add your first name so I know who I’m meeting.' : 'That email doesn’t look right. Check for a typo?';
      (!name ? form.name : form.email).focus();
      return;
    }
    booked.add(`${pick.d} ${pick.t}`);
    modal.querySelector('[data-done-name]').textContent = name.split(' ')[0];
    const ms = instant(pick.d, pick.t);
    const etSpan = `${pick.t.replace(/ (AM|PM)/, '')}–${plusMinutes(pick.t, 20)} ET`;
    const doneAlt = modal.querySelector('[data-done-alt]');
    if (SAME) {
      modal.querySelector('[data-done-when]').textContent = `${longDay(ms, ET)} · ${etSpan}`;
      doneAlt.hidden = true;
    } else {
      const end = ms + 20 * 60000;
      const a = clock(ms, TZ), z = clock(end, TZ);
      const span = a.slice(-2) === z.slice(-2) ? `${a.slice(0, -3)}–${z}` : `${a}–${z}`;
      modal.querySelector('[data-done-when]').textContent = `${longDay(ms, TZ)} · ${span}, ${zoneName(ms)}`;
      doneAlt.hidden = false;
      doneAlt.textContent = `${fmt(pick.d, { weekday: 'long', month: 'long', day: 'numeric' })} · ${etSpan} for me`;
    }
    stepForm.hidden = true;
    stepDone.hidden = false;
    requestAnimationFrame(() => stepDone.classList.add('is-drawn-now'));
    stepDone.querySelector('[data-done-title]').focus();
    pick = null;
    cont.hidden = true;
    render();
    form.reset();
  });

  paintTz();
  render();
}

export function initDialogs() {
  document.querySelectorAll('dialog').forEach((dlg) => {
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg || e.target.closest('[data-modal-close]')) dlg.close();
    });
  });
  const vOpen = document.querySelector('[data-video-open]');
  const vModal = document.querySelector('[data-video-modal]');
  if (vOpen && vModal) vOpen.addEventListener('click', () => vModal.showModal());
}
