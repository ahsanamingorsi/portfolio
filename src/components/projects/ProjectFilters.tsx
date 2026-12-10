import { useEffect, useRef, useState, type CSSProperties } from 'react';

interface Props<T extends string> {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  counts: Partial<Record<T, number>>;
}

/** Slanted category buttons with one blue slab that slides to the chosen one. */
export function ProjectFilters<T extends string>({ options, value, onChange, counts }: Props<T>) {
  const box = useRef<HTMLDivElement>(null);
  const [slab, setSlab] = useState<CSSProperties>();

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const place = () => {
      const on = el.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (on) setSlab({ left: on.offsetLeft + 2, top: on.offsetTop + 4, width: on.offsetWidth - 4, height: on.offsetHeight - 8 });
    };
    // Fires once straight away, and again when fonts or the window change the widths.
    const observer = new ResizeObserver(place);
    observer.observe(el);
    for (const child of Array.from(el.children)) observer.observe(child);
    place();
    return () => observer.disconnect();
  }, [value]);

  return (
    <div className={`pfilters ${slab ? 'has-slab' : ''}`} ref={box} role="group" aria-label="Project category">
      {options.map((o) => (
        <button key={o} type="button" className="pfilter" aria-pressed={value === o} onClick={() => onChange(o)}>
          {o}
          <span className="pfilter__count">{counts[o]}</span>
        </button>
      ))}
      {slab && <span className="pfilters__slab" style={slab} aria-hidden="true" />}
    </div>
  );
}
