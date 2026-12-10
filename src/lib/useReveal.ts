import { useEffect, useRef } from 'react';

/**
 * Elements marked `data-rise` inside the returned ref wait below the screen,
 * then get `data-reveal="in"` as they are scrolled to. Without JavaScript or
 * with reduced motion they are simply visible.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        (e.target as HTMLElement).dataset.reveal = 'in';
        io.unobserve(e.target);
      }
    }, { threshold: 0.15 });
    for (const el of Array.from(ref.current.querySelectorAll<HTMLElement>('[data-rise]'))) {
      if (el.dataset.reveal === 'in' || el.getBoundingClientRect().top < window.innerHeight) continue;
      el.dataset.reveal = 'wait';
      io.observe(el);
    }
    return () => io.disconnect();
  }, []);
  return ref;
}
