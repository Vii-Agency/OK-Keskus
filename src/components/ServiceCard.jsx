import { useId, useRef } from 'react';
import { m, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Icon from './Icon.jsx';
import { fadeUp } from '../animations/variants.js';

/** Tehniline raam ikooni ümber: ringid, sihik ja ruudustik. */
function IconPlate({ icon }) {
  const gid = `sc-grid-${useId().replace(/:/g, '')}`;
  return (
    <div className="relative h-24 w-24">
      <svg viewBox="0 0 96 96" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <pattern id={gid} width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M8 0H0V8" fill="none" stroke="#2FA86F" strokeOpacity=".12" strokeWidth=".8" />
          </pattern>
        </defs>
        <rect x="1" y="1" width="94" height="94" rx="22" fill={`url(#${gid})`} />
        <rect x="1" y="1" width="94" height="94" rx="22" fill="none" stroke="#0B1830" strokeOpacity=".08" />
        <g className="origin-center transition-transform duration-[1200ms] ease-out group-hover:rotate-90" style={{ transformBox: 'fill-box' }}>
          <circle cx="48" cy="48" r="30" fill="none" stroke="#2FA86F" strokeOpacity=".35" strokeDasharray="2 5" />
        </g>
        <circle
          cx="48"
          cy="48"
          r="38"
          fill="none"
          stroke="#2FA86F"
          strokeOpacity=".0"
          className="transition-all duration-700 group-hover:[stroke-opacity:.25]"
        />
        <path d="M48 4v10M48 82v10M4 48h10M82 48h10" stroke="#2FA86F" strokeOpacity=".45" strokeWidth="1.2" />
      </svg>
      <div className="absolute inset-[22px] flex items-center justify-center rounded-2xl bg-white text-brand shadow-[0_6px_20px_-6px_rgba(47,168,111,0.45)] ring-1 ring-brand/15 transition-all duration-500 group-hover:bg-brand group-hover:text-white group-hover:shadow-glow">
        <Icon name={icon} size={26} strokeWidth={1.8} />
      </div>
    </div>
  );
}

export default function ServiceCard({ service, index, onOpen, tilt }) {
  const ref = useRef(null);
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const rx = useSpring(0, { stiffness: 200, damping: 22 });
  const ry = useSpring(0, { stiffness: 200, damping: 22 });
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mx}% ${my}%, rgba(47,168,111,0.10), transparent 55%)`;

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * 100;
    const py = ((e.clientY - r.top) / r.height) * 100;
    mx.set(px);
    my.set(py);
    if (tilt) {
      ry.set((px - 50) / 12);
      rx.set(-(py - 50) / 14);
    }
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <m.li variants={fadeUp} custom={index % 3} style={{ perspective: 1000 }} className="list-none">
      <m.article
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry }}
        className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-navy/[0.07] bg-white p-7 shadow-card transition-[box-shadow,border-color] duration-500 hover:border-brand/25 hover:shadow-lift sm:p-8"
      >
        <m.div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: spotlight }} aria-hidden="true" />
        <div className="pointer-events-none absolute -right-px -top-px h-16 w-16 rounded-bl-[26px] border-b border-l border-navy/[0.06] bg-mist/60" aria-hidden="true">
          <span className="absolute right-4 top-4 font-mono text-[10.5px] tracking-wider text-ink-mute">{service.code}</span>
        </div>

        <IconPlate icon={service.icon} />

        <h3 className="mt-7 text-[1.35rem] font-bold leading-tight tracking-tight text-ink">{service.title}</h3>
        <p className="mt-3 flex-1 text-[0.98rem] leading-relaxed text-ink-soft">{service.summary}</p>

        <button
          type="button"
          onClick={() => onOpen(service)}
          className="mt-7 inline-flex items-center gap-1.5 self-start rounded-md text-[0.95rem] font-semibold text-brand-600 transition-colors hover:text-brand-700"
          aria-haspopup="dialog"
        >
          Loe lähemalt
          <span className="sr-only">: {service.title}</span>
          <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </button>

        <span
          className="absolute inset-x-8 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-brand to-safe transition-transform duration-500 group-hover:scale-x-100"
          aria-hidden="true"
        />
      </m.article>
    </m.li>
  );
}
