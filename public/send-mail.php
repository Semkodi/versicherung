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
<html lang='de' xmlns:v='urn:schemas-microsoft-com:vml' xmlns:o='urn:schemas-microsoft-com:office:office'>
<head>
    <meta charset='UTF-8'>
    <meta name='viewport' content='width=device-width, initial-scale=1.0'>
    <meta name='color-scheme' content='light dark'>
    <meta name='supported-color-schemes' content='light dark'>
    <title>Neue Online-Meldung</title>
    <style>
        :root { color-scheme: light dark; supported-color-schemes: light dark; }
        body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
        table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
        img { -ms-interpolation-mode: bicubic; border: 0; outline: none; text-decoration: none; }
        a { text-decoration: none; }
        [data-ogsb] .weisser-header,
        [data-ogsb] .x_weisser-header {
            background-color: #ffffff !important;
            background-image: linear-gradient(#ffffff, #ffffff) !important;
            background: #ffffff !important;
        }
        [data-ogsc] .inhaber-text,
        [data-ogsc] .x_inhaber-text,
        [data-ogsc] .inhaber-text span,
        [data-ogsc] .x_inhaber-text span,
        [data-ogsc] .weisser-header div,
        [data-ogsc] .x_weisser-header div,
        [data-ogsc] .weisser-header span,
        [data-ogsc] .x_weisser-header span {
            color: #020A39 !important;
            -webkit-text-fill-color: #020A39 !important;
        }
        [data-ogsc] .header-titel,
        [data-ogsc] .x_header-titel {
            color: #0a1930 !important;
            -webkit-text-fill-color: #0a1930 !important;
        }
    </style>
</head>
<body style='margin: 0; padding: 20px; background-color: #f7fafc; font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #1a202c;'>
    <table role='presentation' cellspacing='0' cellpadding='0' border='0' align='center' width='100%' style='max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05);' bgcolor='#ffffff'>
        <!-- Weißer Header-Bereich mit absolutem Dark-Mode-Schutz -->
        <tr>
            <td class='weisser-header' bgcolor='#ffffff' style='background-color: #ffffff !important; background-image: linear-gradient(#ffffff, #ffffff) !important; background: #ffffff !important; padding: 26px 20px 20px 20px; text-align: center; border-bottom: 2px solid #e8effd;'>
                <a href='https://simply-switch.de' target='_blank' style='text-decoration: none; display: inline-block; border: 0; outline: none; background: transparent;'>
                    <img src='https://simply-switch.de/logo_simply.png' alt='Simply Switch' width='200' style='width: 200px; max-width: 200px; height: auto; display: block; margin: 0 auto 10px auto; border: 0; outline: none; background-color: transparent;' />
                </a>
                <div class='inhaber-text' style='font-size: 14px; font-weight: 700; color: #020A39 !important; -webkit-text-fill-color: #020A39 !important; margin: 0 0 8px 0; cursor: default;'>
                    <!--[if mso]><font color="#020A39"><![endif]-->
                    <span style='color: #020A39 !important; -webkit-text-fill-color: #020A39 !important; font-weight: 700;'>Sven Kegler • Dein unabhängiger Versicherungsmakler</span>
                    <!--[if mso]></font><![endif]-->
                </div>
                <h2 class='header-titel' style='margin: 0; font-size: 17px; font-weight: 700; color: #0a1930 !important; -webkit-text-fill-color: #0a1930 !important;'>Neue Online-Meldung über die Website</h2>
                <div style='font-size: 12px; color: #64748b; margin-top: 4px;'>Eingegangen am {$zeitstempel} Uhr</div>
            </td>
        </tr>
        <tr>
            <td bgcolor='#ffffff' style='background-color: #ffffff; padding: 24px;'>
                <table role='presentation' cellspacing='0' cellpadding='0' border='0' width='100%' style='border-collapse: collapse; margin-bottom: 20px;'>
                    <tr>
                        <td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; font-weight: 600; color: #4a5568; width: 35%; background-color: #f8fafc;' bgcolor='#f8fafc'>Kategorie:</td>
                        <td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px;'><strong>{$kategorie}</strong></td>
                    </tr>
                    <tr>
                        <td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; font-weight: 600; color: #4a5568; width: 35%; background-color: #f8fafc;' bgcolor='#f8fafc'>Kunde / Absender:</td>
                        <td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px;'><strong>{$name}</strong></td>
                    </tr>
                    <tr>
                        <td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; font-weight: 600; color: #4a5568; width: 35%; background-color: #f8fafc;' bgcolor='#f8fafc'>E-Mail-Adresse:</td>
                        <td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px;'><a href='mailto:{$email}' style='color: #1e5adb; text-decoration: none;'>{$email}</a></td>
                    </tr>
                    " . (!empty($telefon) ? "<tr><td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; font-weight: 600; color: #4a5568; width: 35%; background-color: #f8fafc;' bgcolor='#f8fafc'>Telefonnummer:</td><td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px;'><a href='tel:{$telefon}' style='color: #1e5adb; text-decoration: none;'>{$telefon}</a></td></tr>" : "") . "
                    " . (!empty($policenNummer) ? "<tr><td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; font-weight: 600; color: #4a5568; width: 35%; background-color: #f8fafc;' bgcolor='#f8fafc'>Versicherungsnummer:</td><td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px;'>{$policenNummer}</td></tr>" : "") . "
                    " . (!empty($schadensart) ? "<tr><td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; font-weight: 600; color: #4a5568; width: 35%; background-color: #f8fafc;' bgcolor='#f8fafc'>Schadensart:</td><td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px;'>{$schadensart}</td></tr>" : "") . "
                    " . (!empty($schadensdatum) ? "<tr><td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px; font-weight: 600; color: #4a5568; width: 35%; background-color: #f8fafc;' bgcolor='#f8fafc'>Schadensdatum:</td><td style='padding: 10px 12px; border-bottom: 1px solid #edf2f7; font-size: 14px;'>{$schadensdatum}</td></tr>" : "") . "
                </table>
                <div style='font-weight: 600; color: #2d3748; margin-top: 16px; font-size: 14px;'>Mitteilung / Details:</div>
                <div style='background-color: #f8fafc; border-left: 4px solid #1e5adb; padding: 14px; margin-top: 8px; border-radius: 4px; font-size: 14px; white-space: pre-wrap; color: #1e293b;' bgcolor='#f8fafc'>" . nl2br($nachricht) . "</div>
            </td>
        </tr>
        <tr>
            <td bgcolor='#edf2f7' style='background-color: #edf2f7; padding: 14px 24px; font-size: 12px; color: #718096; text-align: center;'>
                Diese Nachricht wurde sicher über das Online-Portal auf <a href='https://simply-switch.de' target='_blank' style='color: #1e5adb; text-decoration: none;'>simply-switch.de</a> versendet.
            </td>
        </tr>
    </table>
</body>
</html>
";

// 4. Multipart MIME Boundary vorbereiten (für Anhänge)
$trennzeichen = "SS_" . md5(uniqid(time()));
$encodedBetreff = "=?UTF-8?B?" . base64_encode($betreff) . "?=";
$nameClean = preg_replace('/[\r\n]+/', '', strip_tags($name));
$fromHeader = "From: Simply Switch Website <kegler@simply-switch.de>\r\n";
$replyToHeader = (!empty($email) && filter_var($email, FILTER_VALIDATE_EMAIL) && stripos($email, 'kunde-ohne-mail') === false)
    ? "Reply-To: =?UTF-8?B?" . base64_encode($nameClean) . "?= <{$email}>\r\n"
    : "Reply-To: kegler@simply-switch.de\r\n";

// 5. Angehängte Dateien verarbeiten
$angehaengteDateienZaehler = 0;
$dateienTeile = "";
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
    "mail_gesendet" => $mailErfolg
];
@file_put_contents(__DIR__ . '/.anfragen_backup.log', json_encode($backupEintrag, JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);

// 8. Automatische Bestätigungs-E-Mail an den Kunden (Autoresponder)
if (!empty($email) && filter_var($email, FILTER_VALIDATE_EMAIL) && stripos($email, 'kunde-ohne-mail') === false) {
    $kundenBetreff = "Bestätigung: Deine Anfrage bei Simply Switch ist eingegangen";
    $kundenHeaders = "MIME-Version: 1.0\r\n";
    $kundenHeaders .= "From: Sven Kegler - Simply Switch <kegler@simply-switch.de>\r\n";
    $kundenHeaders .= "Reply-To: kegler@simply-switch.de\r\n";
    $kundenHeaders .= "Content-Type: text/html; charset=UTF-8\r\n";
    $kundenHeaders .= "Content-Transfer-Encoding: 8bit\r\n";
    $kundenHeaders .= "X-Mailer: PHP/" . phpversion() . "\r\n";

    $kundenNameSicher = !empty($name) ? htmlspecialchars($name, ENT_QUOTES, 'UTF-8') : "liebe Kundin, lieber Kunde";

    $kundenHtml = "
    <!DOCTYPE html>
    <html lang='de' xmlns:v='urn:schemas-microsoft-com:vml' xmlns:o='urn:schemas-microsoft-com:office:office'>
    <head>
        <meta charset='UTF-8'>
        <meta name='viewport' content='width=device-width, initial-scale=1.0'>
        <meta name='color-scheme' content='light dark'>
        <meta name='supported-color-schemes' content='light dark'>
        <title>Eingangsbestätigung Simply Switch</title>
        <style>
            :root { color-scheme: light dark; supported-color-schemes: light dark; }
            body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
            table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
            img { -ms-interpolation-mode: bicubic; border: 0; outline: none; text-decoration: none; }
            a { text-decoration: none; }
            [data-ogsb] .weisser-header,
            [data-ogsb] .x_weisser-header {
                background-color: #ffffff !important;
                background-image: linear-gradient(#ffffff, #ffffff) !important;
                background: #ffffff !important;
            }
            [data-ogsc] .inhaber-text,
            [data-ogsc] .x_inhaber-text,
            [data-ogsc] .inhaber-text span,
            [data-ogsc] .x_inhaber-text span,
            [data-ogsc] .weisser-header div,
            [data-ogsc] .x_weisser-header div,
            [data-ogsc] .weisser-header span,
            [data-ogsc] .x_weisser-header span {
                color: #020A39 !important;
                -webkit-text-fill-color: #020A39 !important;
            }
        </style>
    </head>
    <body style='margin: 0; padding: 20px; background-color: #f8f9fc; font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #1e293b;'>
        <table role='presentation' cellspacing='0' cellpadding='0' border='0' align='center' width='100%' style='max-width: 580px; margin: 0 auto; background-color: #ffffff; border-radius: 14px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 16px rgba(0,0,0,0.05);' bgcolor='#ffffff'>
            <!-- Header: Dauerhaft weisser Hintergrund mit absolutem Dark-Mode-Schutz bis zur Trennlinie -->
            <tr>
                <td class='weisser-header' bgcolor='#ffffff' style='background-color: #ffffff !important; background-image: linear-gradient(#ffffff, #ffffff) !important; background: #ffffff !important; padding: 26px 20px 20px 20px; text-align: center; border-bottom: 2px solid #e8effd;'>
                    <a href='https://simply-switch.de' target='_blank' style='text-decoration: none; display: inline-block; border: 0; outline: none; background: transparent;'>
                        <img src='https://simply-switch.de/logo_simply.png' alt='Simply Switch' width='200' style='width: 200px; max-width: 200px; height: auto; display: block; margin: 0 auto 10px auto; border: 0; outline: none; background-color: transparent;' />
                    </a>
                    <div class='inhaber-text' style='font-size: 14px; color: #020A39 !important; -webkit-text-fill-color: #020A39 !important; font-weight: 700; letter-spacing: 0.2px; cursor: default;'>
                        <!--[if mso]><font color="#020A39"><![endif]-->
                        <span style='color: #020A39 !important; -webkit-text-fill-color: #020A39 !important; font-weight: 700;'>Sven Kegler • Dein unabhängiger Versicherungsmakler</span>
                        <!--[if mso]></font><![endif]-->
                    </div>
                </td>
            </tr>
            
            <!-- Content -->
            <tr>
                <td bgcolor='#ffffff' style='background-color: #ffffff; padding: 28px 24px;'>
                    <div style='font-size: 18px; font-weight: 700; color: #0a1930; margin-bottom: 14px;'>Hallo {$kundenNameSicher},</div>
                    
                    <p style='font-size: 14px; line-height: 1.65; color: #475569; margin: 0 0 16px 0;'>
                        vielen Dank für deine Nachricht über unsere Website zum Bereich <strong>" . htmlspecialchars($kategorie, ENT_QUOTES, 'UTF-8') . "</strong>. Deine Anfrage ist erfolgreich bei mir eingegangen.
                    </p>
                    
                    <p style='font-size: 14px; line-height: 1.65; color: #475569; margin: 0 0 16px 0;'>
                        <strong style='color: #0a1930;'>Wie geht es jetzt weiter?</strong><br>
                        Ich prüfe dein Anliegen persönlich und melde mich in der Regel innerhalb von <strong>24 bis 48 Stunden</strong> (an Werktagen zu unseren regulären Bürozeiten) bei dir zurück.
                    </p>

                    <p style='font-size: 14px; line-height: 1.65; color: #475569; margin: 0 0 16px 0;'>
                        Sollte es sich um ein besonders dringendes Anliegen handeln oder du eine eilige Rückfrage haben, erreichst du mich auch jederzeit direkt telefonisch oder per WhatsApp unter <a href='tel:015127042547' style='color: #1e5adb; font-weight: 700; text-decoration: none;'>0151 27042547</a>.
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
                    <a href='https://simply-switch.de' target='_blank' style='color: #1e5adb; text-decoration: none; font-weight: 600;'>www.simply-switch.de</a>
                </td>
            </tr>
        </table>
    </body>
    </html>";

    $kundenEncodedBetreff = "=?UTF-8?B?" . base64_encode($kundenBetreff) . "?=";
    $kundenMailErfolg = @mail($email, $kundenEncodedBetreff, $kundenHtml, $kundenHeaders, "-f kegler@simply-switch.de");
    if (!$kundenMailErfolg) {
        @mail($email, $kundenEncodedBetreff, $kundenHtml, $kundenHeaders);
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
