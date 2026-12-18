import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from './Logo.jsx';
import { navigation } from '../data/site.js';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Aktiivse sektsiooni esiletõstmine menüüs
  useEffect(() => {
    const els = navigation.map((n) => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white transition-shadow duration-500 ${
        scrolled || open ? 'border-navy/5 shadow-[0_8px_30px_-20px_rgba(11,24,48,0.4)]' : 'border-transparent'
      }`}
    >
      <a
        href="#sisu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Liigu sisu juurde
      </a>
      <div className="container-site flex h-[72px] items-center justify-between">
        <a href="#avaleht" aria-label="OK Keskus – avalehele" className="shrink-0 rounded-lg">
          <Logo />
        </a>

        <nav aria-label="Peamenüü" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => {
              const isCurrent = current === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isCurrent ? 'location' : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-[0.92rem] font-medium transition-colors hover:text-ink ${
                      isCurrent ? 'text-ink' : 'text-ink-soft'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brand transition-all duration-300 ${
                        isCurrent ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#kontakt" className="btn btn-primary btn-shine hidden !px-5 !py-2.5 text-sm sm:inline-flex">
            Küsi pakkumist
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobiilimenuu"
            aria-label={open ? 'Sulge menüü' : 'Ava menüü'}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/10 text-ink transition-colors hover:border-brand/40 lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobiilimenuu"
            aria-label="Mobiilimenüü"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-navy/5 bg-white lg:hidden"
          >
            <ul className="container-site flex flex-col py-4">
              {navigation.map((item, i) => (
                <m.li
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-navy/5 py-4 text-lg font-semibold text-ink"
                  >
                    {item.label}
                    <span className="font-mono text-xs text-ink-mute">0{i + 1}</span>
                  </a>
                </m.li>
              ))}
              <li className="pt-5">
                <a href="#kontakt" onClick={() => setOpen(false)} className="btn btn-primary w-full">
                  Küsi pakkumist
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
