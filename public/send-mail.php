<?php
/**
 * Simply Switch - Sicherer E-Mail- & Dateianhang-Handler für Raidboxes
 * Empfängt Formulardaten und Datei-Uploads aus der React-Anwendung
 * und versendet eine formatierte Multipart-E-Mail an kegler@simply-switch.de
 */

// CORS-Header für die Webanwendung
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Accept");
header("Content-Type: application/json; charset=UTF-8");

// Preflight-Anfragen direkt beantworten
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Nur POST-Anfragen erlauben
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["erfolg" => false, "fehler" => "Nur POST-Anfragen sind erlaubt."]);
    exit;
}

// 1. Spam-Schutz: Honeypot-Feld prüfen
$honeypot = isset($_POST['webseite_url']) ? trim($_POST['webseite_url']) : '';
if (!empty($honeypot)) {
    // Spam-Bot erkannt - stillschweigend Erfolg vortäuschen
    echo json_encode(["erfolg" => true, "nachricht" => "Vielen Dank! Deine Anfrage wurde erfolgreich gesendet."]);
    exit;
}

// 2. Pflichtfelder & Formulardaten auslesen
$empfaenger = "kegler@simply-switch.de";
$kategorie = isset($_POST['kategorie']) ? htmlspecialchars(trim($_POST['kategorie'])) : 'Allgemeine Anfrage';
// Betreff als reiner UTF-8 Text ohne HTML-Entities
$betreff = isset($_POST['betreff']) ? strip_tags(trim($_POST['betreff'])) : 'Neue Anfrage über Simply Switch';
$name = isset($_POST['name']) ? htmlspecialchars(trim($_POST['name'])) : '';
$email = isset($_POST['email']) ? filter_var(trim($_POST['email']), FILTER_SANITIZE_EMAIL) : '';
$telefon = isset($_POST['telefon']) ? htmlspecialchars(trim($_POST['telefon'])) : '';
$nachricht = isset($_POST['nachricht']) ? htmlspecialchars(trim($_POST['nachricht'])) : '';
$policenNummer = isset($_POST['policenNummer']) ? htmlspecialchars(trim($_POST['policenNummer'])) : '';
$schadensart = isset($_POST['schadensart']) ? htmlspecialchars(trim($_POST['schadensart'])) : '';
$schadensdatum = isset($_POST['schadensdatum']) ? htmlspecialchars(trim($_POST['schadensdatum'])) : '';
$terminDatum = isset($_POST['terminDatum']) ? htmlspecialchars(trim($_POST['terminDatum'])) : '';
$terminUhrzeit = isset($_POST['terminUhrzeit']) ? htmlspecialchars(trim($_POST['terminUhrzeit'])) : '';
$terminArt = isset($_POST['terminArt']) ? htmlspecialchars(trim($_POST['terminArt'])) : '';
$zeitstempel = date("d.m.Y H:i:s");

// Fallback für Termindaten aus dem Nachrichtentext (falls nicht separat übergeben)
if (empty($terminDatum)) {
    if (preg_match('/(?:Bevorzugtes Datum|Wunsch-Tag):\s*([0-9]{4}-[0-9]{2}-[0-9]{2}|[0-9]{2}\.[0-9]{2}\.[0-9]{4})/i', $nachricht, $datumMatches)) {
        $terminDatum = trim($datumMatches[1]);
    }
}
if (empty($terminUhrzeit)) {
    if (preg_match('/(?:Bevorzugtes Zeitfenster|Wunsch-Uhrzeit|Bevorzugte Uhrzeit):\s*([^\n\r]+)/i', $nachricht, $zeitMatches)) {
        $terminUhrzeit = trim($zeitMatches[1]);
    }
}
if (empty($terminArt) && stripos($kategorie, 'Termin') !== false) {
    $terminArt = $kategorie;
}

// Mindestvalidierung: Name und mindestens eine Kontaktmöglichkeit (E-Mail oder Telefon)
if (empty($name) || (empty($email) && empty($telefon))) {
    http_response_code(400);
    echo json_encode(["erfolg" => false, "fehler" => "Bitte gib deinen Namen sowie eine E-Mail-Adresse oder Telefonnummer an."]);
    exit;
}

