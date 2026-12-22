// Controle na `npm run build:live`: dist mag pas naar Strato als
//  - er geen noindex meer in staat, en
//  - er geen zichtbaar ONTBREEKT- of TE CONTROLEREN-vak in een pagina staat.
// Kleine letters ("wat ontbreekt") zijn gewone tekst en tellen niet mee.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const paginas = [];
(function zoek(map) {
  for (const naam of readdirSync(map)) {
    const pad = join(map, naam);
    if (statSync(pad).isDirectory()) zoek(pad);
    else if (naam.endsWith('.html')) paginas.push(pad);
  }
})('dist');

const fouten = [];
for (const pad of paginas) {
  const html = readFileSync(pad, 'utf8');
  if (/name="robots" content="noindex"/.test(html)) fouten.push(`${pad}: noindex staat er nog in`);
  for (const woord of ['ONTBREEKT', 'TE CONTROLEREN']) if (html.includes(woord)) fouten.push(`${pad}: bevat "${woord}"`);
  if (/class="[^"]*\bontbreekt\b/.test(html)) fouten.push(`${pad}: bevat een ontbreekt-vak`);
}
if (fouten.length) {
  console.error('FOUT: deze build mag niet live:\n- ' + fouten.join('\n- '));
  process.exit(1);
}
console.log(`ok: ${paginas.length} pagina's zonder noindex en zonder ONTBREEKT- of TE CONTROLEREN-vakken`);
