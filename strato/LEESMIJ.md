# Live zetten bij Strato

1. `npm ci && npm run build && npm run check:svg`
2. Upload de inhoud van `dist/` naar de webroot van debruijntechniek.nl (SFTP). `keuring-aanvraag.php` zit daarbij. Het bestaande `aanvraag.php` van de huidige site wordt niet overschreven (andere naam).
3. Maak de mailbox `aanvraag@debruijntechniek.nl` aan in het Strato-klantpaneel (als die nog niet bestaat).
4. Kopieer `strato/aanvraag-config.voorbeeld.php` naar `aanvraag-config.php`, vul het wachtwoord in
   en zet het bestand één map boven de webroot (of naast `keuring-aanvraag.php`). Niet in Git.
5. Controleer in het klantpaneel dat PHP 8.1 of hoger aan staat.
6. Test: vul het formulier op Keuring in met een foto. De mail komt binnen op aanvraag@;
   "Beantwoorden" gaat naar het adres van de klant.

Lukt het niet? Kijk in de PHP-foutlog van Strato naar regels die beginnen met `aanvraag.php` (uit keuring-aanvraag.php).
Zonder config gebruikt het script PHP `mail()`; dat werkt bij Strato niet altijd.
Max. 10 bestanden, 8 MB per bestand, 20 MB samen (alleen foto's en pdf).
Let op: de PHP-instellingen `upload_max_filesize` en `post_max_size` van het pakket moeten minstens zo groot zijn.
