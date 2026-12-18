// ─────────────────────────────────────────────────────────────
//  TEENUSED
//
//  NB! Need on ESIALGSED NÄIDISTEENUSED, mis tuleb asendada ettevõtte
//  kinnitatud teenustega. Kuni isDraft on true, kuvatakse teenuste juures
//  märge, et loetelu täpsustub. Kinnitatud teenuste puhul pane isDraft: false.
//
//  icon: Lucide ikooni nimi (https://lucide.dev/icons). Uue ikooni kasutamiseks
//  lisa see ka faili src/components/Icon.jsx.
// ─────────────────────────────────────────────────────────────

export const servicesMeta = {
  isDraft: true,
  draftNote: 'Teenuste loetelu on esialgne ja täpsustub.',
};

export const services = [
  {
    id: 'norkvool',
    code: 'T-01',
    icon: 'Cctv',
    title: 'Nõrkvoolusüsteemid ja kontroll',
    summary:
      'Valve-, videovalve- ja läbipääsusüsteemide toimimise ja seisukorra kontroll, et turvalahendused töötaksid siis, kui neid vaja on.',
    details:
      'Kontrollime nõrkvoolusüsteemide, näiteks valvesignalisatsiooni, videovalve ja läbipääsusüsteemide toimimist ja seisukorda. Vaatame üle keskseadmed, andurid, kaamerad ja ühendused ning anname kirjaliku ülevaate tähelepanekutest ja soovitatud järgmistest sammudest.',
    points: ['Valvesignalisatsioon', 'Videovalve', 'Läbipääsusüsteemid'],
  },
  {
    id: 'tuleohutus',
    code: 'T-02',
    icon: 'Flame',
    title: 'Tuleohutuse kontroll',
    summary:
      'Hoone tuleohutuse olukorra kaardistamine: tulekustutusvahendid, evakuatsiooniteed ja ohutusmärgistus.',
    details:
      'Kontrollime, kas hoone tuleohutusvahendid on olemas ja kasutusvalmis, evakuatsiooniteed vabad ning märgistus nähtav. Märgime üles puudused ja anname soovitused nende kõrvaldamiseks.',
    points: ['Tulekustutusvahendid', 'Evakuatsiooniteed ja -valgustus', 'Ohutusmärgistus'],
  },
  {
    id: 'seadmed',
    code: 'T-03',
    icon: 'Cog',
    title: 'Seadmete tehniline kontroll',
    summary:
      'Tehniliste seadmete seisukorra ja ohutu kasutamise tingimuste kontroll.',
    details:
      'Hindame seadmete tehnilist seisukorda, kaitsepiirdeid, hoiatusmärgistust ja kasutusjuhendite olemasolu. Saate selge ülevaate, millised seadmed on korras ja mis vajab tähelepanu.',
    points: ['Seisukord ja kulumine', 'Kaitsed ja piirded', 'Märgistus ja dokumentatsioon'],
  },
  {
    id: 'tookeskkond',
    code: 'T-04',
    icon: 'HardHat',
    title: 'Töökeskkonna ohutuse hindamine',
    summary:
      'Töökeskkonna ohutegurite kaardistamine ja praktilised soovitused riskide vähendamiseks.',
    details:
      'Käime läbi tööruumid ja töökohad ning kaardistame ohutegurid, näiteks libisemis- ja kukkumisohu, valgustuse, ergonoomika ja ohtlike ainete hoiustamise. Tulemuseks on arusaadav ülevaade koos tegevussoovitustega.',
    points: ['Ohutegurite kaardistamine', 'Töökohtade ülevaatus', 'Tegevussoovitused'],
  },
  {
    id: 'noustamine',
    code: 'T-05',
    icon: 'MessageSquareText',
    title: 'Ohutusalane nõustamine',
    summary:
      'Abi ohutusnõuete mõistmisel, tegevuste planeerimisel ja parenduste elluviimisel.',
    details:
      'Aitame aru saada, mida ohutusnõuded teie olukorras tähendavad ja millest alustada. Koos paneme paika praktilised sammud ja järjekorra, mis sobib teie ettevõtte tegevuse ja eelarvega.',
    points: ['Nõuete selgitamine', 'Tegevuskava koostamine', 'Parenduste toetamine'],
  },
  {
    id: 'auditid',
    code: 'T-06',
    icon: 'ClipboardCheck',
    title: 'Kontrollid ja auditid',
    summary:
      'Süsteemne ülevaatus, mis annab tervikpildi ohutuse olukorrast ja parendusvajadustest.',
    details:
      'Viime läbi kokkulepitud ulatusega ülevaatuse, mis hõlmab mitut valdkonda korraga. Tulemused koondame ühte selgesse aruandesse, et otsuseid oleks lihtne teha ja edusamme jälgida.',
    points: ['Kokkulepitud ulatus', 'Koondaruanne', 'Parendusvajaduste järjestamine'],
  },
];
