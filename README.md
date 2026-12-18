# OK Keskus – veebileht

Staatiline ühelehe veebileht: React + Vite, Tailwind CSS, Framer Motion, Lucide ikoonid ja käsitsi loodud SVG-graafika. Backend'i ega andmebaasi pole vaja.

## Käivitamine

```bash
npm install
npm run dev       # arendusserver: http://localhost:5173
npm run build     # tootmisversioon kausta dist/
npm run preview   # tootmisversiooni eelvaade
```

Vajalik Node.js 20 või uuem.

`npm run build` teeb kolm sammu: ehitab lehe, renderdab React-komponendid staatiliseks HTML-iks (`scripts/prerender.js`) ja lisab SEO-andmed. Nii näevad otsingumootorid ja AI-otsingud kogu teksti kohe HTML-is, ilma JavaScripti käivitamata.

## Mida muuta enne avaldamist

Kõik ettevõtte andmed on failis **`src/data/site.js`**. Juba sisestatud: nimi, slogan, ärinimi, registrikood, linn, domeen (okkeskus.ee), e-post, telefon, aadress ja tööaeg. Veel puudu (nurksulgudes kohatäitjad):

| Väli | Näide |
| --- | --- |
| `postalCode` | 12345 |
| `serviceArea` | Üle Eesti |

Kontrolli ka, kas `siteUrl` on õige (`https://okkeskus.ee` või `https://www.okkeskus.ee`).

### Logo

Logo failid on `public/logo.webp` ja `public/logo.png` (läbipaistev taust, loodud saadetud JPG-st). Logo on mõeldud heledale taustale, seetõttu on päis ja jalus valged. Kui ettevõttel on logo suuremas resolutsioonis või SVG-na, asenda need failid – logo muutub retina-ekraanidel teravamaks. Favicon ja `apple-touch-icon.png` (kaustas `public/`) on tehtud logo märgist.

Kohatäitjaid ei kuvata lingina ega lisata struktureeritud andmetesse. Kui `siteUrl` on määramata, jäetakse canonical-, `og:url`- ja `sitemap.xml`-viited välja ning ehitamisel kuvatakse hoiatus.

### Teenused

Failis **`src/data/services.js`**. Praegused kuus teenust on **esialgsed näidised**. Kui need on asendatud ettevõtte kinnitatud teenustega, pane `servicesMeta.isDraft` väärtuseks `false`: siis kaob teenuste juurest märge „Teenuste loetelu on esialgne“ ja teenused lisatakse ka schema.org andmetesse.

