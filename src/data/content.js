// ─────────────────────────────────────────────────────────────
//  LEHE TEKSTID – pealkirjad, sissejuhatused ja sektsioonide sisu.
// ─────────────────────────────────────────────────────────────

export const hero = {
  eyebrow: 'Ohutuskontroll ja tehniline ülevaatus',
  title: 'Ohutus algab kontrollist.',
  subtitle:
    'Professionaalsed ohutuskontrolli ja tehnilise ülevaatuse lahendused, mis aitavad tagada turvalise ja nõuetele vastava keskkonna.',
  primaryCta: { label: 'Tutvu teenustega', href: '#teenused' },
  secondaryCta: { label: 'Võta ühendust', href: '#kontakt' },
  focusAreas: ['Nõrkvoolusüsteemid', 'Tuleohutus', 'Tehnilised seadmed', 'Töökeskkond'],
};

// Avalehe animatsiooni kontrollpunktid. x, y, z on punkti asukoht
// isomeetrilises stseenis (vt src/animations/isometric.js).
export const heroCheckpoints = [
  {
    id: 'kp1',
    code: 'KP-01',
    label: 'Valvekeskseade',
    note: 'Valve- ja läbipääsusüsteemi keskseadmed',
    at: [1.65, 6.55, 1.0],
  },
  {
    id: 'kp2',
    code: 'KP-02',
    label: 'Ventilatsioon',
    note: 'Seadmete seisukord ja kinnitused',
    at: [8.3, 1.5, 6.55],
  },
  {
    id: 'kp3',
    code: 'KP-03',
    label: 'Tulekahjuandurid',
    note: 'Andurite ja häireseadmete töökorras olek',
    at: [3.0, 2.0, 3.4],
  },
  {
    id: 'kp4',
    code: 'KP-04',
    label: 'Surveseade',
    note: 'Seisukord, märgistus ja ohutusseadised',
    at: [11.2, 5.0, 2.6],
  },
  {
    id: 'kp5',
    code: 'KP-05',
    label: 'Evakuatsioonipääs',
    note: 'Vaba läbipääs ja nähtav märgistus',
    at: [3.9, 6.2, 0.95],
  },
];

export const servicesSection = {
  eyebrow: 'Teenused',
  title: 'Kontroll, mis hõlmab kogu keskkonda.',
  intro:
    'Nõrkvoolusüsteemidest ja tuleohutusest seadmete ja töökeskkonnani – vaatame olulise üle süsteemselt ning anname selge ülevaate, mis on korras ja mis vajab tähelepanu.',
};

// Interaktiivse demo kontrollpunktid. Tulemused on ILLUSTRATIIVSED.
export const demo = {
  eyebrow: 'Interaktiivne demo',
  title: 'Iga detail on oluline.',
  intro:
    'Valige hoonel kontrollpunkt ja vaadake, kuidas ülevaatus samm-sammult kulgeb – alates skaneerimisest kuni tulemuseni.',
  disclaimer:
    'Illustratiivne demo. Kuvatud tulemused ei ole reaalne ohutushinnang ega kontrolli tulemus.',
  points: [
    {
      id: 'norkvool',
      code: 'KP-A',
      icon: 'Cctv',
      title: 'Nõrkvoolusüsteemid',
      zone: 'Tehnoruum, kelder',
      text: 'Nõrkvoolusüsteemide puhul kontrollitakse valve-, videovalve- ja läbipääsusüsteemi seadmete toimimist ja seisukorda.',
      checks: [
        { label: 'Valvekeskseadme toimimine', result: 'ok' },
        { label: 'Videovalvekaamerate pilt', result: 'ok' },
        { label: 'Läbipääsulugejate töö', result: 'ok' },
      ],
    },
    {
      id: 'tuli',
      code: 'KP-B',
      icon: 'Flame',
      title: 'Tuleohutus',
      zone: 'Trepikoda ja koridorid',
      text: 'Tuleohutuse puhul kontrollitakse evakuatsiooniteid, tulekustuteid ja ohutusmärgistust.',
      checks: [
        { label: 'Evakuatsioonitee vabadus', result: 'ok' },
        { label: 'Tulekustutite kättesaadavus', result: 'ok' },
        { label: 'Evakuatsioonimärgistus', result: 'note', note: 'Soovitus: lisada märk 2. korruse koridori' },
      ],
    },
    {
      id: 'seadmed',
      code: 'KP-C',
      icon: 'Cog',
      title: 'Tehnilised seadmed',
      zone: 'Katus ja tehnokorrus',
      text: 'Tehniliste seadmete puhul hinnatakse seisukorda, kaitsepiirdeid ja hoiatusmärgistust.',
      checks: [
        { label: 'Ventilatsiooniseadme kinnitus', result: 'ok' },
        { label: 'Kaitsepiirded', result: 'ok' },
        { label: 'Hoiatusmärgistus', result: 'ok' },
      ],
    },
    {
      id: 'too',
      code: 'KP-D',
      icon: 'HardHat',
      title: 'Töökeskkond',
      zone: 'Kontor ja tööalad',
      text: 'Töökeskkonna puhul vaadatakse töökohtade valgustust, läbipääse ja ergonoomikat.',
      checks: [
        { label: 'Valgustus töökohtadel', result: 'ok' },
        { label: 'Läbipääsud ja põrandad', result: 'ok' },
        { label: 'Töökohtade ergonoomika', result: 'ok' },
      ],
    },
  ],
};

