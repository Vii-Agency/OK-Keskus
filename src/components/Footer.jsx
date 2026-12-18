import { ArrowUp } from 'lucide-react';
import Logo from './Logo.jsx';
import { site, navigation, isPlaceholder, telHref, fullAddress } from '../data/site.js';

function Value({ value, href }) {
  if (isPlaceholder(value)) return <span className="font-mono text-ink-mute">{value}</span>;
  if (href)
    return (
      <a href={href} className="transition-colors hover:text-brand-700">
        {value}
      </a>
    );
  return <span>{value}</span>;
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-navy/[0.06] bg-mist text-ink-soft">
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo className="h-12 w-auto" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Ohutuskontrolli, nõrkvoolusüsteemide ja tehnilise ülevaatuse lahendused turvalise ja nõuetele vastava
            keskkonna loomiseks.
          </p>
        </div>

        <nav aria-label="Jaluse menüü">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-mute">Leht</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navigation.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="transition-colors hover:text-brand-700">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-mute">Ettevõte</p>
          <address className="mt-4 space-y-2.5 text-sm not-italic">
            <p className="font-semibold text-ink">
              <Value value={site.legalName} />
            </p>
            <p>
              Registrikood: <Value value={site.regCode} />
            </p>
            {!isPlaceholder(site.vatNumber) && <p>KMKR: {site.vatNumber}</p>}
            <p>
              <Value value={fullAddress()} />
            </p>
            <p>
              <Value value={site.email} href={`mailto:${site.email}`} />
            </p>
            <p>
              <Value value={site.phone} href={telHref(site.phone)} />
            </p>
            <p>
              <Value value={site.hours} />
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-navy/[0.06]">
        <div className="container-site flex flex-col items-start justify-between gap-4 py-6 text-xs sm:flex-row sm:items-center">
          <p suppressHydrationWarning>
            © {year} {isPlaceholder(site.legalName) ? site.name : site.legalName}. Kõik õigused kaitstud.
          </p>
          <a href="#avaleht" className="inline-flex items-center gap-1.5 transition-colors hover:text-brand-700">
            Tagasi üles
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