Ikoon määratakse Lucide nime järgi (https://lucide.dev/icons). Uus ikoon tuleb lisada ka faili `src/components/Icon.jsx`.

### Tekstid

Pealkirjad, sissejuhatused, „Miks valida meid“, tööprotsess, demo kontrollpunktid ja avalehe animatsiooni kontrollpunktid on failis **`src/data/content.js`**.

## Kontaktivorm

Vorm töötab ilma serverita kahel viisil (`src/data/site.js`):

1. **Vormiteenus (soovitatav).** Loo tasuta konto näiteks [Formspree](https://formspree.io) teenuses ja pane vormi aadress väljale `formEndpoint` (nt `https://formspree.io/f/abcdwxyz`). Päring saadetakse otse teenusele ja kasutaja näeb päris saatmise tulemust. Ka Basin, Getform jms toetavad sama JSON-päringut.
2. **E-postiprogramm.** Kui `formEndpoint` on tühi, aga `email` on määratud, koostab vorm valmis kirja kasutaja e-postiprogrammis (mailto). Nupp on siis „Koosta kiri“ ja vormi juures on selgitus, et kiri saadetakse alles e-postiprogrammis.

Kui kumbki pole seadistatud, on saatmisnupp keelatud – vorm ei teeskle kunagi saatmist.

## Projekti struktuur

```
src/
  animations/   avalehe isomeetriline animatsioon, demo hoone, liikumise abifunktsioonid
  assets/fonts/ ise majutatud fondid (Manrope, JetBrains Mono; OFL-litsents)
  components/   päis, jalus, logo, teenusekaart, dialoog jm
  data/         ettevõtte andmed, teenused ja tekstid  ← siin toimub sisu muutmine
  sections/     lehe sektsioonid
  styles/       Tailwindi baas, fondid, animatsioonid
public/         logo, favicon, OG-pilt, .htaccess (404-leht luuakse ehitamisel)
scripts/        eelrenderdamine
```

## SEO ja AI-otsingu nähtavus

- `<title>`, kirjeldus, Open Graph, Twitter Card ja schema.org JSON-LD luuakse ehitamisel failist `site.js`.
- `robots.txt` lubab kõik robotid, sh AI-otsingurobotid (OAI-SearchBot, Claude-SearchBot, PerplexityBot jt). Kui ettevõte ei soovi, et sisu kasutataks AI-mudelite treenimiseks, lisa `vite.config.js` failis robots.txt plokki näiteks `User-agent: GPTBot` + `Disallow: /` (sama ClaudeBot, Google-Extended, CCBot). Otsingunähtavust see ei mõjuta.
- `sitemap.xml` luuakse automaatselt, kui `siteUrl` on määratud.

### Pärast avaldamist

1. Google Search Console: lisa domeen ja esita `sitemap.xml`.
2. Bing Webmaster Tools: lisa domeen (saab importida Search Console'ist) ja esita sitemap.
3. Google'i ettevõtteprofiil: täida täielikult, sama nimi, aadress ja telefon nagu lehel.
4. Kontrolli: [Rich Results Test](https://search.google.com/test/rich-results), [PageSpeed Insights](https://pagespeed.web.dev), et `/robots.txt` ja `/sitemap.xml` avanevad.
5. Kui ettevõttel on päris kliendiküsimused, lisa KKK-sektsioon – see aitab nii Google'i kui ka AI-otsingute vastustes.

## Avaldamine

### Hostslim (või muu cPanel/FTP-majutus)

1. Käivita `npm run build` (või kasuta valmis paketti) – tulemus on kaustas `dist/`.
2. Logi Hostslimi juhtpaneeli ja ava **File Manager** (failihaldur) või ühenda FTP-ga (nt FileZilla).
3. Ava domeeni okkeskus.ee veebikaust (tavaliselt `public_html` või `domains/okkeskus.ee/public_html`).
4. Laadi üles **`dist` kausta sisu** (mitte kausta ennast): `index.html`, `assets/`, `.htaccess`, logod, ikoonid, `robots.txt`, `sitemap.xml`, `404.html`. Failihalduris on kõige mugavam laadida üles zip ja see seal lahti pakkida.
5. Lülita juhtpaneelis domeenile sisse tasuta SSL-sertifikaat (Let's Encrypt), kui see pole juba aktiivne.
6. Ava https://okkeskus.ee ja kontrolli, et `http://` ja `www.` suunatakse automaatselt `https://okkeskus.ee` aadressile.

`.htaccess` (kaustas `public/`) suunab kõik päringud HTTPS-ile ja ilma www-ta domeenile, näitab 404-lehte ning seadistab tihendamise ja vahemälu. Failihalduris on see peidetud fail – vajadusel lülita sisse „Show hidden files“.

### GitHub Pages (eelvaade)

Fail `.github/workflows/deploy-pages.yml` ehitab ja avaldab lehe iga `main`-harusse tehtud push'i järel aadressil **https://vii-agency.github.io/OK-Keskus/**. Käsitsi saab avaldamise käivitada vahekaardilt Actions → „Avalda GitHub Pagesis“ → Run workflow.

Ühekordne seadistus GitHubis:
1. Settings → Pages → Build and deployment → **Source: GitHub Actions**.
2. Privaatse repo puhul on GitHub Pagesi jaoks vaja tasulist paketti (GitHub Team/Pro); tasuta paketis peab repo olema avalik.

Pagesi versioon ehitatakse muutujatega `DEPLOY_TARGET=github-pages` ja `BASE_PATH=/OK-Keskus/`. Siis viitavad kõik failid alamkaustale `/OK-Keskus/` ja lehele lisatakse `noindex`, et eelvaade ei konkureeriks otsingus okkeskus.ee-ga. robots.txt ja sitemap.xml jäetakse sel juhul välja.

### Base path ja sihtkohad

| Sihtkoht | Käsk | Base path |
| --- | --- | --- |
| HostSlim / okkeskus.ee | `npm run build` | `./` (suhteline, töötab juur- ja alamkaustas) |
| GitHub Pages | workflow teeb ise | `/OK-Keskus/` |
| Muu alamkaust | `BASE_PATH=/kaust/ npm run build` | `/kaust/` |

### Muud variandid

`dist/` kaust on valmis staatiline leht. Sobib iga staatilise majutusega:

- **Netlify:** lohista `dist` kaust aadressile https://app.netlify.com/drop või ühenda Giti repo (ehituskäsk `npm run build`, kaust `dist`).
- **Cloudflare Pages / Vercel:** ehituskäsk `npm run build`, väljundkaust `dist`.
- **Tavaline veebimajutus:** laadi `dist` sisu üles FTP kaudu.

Leht kasutab suhtelisi teid, seega töötab ka alamkaustas.

## Ligipääsetavus ja jõudlus

- Semantiline HTML, nähtav fookus, „Liigu sisu juurde“ link, klaviatuuriga kasutatavad kontrollpunktid ja dialoogid.
- `prefers-reduced-motion`: animatsioonid peatuvad ja graafika kuvatakse lõppolekus.
- Animatsioonid peatuvad, kui need pole ekraanil või vahekaart on taustal.
- Fondid on ise majutatud (GDPR-sõbralik, kolmandaid osapooli ei kasutata), lehel pole küpsiseid ega jälgimist.
