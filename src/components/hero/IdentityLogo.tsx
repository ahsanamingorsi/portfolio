import { useEffect, useRef, useState } from 'react';
import { personal } from '../../data/personal';
import mark from '../../data/logo-mark.json';

type RoleId = (typeof personal.identity.roles)[number]['id'];

const { hint, roles } = personal.identity;
const order: (RoleId | '')[] = ['', ...roles.map((r) => r.id)];

/* The AAG mark cut into three parts, each with the leader line that names it. */
const shapes: Record<RoleId, { path: string; line: string; dot: [number, number]; text: [number, number] }> = {
  dev: {
    path: 'M292 0L0 442.4L165 388.7L154 344.6L293 147L322 183.5L422.7 183.4Z',
    line: '-22,100 226,100', dot: [226, 100], text: [-140, 106],
  },
  founder: {
    path: 'M154 344.6L165 388.7L278 343L199.8 455.4L282 454.7L426.8 251.4L450.7 221.4L383 220.3L364 223.1Z',
    line: '-40,510 190,510 232,446', dot: [232, 446], text: [-140, 516],
  },
  student: {
    path: 'M469 251.1L329 455.5L413 456.2L426 452.7L433.3 445.4L509.3 338.4L513.7 327.4L512.4 315.4Z',
    line: '600,214 480,350', dot: [480, 350], text: [560, 196],
  },
};

/**
 * The logo as an identity card: pick a part to read about that side of me.
 * It steps through the parts on its own until the visitor picks one.
 */
export function IdentityLogo({ paused }: { paused: boolean }) {
  const [on, setOn] = useState<RoleId | ''>('');
  const [picked, setPicked] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (picked || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      if (document.hidden || box.current?.matches(':hover')) return;
      setOn((current) => order[(order.indexOf(current) + 1) % order.length]);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [picked, paused]);

  const pick = (id: RoleId) => {
    setPicked(true);
    setOn((current) => (current === id ? '' : id));
  };

  return (
    <div className="identity" ref={box} data-on={on || undefined}>
      {/* Pointer shortcut only: the buttons below do the same for keyboard and screen readers. */}
      <svg className="identity__svg" viewBox="-150 -40 830 580" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="identity-sheen" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <clipPath id="identity-shape"><path d={mark.path} /></clipPath>
        </defs>
        <g className="identity__float">
          {roles.map(({ id, label }) => {
            const { path, line, dot, text } = shapes[id];
            return (
              <g key={id} className="identity__piece" data-p={id}>
                <g className="identity__enter">
                  <g className="identity__part" onClick={() => pick(id)}><path d={path} /></g>
                </g>
                <g className="identity__label" onClick={() => pick(id)}>
                  <polyline pathLength={1} points={line} />
                  <circle cx={dot[0]} cy={dot[1]} r="6" />
                  <text x={text[0]} y={text[1]}>{label}</text>
                </g>
              </g>
            );
          })}
          <g className="identity__sheen" clipPath="url(#identity-shape)">
            <g transform="skewX(-33)"><rect width="150" height="470" fill="url(#identity-sheen)" /></g>
          </g>
        </g>
      </svg>

      <div className="identity__picks" role="group" aria-label="Who I am">
        {roles.map(({ id, label }) => (
          <button key={id} type="button" className="identity__pick" aria-pressed={on === id} onClick={() => pick(id)}>
            {label}
          </button>
        ))}
      </div>

      <div className="identity__info" aria-live={picked ? 'polite' : 'off'}>
        <p className={on === '' ? 'is-on' : ''}>{hint}</p>
        {roles.map(({ id, text }) => <p key={id} className={on === id ? 'is-on' : ''}>{text}</p>)}
      </div>
    </div>
  );
}
