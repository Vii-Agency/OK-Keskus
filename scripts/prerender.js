// Pärast `vite build`: renderdab lehe sisu staatiliseks HTML-iks (SEO + kiire esmane kuvamine).
import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const htmlPath = path.join(dist, 'index.html');
const template = await readFile(htmlPath, 'utf8');
if (!template.includes('<!--app-html-->')) throw new Error('index.html ei sisalda märget <!--app-html-->');

const appHtml = render();
await writeFile(htmlPath, template.replace('<!--app-html-->', appHtml));
await rm(ssrDir, { recursive: true, force: true });
console.log(`✓ Eelrenderdatud: dist/index.html (${(appHtml.length / 1024).toFixed(1)} kB HTML-sisu)`);
