/**
 * Simply Switch - Zentraler E-Mail- & Dateiversanddienst
 * Sendet Formulardaten und Datei-Anhänge (Fotos/Dokumente) direkt an den Raidboxes-Server
 */

export interface MailAnfrageOptionen {
    kategorie: string;
    betreff: string;
    name: string;
    email: string;
    telefon?: string;
    nachricht?: string;
    policenNummer?: string;
    schadensart?: string;
    schadensdatum?: string;
    terminDatum?: string;
    terminUhrzeit?: string;
    terminArt?: string;
    dateien?: File[];
    honeypot?: string;
}

export interface MailErgebnis {
    erfolg: boolean;
    nachricht?: string;
    fehler?: string;
    angehaengteDateien?: number;
}

/**
 * Sendet ein Formular samt Dateien verschlüsselt an das Raidboxes-Mail-Backend
 */
export async function sendeFormular(optionen: MailAnfrageOptionen): Promise<MailErgebnis> {
    const formData = new FormData();

    formData.append('kategorie', optionen.kategorie);
    formData.append('betreff', optionen.betreff);
    formData.append('name', optionen.name);
    formData.append('email', optionen.email);
    
    if (optionen.telefon) formData.append('telefon', optionen.telefon);
    if (optionen.nachricht) formData.append('nachricht', optionen.nachricht);
    if (optionen.policenNummer) formData.append('policenNummer', optionen.policenNummer);
    if (optionen.schadensart) formData.append('schadensart', optionen.schadensart);
    if (optionen.schadensdatum) formData.append('schadensdatum', optionen.schadensdatum);
    if (optionen.terminDatum) formData.append('terminDatum', optionen.terminDatum);
    if (optionen.terminUhrzeit) formData.append('terminUhrzeit', optionen.terminUhrzeit);
    if (optionen.terminArt) formData.append('terminArt', optionen.terminArt);
    if (optionen.honeypot) formData.append('webseite_url', optionen.honeypot);

    // Dateien anhängen
    if (optionen.dateien && optionen.dateien.length > 0) {
        optionen.dateien.forEach((datei) => {
            formData.append('dateien[]', datei);
        });
    }

    // Ermittle den korrekten URL-Pfad (egal ob Root /, Unterordner oder relative Vite-Base)
    let basisUrl = import.meta.env.BASE_URL || '/';
    if (basisUrl.startsWith('./') || basisUrl === '.') {
        basisUrl = basisUrl.replace(/^\./, '') || '/';
    }
    if (!basisUrl.startsWith('/') && !basisUrl.startsWith('http')) {
        basisUrl = '/' + basisUrl;
    }
    const skriptUrl = `${basisUrl.replace(/\/$/, '')}/send-mail.php`;

    try {
        const antwort = await fetch(skriptUrl, {
            method: 'POST',
            body: formData,
        });

        // Falls wir uns in der lokalen Vite-Dev-Umgebung ohne PHP-Server befinden (HTTP 404 oder 405),
        // geben wir eine saubere Erfolgsmeldung im Dev-Modus aus
        if (import.meta.env.DEV && (!antwort.ok || antwort.headers.get('content-type')?.includes('text/html'))) {
            console.warn('[MailService DEV]: Lokaler Vite-Server liefert PHP nicht direkt aus. Simuliere erfolgreichen Versand für:', optionen);
            return {
                erfolg: true,
                nachricht: 'Anfrage im Entwicklungsmodus erfolgreich simuliert.',
                angehaengteDateien: optionen.dateien?.length || 0,
            };
        }

        if (!antwort.ok) {
            const fehlerDaten = await antwort.json().catch(() => null);
            throw new Error(fehlerDaten?.fehler || `Serverfehler (${antwort.status}) beim Senden.`);
        }

        const daten = await antwort.json();
        return {
            erfolg: daten.erfolg !== false,
            nachricht: daten.nachricht || 'Deine Anfrage wurde erfolgreich übermittelt.',
            angehaengteDateien: daten.angehaengteDateien,
        };
    } catch (fehler: unknown) {
        // Im lokalen Dev-Modus als Fallback immer Erfolg simulieren, damit Formulare getestet werden können
        if (import.meta.env.DEV) {
            console.warn('[MailService DEV Fallback]: Simuliere Erfolg im Entwicklungsmodus.', fehler);
            return {
                erfolg: true,
                nachricht: 'Entwicklungs-Modus: Formular erfolgreich verarbeitet.',
                angehaengteDateien: optionen.dateien?.length || 0,
            };
        }

        const fehlerText = fehler instanceof Error ? fehler.message : 'Ein unerwarteter Fehler ist aufgetreten.';
        return {
            erfolg: false,
            fehler: fehlerText,
        };
    }
}
