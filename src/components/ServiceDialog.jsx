import { useEffect, useRef } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';
import Icon from './Icon.jsx';

/**
 * Teenuse lisainfo dialoog (natiivne <dialog>: fookuse haldus ja Esc toimivad).
 * „Küsi pakkumist“ eeltäidab kontaktivormi teenuse valiku.
 */
export default function ServiceDialog({ service, onClose, onRequest }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (service && !d.open) d.showModal();
    if (!service && d.open) d.close();
  }, [service]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="teenus-pealkiri"
      className="m-auto w-[min(92vw,560px)] overflow-hidden rounded-[28px] p-0 text-ink shadow-lift backdrop:bg-navy/60 backdrop:backdrop-blur-sm open:animate-[dialog-in_.35s_cubic-bezier(.22,1,.36,1)]"
    >
      {service && (
        <div>
          <div className="relative bg-navy px-7 pb-7 pt-8 text-white sm:px-9">
            <div className="bg-blueprint absolute inset-0 opacity-70" aria-hidden="true" />
            <div className="relative flex items-start justify-between gap-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white shadow-glow">
                <Icon name={service.icon} size={26} strokeWidth={1.8} />
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Sulge"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
              >
                <X size={18} />
              </button>
            </div>
            <p className="relative mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-brand-300">{service.code}</p>
            <h3 id="teenus-pealkiri" className="relative mt-1 text-2xl font-extrabold tracking-tight sm:text-[1.8rem]">
              {service.title}
            </h3>
          </div>
          <div className="px-7 py-7 sm:px-9">
            <p className="leading-relaxed text-ink-soft">{service.details}</p>
            <ul className="mt-6 space-y-2.5">
              {service.points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-[0.98rem] font-medium">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-safe/15 text-safe-600">
                    <Check size={14} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => onRequest(service)} className="btn btn-primary btn-shine">
                Küsi pakkumist
                <ArrowRight size={17} aria-hidden="true" />
              </button>
              <button type="button" onClick={onClose} className="btn btn-ghost">
                Sulge
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
