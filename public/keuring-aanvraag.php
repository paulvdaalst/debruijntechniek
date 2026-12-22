<?php
/*
 * keuring-aanvraag.php: formulier "Plan een keuring" -> e-mail naar aanvraag@debruijntechniek.nl.
 * Draait op de Strato-webhosting (PHP 8). Geen externe dienst, geen database.
 * Bewust NIET aanvraag.php genoemd: dat is het bestaande script van de huidige site (Martijn); een upload mag dat niet overschrijven.
 *
 * Verzenden gaat via SMTP met inlog (smtp.strato.de, poort 465, SSL). De inloggegevens staan
 * NIET in de repository maar in aanvraag-config.php op de server (zie strato/LEESMIJ.md).
 * Zonder config valt het script terug op PHP mail(); dat werkt op Strato niet altijd.
 *
 * Antwoord: JSON voor fetch (Accept: application/json), anders een redirect terug naar de pagina.
 */

declare(strict_types=1);
date_default_timezone_set('Europe/Amsterdam');

const ONTVANGER = 'aanvraag@debruijntechniek.nl';
const TERUG = '/keuring/';
const MAX_BESTANDEN = 10;
const MAX_PER_BESTAND = 8 * 1024 * 1024;   // 8 MB
const MAX_TOTAAL = 20 * 1024 * 1024;       // 20 MB
const TOEGESTAAN = ['image/jpeg', 'image/png', 'image/heic', 'image/heif', 'image/webp', 'application/pdf'];

$wilJson = str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json');

function klaar(bool $ok, string $melding, int $code = 200): never {
    global $wilJson;
    if ($wilJson) {
        http_response_code($ok ? 200 : $code);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'melding' => $melding], JSON_UNESCAPED_UNICODE);
    } else {
        header('Location: ' . TERUG . '?aanvraag=' . ($ok ? 'verzonden' : 'fout') . '#aanvraag', true, 303);
    }
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Location: ' . TERUG . '#aanvraag', true, 303);
    exit;
}

// Spam: verborgen veld moet leeg zijn; formulier moet minstens 3 seconden open zijn geweest.
if (($_POST['_gotcha'] ?? '') !== '') klaar(true, 'ok');
$start = (int)($_POST['t'] ?? 0);
if ($start > 0 && (time() * 1000 - $start) < 3000) klaar(true, 'ok');

function veld(string $naam, int $max = 300): string {
    $w = trim((string)($_POST[$naam] ?? ''));
    $w = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $w) ?? '';
    return mb_substr($w, 0, $max);
}

$g = [
    'Adres' => veld('adres'),
    'Gebouwtype' => veld('gebouwtype', 80),
    'Zonnepanelen' => veld('zonnepanelen', 20),
    'Laatste keuring' => veld('laatste_keuring', 60),
    'Naam of organisatie' => veld('naam', 150),
    'E-mail' => veld('email', 200),
    'Telefoon' => veld('telefoon', 40),
    'Bel mij liever terug' => isset($_POST['terugbellen']) ? 'Ja' : 'Nee',
];

if ($g['Adres'] === '' || $g['Gebouwtype'] === '' || $g['Naam of organisatie'] === '') {
    klaar(false, 'Vul de velden met * in.', 422);
}
$email = filter_var($g['E-mail'], FILTER_VALIDATE_EMAIL);
if ($email === false || preg_match('/[\r\n]/', $g['E-mail'])) {
    klaar(false, 'Vul een geldig e-mailadres in.', 422);
}

