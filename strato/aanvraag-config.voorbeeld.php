<?php
// Kopieer naar aanvraag-config.php op de server: bij voorkeur één map BOVEN de webroot,
// anders naast aanvraag.php. Nooit in Git zetten.
return [
    'host' => 'smtp.strato.de',
    'poort' => 465,
    'gebruiker' => 'aanvraag@debruijntechniek.nl', // volledig e-mailadres = inlognaam
    'wachtwoord' => 'HIER-HET-WACHTWOORD-VAN-DE-MAILBOX',
];
