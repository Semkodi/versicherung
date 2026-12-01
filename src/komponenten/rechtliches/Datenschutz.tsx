import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageMetadata } from '@/hooks/usePageMetadata';

const Datenschutz = () => {
    usePageMetadata({
        title: "Datenschutzerklärung | simply switch Versicherungsmakler Sven Kegler",
        description: "Datenschutzerklärung für simply switch Sven Kegler Versicherungsmakler. Erfahren Sie, wie wir Ihre persönlichen Daten schützen und DSGVO-konform verarbeiten."
    });

    return (
        <div className="min-h-screen bg-hintergrund-alt text-text-haupt font-sans pt-32 pb-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link to="/" className="inline-flex items-center gap-2 text-marke-primaer hover:text-marke-sekundaer font-medium mb-8 transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                    Zurück zur Startseite
                </Link>

                <h1 className="text-4xl md:text-5xl font-extrabold mb-12 text-text-haupt">Datenschutzerklärung</h1>

                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 prose prose-lg max-w-none text-[#2d3748] font-medium space-y-8">


                    <section>
                        <h2 className="text-2xl font-bold text-text-haupt mb-4 border-b pb-2">1. Datenschutz auf einen Blick</h2>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">Allgemeine Hinweise</h3>
                        <p className="leading-relaxed">
                            Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie unsere Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem Text aufgeführten Datenschutzerklärung.
                        </p>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">Datenerfassung auf unserer Website</h3>
                        <p className="leading-relaxed">
                            <strong>Wer ist verantwortlich für die Datenerfassung auf dieser Website?</strong><br />
                            Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen.
                        </p>
                        <p className="leading-relaxed mt-4">
                            <strong>Wie erfassen wir Ihre Daten?</strong><br />
                            Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich z.B. um Daten handeln, die Sie in ein Kontaktformular eingeben. Andere Daten werden automatisch beim Besuch der Website durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten (z.B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs).
                        </p>
                        <p className="leading-relaxed mt-4">
                            <strong>Wofür nutzen wir Ihre Daten?</strong><br />
                            Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten. Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden.
                        </p>
                        <p className="leading-relaxed mt-4">
                            <strong>Welche Rechte haben Sie bezüglich Ihrer Daten?</strong><br />
                            Sie haben jederzeit das Recht unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung, Sperrung oder Löschung dieser Daten zu verlangen. Des Weiteren steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu.
                        </p>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">Analyse-Tools und Tools von Drittanbietern</h3>
                        <p className="leading-relaxed">
                            Auf dieser Website werden aktuell keine Analyse- oder Tracking-Tools eingesetzt. Es findet keine statistische Auswertung Ihres Surf-Verhaltens statt.
                        </p>
                    </section>


                    <section>
                        <h2 className="text-2xl font-bold text-text-haupt mb-4 border-b pb-2">2. Allgemeine Hinweise und Pflichtinformationen</h2>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">Verantwortliche Stelle</h3>
                        <p className="leading-relaxed">
                            Verantwortlich für die Datenverarbeitung auf dieser Website ist:<br /><br />
                            simply switch Sven Kegler Versicherungsmakler<br />
                            Kirchstraße 10<br />
                            65627 Elbtal<br />
                            Telefon: 06436 2869917<br />
                            Mobil / WhatsApp: 0151 27042547<br />
                            E-Mail: <a href="mailto:kegler@simply-switch.de" className="text-marke-primaer hover:underline">kegler@simply-switch.de</a>
                        </p>
                        <p className="leading-relaxed mt-4">
                            Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten entscheidet. Ein Datenschutzbeauftragter ist gesetzlich nicht bestellt.
                        </p>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">Datenschutz</h3>
                        <p className="leading-relaxed">
                            Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung. Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben. Wir weisen darauf hin, dass die Datenübertragung im Internet Sicherheitslücken aufweisen kann.
                        </p>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">Widerruf Ihrer Einwilligung zur Datenverarbeitung</h3>
                        <p className="leading-relaxed">
                            Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich. Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Dazu reicht eine formlose Mitteilung per E-Mail an uns.
                        </p>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">Widerspruchsrecht gegen die Datenerhebung (Art. 21 DSGVO)</h3>
                        <p className="leading-relaxed">
                            Wenn die Datenverarbeitung auf Grundlage von Art. 6 Abs. 1 lit. e oder f DSGVO erfolgt, haben Sie jederzeit das Recht, gegen die Verarbeitung Ihrer personenbezogenen Daten Widerspruch einzulegen. Dies gilt auch für Direktwerbung und Profiling.
                        </p>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">Beschwerderecht bei der zuständigen Aufsichtsbehörde</h3>
                        <p className="leading-relaxed">
                            Im Falle von Verstößen gegen die DSGVO steht den Betroffenen ein Beschwerderecht bei einer Aufsichtsbehörde zu.
                        </p>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">Recht auf Datenübertragbarkeit</h3>
                        <p className="leading-relaxed">
                            Sie haben das Recht, Daten, die wir auf Grundlage Ihrer Einwilligung oder in Erfüllung eines Vertrags automatisiert verarbeiten, an sich oder an einen Dritten in einem gängigen, maschinenlesbaren Format aushändigen zu lassen.
                        </p>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">SSL- bzw. TLS-Verschlüsselung</h3>
                        <p className="leading-relaxed">
                            Diese Seite nutzt aus Sicherheitsgründen eine SSL-bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von “http://” auf “https://” wechselt.
                        </p>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">Auskunft, Einschränkung, Sperrung und Löschung</h3>
                        <p className="leading-relaxed">
                            Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten Daten. Zudem haben Sie unter bestimmten Umständen (z.B. Bestreitung der Richtigkeit) das Recht, die Einschränkung der Datenverarbeitung zu verlangen.
                        </p>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">Speicherdauer</h3>
                        <p className="leading-relaxed">
                            Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt wird, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck für die Datenverarbeitung entfällt. Wenn Sie ein berechtigtes Löschersuchen geltend machen oder eine Einwilligung zur Datenverarbeitung widerrufen, werden Ihre Daten gelöscht, sofern wir keine anderen rechtlich zulässigen Gründe für die Speicherung Ihrer personenbezogenen Daten haben; im letztgenannten Fall erfolgt die Löschung nach Fortfall dieser Gründe.
                        </p>
                        <p className="leading-relaxed mt-4">
                            Anfragen über unsere Formulare, per E-Mail, Telefon oder Chatbot speichern wir, bis Ihr Anliegen abschließend bearbeitet ist und keine Anschlussfragen mehr zu erwarten sind. Kommt ein Beratungs- oder Maklervertrag zustande, richtet sich die Aufbewahrung nach den gesetzlichen Aufbewahrungsfristen (insbesondere aus Handels- und Steuerrecht, in der Regel 6 bis 10 Jahre). Server-Logfiles werden für maximal 30 Tage gespeichert und anschließend gelöscht.
                        </p>
                    </section>


                    <section>
                        <h2 className="text-2xl font-bold text-text-haupt mb-4 border-b pb-2">3. Datenerfassung auf unserer Website</h2>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">Hosting</h3>
                        <p className="leading-relaxed">
                            Diese Website wird bei der Raidboxes GmbH, Adenauerallee 6, 48145 Münster, gehostet. Die Server stehen in Deutschland. Beim Besuch der Website erfasst Raidboxes automatisch sogenannte Server-Logfiles, die Ihr Browser übermittelt (z.B. IP-Adresse, Datum und Uhrzeit der Anfrage, Browsertyp). Eine Übermittlung Ihrer Daten in Länder außerhalb der EU/des EWR findet dabei nicht statt. Die Verarbeitung erfolgt auf Grundlage unseres berechtigten Interesses an einer sicheren und zuverlässigen Bereitstellung der Website (Art. 6 Abs. 1 lit. f DSGVO).
                        </p>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">Cookies</h3>
                        <p className="leading-relaxed">
                            Die Internetseiten verwenden teilweise so genannte Cookies. Cookies sind kleine Textdateien, die auf Ihrem Rechner abgelegt werden und die Ihr Browser speichert. Sie richten keinen Schaden an. Die meisten sind “Session-Cookies”, die nach dem Ende des Besuchs gelöscht werden. Cookies, die technisch notwendig sind (berechtigtes Interesse), werden auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO gespeichert.
                        </p>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">Kontaktformulare, Terminanfragen und Dateiuploads</h3>
                        <p className="leading-relaxed">
                            Wenn Sie uns per Kontaktformular, Terminanfrage, Rückrufwunsch oder Schadensmelder Informationen zukommen lassen, werden Ihre Angaben inklusive der von Ihnen angegebenen Kontaktdaten und etwaig hochgeladener Dokumente oder Fotos (z.B. Schadensfotos, Versicherungsscheine) zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert und verarbeitet (Art. 6 Abs. 1 lit. a und lit. b DSGVO). Hochgeladene Dateien werden verschlüsselt übertragen und ausschließlich zur Regulierung bzw. Antragsprüfung verwendet. Wir geben diese Daten nicht ohne Ihre Einwilligung an unbefugte Dritte weiter.
                        </p>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">E-Mail-Versand und Kalenderdatei (.ics)</h3>
                        <p className="leading-relaxed">
                            Die über unsere Formulare, den Schadensmelder oder den Chatbot übermittelten Angaben werden über ein Skript auf unserem Server (Raidboxes) verarbeitet und per E-Mail an uns weitergeleitet. Zusätzlich wird eine automatische Eingangsbestätigung an die von Ihnen angegebene E-Mail-Adresse gesendet. Haben Sie einen Wunschtermin oder ein Zeitfenster angegeben, erzeugen wir daraus eine Kalenderdatei im Format .ics (nach RFC 5545), die der E-Mail beigefügt wird, damit Sie den Termin mit einem Klick in Ihren Kalender übernehmen können. Diese Kalenderdatei enthält die von Ihnen gemachten Terminangaben (z.B. Name, Kontaktdaten, Terminart, Zeitfenster, Notizen). Rechtsgrundlage ist Art. 6 Abs. 1 lit. a und lit. b DSGVO.
                        </p>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">Online-Terminvereinbarung via Calendly</h3>
                        <p className="leading-relaxed">
                            Für die Buchung von Beratungsterminen bieten wir auf unserer Website neben unserem Formular auch die Einbindung des Dienstes Calendly an. Anbieter ist die Calendly LLC, 271 17th St NW, 10th Floor, Atlanta, Georgia 30363, USA. Wenn Sie einen Termin über Calendly auswählen und buchen, werden die von Ihnen eingegebenen Daten (z.B. Name, E-Mail-Adresse, Telefonnummer, Wunschtermin) zur Durchführung der Terminbuchung an Calendly übermittelt und dort verarbeitet. Die Datenübertragung in die USA wird auf die Standardvertragsklauseln der EU-Kommission bzw. das Data Privacy Framework gestützt. Die Nutzung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO (Terminvereinbarung im Rahmen vorvertraglicher Maßnahmen).
                        </p>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">Jahres-Check (check.simply-switch.de)</h3>
                        <p className="leading-relaxed">
                            Bestandskundinnen und Bestandskunden können über die Seite check.simply-switch.de einmal im Jahr mitteilen, ob sich in ihrem Leben oder Beruf etwas verändert hat, das ihren Versicherungsschutz betreffen könnte.
                        </p>
                        <p className="leading-relaxed mt-4 mb-2">
                            <strong>Welche Daten verarbeitet werden</strong>
                        </p>
                        <ul className="list-disc pl-6 space-y-1 leading-relaxed">
                            <li>Vor- und Nachname, E-Mail-Adresse und freiwillig die Handynummer</li>
                            <li>berufliche Situation (Beamtin/Beamter oder freie Wirtschaft, ggf. Dienstherr) und das gewünschte Ruhestandsalter</li>
                            <li>Angaben zu Veränderungen (z. B. Familie, Wohnsituation, Beruf, Einkommen, Finanzierungen, Altersvorsorge, bestehende Verträge) sowie freiwillige Freitexte</li>
                            <li>ein persönlicher Code aus dem Einladungslink, mit dem die Antwort dem richtigen Kundenkonto zugeordnet wird</li>
                        </ul>
                        <p className="leading-relaxed mt-4">
                            Bitte tragen Sie keine Gesundheitsdaten ein. Gesundheitliche Fragen besprechen wir persönlich.
                        </p>
                        <p className="leading-relaxed mt-4">
                            <strong>Zweck und Rechtsgrundlage</strong><br />
                            Die Angaben dienen dazu, Ihren bestehenden Versicherungsschutz zu überprüfen und Sie im Rahmen des Maklervertrags zu beraten. Rechtsgrundlagen sind Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die Sie vor dem Absenden erteilen, sowie die Durchführung des Maklervertrags (Art. 6 Abs. 1 lit. b DSGVO). Die Einwilligung können Sie jederzeit per E-Mail an <a href="mailto:kegler@simply-switch.de" className="text-marke-primaer hover:underline">kegler@simply-switch.de</a> mit Wirkung für die Zukunft widerrufen.
                        </p>
                        <p className="leading-relaxed mt-4">
                            <strong>Ablauf und Speicherung</strong><br />
                            Die Seite verwendet keine Cookies, keine Analyse- oder Tracking-Werkzeuge und lädt keine Inhalte von Drittanbietern. Beim Absenden werden Ihre Angaben verschlüsselt übertragen und unmittelbar per E-Mail an Sven Kegler gesendet. Sie selbst erhalten eine Bestätigung mit einer Kopie Ihrer Angaben (auch als PDF). Auf der Seite selbst werden die Angaben nicht gespeichert. Die E-Mail wird in unserem Postfach und in unseren Kundenunterlagen so lange aufbewahrt, wie es für die Betreuung erforderlich ist, und danach nach Ablauf der gesetzlichen Aufbewahrungsfristen gelöscht.
                        </p>
                        <p className="leading-relaxed mt-4">
                            <strong>Hosting</strong><br />
                            Die Seite wird bei Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, USA gehostet. Beim Aufruf verarbeitet Netlify technisch notwendige Verbindungsdaten (z. B. IP-Adresse, Zeitpunkt, Browser) in Server-Protokollen, um die Seite auszuliefern und vor Missbrauch zu schützen. Rechtsgrundlage ist unser berechtigtes Interesse an einem sicheren und zuverlässigen Betrieb (Art. 6 Abs. 1 lit. f DSGVO). Mit Netlify besteht ein Vertrag über die Auftragsverarbeitung (Art. 28 DSGVO). Eine Übermittlung in die USA ist möglich. Sie stützt sich auf die Zertifizierung von Netlify nach dem EU-US Data Privacy Framework (Angemessenheitsbeschluss der EU-Kommission, Art. 45 DSGVO).
                        </p>
                        <p className="leading-relaxed mt-4">
                            <strong>E-Mail-Versand</strong><br />
                            Die E-Mails werden über unseren E-Mail-Anbieter Raidboxes versendet, mit dem ebenfalls ein Auftragsverarbeitungsvertrag besteht.
                        </p>
                        <p className="leading-relaxed mt-4">
                            <strong>Ihre Rechte</strong><br />
                            Es gelten die unter „2. Allgemeine Hinweise und Pflichtinformationen“ beschriebenen Rechte (Widerruf, Widerspruch, Beschwerde bei der Aufsichtsbehörde, Datenübertragbarkeit, Auskunft, Berichtigung, Einschränkung und Löschung).
                        </p>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">Anfrage per E-Mail oder Telefon</h3>
                        <p className="leading-relaxed">
                            Wenn Sie uns per E-Mail oder Telefon kontaktieren, wird Ihre Anfrage bei uns gespeichert und verarbeitet. Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO zur Erfüllung vertraglicher/vorvertraglicher Maßnahmen oder aufgrund berechtigten Interesses.
                        </p>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">Chatbot</h3>
                        <p className="leading-relaxed">
                            Auf unserer Website steht Ihnen ein Chatbot zur Verfügung, über den Sie eine Anfrage stellen können. Dabei fragt der Chatbot Ihren Namen, Ihre E-Mail-Adresse und Ihre Telefonnummer ab. Diese Angaben werden ausschließlich zur Bearbeitung und Weiterleitung Ihres Anliegens an uns verwendet (Art. 6 Abs. 1 lit. a DSGVO).
                        </p>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">Video-Inhalte</h3>
                        <p className="leading-relaxed">
                            Videos auf dieser Website werden lokal von unserem eigenen Server ausgeliefert. Es findet keine Einbindung von Drittanbieter-Videoportalen (z.B. YouTube oder Vimeo) statt, sodass beim Abspielen keine Verbindung zu externen Servern aufgebaut wird.
                        </p>

                        <h3 className="text-xl font-bold text-text-haupt mt-6 mb-3">Empfänger der Daten und Auftragsverarbeitung</h3>
                        <p className="leading-relaxed">
                            Eine Weitergabe Ihrer Daten erfolgt nur, wenn dies zur Bearbeitung Ihres Anliegens erforderlich ist, Sie eingewilligt haben oder wir gesetzlich dazu verpflichtet sind. Zur Vermittlung und Betreuung von Versicherungsverträgen geben wir die dafür erforderlichen Daten an die jeweils betroffenen Versicherungsunternehmen sowie an die für die Abwicklung eingebundene Maklergenossenschaft VEMA eG weiter.
                        </p>
                        <p className="leading-relaxed mt-4">
                            Für den technischen Betrieb der Website setzen wir Dienstleister als Auftragsverarbeiter (Art. 28 DSGVO) ein, insbesondere die Raidboxes GmbH für Hosting und E-Mail-Verarbeitung. Bei der optionalen Online-Terminbuchung über Calendly ist die Calendly LLC verantwortlich bzw. Auftragsverarbeiter für die dort eingegebenen Daten. Mit diesen Dienstleistern bestehen Auftragsverarbeitungsverträge.
                        </p>
                    </section>

                    <p className="text-sm text-gray-500 pt-4 border-t">
                        Stand dieser Datenschutzerklärung: Dezember 2026
                    </p>

                </div>
            </div>
        </div>
    );
};

export default Datenschutz;
