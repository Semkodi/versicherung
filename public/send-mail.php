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
$betreff = isset($_POST['betreff']) ? htmlspecialchars(trim($_POST['betreff'])) : 'Neue Anfrage über Simply Switch';
$name = isset($_POST['name']) ? htmlspecialchars(trim($_POST['name'])) : '';
$email = isset($_POST['email']) ? filter_var(trim($_POST['email']), FILTER_SANITIZE_EMAIL) : '';
$telefon = isset($_POST['telefon']) ? htmlspecialchars(trim($_POST['telefon'])) : '';
$nachricht = isset($_POST['nachricht']) ? htmlspecialchars(trim($_POST['nachricht'])) : '';
$policenNummer = isset($_POST['policenNummer']) ? htmlspecialchars(trim($_POST['policenNummer'])) : '';
$schadensart = isset($_POST['schadensart']) ? htmlspecialchars(trim($_POST['schadensart'])) : '';
$schadensdatum = isset($_POST['schadensdatum']) ? htmlspecialchars(trim($_POST['schadensdatum'])) : '';
$zeitstempel = date("d.m.Y H:i:s");

// Mindestvalidierung: Name und mindestens eine Kontaktmöglichkeit (E-Mail oder Telefon)
if (empty($name) || (empty($email) && empty($telefon))) {
    http_response_code(400);
    echo json_encode(["erfolg" => false, "fehler" => "Bitte gib deinen Namen sowie eine E-Mail-Adresse oder Telefonnummer an."]);
    exit;
}