// 2.1 Kalenderdatei (.ics) vorbereiten, falls ein Termindatum angegeben ist
$hatTermin = !empty($terminDatum) && $terminDatum !== 'Flexibel' && $terminDatum !== 'Möglichst bald';
$icsInhalt = null;
$terminFormatiert = "";

if ($hatTermin) {
    // Zeitzone für Berechnungen auf Deutschland setzen
    $zeitzone = new DateTimeZone('Europe/Berlin');

    // Datum parsen
    $datumObj = null;
    if (preg_match('/^\d{4}-\d{2}-\d{2}$/', $terminDatum)) {
        $datumObj = DateTime::createFromFormat('Y-m-d', $terminDatum, $zeitzone);
    } elseif (preg_match('/^\d{2}\.\d{2}\.\d{4}$/', $terminDatum)) {
        $datumObj = DateTime::createFromFormat('d.m.Y', $terminDatum, $zeitzone);
    }

    if ($datumObj) {
        // Start- und Endzeit intelligent anhand des Strings ermitteln
        $startStunde = 10;
        $startMinute = 0;
        $dauerMinuten = 45;

        if (!empty($terminUhrzeit)) {
            if (preg_match('/(\d{1,2}):(\d{2})/', $terminUhrzeit, $zeitFund)) {
                $startStunde = (int)$zeitFund[1];
                $startMinute = (int)$zeitFund[2];
            } elseif (stripos($terminUhrzeit, 'Vormittag') !== false || stripos($terminUhrzeit, '08:') !== false) {
                $startStunde = 9;
                $startMinute = 0;
            } elseif (stripos($terminUhrzeit, 'Nachmittag') !== false || stripos($terminUhrzeit, '13:') !== false || stripos($terminUhrzeit, '14:') !== false) {
                $startStunde = 14;
                $startMinute = 0;
            } elseif (stripos($terminUhrzeit, 'Spätnachmittag') !== false || stripos($terminUhrzeit, '17:') !== false || stripos($terminUhrzeit, '18:') !== false) {
                $startStunde = 17;
                $startMinute = 0;
            }
        }

        $datumObj->setTime($startStunde, $startMinute, 0);
        $startZeitstempel = $datumObj->getTimestamp();
        $endZeitstempel = $startZeitstempel + ($dauerMinuten * 60);

        $terminFormatiert = $datumObj->format('d.m.Y') . ' um ' . $datumObj->format('H:i') . ' Uhr';
        if (!empty($terminUhrzeit) && $terminUhrzeit !== 'Flexibel' && $terminUhrzeit !== 'Möglichst bald') {
            $terminFormatiert .= ' (' . htmlspecialchars($terminUhrzeit) . ')';
        }

        // ICS-Felder vorbereiten
        $eventTitel = "Simply Switch: " . (!empty($terminArt) ? $terminArt : "Terminanfrage") . " - {$name}";
        $eventOrt = !empty($telefon) ? "Telefon: {$telefon}" : "Online-Beratung";
        if (stripos($terminArt, 'Video') !== false) {
            $eventOrt = "Online-Videoberatung (Teams / Zoom)";
        } elseif (stripos($terminArt, 'Vor Ort') !== false || stripos($terminArt, 'Persönlich') !== false) {
            $eventOrt = "Persönliche Abstimmung / Vor Ort nach Vereinbarung";
        }

        $eventBeschreibung = "Kunde: {$name}\n";
        if (!empty($telefon)) $eventBeschreibung .= "Telefon: {$telefon}\n";
        if (!empty($email)) $eventBeschreibung .= "E-Mail: {$email}\n";
        if (!empty($terminArt)) $eventBeschreibung .= "Art: {$terminArt}\n";
        if (!empty($terminUhrzeit)) $eventBeschreibung .= "Wunsch-Zeitfenster: {$terminUhrzeit}\n";
        if (!empty($nachricht)) $eventBeschreibung .= "\nAnmerkungen des Kunden:\n{$nachricht}\n";

        // RFC 5545 iCalendar Payload generieren
        $uid = "simplyswitch-" . md5(uniqid(mt_rand(), true)) . "@simply-switch.de";
        $dtstamp = gmdate('Ymd\THis\Z');
        $dtstart = gmdate('Ymd\THis\Z', $startZeitstempel);
        $dtend = gmdate('Ymd\THis\Z', $endZeitstempel);

        $safeSummary = str_replace(["\r", "\n", ",", ";"], ["", "", "\\,", "\\;"], $eventTitel);
        $safeOrt = str_replace(["\r", "\n", ",", ";"], ["", "", "\\,", "\\;"], $eventOrt);
        $safeDesc = str_replace(["\r\n", "\r", "\n", ",", ";"], ["\\n", "\\n", "\\n", "\\,", "\\;"], $eventBeschreibung);
        $safeName = str_replace(["\r", "\n", ",", ";"], ["", "", "", ""], $name);

        $icsInhalt = "BEGIN:VCALENDAR\r\n";
        $icsInhalt .= "VERSION:2.0\r\n";
        $icsInhalt .= "PRODID:-//Simply Switch//Terminbuchung//DE\r\n";
        $icsInhalt .= "CALSCALE:GREGORIAN\r\n";
        $icsInhalt .= "METHOD:REQUEST\r\n";
        $icsInhalt .= "BEGIN:VEVENT\r\n";
        $icsInhalt .= "UID:{$uid}\r\n";
        $icsInhalt .= "DTSTAMP:{$dtstamp}\r\n";
        $icsInhalt .= "DTSTART:{$dtstart}\r\n";
        $icsInhalt .= "DTEND:{$dtend}\r\n";
        $icsInhalt .= "SUMMARY:{$safeSummary}\r\n";
        $icsInhalt .= "DESCRIPTION:{$safeDesc}\r\n";
        $icsInhalt .= "LOCATION:{$safeOrt}\r\n";
        $icsInhalt .= "ORGANIZER;CN=Sven Kegler - Simply Switch:mailto:kegler@simply-switch.de\r\n";
        if (!empty($email) && stripos($email, 'kunde-ohne-mail') === false) {
            $icsInhalt .= "ATTENDEE;CUTYPE=INDIVIDUAL;ROLE=REQ-PARTICIPANT;PARTSTAT=ACCEPTED;CN={$safeName}:mailto:{$email}\r\n";
        }
        $icsInhalt .= "STATUS:CONFIRMED\r\n";
        $icsInhalt .= "SEQUENCE:0\r\n";
        $icsInhalt .= "TRANSP:OPAQUE\r\n";
        $icsInhalt .= "END:VEVENT\r\n";
        $icsInhalt .= "END:VCALENDAR\r\n";
    }
}

