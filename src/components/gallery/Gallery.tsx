import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { gallery } from '../../data/gallery';
import { Img } from '../ui/Img';
import { Lightbox } from '../ui/Lightbox';
import { Section } from '../ui/Section';

/** Resting places on a wide screen: x and y as a part of the table, then the tilt. */
const scattered = [[-0.37, -0.19, -8], [-0.125, -0.22, 4], [0.13, -0.18, -4], [0.37, -0.22, 7], [-0.27, 0.23, 6], [0.01, 0.22, -6], [0.28, 0.23, 3]];
const tidy = [[-0.375, -0.22, 0], [-0.125, -0.22, 0], [0.125, -0.22, 0], [0.375, -0.22, 0], [-0.27, 0.25, 0], [0, 0.25, 0], [0.27, 0.25, 0]];

const items = gallery.map((p) => ({ image: p.image, caption: p.caption }));
const clamp = (v: number, max: number) => Math.max(-max, Math.min(max, v));

interface Actions { shuffle: () => void; line: () => void; next: () => void; full: () => void }

/**
 * Photo prints on a table. Wide screens: drag them around. Phones: a deck you
 * swipe through. Without JavaScript the prints simply sit in a wrapped row.
 */
export function Gallery() {
  const table = useRef<HTMLUListElement>(null);
  const actions = useRef<Actions>(null);
  const [phone, setPhone] = useState(false);
  const [onTop, setOnTop] = useState(0);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const box = table.current;
    if (!box) return;
    const prints = Array.from(box.querySelectorAll<HTMLButtonElement>('.print'));
    const narrow = window.matchMedia('(max-width: 760px)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const listeners = new AbortController();
    const { signal } = listeners;
    const timers: number[] = [];
    const later = (run: () => void, ms: number) => timers.push(window.setTimeout(run, ms));

    const pos = prints.map(() => ({ x: 0, y: 0, r: 0 }));
    let order = prints.map((_, i) => i);
    let front = 10;
    let dealt = false;
    let width = 0;

    const put = (i: number) => {
      const { style } = prints[i];
      style.setProperty('--x', `${pos[i].x}px`);
      style.setProperty('--y', `${pos[i].y}px`);
      style.setProperty('--r', `${pos[i].r}deg`);
    };
    const resize = () => {
      width = box.clientWidth;
      prints.forEach((el, i) => {
        const ratio = gallery[i].image.width / gallery[i].image.height;
        const w = narrow.matches ? Math.min(width - 70, 350 * ratio) : Math.sqrt(46000 * ratio) * Math.min(1, width / 1160);
        el.style.setProperty('--w', `${w}px`);
      });
    };
    const spread = (places: number[][]) => {
      const W = box.clientWidth;
      const H = box.clientHeight;
      prints.forEach((el, i) => {
        const [x, y, r] = places[i % places.length];
        // Never let a print hang over the edge of the table.
        const mx = Math.max(0, W / 2 - el.offsetWidth / 2 - 24);
        const my = Math.max(0, H / 2 - el.offsetHeight / 2 - 20);
        pos[i] = { x: clamp(x * W, mx), y: clamp(y * H, my), r };
        el.style.transitionDelay = calm ? '' : `${i * 60}ms`;
        put(i);
      });
      later(() => prints.forEach((el) => { el.style.transitionDelay = ''; }), 1200);
    };
    // On a phone the first print in `order` is on top of the deck.
    const stack = () => {
      order.forEach((i, depth) => {
        pos[i] = { x: 0, y: Math.min(depth, 3) * 13 - 12, r: depth ? (depth % 2 ? 4 : -4) * Math.min(depth, 2) : 0 };
        prints[i].style.zIndex = String(20 - depth);
        prints[i].tabIndex = depth ? -1 : 0;
        put(i);
      });
      setOnTop(order[0]);
    };
    const layout = () => {
      setPhone(narrow.matches);
      resize();
      if (narrow.matches) { stack(); return; }
      prints.forEach((el, i) => { el.style.zIndex = String(i + 1); el.tabIndex = 0; });
      if (dealt || calm) spread(scattered);
      else prints.forEach((_, i) => { pos[i] = { x: 0, y: 0, r: (i - 3) * 5 }; put(i); });
    };
    const throwTop = (dir: number) => {
      const i = order[0];
      pos[i] = { x: dir * box.clientWidth, y: pos[i].y, r: dir * 18 };
      put(i);
      later(() => { order = [...order.slice(1), order[0]]; stack(); }, calm ? 0 : 260);
    };

    box.classList.add('is-live');
    layout();

    // Deal the prints out the first time the table is on screen.
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      dealt = true;
      seen.disconnect();
      if (!narrow.matches) spread(scattered);
    }, { threshold: 0.45 });
    seen.observe(box);

    narrow.addEventListener('change', layout, { signal });
    // Only a change of width moves things; phone browsers resize their height while scrolling.
    window.addEventListener('resize', () => {
      if (box.clientWidth === width) return;
      resize();
      if (narrow.matches) stack();
      else if (dealt) spread(scattered);
    }, { signal });

    prints.forEach((el, i) => {
      let grab: { x: number; y: number; ox: number; oy: number; lx: number; ly: number; vx: number; vy: number } | null = null;
      let dragged = false;

      el.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        grab = { x: e.clientX, y: e.clientY, ox: pos[i].x, oy: pos[i].y, lx: e.clientX, ly: e.clientY, vx: 0, vy: 0 };
        dragged = false;
        el.setPointerCapture(e.pointerId);
        el.style.transitionDelay = '';
        el.classList.add('is-held');
        if (!narrow.matches) el.style.zIndex = String(++front);
      }, { signal });

      el.addEventListener('pointermove', (e) => {
        if (!grab) return;
        const dx = e.clientX - grab.x;
        const dy = e.clientY - grab.y;
        if (Math.hypot(dx, dy) > 6) dragged = true;
        grab.vx = e.clientX - grab.lx;
        grab.vy = e.clientY - grab.ly;
        grab.lx = e.clientX;
        grab.ly = e.clientY;
        pos[i] = narrow.matches
          ? { x: dx, y: grab.oy, r: dx * 0.06 }
          : { x: grab.ox + dx, y: grab.oy + dy, r: clamp(grab.vx * 0.9, 14) };
        put(i);
      }, { signal });

      const drop = () => {
        if (!grab) return;
        const from = grab;
        grab = null;
        el.classList.remove('is-held');
        if (narrow.matches) {
          const dx = pos[i].x - from.ox;
          if (dragged && (Math.abs(dx) > 70 || Math.abs(from.vx) > 8)) throwTop(Math.sign(dx) || 1);
          else stack();
          return;
        }
        if (!dragged) { pos[i] = { ...pos[i], r: scattered[i % scattered.length][2] }; put(i); return; }
        // Let it slide on a little, but keep it on the table.
        const mx = box.clientWidth / 2 - el.offsetWidth * 0.35;
        const my = box.clientHeight / 2 - el.offsetHeight * 0.35;
        pos[i] = { x: clamp(pos[i].x + from.vx * 7, mx), y: clamp(pos[i].y + from.vy * 7, my), r: scattered[i % scattered.length][2] };
        put(i);
      };
      el.addEventListener('pointerup', drop, { signal });
      el.addEventListener('pointercancel', drop, { signal });
      // A tap or Enter opens the photo; the click at the end of a drag does not.
      el.addEventListener('click', (e) => { if (e.detail === 0 || !dragged) setOpen(i); }, { signal });
    });

    actions.current = {
      shuffle: () => {
        const places = [...scattered].sort(() => Math.random() - 0.5);
        spread(places.map(([x, y]) => [x + (Math.random() - 0.5) * 0.05, y + (Math.random() - 0.5) * 0.05, (Math.random() - 0.5) * 26]));
      },
      line: () => spread(tidy),
      next: () => throwTop(-1),
      full: () => setOpen(order[0]),
    };

    return () => {
      listeners.abort();
      seen.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <Section id="gallery" title="Gallery" lead="Moments from awards, events and the teams I worked with." tone="raised">
      <ul className="ptable" ref={table} aria-label="Photos">
        {gallery.map((p) => (
          <li key={p.caption}>
            <button type="button" className="print" style={{ '--ar': p.image.width / p.image.height } as CSSProperties} aria-label={`View photo: ${p.caption}`}>
              <Img image={p.image} alt="" sizes="(max-width: 760px) 80vw, 320px" />
              <span className="print__caption"><small>{p.tag}</small>{p.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="ptools">
        <p className="ptools__hint" aria-live="polite">
          {phone ? `Swipe the photo · ${onTop + 1} of ${gallery.length}` : 'Drag the photos around. Click one to see it full size.'}
        </p>
        {phone ? (
          <>
            <button type="button" className="ptool" onClick={() => actions.current?.full()}>View full</button>
            <button type="button" className="ptool ptool--go" onClick={() => actions.current?.next()}>Next photo</button>
          </>
        ) : (
          <>
            <button type="button" className="ptool" onClick={() => actions.current?.line()}>Line them up</button>
            <button type="button" className="ptool ptool--go" onClick={() => actions.current?.shuffle()}>Shuffle</button>
          </>
        )}
      </div>
      <Lightbox items={items} index={open} onIndex={setOpen} />
    </Section>
  );
}
