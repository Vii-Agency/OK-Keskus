import { m } from 'framer-motion';
import { fadeUp, viewport } from '../animations/variants.js';

/** Sujuv ilmumine kerimisel. */
export default function Reveal({ as = 'div', i = 0, className = '', children, ...rest }) {
  const M = m[as] || m.div;
  return (
    <M variants={fadeUp} custom={i} initial="hidden" whileInView="show" viewport={viewport} className={className} {...rest}>
      {children}
    </M>
  );
}
