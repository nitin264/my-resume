import { createElement } from 'react';
import { useInView } from '../lib/useInView';

// Fades its children up the first time they scroll into view.
export default function Reveal({ as = 'div', className = '', children, ...rest }) {
  const [ref, inView] = useInView({ threshold: 0.12 });
  return createElement(
    as,
    { ref, className: `fade ${inView ? 'is-in' : ''} ${className}`, ...rest },
    children,
  );
}