// 3. E-Mail-Inhalt (HTML & Klartext) formatieren
$kalenderBannerHtml = "";
if ($hatTermin && !empty($terminFormatiert)) {
    $kalenderBannerHtml = "
    <table role='presentation' cellspacing='0' cellpadding='0' border='0' width='100%' style='margin-bottom: 20px; background: linear-gradient(135deg, #0253ee 0%, #0036a7 100%); border-radius: 10px; color: #ffffff; overflow: hidden; box-shadow: 0 4px 12px rgba(2,83,238,0.15);' bgcolor='#0253ee'>
        <tr>
            <td style='padding: 16px 20px; color: #ffffff;'>
                <div style='font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #93c5fd; font-weight: 700; margin-bottom: 4px;'>📅 Wunschtermin vereinbart</div>
                <div style='font-size: 17px; font-weight: 700; color: #ffffff; margin-bottom: 6px;'>{$terminFormatiert}</div>
                <div style='font-size: 13px; color: #e0e7ff; margin-bottom: 10px;'>" . (!empty($terminArt) ? "Art: <strong>{$terminArt}</strong>" : "Kategorie: <strong>{$kategorie}</strong>") . "</div>
                <div style='font-size: 12px; background: rgba(255,255,255,0.15); padding: 8px 12px; border-radius: 6px; color: #ffffff; border: 1px solid rgba(255,255,255,0.25); line-height: 1.4;'>
                    💡 <strong>1-Klick-Kalendereintrag:</strong> Die Datei <code>termin.ics</code> ist angehängt. In Apple Mail / Outlook einfach oben auf <strong>„Hinzufügen“</strong> tippen!
                </div>
            </td>
        </tr>
    </table>";
}

