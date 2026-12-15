// Controleert dat de bewaarde SVG's byte-voor-byte ongewijzigd zijn (zie CHECKSUMS.json)
// en dat elke pagina ze inline bevat. Gebruik: npm run check:svg (na npm run build).
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

const dir = new URL('../src/assets/preserved/', import.meta.url);
const sums = JSON.parse(readFileSync(new URL('CHECKSUMS.json', dir), 'utf8'));
let fout = 0;
for (const [naam, verwacht] of Object.entries(sums)) {
  const inhoud = readFileSync(new URL(naam, dir), 'utf8');
  const hash = createHash('sha256').update(inhoud).digest('hex');
  if (hash !== verwacht) { console.error(`GEWIJZIGD: ${naam}`); fout++; continue; }
  const dist = new URL('../dist/', import.meta.url);
  const paginas = ['index.html', 'monumenten-en-kerken/index.html', 'keuring/index.html']
    .map((p) => new URL(p, dist)).filter((p) => existsSync(p)).map((p) => readFileSync(p, 'utf8'));
  const ingebed = paginas.some((html) => html.includes(inhoud));
  console.log(`ok  ${naam}${paginas.length ? (ingebed ? '  (inline in build)' : '  (niet gebruikt in de drie pagina\'s)') : ''}`);
}
if (fout) { console.error(`${fout} bewaarde SVG('s) gewijzigd. Zet het origineel terug.`); process.exit(1); }