// 3. E-Mail-Inhalt (HTML & Klartext) formatieren
$htmlText = "
<!DOCTYPE html>
<html lang='de'>
<head>
    <meta charset='UTF-8'>
    <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #1a202c; background-color: #f7fafc; margin: 0; padding: 20px; }
        .container { max-width: 650px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
        .header { background: #0a1930; color: #ffffff; padding: 24px; text-align: left; }
        .header h2 { margin: 8px 0 0 0; font-size: 19px; font-weight: 600; color: #ffffff; }
        .body { padding: 28px; }
        .info-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        .info-table td { padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; }
        .info-table td.label { font-weight: 600; color: #4a5568; width: 35%; background: #f8fafc; }
        .message-box { background: #f8fafc; border-left: 4px solid #1e5adb; padding: 16px; margin-top: 20px; border-radius: 4px; font-size: 14px; white-space: pre-wrap; color: #1e293b; }
        .footer { background: #edf2f7; padding: 14px 28px; font-size: 12px; color: #718096; text-align: center; }
        .footer a { color: #1e5adb; text-decoration: none; }
    </style>
</head>
<body>
    <div class='container'>
        <div class='header'>
            <a href='https://simply-switch.de' target='_blank' style='text-decoration: none; display: inline-block;'>
                <img src='https://simply-switch.de/logo_simply.png' alt='Simply Switch' style='height: 38px; width: auto; max-width: 180px; display: block; border: 0;' />
            </a>
            <h2>Neue Online-Meldung über die Website</h2>
            <div style='font-size: 13px; opacity: 0.85; margin-top: 4px; color: #cbd5e1;'>Eingegangen am {$zeitstempel} Uhr</div>
        </div>
        <div class='body'>
            <table class='info-table'>
                <tr>
                    <td class='label'>Kategorie:</td>
                    <td><strong>{$kategorie}</strong></td>
                </tr>
                <tr>
                    <td class='label'>Kunde / Absender:</td>
                    <td><strong>{$name}</strong></td>
                </tr>
                <tr>
                    <td class='label'>E-Mail-Adresse:</td>
                    <td><a href='mailto:{$email}' style='color: #1e5adb; text-decoration: none;'>{$email}</a></td>
                </tr>
                " . (!empty($telefon) ? "<tr><td class='label'>Telefonnummer:</td><td><a href='tel:{$telefon}' style='color: #1e5adb; text-decoration: none;'>{$telefon}</a></td></tr>" : "") . "
                " . (!empty($policenNummer) ? "<tr><td class='label'>Versicherungsnummer:</td><td>{$policenNummer}</td></tr>" : "") . "
                " . (!empty($schadensart) ? "<tr><td class='label'>Schadensart:</td><td>{$schadensart}</td></tr>" : "") . "
                " . (!empty($schadensdatum) ? "<tr><td class='label'>Schadensdatum:</td><td>{$schadensdatum}</td></tr>" : "") . "
            </table>
            
            <div style='font-weight: 600; color: #2d3748; margin-top: 20px;'>Mitteilung / Details:</div>
            <div class='message-box'>" . nl2br($nachricht) . "</div>
        </div>
        <div class='footer'>
            Diese Nachricht wurde sicher über das Online-Portal auf <a href='https://simply-switch.de' target='_blank'>simply-switch.de</a> versendet.
        </div>
    </div>
</body>
</html>
";

// 4. Multipart MIME Boundary vorbereiten
$trennzeichen = "==Multipart_Boundary_x" . md5(time()) . "x";

// E-Mail-Header
$headers = "From: Simply Switch Website <kegler@simply-switch.de>\r\n";
$headers .= "Reply-To: {$name} <{$email}>\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: multipart/mixed; boundary=\"{$trennzeichen}\"\r\n";

// HTML-Nachrichtenteil im Multipart-Format
$nachrichtenKoerper = "--{$trennzeichen}\r\n";
$nachrichtenKoerper .= "Content-Type: text/html; charset=\"UTF-8\"\r\n";
$nachrichtenKoerper .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
$nachrichtenKoerper .= $htmlText . "\r\n\r\n";

// 5. Dateien verarbeiten und als Anhänge hinzufügen
$erlaubteDateiendungen = ['jpg', 'jpeg', 'png', 'webp', 'pdf', 'doc', 'docx'];
$angehaengteDateienZaehler = 0;

if (isset($_FILES['dateien'])) {
    $dateien = $_FILES['dateien'];

    // Prüfen, ob mehrere Dateien oder Einzelfile vorliegt
    $anzahlDateien = is_array($dateien['name']) ? count($dateien['name']) : 1;

    for ($i = 0; $i < $anzahlDateien; $i++) {
        $dateiName = is_array($dateien['name']) ? $dateien['name'][$i] : $dateien['name'];
        $dateiTmp = is_array($dateien['tmp_name']) ? $dateien['tmp_name'][$i] : $dateien['tmp_name'];
        $dateiFehler = is_array($dateien['error']) ? $dateien['error'][$i] : $dateien['error'];
        $dateiGroesse = is_array($dateien['size']) ? $dateien['size'][$i] : $dateien['size'];

        if ($dateiFehler === UPLOAD_ERR_OK && is_uploaded_file($dateiTmp)) {
            // Dateiendung prüfen
            $endung = strtolower(pathinfo($dateiName, PATHINFO_EXTENSION));
            if (!in_array($endung, $erlaubteDateiendungen)) {
                continue; // Nicht erlaubte Formate überspringen
            }

            // Dateigröße prüfen (max. 15 MB pro Datei)
            if ($dateiGroesse > 15 * 1024 * 1024) {
                continue;
            }

            // Datei einlesen und Base64 encodieren
            $dateiInhalt = file_get_contents($dateiTmp);
            $dateiBase64 = chunk_split(base64_encode($dateiInhalt));
            $mimeType = mime_content_type($dateiTmp) ?: "application/octet-stream";

            $nachrichtenKoerper .= "--{$trennzeichen}\r\n";
            $nachrichtenKoerper .= "Content-Type: {$mimeType}; name=\"{$dateiName}\"\r\n";
            $nachrichtenKoerper .= "Content-Transfer-Encoding: base64\r\n";
            $nachrichtenKoerper .= "Content-Disposition: attachment; filename=\"{$dateiName}\"\r\n\r\n";
            $nachrichtenKoerper .= $dateiBase64 . "\r\n\r\n";

            $angehaengteDateienZaehler++;
        }
    }
}

$nachrichtenKoerper .= "--{$trennzeichen}--";

// 6. E-Mail an Sven Kegler versenden
$mailErfolg = mail($empfaenger, "=?UTF-8?B?" . base64_encode($betreff) . "?=", $nachrichtenKoerper, $headers);

if ($mailErfolg) {
    // 7. Automatische Bestätigungs-E-Mail an den Kunden (Autoresponder)
    if (!empty($email) && filter_var($email, FILTER_VALIDATE_EMAIL) && stripos($email, 'kunde-ohne-mail') === false) {
        $kundenBetreff = "Bestätigung: Deine Anfrage bei Simply Switch ist eingegangen";
        $kundenHeaders = "MIME-Version: 1.0\r\n";
        $kundenHeaders .= "Content-Type: text/html; charset=UTF-8\r\n";
        $kundenHeaders .= "From: Sven Kegler - Simply Switch <kegler@simply-switch.de>\r\n";
        $kundenHeaders .= "Reply-To: kegler@simply-switch.de\r\n";
        $kundenHeaders .= "X-Mailer: PHP/" . phpversion() . "\r\n";

        $kundenNameSicher = !empty($name) ? htmlspecialchars($name, ENT_QUOTES, 'UTF-8') : "liebe Kundin, lieber Kunde";

        $kundenHtml = "
        <!DOCTYPE html>
        <html lang='de'>
        <head>
            <meta charset='UTF-8'>
            <style>
                body { font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8f9fc; margin: 0; padding: 24px; color: #1e293b; }
                .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 20px rgba(0,0,0,0.05); }
                .header { background: linear-gradient(135deg, #0a1930 0%, #1e5adb 100%); padding: 32px 24px; text-align: center; color: #ffffff; }
                .header-logo { display: inline-block; text-decoration: none; margin-bottom: 12px; }
                .header-logo img { height: 46px; width: auto; max-width: 220px; display: block; border: 0; margin: 0 auto; }
                .header p { margin: 6px 0 0 0; font-size: 13px; color: #cbd5e1; font-weight: 500; }
                .content { padding: 32px 24px; }
                .badge { display: inline-block; background: #ecfdf5; color: #059669; border: 1px solid #a7f3d0; padding: 4px 12px; border-radius: 9999px; font-size: 11px; font-weight: 700; text-transform: uppercase; margin-bottom: 16px; }
                .greeting { font-size: 18px; font-weight: 700; color: #0f172a; margin-bottom: 14px; }
                .text { font-size: 14px; line-height: 1.65; color: #475569; margin-bottom: 16px; }
                .footer { background: #f1f5f9; padding: 20px 24px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; }
                .footer a { color: #1e5adb; text-decoration: none; font-weight: 600; }
            </style>
        </head>
        <body>
            <div class='container'>
                <div class='header'>
                    <a href='https://simply-switch.de' target='_blank' class='header-logo' title='Zur Website von Simply Switch'>
                        <img src='https://simply-switch.de/logo_simply.png' alt='simply switch Logo' />
                    </a>
                    <p>Sven Kegler • Dein unabhängiger Versicherungsmakler</p>
                </div>
                <div class='content'>
                    <span class='badge'>✓ Eingangsbestätigung</span>
                    <div class='greeting'>Hallo {$kundenNameSicher},</div>
                    
                    <div class='text'>
                        vielen Dank für deine Nachricht über unsere Website zum Bereich <strong>" . htmlspecialchars($kategorie, ENT_QUOTES, 'UTF-8') . "</strong>. Deine Anfrage ist erfolgreich bei mir eingegangen.
                    </div>
                    
                    <div class='text'>
                        <strong>Wie geht es jetzt weiter?</strong><br>
                        Ich prüfe dein Anliegen persönlich und melde mich in der Regel innerhalb von <strong>24 bis 48 Stunden</strong> (an Werktagen zu unseren regulären Bürozeiten) bei dir zurück.
                    </div>

                    <div class='text'>
                        Sollte es sich um ein besonders dringendes Anliegen handeln oder du eine eilige Rückfrage haben, erreichst du mich auch jederzeit direkt telefonisch oder per WhatsApp unter <a href='tel:015127042547' style='color: #1e5adb; font-weight: 700; text-decoration: none;'>0151 27042547</a>.
                    </div>

                    <div style='margin-top: 28px; padding-top: 20px; border-top: 1px solid #f1f5f9; font-size: 14px; color: #334155;'>
                        Herzliche Grüße,<br>
                        <strong>Sven Kegler</strong><br>
                        <span style='color: #64748b; font-size: 13px;'>simply switch Versicherungsmakler</span>
                    </div>
                </div>
                <div class='footer'>
                    <strong>simply switch Versicherungsmakler</strong><br>
                    Sven Kegler • Kirchstraße 10 • 65627 Elbtal<br>
                    <a href='https://simply-switch.de' target='_blank'>www.simply-switch.de</a>
                </div>
            </div>
        </body>
        </html>";

        @mail($email, "=?UTF-8?B?" . base64_encode($kundenBetreff) . "?=", $kundenHtml, $kundenHeaders);
    }

    http_response_code(200);
    echo json_encode([
        "erfolg" => true,
        "nachricht" => "Deine Anfrage wurde erfolgreich an Simply Switch gesendet.",
        "angehaengteDateien" => $angehaengteDateienZaehler
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        "erfolg" => false,
        "fehler" => "Die Nachricht konnte vom Mailserver nicht versendet werden. Bitte versuche es später erneut oder rufe direkt an."
    ]);
}