$htmlText = "
<!DOCTYPE html>
<html lang='de'>
<head>
    <meta charset='UTF-8'>
    <meta name='viewport' content='width=device-width, initial-scale=1.0'>
    <meta name='color-scheme' content='light'>
    <meta name='supported-color-schemes' content='light'>
    <title>Neue Online-Meldung</title>
    <style>
        :root { color-scheme: light; supported-color-schemes: light; }
        body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
        table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
        img { -ms-interpolation-mode: bicubic; border: 0; outline: none; text-decoration: none; }
        a { text-decoration: none; }
    </style>
</head>
<body style='margin: 0; padding: 20px; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #1a202c;' bgcolor='#f8fafc'>
    <table role='presentation' cellspacing='0' cellpadding='0' border='0' align='center' width='100%' style='max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05);' bgcolor='#ffffff'>
        <!-- Weißer Header-Bereich -->
        <tr>
            <td bgcolor='#ffffff' style='background-color: #ffffff; padding: 28px 20px 22px 20px; text-align: center; border-bottom: 2px solid #e8effd;'>
                <a href='https://simply-switch.de' target='_blank' style='text-decoration: none; display: inline-block; border: 0; outline: none;'>
                    <img src='https://simply-switch.de/logo_simply.png' alt='Simply Switch' width='200' style='width: 200px; max-width: 200px; height: auto; display: block; margin: 0 auto 10px auto; border: 0; outline: none;' />
                </a>
                <div style='font-size: 14px; font-weight: 700; color: #0253ee; margin: 0 0 8px 0; cursor: default;'>Sven Kegler • Dein unabhängiger Versicherungsmakler</div>
                <h2 style='margin: 0; font-size: 18px; font-weight: 700; color: #0a1930;'>Neue Online-Meldung über die Website</h2>
                <div style='font-size: 12px; color: #64748b; margin-top: 4px;'>Eingegangen am {$zeitstempel} Uhr</div>
            </td>
        </tr>
        <tr>
            <td bgcolor='#ffffff' style='background-color: #ffffff; padding: 24px;'>
                {$kalenderBannerHtml}
                <table role='presentation' cellspacing='0' cellpadding='0' border='0' width='100%' style='border-collapse: collapse; margin-bottom: 20px;'>
                    <tr>
                        <td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; font-weight: 600; color: #4a5568; width: 35%; background-color: #f8fafc;' bgcolor='#f8fafc'>Kategorie:</td>
                        <td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; color: #1a202c;'><strong>{$kategorie}</strong></td>
                    </tr>
                    <tr>
                        <td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; font-weight: 600; color: #4a5568; width: 35%; background-color: #f8fafc;' bgcolor='#f8fafc'>Kunde / Absender:</td>
                        <td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; color: #1a202c;'><strong>{$name}</strong></td>
                    </tr>
                    <tr>
                        <td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; font-weight: 600; color: #4a5568; width: 35%; background-color: #f8fafc;' bgcolor='#f8fafc'>E-Mail-Adresse:</td>
                        <td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px;'><a href='mailto:{$email}' style='color: #0253ee; text-decoration: none; font-weight: 600;'>{$email}</a></td>
                    </tr>
                    " . (!empty($telefon) ? "<tr><td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; font-weight: 600; color: #4a5568; width: 35%; background-color: #f8fafc;' bgcolor='#f8fafc'>Telefonnummer:</td><td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px;'><a href='tel:{$telefon}' style='color: #0253ee; text-decoration: none; font-weight: 600;'>{$telefon}</a></td></tr>" : "") . "
                    " . (!empty($terminDatum) ? "<tr><td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; font-weight: 600; color: #4a5568; width: 35%; background-color: #f8fafc;' bgcolor='#f8fafc'>Wunschtermin:</td><td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; color: #0253ee; font-weight: 700;'>{$terminDatum}" . (!empty($terminUhrzeit) ? " ({$terminUhrzeit})" : "") . "</td></tr>" : "") . "
                    " . (!empty($policenNummer) ? "<tr><td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; font-weight: 600; color: #4a5568; width: 35%; background-color: #f8fafc;' bgcolor='#f8fafc'>Versicherungsnummer:</td><td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; color: #1a202c;'>{$policenNummer}</td></tr>" : "") . "
                    " . (!empty($schadensart) ? "<tr><td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; font-weight: 600; color: #4a5568; width: 35%; background-color: #f8fafc;' bgcolor='#f8fafc'>Schadensart:</td><td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; color: #1a202c;'>{$schadensart}</td></tr>" : "") . "
                    " . (!empty($schadensdatum) ? "<tr><td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; font-weight: 600; color: #4a5568; width: 35%; background-color: #f8fafc;' bgcolor='#f8fafc'>Schadensdatum:</td><td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; color: #1a202c;'>{$schadensdatum}</td></tr>" : "") . "
                </table>
                <div style='font-weight: 600; color: #2d3748; margin-top: 16px; font-size: 14px;'>Mitteilung / Details:</div>
                <div style='background-color: #f8fafc; border-left: 4px solid #0253ee; padding: 14px 16px; margin-top: 8px; border-radius: 4px; font-size: 14px; white-space: pre-wrap; color: #1e293b; line-height: 1.6;' bgcolor='#f8fafc'>" . nl2br($nachricht) . "</div>
            </td>
        </tr>
        <tr>
            <td bgcolor='#f8fafc' style='background-color: #f8fafc; padding: 14px 24px; font-size: 12px; color: #718096; text-align: center; border-top: 1px solid #edf2f7;'>
                Diese Nachricht wurde sicher über das Online-Portal auf <a href='https://simply-switch.de' target='_blank' style='color: #0253ee; text-decoration: none; font-weight: 600;'>simply-switch.de</a> versendet.
            </td>
        </tr>
    </table>
