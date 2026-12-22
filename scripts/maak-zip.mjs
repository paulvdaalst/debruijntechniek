// Maakt livegang/mb-techniek-site-JJJJ-MM-DD.zip met:
//   website/                      inhoud van dist/ (dit gaat naar Strato)
//   LEESMIJ.md                    stappenplan voor de eigenaar
//   aanvraag-config.voorbeeld.php sjabloon voor de mail-instellingen (zonder wachtwoord)
// Gebruik: npm run zip:live   (bouwt eerst de livegangversie)
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';

if (readFileSync('dist/index.html', 'utf8').includes('name="robots" content="noindex"')) {
  console.error('FOUT: dist is geen livegangversie (noindex staat er nog in). Gebruik npm run zip:live.');
  process.exit(1);
}
const datum = new Date().toISOString().slice(0, 10);
const map = 'livegang/tmp';
rmSync(map, { recursive: true, force: true });
mkdirSync(map, { recursive: true });
cpSync('dist', `${map}/website`, { recursive: true });
cpSync('strato/LEESMIJ.md', `${map}/LEESMIJ.md`);
cpSync('strato/aanvraag-config.voorbeeld.php', `${map}/aanvraag-config.voorbeeld.php`);
if (existsSync(`${map}/website/aanvraag-config.php`)) { console.error('FOUT: wachtwoordbestand in dist'); process.exit(1); }
const zip = `../mb-techniek-site-${datum}.zip`;
rmSync(`livegang/mb-techniek-site-${datum}.zip`, { force: true });
execFileSync('zip', ['-rq', zip, '.'], { cwd: map, stdio: 'inherit' });
rmSync(map, { recursive: true, force: true });
console.log(`Klaar: livegang/mb-techniek-site-${datum}.zip`);
