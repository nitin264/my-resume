// The policy lifecycle drawn as a path, the hero's signature visual.
const STAGES = ['Quote', 'Rate', 'Underwrite', 'Bind', 'Issue', 'Endorse', 'Renew'];

const W = 1000;
const H = 120;
const PAD = 40;
const points = STAGES.map((label, i) => {
  const x = PAD + (i * (W - PAD * 2)) / (STAGES.length - 1);
  const y = i % 2 === 0 ? 58 : 38;
  return { label, x, y };
});

// Smooth curve through every stage
const d = points.reduce((acc, p, i) => {
  if (i === 0) return `M ${p.x} ${p.y}`;
  const prev = points[i - 1];
  const mid = (prev.x + p.x) / 2;
  return `${acc} C ${mid} ${prev.y}, ${mid} ${p.y}, ${p.x} ${p.y}`;
}, '');

export default function PolicyFlow() {
  return (
    <figure className="flow" aria-label="Policy lifecycle: quote, rate, underwrite, bind, issue, endorse, renew">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="flow-stroke" x1="0" x2="1">
            <stop offset="0" stopColor="#62c4a9" stopOpacity="0.15" />
            <stop offset="0.5" stopColor="#62c4a9" />
            <stop offset="1" stopColor="#f2c46d" />
          </linearGradient>
          <radialGradient id="flow-glow">
            <stop offset="0" stopColor="#f2c46d" stopOpacity="1" />
            <stop offset="1" stopColor="#f2c46d" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d={d} className="flow__track" />
        <path d={d} className="flow__line" stroke="url(#flow-stroke)" pathLength="1" />
        {points.map((p, i) => (
          <g key={p.label} className="flow__node" style={{ '--i': i }}>
            <circle cx={p.x} cy={p.y} r="6" />
            <text x={p.x} y={p.y + (i % 2 === 0 ? 30 : -18)} textAnchor="middle">{p.label}</text>
          </g>
        ))}
        <g className="flow__pulse">
          <circle r="14" fill="url(#flow-glow)" />
          <circle r="4" fill="#f2c46d" />
          <animateMotion dur="7s" repeatCount="indefinite" path={d} begin="1.8s" />
        </g>
      </svg>
      <figcaption>The policy lifecycle my day-to-day work supports</figcaption>
    </figure>
  );
}