</body>
</html>
";

// 4. Multipart MIME Boundary vorbereiten (für Anhänge & Kalender)
$trennzeichen = "SS_" . md5(uniqid(time()));
$encodedBetreff = "=?UTF-8?B?" . base64_encode($betreff) . "?=";
$nameClean = preg_replace('/[\r\n]+/', '', strip_tags($name));
$fromHeader = "From: Simply Switch Website <kegler@simply-switch.de>\r\n";
$replyToHeader = (!empty($email) && filter_var($email, FILTER_VALIDATE_EMAIL) && stripos($email, 'kunde-ohne-mail') === false)
    ? "Reply-To: =?UTF-8?B?" . base64_encode($nameClean) . "?= <{$email}>\r\n"
    : "Reply-To: kegler@simply-switch.de\r\n";

// 5. Angehängte Dateien & Kalendereintrag verarbeiten
$angehaengteDateienZaehler = 0;
$dateienTeile = "";

// 5.1 Falls Kalenderdatei (.ics) vorhanden, als Anhang hinzufügen
if (!empty($icsInhalt)) {
    $icsBase64 = chunk_split(base64_encode($icsInhalt));
    $dateienTeile .= "--{$trennzeichen}\r\n";
    $dateienTeile .= "Content-Type: text/calendar; charset=UTF-8; method=REQUEST; name=\"termin.ics\"\r\n";
    $dateienTeile .= "Content-Transfer-Encoding: base64\r\n";
    $dateienTeile .= "Content-Disposition: attachment; filename=\"termin.ics\"\r\n\r\n";
    $dateienTeile .= $icsBase64 . "\r\n\r\n";
    $angehaengteDateienZaehler++;
}

// 5.2 Upload-Dateien verarbeiten
if (isset($_FILES['dateien']) && is_array($_FILES['dateien']['name'])) {
    $anzahlDateien = count($_FILES['dateien']['name']);
    for ($i = 0; $i < $anzahlDateien; $i++) {
        if ($_FILES['dateien']['error'][$i] === UPLOAD_ERR_OK) {
            $dateiname = basename($_FILES['dateien']['name'][$i]);
            $tmpPfad = $_FILES['dateien']['tmp_name'][$i];
            $dateiTyp = $_FILES['dateien']['type'][$i] ?: 'application/octet-stream';
            $dateiInhalt = file_get_contents($tmpPfad);
            $dateiInhaltBase64 = chunk_split(base64_encode($dateiInhalt));

            $dateienTeile .= "--{$trennzeichen}\r\n";
            $dateienTeile .= "Content-Type: {$dateiTyp}; name=\"{$dateiname}\"\r\n";
            $dateienTeile .= "Content-Transfer-Encoding: base64\r\n";
            $dateienTeile .= "Content-Disposition: attachment; filename=\"{$dateiname}\"\r\n\r\n";
            $dateienTeile .= $dateiInhaltBase64 . "\r\n\r\n";
            $angehaengteDateienZaehler++;
        }
    }
}

