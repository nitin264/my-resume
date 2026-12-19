import { useMemo } from 'react';
import { useInView } from '../../lib/useInView';

// An illustrative price chart in the style of the stock app: price line,
// a 20-day moving average and volume bars. The data is generated, not real.
function series(n, seed) {
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const out = [];
  let v = 100;
  for (let i = 0; i < n; i += 1) {
    v += (rand() - 0.46) * 4.2;
    out.push(v);
  }
  return { prices: out, volumes: out.map(() => 0.25 + rand() * 0.75) };
}

const W = 560;
const H = 220;
const CHART_H = 160;

export default function MarketChart() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const { price, sma, area, bars } = useMemo(() => {
    const { prices, volumes } = series(90, 17);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    const x = (i) => (i / (prices.length - 1)) * W;
    const y = (v) => 14 + (1 - (v - min) / (max - min)) * (CHART_H - 28);
    const line = prices.map((v, i) => `${i ? 'L' : 'M'} ${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
    const avg = prices
      .map((_, i) => {
        const from = Math.max(0, i - 19);
        const win = prices.slice(from, i + 1);
        return win.reduce((a, b) => a + b, 0) / win.length;
      })
      .map((v, i) => `${i ? 'L' : 'M'} ${x(i).toFixed(1)} ${y(v).toFixed(1)}`)
      .join(' ');
    return {
      price: line,
      sma: avg,
      area: `${line} L ${W} ${CHART_H} L 0 ${CHART_H} Z`,
      bars: volumes.map((v, i) => ({ x: x(i) - 2, h: v * 44 })),
    };
  }, []);

  return (
    <div ref={ref} className={`window ${inView ? 'is-in' : ''}`} aria-hidden="true">
      <div className="window__bar">
        <span className="window__dots"><i /><i /><i /></span>
        <span className="window__tabs">
          <b>INFY.NS</b>
          <span>AAPL</span>
          <span>Compare</span>
        </span>
        <span className="window__range">6M</span>
      </div>
      <svg className="chart" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--accent)" stopOpacity="0.28" />
            <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => (
          <line key={g} x1="0" x2={W} y1={g * CHART_H} y2={g * CHART_H} className="chart__grid" />
        ))}
        <path d={area} fill="url(#chart-fill)" className="chart__area" />
        <path d={sma} className="chart__sma" pathLength="1" />
        <path d={price} className="chart__price" pathLength="1" />
        {bars.map((b, i) => (
          <rect key={i} x={b.x} width="4" y={H - b.h} height={b.h} rx="1" className="chart__vol" />
        ))}
      </svg>
      <div className="window__legend">
        <span><i className="swatch swatch--price" />Price</span>
        <span><i className="swatch swatch--sma" />SMA 20</span>
        <span>RSI 58.4</span>
      </div>
    </div>
  );
}
