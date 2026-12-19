import { createElement } from 'react';

// A card whose background lights up under the pointer.
function onMove(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - r.left}px`);
  el.style.setProperty('--my', `${e.clientY - r.top}px`);
}

export default function Spotlight({ as = 'div', className = '', children, ...rest }) {
  return createElement(as, { onPointerMove: onMove, className: `spot ${className}`, ...rest }, children);
}