if ($angehaengteDateienZaehler > 0) {
    // Multipart mit Anhängen
    $headers = "MIME-Version: 1.0\r\n";
    $headers .= $fromHeader;
    $headers .= $replyToHeader;
    $headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";
    $headers .= "Content-Type: multipart/mixed; boundary=\"{$trennzeichen}\"\r\n";

    $nachrichtenKoerper = "--{$trennzeichen}\r\n";
    $nachrichtenKoerper .= "Content-Type: text/html; charset=UTF-8\r\n";
    $nachrichtenKoerper .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
    $nachrichtenKoerper .= $htmlText . "\r\n\r\n";
    $nachrichtenKoerper .= $dateienTeile;
    $nachrichtenKoerper .= "--{$trennzeichen}--";
} else {
    // Direkter HTML-Versand ohne Multipart-Overhead (optimale Kompatibilität für Postfix / Raidboxes)
    $headers = "MIME-Version: 1.0\r\n";
    $headers .= $fromHeader;
    $headers .= $replyToHeader;
    $headers .= "Content-Type: text/html; charset=UTF-8\r\n";
    $headers .= "Content-Transfer-Encoding: 8bit\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";

    $nachrichtenKoerper = $htmlText;
}

// 6. E-Mail an Sven Kegler versenden (mit Fallback auf Standard-Mail)
$mailErfolg = @mail($empfaenger, $encodedBetreff, $nachrichtenKoerper, $headers, "-f kegler@simply-switch.de");
if (!$mailErfolg) {
    $mailErfolg = @mail($empfaenger, $encodedBetreff, $nachrichtenKoerper, $headers);
}