// Bijlagen: vorig rapport + foto's.
$bijlagen = [];
$totaal = 0;
$finfo = new finfo(FILEINFO_MIME_TYPE);
foreach (['rapport', 'fotos'] as $sleutel) {
    if (empty($_FILES[$sleutel])) continue;
    $f = $_FILES[$sleutel];
    $namen = (array)$f['name']; $tmp = (array)$f['tmp_name']; $fout = (array)$f['error']; $groot = (array)$f['size'];
    foreach ($namen as $i => $naam) {
        if (($fout[$i] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_NO_FILE) continue;
        if ($fout[$i] !== UPLOAD_ERR_OK) klaar(false, 'Een bestand kon niet worden geüpload. Probeer kleinere foto\'s.', 413);
        if (count($bijlagen) >= MAX_BESTANDEN) klaar(false, 'Stuur maximaal ' . MAX_BESTANDEN . ' bestanden mee.', 413);
        if ($groot[$i] > MAX_PER_BESTAND) klaar(false, 'Een bestand is groter dan 8 MB.', 413);
        $totaal += $groot[$i];
        if ($totaal > MAX_TOTAAL) klaar(false, 'Alle bestanden samen zijn groter dan 20 MB.', 413);
        if (!is_uploaded_file($tmp[$i])) continue;
        $mime = $finfo->file($tmp[$i]) ?: 'application/octet-stream';
        if (!in_array($mime, TOEGESTAAN, true)) klaar(false, 'Alleen foto\'s en pdf-bestanden zijn toegestaan.', 415);
        $schoon = preg_replace('/[^A-Za-z0-9._-]+/', '_', basename((string)$naam)) ?: 'bijlage';
        $bijlagen[] = ['naam' => $schoon, 'mime' => $mime, 'data' => (string)file_get_contents($tmp[$i])];
    }
}

// Bericht opbouwen.
$tekst = "Nieuwe aanvraag via de website (Plan een keuring)\n\n";
foreach ($g as $k => $v) $tekst .= str_pad($k . ':', 22) . ($v === '' ? '-' : $v) . "\n";
$tekst .= "\nBijlagen: " . count($bijlagen) . "\nVerstuurd: " . date('d-m-Y H:i') . "\n";

$onderwerp = 'Aanvraag keuring: ' . $g['Gebouwtype'] . ', ' . $g['Adres'];
$grens = 'mbt-' . bin2hex(random_bytes(12));
$cfg = null;
foreach ([__DIR__ . '/../aanvraag-config.php', __DIR__ . '/aanvraag-config.php'] as $pad) {
    if (is_file($pad)) { $cfg = require $pad; break; }
}
$afzender = $cfg['gebruiker'] ?? ONTVANGER;

$kop = [
    'From: "Website MB Techniek" <' . $afzender . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: multipart/mixed; boundary="' . $grens . '"',
];
$body = "--$grens\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
      . chunk_split(base64_encode($tekst)) ;
foreach ($bijlagen as $b) {
    $body .= "--$grens\r\nContent-Type: {$b['mime']}; name=\"{$b['naam']}\"\r\n"
           . "Content-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"{$b['naam']}\"\r\n\r\n"
           . chunk_split(base64_encode($b['data']));
}
$body .= "--$grens--\r\n";
$onderwerpKop = '=?UTF-8?B?' . base64_encode($onderwerp) . '?=';

$gelukt = $cfg
    ? smtp_verstuur($cfg, $afzender, ONTVANGER, $onderwerpKop, $kop, $body)
    : mail(ONTVANGER, $onderwerpKop, $body, implode("\r\n", $kop), '-f' . $afzender);

if (!$gelukt) klaar(false, 'Versturen lukte niet. Bel of mail ons.', 502);
klaar(true, 'Bedankt, uw aanvraag is binnen.');

/** Minimale SMTP-client: SSL op poort 465, AUTH LOGIN. Geeft true als de server de mail accepteert. */
function smtp_verstuur(array $cfg, string $van, string $aan, string $onderwerp, array $kop, string $body): bool {
    $host = $cfg['host'] ?? 'smtp.strato.de';
    $poort = (int)($cfg['poort'] ?? 465);
    $schema = $cfg['schema'] ?? 'ssl'; // alleen voor lokaal testen: 'tcp'
    $s = @stream_socket_client("$schema://$host:$poort", $nr, $fout, 20);
    if (!$s) { error_log("aanvraag.php: geen verbinding met $host: $fout"); return false; }
    stream_set_timeout($s, 20);
    $lees = function () use ($s): string {
        $r = '';
        while (($regel = fgets($s, 515)) !== false) { $r .= $regel; if (isset($regel[3]) && $regel[3] === ' ') break; }
        return $r;
    };
    $stap = function (?string $cmd, string $verwacht) use ($s, $lees): bool {
        if ($cmd !== null) fwrite($s, $cmd . "\r\n");
        $r = $lees();
        if (!str_starts_with($r, $verwacht)) { error_log('aanvraag.php SMTP: ' . trim($r)); return false; }
        return true;
    };
    $domein = $_SERVER['SERVER_NAME'] ?? 'debruijntechniek.nl';
    $ok = $stap(null, '220')
        && $stap("EHLO $domein", '250')
        && $stap('AUTH LOGIN', '334')
        && $stap(base64_encode($cfg['gebruiker']), '334')
        && $stap(base64_encode($cfg['wachtwoord']), '235')
        && $stap("MAIL FROM:<$van>", '250')
        && $stap("RCPT TO:<$aan>", '250')
        && $stap('DATA', '354');
    if ($ok) {
        $bericht = implode("\r\n", array_merge(
            ['Date: ' . date('r'), "To: <$aan>", "Subject: $onderwerp"], $kop)) . "\r\n\r\n" . $body;
        $bericht = preg_replace('/^\./m', '..', $bericht);
        $ok = $stap($bericht . "\r\n.", '250');
    }
    fwrite($s, "QUIT\r\n");
    fclose($s);
    return $ok;
}
