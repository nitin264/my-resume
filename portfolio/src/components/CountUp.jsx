import { useEffect, useState } from 'react';
import { prefersReducedMotion, useInView } from '../lib/useInView';

// Counts a figure like "20%" or "15+" up from zero once it is visible.
export default function CountUp({ value }) {
  const match = /^(\d+)(.*)$/.exec(value);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : '';
  const [ref, inView] = useInView({ threshold: 0.5 });
  const [n, setN] = useState(match ? 0 : value);

  useEffect(() => {
    if (!match || !inView) return undefined;
    if (prefersReducedMotion()) {
      setN(target);
      return undefined;
    }
    let raf;
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - start) / 1100);
      setN(Math.round(target * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <span ref={ref} aria-label={value}>
      {match ? `${n}${suffix}` : value}
    </span>
  );
}
