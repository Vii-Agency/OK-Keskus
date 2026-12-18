// ─────────────────────────────────────────────────────────────
//  ETTEVÕTTE ANDMED – kõik kontaktandmed ja SEO põhiväärtused ühes kohas.
//
//  Nurksulgudes väärtused [NÄIDE] on kohatäitjad. Neid ei kuvata lingina ega
//  lisata struktureeritud andmetesse (JSON-LD) enne, kui need on asendatud.
//  Ära jäta avaldatud lehele kohatäitjaid.
// ─────────────────────────────────────────────────────────────

export const site = {
  // Kaubamärk, mida kuvatakse lehel
  name: 'OK Keskus',
  tagline: 'Turvalahendused, mis püsivad!',
  // Ametlik ärinimi jaluse ja schema.org jaoks
  legalName: 'Ohutuskontrolli Keskus OÜ',
  regCode: '12723399',
  vatNumber: '', // KMKR nr, kui on. Tühi väärtus = ei kuvata.

  // Avaliku veebilehe aadress ILMA lõpukaldkriipsuta.
  // Kasutatakse canonical-, Open Graph-, robots.txt- ja sitemap.xml-viidetes.
  siteUrl: 'https://okkeskus.ee',

  email: 'info@okkeskus.ee',
  phone: '+372 5808 8189',
  address: 'Tallinna mnt 7a',
  city: 'Jõgeva',
  postalCode: '[POSTIINDEKS]',
  serviceArea: '[TEENINDUSPIIRKOND]', // nt „Üle Eesti“ või „Ida-Virumaa“
  hours: 'E–R 9.00–17.00',
  openingHours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '17:00' },

  // Sotsiaalmeedia profiilid (lisatakse ka schema.org sameAs väljale)
  social: [
    // { label: 'Facebook', url: 'https://www.facebook.com/...' },
  ],

  seo: {
    title: 'Ohutuskontroll ja nõrkvoolusüsteemid | OK Keskus',
    description:
      'OK Keskus: ohutuskontroll, nõrkvoolusüsteemide kontroll ja tehniline ülevaatus turvalise ja nõuetele vastava keskkonna loomiseks. Küsige pakkumist.',
    ogImage: '/og-image.png',
    locale: 'et_EE',
    themeColor: '#0B1830',
  },

  // KONTAKTIVORM
  // Staatilisel lehel on kaks töötavat varianti:
  //  1) formEndpoint: vormiteenuse aadress (nt Formspree: https://formspree.io/f/xxxxxxx).
  //     Päring saadetakse otse teenusele ja kasutaja näeb päris saatmise tulemust.
  //  2) Kui formEndpoint on tühi, koostab vorm kirja kasutaja e-postiprogrammis
  //     (mailto) ülal toodud e-posti aadressile.
  //  Kui kumbki pole seadistatud, on saatmisnupp keelatud – vorm ei teeskle saatmist.
  formEndpoint: '',
};

/** Tõene, kui väärtus on veel kohatäitja või tühi. */
export const isPlaceholder = (value) =>
  !value || /^\[.*\]$/.test(String(value).trim()) || String(value).includes('DOMEEN');

/** Aadress koos linnaga (kohatäitjad jäetakse välja). */
export const fullAddress = () =>
  [site.address, [site.postalCode, site.city].filter((v) => !isPlaceholder(v)).join(' ')]
    .filter((v) => v && !isPlaceholder(v))
    .join(', ') || site.address;

/** Telefoninumber tel:-lingi jaoks: +372 5123 4567 → +37251234567 */
export const telHref = (phone) => `tel:${String(phone).replace(/[^\d+]/g, '')}`;

export const navigation = [
  { id: 'teenused', label: 'Teenused' },
  { id: 'demo', label: 'Kuidas kontrollime' },
  { id: 'miks-meie', label: 'Miks meie' },
  { id: 'protsess', label: 'Tööprotsess' },
  { id: 'kontakt', label: 'Kontakt' },
];
