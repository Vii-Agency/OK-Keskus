import { useEffect, useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, AlertCircle, Info, Loader2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import { contact } from '../data/content.js';
import { services } from '../data/services.js';
import { site, isPlaceholder, telHref, fullAddress } from '../data/site.js';

const hasEndpoint = !isPlaceholder(site.formEndpoint);
const hasEmail = !isPlaceholder(site.email);
const CHEVRON =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%237A879C' stroke-width='2'%3E%3Cpath d='M4 6l4 4 4-4'/%3E%3C/svg%3E\")";
const MODE = hasEndpoint ? 'endpoint' : hasEmail ? 'mailto' : 'disabled';

function ContactRow({ icon: I, label, value, href }) {
  const placeholder = isPlaceholder(value);
  const content = placeholder ? (
    <span className="rounded border border-dashed border-white/25 px-1.5 font-mono text-sm text-slate-400" title="Kohatäitja – asenda failis src/data/site.js">
      {value || '—'}
    </span>
  ) : href ? (
    <a href={href} className="font-semibold text-white underline-offset-4 transition-colors hover:text-brand-300 hover:underline">
      {value}
    </a>
  ) : (
    <span className="font-semibold text-white">{value}</span>
  );
  return (
    <li className="flex items-start gap-4 py-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-brand-300">
        <I size={19} aria-hidden="true" />
      </span>
      <span className="pt-0.5">
        <span className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-slate-400">{label}</span>
        <span className="mt-1 block">{content}</span>
      </span>
    </li>
  );
}

const field =
  'mt-2 w-full rounded-xl border border-navy/10 bg-mist px-4 py-3.5 text-[0.98rem] text-ink placeholder:text-ink-mute/70 transition-all focus:border-brand focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand/15';
const labelCls = 'text-sm font-semibold text-ink';

export default function Contact({ requestedService }) {
  const [values, setValues] = useState({ nimi: '', epost: '', telefon: '', teenus: '', sonum: '', nousolek: false });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error | mailto

  useEffect(() => {
    if (requestedService) setValues((v) => ({ ...v, teenus: requestedService }));
  }, [requestedService]);

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const serviceTitle = services.find((s) => s.id === values.teenus)?.title || (values.teenus === 'muu' ? 'Muu' : '');

  const onSubmit = async (e) => {
    e.preventDefault();
    if (MODE === 'disabled') return;

    if (MODE === 'mailto') {
      const subject = `Päring kodulehelt${serviceTitle ? `: ${serviceTitle}` : ''}`;
      const body = [
        `Nimi: ${values.nimi}`,
        `E-post: ${values.epost}`,
        values.telefon && `Telefon: ${values.telefon}`,
        serviceTitle && `Teenus: ${serviceTitle}`,
        '',
        values.sonum,
      ]
        .filter((l) => l !== false && l !== '')
        .join('\n');
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus('mailto');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          nimi: values.nimi,
          email: values.epost,
          telefon: values.telefon,
          teenus: serviceTitle,
          sonum: values.sonum,
          _subject: `Päring kodulehelt${serviceTitle ? `: ${serviceTitle}` : ''}`,
          _gotcha: e.target.elements._gotcha?.value || '',
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('success');
      setValues({ nimi: '', epost: '', telefon: '', teenus: '', sonum: '', nousolek: false });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="kontakt" aria-labelledby="kontakt-pealkiri" className="relative isolate overflow-hidden bg-navy py-24 text-white sm:py-32">
      <div className="bg-blueprint absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10"
        aria-hidden="true"
        style={{ background: 'radial-gradient(50% 60% at 85% 30%, rgba(47,168,111,0.18), transparent 70%)' }}
      />
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading id="kontakt-pealkiri" dark eyebrow={contact.eyebrow} title={contact.title} intro={contact.intro} />
          <Reveal i={3}>
            <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
              <ContactRow icon={Mail} label="E-post" value={site.email} href={`mailto:${site.email}`} />
              <ContactRow icon={Phone} label="Telefon" value={site.phone} href={telHref(site.phone)} />
              <ContactRow icon={MapPin} label="Aadress" value={fullAddress()} />
              <ContactRow icon={Clock} label="Tööaeg" value={site.hours} />
            </ul>
          </Reveal>
        </div>

        <Reveal i={1}>
          <form
            onSubmit={onSubmit}
            className="relative rounded-[28px] bg-white p-6 text-ink shadow-[0_40px_100px_-40px_rgba(0,0,0,0.7)] sm:p-9"
            aria-describedby="vormi-info"
          >
            <div className="mb-7 flex items-center justify-between">
              <h3 className="text-xl font-bold tracking-tight">Saatke päring</h3>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-mute">* kohustuslik</span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className={labelCls}>Nimi *</span>
                <input required name="nimi" autoComplete="name" value={values.nimi} onChange={set('nimi')} className={field} placeholder="Ees- ja perekonnanimi" />
              </label>
              <label className="block">
                <span className={labelCls}>E-post *</span>
                <input required type="email" name="epost" autoComplete="email" value={values.epost} onChange={set('epost')} className={field} placeholder="nimi@ettevote.ee" />
              </label>
              <label className="block">
                <span className={labelCls}>Telefon</span>
                <input type="tel" name="telefon" autoComplete="tel" value={values.telefon} onChange={set('telefon')} className={field} placeholder="+372" />
              </label>
              <label className="block">
                <span className={labelCls}>Teenus</span>
                <select name="teenus" value={values.teenus} onChange={set('teenus')} className={`${field} appearance-none pr-10`}
                  style={{
                    backgroundImage: CHEVRON,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 1rem center',
                    backgroundSize: '16px',
                  }}
                >
                  <option value="">Valige teenus</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                  <option value="muu">Muu / ei oska öelda</option>
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className={labelCls}>Sõnum *</span>
                <textarea
                  required
                  name="sonum"
                  rows={4}
                  value={values.sonum}
                  onChange={set('sonum')}
                  className={`${field} resize-y`}
                  placeholder="Kirjeldage lühidalt objekti, selle asukohta ja seda, mida soovite kontrollida."
                />
              </label>
            </div>

            {/* Spämmikaitse – peidetud väli */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-soft">
              <input
                required
                type="checkbox"
                checked={values.nousolek}
                onChange={set('nousolek')}
                className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-navy/20 accent-brand"
              />
              <span>{contact.consent} *</span>
            </label>

            <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={MODE === 'disabled' || status === 'sending'}
                className="btn btn-primary btn-shine w-full disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 sm:w-auto"
              >
                {status === 'sending' ? <Loader2 size={17} className="animate-spin" aria-hidden="true" /> : <Send size={17} aria-hidden="true" />}
                {MODE === 'mailto' ? 'Koosta kiri' : status === 'sending' ? 'Saadan…' : 'Saada päring'}
              </button>
              <p id="vormi-info" className="flex max-w-xs items-start gap-2 text-xs leading-relaxed text-ink-mute">
                <Info size={14} className="mt-px shrink-0" aria-hidden="true" />
                {MODE === 'mailto' && 'Vorm avab teie e-postiprogrammi valmis kirjaga. Päring saadetakse siis, kui vajutate seal „Saada“.'}
                {MODE === 'endpoint' && 'Vastame päringule esimesel võimalusel.'}
                {MODE === 'disabled' && 'Vormi saatmine aktiveerub pärast e-posti või vormiteenuse seadistamist.'}
              </p>
            </div>

            <div aria-live="polite">
              <AnimatePresence>
                {['success', 'error', 'mailto'].includes(status) && (
                  <m.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div
                      className={`mt-6 flex items-start gap-3 rounded-2xl p-4 text-sm ${
                        status === 'error' ? 'bg-red-50 text-red-800' : 'bg-safe/10 text-safe-600'
                      }`}
                    >
                      {status === 'error' ? (
                        <AlertCircle size={18} className="shrink-0" aria-hidden="true" />
                      ) : (
                        <CheckCircle2 size={18} className="shrink-0" aria-hidden="true" />
                      )}
                      <span className="text-ink">
                        {status === 'success' && 'Aitäh! Teie päring on kätte saadud. Võtame teiega peagi ühendust.'}
                        {status === 'error' && 'Päringu saatmine ebaõnnestus. Palun proovige uuesti või kirjutage meile otse e-postiga.'}
                        {status === 'mailto' &&
                          'Kiri avati teie e-postiprogrammis. Kui midagi ei avanenud, kirjutage meile otse aadressil ' + site.email + '.'}
                      </span>
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
