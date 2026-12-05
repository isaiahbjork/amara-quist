// Page scroll lock for the menu and dialogs. Works on iOS (body position:fixed at -scrollY, since
// overflow:hidden alone doesn't stop iOS Safari) and puts the reader back where they were on close.
// The sticky nav is pinned with position:fixed while locked, so it doesn't scroll away with the body.
let depth = 0;
let y = 0;
export function lockScroll() {
  if (depth++) return;
  y = window.scrollY;
  const html = document.documentElement;
  html.style.setProperty('--lock-y', `${-y}px`);
  html.classList.add('is-locked');
  window.__aqLenis?.stop();
}
export function unlockScroll() {
  if (!depth || --depth) return;
  const html = document.documentElement;
  html.classList.remove('is-locked');
  html.style.removeProperty('--lock-y');
  window.scrollTo({ top: y, behavior: 'instant' });
  const lenis = window.__aqLenis;
  if (lenis) { lenis.scrollTo(y, { immediate: true, force: true }); lenis.start(); }
}
