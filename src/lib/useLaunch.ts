import { useEffect, useState } from 'react';

/**
 * Milliseconds left until a launch time, updated every second.
 * `left` is null on the server and for the first render, so the pre-rendered page matches.
 */
export function useLaunch(at?: string) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    if (!at) return;
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [at]);
  const left = at && now !== null ? Math.max(0, Date.parse(at) - now) : null;
  return { left, launched: left === 0 };
}
