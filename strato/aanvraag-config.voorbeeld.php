<?php
// Instellingen voor het formulier "Plan een keuring".
// 1. Hernoem dit bestand naar: aanvraag-config.php
// 2. Vul hieronder het wachtwoord van de mailbox aanvraag@debruijntechniek.nl in (tussen de aanhalingstekens).
// 3. Zet het bestand op de server in dezelfde map als keuring-aanvraag.php.
// Nooit in Git zetten of rondsturen. De server laat dit bestand niet aan bezoekers zien.
return [
    'host' => 'smtp.strato.de',
    'poort' => 465,
    'gebruiker' => 'aanvraag@debruijntechniek.nl',
    'wachtwoord' => 'HIER-HET-WACHTWOORD',
];
