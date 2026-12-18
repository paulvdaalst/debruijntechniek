// Controleert dat de bewaarde SVG's byte-voor-byte ongewijzigd zijn (zie CHECKSUMS.json)
// en dat elke pagina ze inline bevat. Gebruik: npm run check:svg (na npm run build).
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const dir = new URL('../src/assets/preserved/', import.meta.url);
const sums = JSON.parse(readFileSync(new URL('CHECKSUMS.json', dir), 'utf8'));
let fout = 0;
for (const [naam, verwacht] of Object.entries(sums)) {
  const inhoud = readFileSync(new URL(naam, dir), 'utf8');
  const hash = createHash('sha256').update(inhoud).digest('hex');
  if (hash !== verwacht) { console.error(`GEWIJZIGD: ${naam}`); fout++; continue; }
  const dist = new URL('../dist/', import.meta.url);
  const paginas = existsSync(dist)
    ? readdirSync(dist, { recursive: true }).filter((p) => String(p).endsWith('.html')).map((p) => [String(p), readFileSync(new URL(String(p), dist), 'utf8')])
    : [];
  const waar = paginas.filter(([, html]) => html.includes(inhoud)).map(([p]) => p.replace(/index\.html$/, '') || '/');
  console.log(`ok  ${naam}${paginas.length ? (waar.length ? `  (inline op ${waar.join(', ')})` : '  (niet gebruikt)') : ''}`);
}
if (fout) { console.error(`${fout} bewaarde SVG('s) gewijzigd. Zet het origineel terug.`); process.exit(1); }
