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

### Stap 2. Gegevens om bestanden te uploaden (SFTP, alleen nodig voor de reserveroute)
1. Ga naar het pakket van debruijntechniek.nl en zoek **SFTP** of **SSH/SFTP-toegang**.
2. Noteer: de **server** (servernaam), de **gebruikersnaam** en het **wachtwoord**. De poort is **22**.
3. Kijk welke **map** bij debruijntechniek.nl hoort (onder **Domeinen**, "doel" of "map"). Daar staan nu de bestanden van de huidige site, zoals `index.html` en `contact.html`.

### Stap 3. PHP-versie
Zoek **PHP-versie** bij het pakket en zet die op **8.1 of hoger** (de hoogste is prima).

---

## Deel B: uploaden

Hoofdroute: **B1, met de Strato-connector in Claude** (zoals je de huidige site ook online hebt gezet).
Reserve: **B2, zelf met FileZilla**, als de connector iets niet kan.

### B1. Met de Strato-connector in Claude
Open Claude, zet de Strato-connector aan en plak deze opdracht. Voeg de zip toe aan het gesprek (ongeveer 27 MB). Weigert Claude de zip omdat hij te groot is, pak hem dan uit en geef Claude de map.

> Ik wil de nieuwe website van debruijntechniek.nl live zetten via de Strato-connector. De zip zit bij dit bericht. Werk in deze volgorde en stop als iets niet lukt:
>
> **1. Eerst controleren, nog niets veranderen.** Zoek uit en vertel me of de connector dit allemaal kan:
> - een volledige back-up downloaden van de map van debruijntechniek.nl, inclusief verborgen bestanden zoals `.htaccess`;
> - verborgen bestanden uploaden (de nieuwe site heeft een `.htaccess`);
> - afbeeldingen (`.jpg`, `.png`, `.webp`), lettertypen (`.woff2`) en `.php`-bestanden uploaden;
> - grote bestanden uploaden: de map `video` bevat filmpjes tot ongeveer 9 MB per stuk;
> - mappen aanmaken (de nieuwe site heeft submappen zoals `keuring/` en `_astro/`).
>
> **Kan één van deze dingen niet? Stop dan hier en verander niets op de server.** Zeg welk onderdeel niet lukt. Dan gebruik ik FileZilla (B2 in LEESMIJ.md).
>
> **2. Back-up.** Download alles uit de map van debruijntechniek.nl naar mijn computer, in een map `backup-oude-site`. Laat me zien hoeveel bestanden het zijn.
>
> **3. Uploaden.** Pak de zip uit. Upload de **inhoud** van de map `website` (niet de map zelf) naar de map van debruijntechniek.nl. Bestanden met dezelfde naam mogen overschreven worden. Verwijder niets anders.
>
> **4. Oude `.htaccess`?** Stond er al een `.htaccess` op de server, vertel me dan vóór het overschrijven wat er in de oude stond.
>
> **5. Controle.** Vergelijk de lijst bestanden op de server met de map `website` en meld wat ontbreekt.
>
> **6.** Help me daarna met stap 5 uit LEESMIJ.md (het bestand `aanvraag-config.php`). Vraag het wachtwoord pas op het moment dat het nodig is, en zet het nergens anders neer.

### B2. Reserve: zelf met FileZilla
Gebruik dit als de connector bij stap 1 iets niet kan. Je hebt de SFTP-gegevens uit stap 2 nodig.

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