export const strengths = {
  eyebrow: 'Miks valida meid',
  title: 'Kindlus igas kontrollis.',
  intro:
    'Ohutuskontroll on väärtuslik ainult siis, kui see on tehtud põhjalikult ja tulemused on arusaadavad. Sellest lähtume igas töös.',
  items: [
    {
      icon: 'Workflow',
      title: 'Süsteemne lähenemine',
      text: 'Lähtume selgest metoodikast ja kontrollnimekirjadest, et ükski oluline osa ei jääks tähelepanuta.',
    },
    {
      icon: 'ScanLine',
      title: 'Põhjalik kontrolliprotsess',
      text: 'Vaatame üle nii nähtava kui ka selle, mis jääb igapäevaselt pilgu alt välja – detailselt ja kiirustamata.',
    },
    {
      icon: 'FileCheck2',
      title: 'Selged ja arusaadavad tulemused',
      text: 'Tulemused on kirja pandud nii, et neist saab aru ka ilma tehnilise taustata, koos konkreetsete järgmiste sammudega.',
    },
    {
      icon: 'ShieldCheck',
      title: 'Ohutusele keskenduv töö',
      text: 'Meie eesmärk ei ole lihtsalt kontroll ära teha, vaid aidata luua keskkond, kus inimesed saavad turvaliselt töötada.',
    },
  ],
};

export const process = {
  eyebrow: 'Tööprotsess',
  title: 'Selge protsess algusest lõpuni.',
  intro: 'Teate igal hetkel, mis toimub ja mis on järgmine samm.',
  steps: [
    {
      no: '01',
      icon: 'PhoneCall',
      title: 'Esmane kontakt',
      text: 'Võtate meiega ühendust ja kirjeldate lühidalt oma objekti ning vajadust.',
    },
    {
      no: '02',
      icon: 'ListChecks',
      title: 'Vajaduste kaardistamine',
      text: 'Täpsustame kontrolli ulatuse, aja ja vajalikud eeltööd.',
    },
    {
      no: '03',
      icon: 'Search',
      title: 'Kontrolli läbiviimine',
      text: 'Viime kontrolli läbi kokkulepitud ajal, häirides teie tööd võimalikult vähe.',
    },
    {
      no: '04',
      icon: 'FileText',
      title: 'Tulemuste dokumenteerimine',
      text: 'Koondame tähelepanekud selgesse ja arusaadavasse kokkuvõttesse.',
    },
    {
      no: '05',
      icon: 'Lightbulb',
      title: 'Soovitused ja järgmised sammud',
      text: 'Selgitame tulemused üle ja anname praktilised soovitused edasiseks.',
    },
  ],
};

export const contact = {
  eyebrow: 'Kontakt',
  title: 'Muudame teie keskkonna turvalisemaks.',
  intro:
    'Kirjeldage lühidalt oma objekti ja vajadust. Võtame teiega ühendust, et täpsustada kontrolli ulatus ja sobiv aeg.',
  consent:
    'Nõustun, et minu andmeid kasutatakse ainult päringule vastamiseks.',
};
