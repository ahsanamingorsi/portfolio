/**
 * Runs `change` and reveals the new colours with a sweep at the logo's angle.
 * Browsers without view transitions, and reduced motion, just switch.
 */
export function themeSweep(change: () => void) {
  if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    change();
    return;
  }
  const w = window.innerWidth;
  const h = window.innerHeight;
  const lean = Math.round(h * 0.66); // horizontal run of a 33.4° edge
  document.startViewTransition(change).ready.then(() => {
    document.documentElement.animate(
      {
        clipPath: [
          `polygon(${-lean}px 0, 0px 0, ${-lean}px ${h}px, ${-2 * lean}px ${h}px)`,
          `polygon(${-lean}px 0, ${w + lean}px 0, ${w}px ${h}px, ${-2 * lean}px ${h}px)`,
        ],
      },
      { duration: 750, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
    );
  }).catch(() => { /* the browser skipped the animation; the theme has still changed */ });
}
