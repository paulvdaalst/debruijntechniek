# De nieuwe website live zetten bij Strato

Voor Martijn. Duur: ongeveer 1 uur. Je hoeft niets te programmeren.

In de zip zitten drie dingen:

| Wat | Waarvoor |
|---|---|
| map `website` | De nieuwe site. De **inhoud** van deze map gaat naar Strato. |
| `LEESMIJ.md` | Dit stappenplan. |
| `aanvraag-config.voorbeeld.php` | Sjabloon voor het wachtwoord van het formulier. |

Er zit geen wachtwoord in de zip. Dat vul je zelf in bij stap 5.

---

## Deel A: in Strato (klantenlogin op strato.nl)

### Stap 1. Mailbox voor het formulier
1. Ga naar **E-mail** en kijk of `aanvraag@debruijntechniek.nl` bestaat.
2. Bestaat hij niet? Maak hem aan.
3. Noteer het wachtwoord van deze mailbox. Dat heb je nodig bij stap 5.

### Stap 2. Gegevens om bestanden te uploaden (SFTP)
1. Ga naar het pakket van debruijntechniek.nl en zoek **SFTP** of **SSH/SFTP-toegang**.
2. Noteer: de **server** (servernaam), de **gebruikersnaam** en het **wachtwoord**. De poort is **22**.
3. Kijk welke **map** bij debruijntechniek.nl hoort (onder **Domeinen**, "doel" of "map"). Daar staan nu de bestanden van de huidige site, zoals `index.html` en `contact.html`.

### Stap 3. PHP-versie
Zoek **PHP-versie** bij het pakket en zet die op **8.1 of hoger** (de hoogste is prima).

---

## Deel B: uploaden

Kies één manier: **B1** met Claude, of **B2** zelf met FileZilla.

### B1. Met Claude
Open Claude (een versie die bestanden op je computer en het internet kan gebruiken, zoals Claude Code of de desktop-app) en plak deze opdracht. Vul de gegevens uit stap 2 zelf in als Claude erom vraagt, niet in de chat met anderen.

> Ik wil mijn website live zetten bij Strato via SFTP (poort 22). De zip staat hier: [pad naar de zip].
> 1. Pak de zip uit.
> 2. Maak verbinding met mijn Strato-webspace en download eerst **alles** uit de map van debruijntechniek.nl naar een map `backup-oude-site` op mijn computer. Ook verborgen bestanden zoals `.htaccess`.
> 3. Upload daarna de **inhoud** van de map `website` naar die map op de server. Bestaande bestanden met dezelfde naam mogen overschreven worden. Vergeet het verborgen bestand `.htaccess` niet.
> 4. Verwijder op de server niets anders.
> 5. Stond er al een `.htaccess` op de server? Vergelijk dan de oude met de nieuwe en vertel me wat er verschilt voordat je verder gaat.
> 6. Help me daarna met stap 5 uit LEESMIJ.md (het bestand `aanvraag-config.php`).

### B2. Zelf met FileZilla
1. Installeer FileZilla (filezilla-project.org, de gratis "Client").
2. Pak de zip uit op je computer.
3. In FileZilla: **Bestand → Sitebeheer → Nieuwe site**. Protocol **SFTP**, server, poort 22, gebruikersnaam en wachtwoord uit stap 2. Klik **Verbinden**.
4. Zet aan: **Server → Verborgen bestanden tonen** (anders zie je `.htaccess` niet).
5. **Back-up:** sleep eerst alles uit de map van debruijntechniek.nl (rechts) naar een nieuwe map op je computer (links), bijvoorbeeld `backup-oude-site`.
6. **Uploaden:** open links de map `website`. Selecteer **alles wat erin staat** (niet de map zelf) en sleep het naar rechts, in de map van debruijntechniek.nl. Vraagt FileZilla of bestanden overschreven mogen worden: kies **Overschrijven**.

### Stap 4. Wat gebeurt er met de oude bestanden?
- `index.html`, `robots.txt`, `sitemap.xml`, `logo.png`, de icoontjes en een deel van de map `fonts` worden **overschreven**. Dat is goed.
- De oude pagina's (`contact.html`, `aanleg.html` enz.) blijven staan. Dat kan geen kwaad: wie zo'n oud adres opent, komt vanzelf op de nieuwe pagina terecht (dat regelt `.htaccess`). Zo blijven Google en oude links werken.
- **Laat `aanvraag.php` staan** (het oude formulier) tot het nieuwe formulier werkt.
- Opruimen mag later, als alles werkt: de oude `.html`-bestanden (behalve `index.html` en `404.html`), `stijl.css`, de mappen `svg` en `media`, en in de map `fonts` de twee bestanden die met `source-serif-4` beginnen. Dat hoeft niet.
- **Niet weggooien:** `logo.png`, `icoon-32.png`, `icoon-180.png` en de andere bestanden in `fonts`. Die gebruikt de nieuwe site ook.

---

## Deel C: formulier aanzetten

### Stap 5. Wachtwoordbestand
1. Open `aanvraag-config.voorbeeld.php` met Kladblok (Windows) of TextEdit (Mac, kies "Opmaak → Maak platte tekst").
2. Vervang `HIER-HET-WACHTWOORD` door het wachtwoord van de mailbox uit stap 1. Laat de aanhalingstekens staan.
3. Sla op als **`aanvraag-config.php`** (zonder ".voorbeeld").
4. Upload dit bestand naar dezelfde map op de server als `keuring-aanvraag.php`.
5. Bewaar het niet in je mail of in een gedeelde map.

---

## Deel D: controleren (10 minuten)

1. Open **debruijntechniek.nl** op je telefoon en computer. Zie je de nieuwe site? Zie je nog de oude, ververs dan de pagina (of wacht een paar minuten).
2. Open **debruijntechniek.nl/contact.html**. Je moet automatisch op de nieuwe contactpagina komen.
3. Vul op **Keuring** het formulier in met je eigen gegevens en één foto. Binnen een paar minuten moet er een mail in `aanvraag@` staan. Op "Beantwoorden" klikken moet naar jouw eigen adres gaan.
4. Werkt alles? Dan mag het oude `aanvraag.php` weg.

## Als iets niet werkt
- **De site ziet er kapot uit of geeft een foutmelding:** zet de back-up terug (alles uit `backup-oude-site` terug naar de server) en laat het Paul weten.
- **Het formulier geeft een foutmelding:** controleer het wachtwoord in `aanvraag-config.php` en of de PHP-versie 8.1 of hoger is. Werkt het dan nog niet, kijk in Strato bij de foutmeldingen (logbestanden) van PHP naar regels met `aanvraag.php`, en stuur die naar Paul.
- **Grote foto's lukken niet:** het formulier accepteert maximaal 10 bestanden, 8 MB per stuk en 20 MB samen.

---

## Voor de ontwikkelaar
- Livegangversie bouwen: `npm ci && npm run zip:live` → `livegang/mb-techniek-site-JJJJ-MM-DD.zip`.
  `build:live` zet `LIVE=1`: geen `noindex`, wel canonical-links en een robots.txt die alles toestaat.
  Een gewone `npm run build` (Netlify-previews) houdt `noindex` en een robots.txt die alles blokkeert.
- `public/.htaccess`: 301-doorverwijzingen van de oude `.html`-adressen, 404-pagina, en blokkade van `aanvraag-config.php`.
- Formulier: `public/keuring-aanvraag.php` mailt via smtp.strato.de:465 met inlog. Bewust niet `aanvraag.php`: dat is het script van de vorige site.