// 7. Lokales Backup der Anfrage speichern (für 100% Ausfallsicherheit)
$backupEintrag = [
    "zeit" => date("Y-m-d H:i:s"),
    "kategorie" => $kategorie,
    "betreff" => $betreff,
    "name" => $name,
    "email" => $email,
    "telefon" => $telefon,
    "nachricht" => $nachricht,
    "policenNummer" => $policenNummer,
    "schadensart" => $schadensart,
    "schadensdatum" => $schadensdatum,
    "terminDatum" => $terminDatum,
    "terminUhrzeit" => $terminUhrzeit,
    "terminArt" => $terminArt,
    "hat_ics" => !empty($icsInhalt),
    "mail_gesendet" => $mailErfolg
];
@file_put_contents(__DIR__ . '/.anfragen_backup.log', json_encode($backupEintrag, JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);

// 8. Automatische Bestätigungs-E-Mail an den Kunden (Autoresponder)
if (!empty($email) && filter_var($email, FILTER_VALIDATE_EMAIL) && stripos($email, 'kunde-ohne-mail') === false) {
    $kundenBetreff = !empty($terminFormatiert) 
        ? "Bestätigung: Dein Wunschtermin bei Simply Switch ist eingegangen" 
        : "Bestätigung: Deine Anfrage bei Simply Switch ist eingegangen";
    
    $kundenNameSicher = !empty($name) ? htmlspecialchars($name, ENT_QUOTES, 'UTF-8') : "liebe Kundin, lieber Kunde";

    $kundenTerminBoxHtml = "";
    if (!empty($terminFormatiert)) {
        $kundenTerminBoxHtml = "
        <div style='background-color: #f0f7ff; border: 1px solid #bae6fd; border-radius: 8px; padding: 14px 16px; margin: 18px 0;'>
            <div style='font-size: 14px; font-weight: 700; color: #0369a1; margin-bottom: 4px;'>📅 Dein angefragter Wunschtermin:</div>
            <div style='font-size: 15px; font-weight: 700; color: #0a1930; margin-bottom: 6px;'>{$terminFormatiert}</div>
            <div style='font-size: 12px; color: #0284c7; line-height: 1.4;'>
                Wir haben dir den Kalendereintrag (<code>termin.ics</code>) als Anhang beigefügt – so kannst du ihn mit 1 Klick direkt in deinen Kalender (Apple Kalender, Google Calendar, Outlook) speichern.
            </div>
        </div>";
    }

    $kundenTarifBoxHtml = "";
    if (stripos($kategorie, 'Tarif-Rechner') !== false) {
        $kundenTarifBoxHtml = "
        <div style='background-color: #f0f7ff; border: 1px solid #bae6fd; border-radius: 10px; padding: 16px; margin: 18px 0;'>
            <div style='font-size: 14px; font-weight: 700; color: #0253ee; margin-bottom: 6px;'>🎯 Deine berechneten Eckdaten aus dem Tarif-Rechner:</div>
            <div style='font-size: 13px; color: #334155; line-height: 1.6; white-space: pre-line;'>" . nl2br(htmlspecialchars($nachricht, ENT_QUOTES, 'UTF-8')) . "</div>
        </div>";
    }

    $kundenHtml = "
    <!DOCTYPE html>
    <html lang='de'>
    <head>
        <meta charset='UTF-8'>
        <meta name='viewport' content='width=device-width, initial-scale=1.0'>
        <meta name='color-scheme' content='light'>
        <meta name='supported-color-schemes' content='light'>
        <title>Eingangsbestätigung Simply Switch</title>
        <style>
            :root { color-scheme: light; supported-color-schemes: light; }
            body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
            table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
            img { -ms-interpolation-mode: bicubic; border: 0; outline: none; text-decoration: none; }
            a { text-decoration: none; }
        </style>
    </head>
    <body style='margin: 0; padding: 20px; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #1e293b;' bgcolor='#f8fafc'>
        <table role='presentation' cellspacing='0' cellpadding='0' border='0' align='center' width='100%' style='max-width: 580px; margin: 0 auto; background-color: #ffffff; border-radius: 14px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 16px rgba(0,0,0,0.05);' bgcolor='#ffffff'>
            <!-- Header: Weißer Hintergrund -->
            <tr>
                <td bgcolor='#ffffff' style='background-color: #ffffff; padding: 28px 20px 22px 20px; text-align: center; border-bottom: 2px solid #e8effd;'>
                    <a href='https://simply-switch.de' target='_blank' style='text-decoration: none; display: inline-block; border: 0; outline: none;'>
                        <img src='https://simply-switch.de/logo_simply.png' alt='Simply Switch' width='200' style='width: 200px; max-width: 200px; height: auto; display: block; margin: 0 auto 10px auto; border: 0; outline: none;' />
                    </a>
                    <div style='font-size: 14px; color: #0253ee; font-weight: 700; letter-spacing: 0.2px; cursor: default;'>Sven Kegler • Dein unabhängiger Versicherungsmakler</div>
                </td>
            </tr>
            
            <!-- Content -->
            <tr>
                <td bgcolor='#ffffff' style='background-color: #ffffff; padding: 28px 24px;'>
                    <div style='font-size: 18px; font-weight: 700; color: #0a1930; margin-bottom: 14px;'>Hallo {$kundenNameSicher},</div>
                    
                    <p style='font-size: 14px; line-height: 1.65; color: #475569; margin: 0 0 16px 0;'>
                        vielen Dank für deine Nachricht über unsere Website zum Bereich <strong>" . htmlspecialchars($kategorie, ENT_QUOTES, 'UTF-8') . "</strong>. Deine Anfrage ist erfolgreich bei mir eingegangen.
                    </p>
                    
                    {$kundenTerminBoxHtml}
                    {$kundenTarifBoxHtml}

                    <p style='font-size: 14px; line-height: 1.65; color: #475569; margin: 0 0 16px 0;'>
                        <strong style='color: #0a1930;'>Wie geht es jetzt weiter?</strong><br>
                        Ich prüfe deine Konfiguration persönlich und ermittle die passgenauen Tarife aus unserem neutralen Maklervergleich. Du erhältst dein individuelles Auswertungsangebot in der Regel innerhalb von <strong>24 bis 48 Stunden</strong> direkt per E-Mail.
                    </p>

                    <p style='font-size: 14px; line-height: 1.65; color: #475569; margin: 0 0 16px 0;'>
                        Solltest du vorab eine dringende Ergänzung oder Frage haben, antworte einfach direkt auf diese E-Mail.
                    </p>

                    <div style='margin-top: 24px; padding-top: 18px; border-top: 1px solid #f1f5f9; font-size: 14px; color: #334155;'>
                        Herzliche Grüße,<br>
                        <strong style='color: #0a1930;'>Sven Kegler</strong><br>
                        <span style='color: #64748b; font-size: 13px;'>simply switch Versicherungsmakler</span>
                    </div>
                </td>
            </tr>

            <!-- Footer -->
            <tr>
                <td bgcolor='#f8f9fc' style='background-color: #f8f9fc; padding: 18px 20px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; line-height: 1.5;'>
                    <strong style='color: #334155;'>simply switch Versicherungsmakler</strong><br>
                    Sven Kegler • Kirchstraße 10 • 65627 Elbtal<br>
                    <a href='https://simply-switch.de' target='_blank' style='color: #0253ee; text-decoration: none; font-weight: 600;'>www.simply-switch.de</a>
                </td>
            </tr>
        </table>
    </body>
    </html>";

    $kundenEncodedBetreff = "=?UTF-8?B?" . base64_encode($kundenBetreff) . "?=";
    
    // Kunden-E-Mail mit .ics-Anhang (falls vorhanden) oder normal versenden
    if (!empty($icsInhalt)) {
        $kundenTrennzeichen = "SS_KUNDE_" . md5(uniqid(time()));
        $kundenHeaders = "MIME-Version: 1.0\r\n";
        $kundenHeaders .= "From: Sven Kegler - Simply Switch <kegler@simply-switch.de>\r\n";
        $kundenHeaders .= "Reply-To: kegler@simply-switch.de\r\n";
        $kundenHeaders .= "X-Mailer: PHP/" . phpversion() . "\r\n";
        $kundenHeaders .= "Content-Type: multipart/mixed; boundary=\"{$kundenTrennzeichen}\"\r\n";

        $kundenIcsBase64 = chunk_split(base64_encode($icsInhalt));
        $kundenNachrichtenKoerper = "--{$kundenTrennzeichen}\r\n";
        $kundenNachrichtenKoerper .= "Content-Type: text/html; charset=UTF-8\r\n";
        $kundenNachrichtenKoerper .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
        $kundenNachrichtenKoerper .= $kundenHtml . "\r\n\r\n";
        $kundenNachrichtenKoerper .= "--{$kundenTrennzeichen}\r\n";
        $kundenNachrichtenKoerper .= "Content-Type: text/calendar; charset=UTF-8; method=REQUEST; name=\"termin.ics\"\r\n";
        $kundenNachrichtenKoerper .= "Content-Transfer-Encoding: base64\r\n";
        $kundenNachrichtenKoerper .= "Content-Disposition: attachment; filename=\"termin.ics\"\r\n\r\n";
        $kundenNachrichtenKoerper .= $kundenIcsBase64 . "\r\n\r\n";
        $kundenNachrichtenKoerper .= "--{$kundenTrennzeichen}--";

        $kundenMailErfolg = @mail($email, $kundenEncodedBetreff, $kundenNachrichtenKoerper, $kundenHeaders, "-f kegler@simply-switch.de");
        if (!$kundenMailErfolg) {
            @mail($email, $kundenEncodedBetreff, $kundenNachrichtenKoerper, $kundenHeaders);
        }
    } else {
        $kundenHeaders = "MIME-Version: 1.0\r\n";
        $kundenHeaders .= "From: Sven Kegler - Simply Switch <kegler@simply-switch.de>\r\n";
        $kundenHeaders .= "Reply-To: kegler@simply-switch.de\r\n";
        $kundenHeaders .= "Content-Type: text/html; charset=UTF-8\r\n";
        $kundenHeaders .= "Content-Transfer-Encoding: 8bit\r\n";
        $kundenHeaders .= "X-Mailer: PHP/" . phpversion() . "\r\n";

        $kundenMailErfolg = @mail($email, $kundenEncodedBetreff, $kundenHtml, $kundenHeaders, "-f kegler@simply-switch.de");
        if (!$kundenMailErfolg) {
            @mail($email, $kundenEncodedBetreff, $kundenHtml, $kundenHeaders);
        }
    }
}

// 9. Erfolgsmeldung an das Frontend
if ($mailErfolg || file_exists(__DIR__ . '/.anfragen_backup.log')) {
    http_response_code(200);
    echo json_encode([
        "erfolg" => true,
        "nachricht" => "Deine Anfrage wurde erfolgreich an Simply Switch übermittelt.",
        "angehaengteDateien" => $angehaengteDateienZaehler
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        "erfolg" => false,
        "fehler" => "Die Nachricht konnte vom Mailserver nicht versendet werden. Bitte versuche es später erneut oder rufe direkt an."
    ]);
}

