import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { site, isPlaceholder } from './src/data/site.js';
import { services, servicesMeta } from './src/data/services.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const hasUrl = !isPlaceholder(site.siteUrl);
const base = hasUrl ? site.siteUrl.replace(/\/$/, '') : '';

// ── Avaldamise sihtkoht ──────────────────────────────────────
// Vaikimisi (HostSlim / põhidomeen): suhtelised teed './' – leht töötab domeeni
// juurkaustas ja ka mis tahes alamkaustas.
// GitHub Pages: workflow määrab DEPLOY_TARGET=github-pages ja BASE_PATH=/<repo>/.
// Siis lisatakse lehele ka noindex, et eelvaade ei konkureeriks okkeskus.ee-ga.
const DEPLOY_TARGET = process.env.DEPLOY_TARGET || 'production';
const IS_PAGES = DEPLOY_TARGET === 'github-pages';
const BASE_PATH = normalizeBase(process.env.BASE_PATH || './');

function normalizeBase(b) {
  if (b === './' || b === '.') return './';
  return `/${b.replace(/^\/+|\/+$/g, '')}/`.replace(/^\/\/$/, '/');
}
const real = (v) => (isPlaceholder(v) ? undefined : v);

/** schema.org andmed – ainult päris (mitte kohatäitja) väärtustega. */
function jsonLd() {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: site.name,
    legalName: real(site.legalName),
    // Äriregistri kood
    identifier: real(site.regCode)
      ? { '@type': 'PropertyValue', propertyID: 'Äriregistri kood', value: site.regCode }
      : undefined,
    description: site.seo.description,
    url: hasUrl ? `${base}/` : undefined,
    logo: hasUrl ? `${base}/logo.png` : undefined,
    image: hasUrl ? `${base}${site.seo.ogImage}` : undefined,
    email: real(site.email),
    telephone: real(site.phone),
    areaServed: real(site.serviceArea),
    slogan: real(site.tagline),
    address: real(site.address)
      ? {
          '@type': 'PostalAddress',
          streetAddress: site.address,
          addressLocality: real(site.city),
          postalCode: real(site.postalCode),
          addressCountry: 'EE',
        }
      : undefined,
    openingHoursSpecification: site.openingHours
      ? { '@type': 'OpeningHoursSpecification', dayOfWeek: site.openingHours.days, opens: site.openingHours.opens, closes: site.openingHours.closes }
      : undefined,
    sameAs: site.social.length ? site.social.map((s) => s.url) : undefined,
    // Teenused lisatakse alles siis, kui need on kinnitatud (services.js → isDraft: false)
    knowsAbout: servicesMeta.isDraft ? undefined : services.map((s) => s.title),
  };
  return JSON.stringify(org);
}

function seoHead() {
  const t = site.seo;
  const lines = [
    `<title>${esc(t.title)}</title>`,
    `<meta name="description" content="${esc(t.description)}" />`,
    `<meta name="theme-color" content="${t.themeColor}" />`,
    `<meta name="robots" content="${IS_PAGES ? 'noindex, nofollow' : 'index, follow'}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${t.locale}" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:title" content="${esc(t.title)}" />`,
    `<meta property="og:description" content="${esc(t.description)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(t.title)}" />`,
    `<meta name="twitter:description" content="${esc(t.description)}" />`,
  ];
  if (hasUrl) {
    lines.push(
      `<link rel="canonical" href="${base}/" />`,
      `<meta property="og:url" content="${base}/" />`,
      `<meta property="og:image" content="${base}${t.ogImage}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta name="twitter:image" content="${base}${t.ogImage}" />`,
    );
  }
  lines.push(`<script type="application/ld+json">${jsonLd()}</script>`);
  return lines.join('\n    ');
}

/** 404-leht. Teed sõltuvad BASE_PATH-ist (404 kuvatakse suvalisel aadressil). */
function notFoundPage() {
  const root = BASE_PATH === './' ? '/' : BASE_PATH;
  return `<!doctype html>
<html lang="et">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Lehte ei leitud | ${esc(site.name)}</title><link rel="icon" href="${root}favicon.png" type="image/png">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0B1830;color:#fff;font-family:system-ui,sans-serif;text-align:center;padding:24px;background-image:linear-gradient(rgba(142,221,181,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(142,221,181,.07) 1px,transparent 1px);background-size:44px 44px}p{color:#94a3b8}code{color:#8EDDB5;letter-spacing:.2em}a{display:inline-block;margin-top:20px;background:#1E8753;color:#fff;padding:14px 24px;border-radius:999px;text-decoration:none;font-weight:600}</style></head>
<body><main><code>VIGA 404</code><h1 style="font-size:40px;letter-spacing:-.03em;margin:12px 0">Lehte ei leitud.</h1><p>Otsitud lehte ei ole olemas või see on teisaldatud.</p><a href="${root}">Tagasi avalehele</a></main></body>
</html>
`;
}

function seoPlugin() {
  return {
    name: 'seo-from-site-data',
    transformIndexHtml(html, ctx) {
      let out = html.replace('<!--seo-head-->', seoHead());
      // Põhifondi eellaadimine (kiirem esmane kuvamine)
      const font = ctx?.bundle && Object.keys(ctx.bundle).find((f) => f.includes('manrope-latin-wght'));
      if (font) {
        out = out.replace('</head>', `  <link rel="preload" href="${BASE_PATH}${font}" as="font" type="font/woff2" crossorigin />\n  </head>`);
      }
      return out;
    },
    generateBundle() {
      if (this.environment?.config?.build?.ssr) return;
      this.emitFile({ type: 'asset', fileName: '404.html', source: notFoundPage() });
      // GitHub Pagesi eelvaatel pole robots.txt-d ega sitemap.xml-i vaja (noindex).
      if (IS_PAGES) return;
      const robots = [
        'User-agent: *',
        'Allow: /',
        '',
        '# AI-otsingud ja kasutaja palvel lugemine: lubatud',
        'User-agent: OAI-SearchBot',
        'User-agent: ChatGPT-User',
        'User-agent: Claude-SearchBot',
        'User-agent: Claude-User',
        'User-agent: PerplexityBot',
        'User-agent: Perplexity-User',
        'Allow: /',
        '',
        '# Mudelite treenimise robotid (GPTBot, ClaudeBot, Google-Extended jt) on lubatud',
        '# reegliga „User-agent: *“. Kui klient seda ei soovi, lisa neile „Disallow: /“.',
      ];
      if (hasUrl) robots.push('', `Sitemap: ${base}/sitemap.xml`);
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots.join('\n') + '\n' });

      if (hasUrl) {
        const today = new Date().toISOString().slice(0, 10);
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${base}/</loc>\n    <lastmod>${today}</lastmod>\n  </url>\n</urlset>\n`,
        });
      } else {
        this.warn('site.siteUrl on kohatäitja – canonical, og:url ja sitemap.xml jäetakse välja. Muuda src/data/site.js.');
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), seoPlugin()],
  base: BASE_PATH,
  build: {
    target: 'es2019',
  },
});
