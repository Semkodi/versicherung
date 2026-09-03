import { ArrowLeft, Cookie } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageMetadata } from '@/hooks/usePageMetadata';

const Cookies = () => {
    usePageMetadata({
        title: "Cookie-Richtlinie | simply switch Versicherungsmakler Sven Kegler",
        description: "Cookie-Richtlinie für simply switch Sven Kegler Versicherungsmakler. Erfahren Sie, welche Cookies wir verwenden und wie Sie diese verwalten."
    });

    return (
        <div className="min-h-screen bg-hintergrund-alt text-text-haupt font-sans pt-32 pb-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link to="/" className="inline-flex items-center gap-2 text-marke-primaer hover:text-marke-sekundaer font-medium mb-8 transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                    Zurück zur Startseite
                </Link>

                <div className="flex items-center gap-4 mb-12">
                    <div className="w-12 h-12 bg-marke-primaer/10 rounded-2xl flex items-center justify-center">
                        <Cookie className="w-7 h-7 text-marke-primaer" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-text-haupt">Cookie-Richtlinie</h1>
                </div>

                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 prose prose-lg max-w-none text-[#2d3748] font-medium space-y-8">

                    
                    <section>
                        <h2 className="text-2xl font-bold text-text-haupt mb-4 border-b pb-2">Was sind Cookies?</h2>
                        <p className="leading-relaxed">
                            Cookies sind kleine Textdateien, die von Websites verwendet werden, um die Benutzererfahrung effizienter zu gestalten. Das Gesetz besagt, dass wir Cookies auf Ihrem Gerät speichern können, wenn diese für den Betrieb dieser Seite unbedingt notwendig sind. Für alle anderen Arten von Cookies benötigen wir Ihre Erlaubnis.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-text-haupt mb-4 border-b pb-2">Welche Cookies wir verwenden</h2>
                        <p className="leading-relaxed">
                            Wir setzen ausschließlich technisch notwendige Cookies und vergleichbare Speichertechniken ein. Es findet kein Tracking, keine Reichweitenanalyse und keine werbliche Profilbildung statt. Analyse- oder Marketing-Cookies (z.B. Google Analytics, Meta-Pixel) werden nicht verwendet.
                        </p>

                        <div className="grid gap-6 mt-6">
                            <div className="p-6 bg-hintergrund-alt rounded-2xl border border-gray-100">
                                <h3 className="text-lg font-bold text-text-haupt mb-2">Technisch notwendige Cookies und lokale Speicherung</h3>
                                <p className="text-sm">
                                    Diese ermöglichen Grundfunktionen der Website. Dazu gehört das Speichern Ihrer Cookie-Entscheidung sowie Ihrer Einstellungen zur Barrierefreiheit (z.B. Kontrast, Schriftgröße, reduzierte Bewegung) in Ihrem Browser. Diese Informationen verbleiben lokal auf Ihrem Gerät und werden nicht an uns übertragen. Rechtsgrundlage ist § 25 Abs. 2 TDDDG in Verbindung mit Art. 6 Abs. 1 lit. f DSGVO.
                                </p>
                            </div>

                            <div className="p-6 bg-hintergrund-alt rounded-2xl border border-gray-100">
                                <h3 className="text-lg font-bold text-text-haupt mb-2">Calendly (nur bei aktiver Nutzung)</h3>
                                <p className="text-sm">
                                    Wenn Sie auf der Seite „Termin vereinbaren" das Buchungs-Widget von Calendly öffnen, kann Calendly eigene Cookies setzen, die für die Terminbuchung erforderlich sind. Das Widget wird nur geladen, wenn Sie es aktiv aufrufen. Details finden Sie in unserer <Link to="/datenschutz" className="text-marke-primaer hover:underline">Datenschutzerklärung</Link>.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-text-haupt mb-4 border-b pb-2">Ihre Einstellungen ändern</h2>
                        <p className="leading-relaxed">
                            Da wir nur technisch notwendige Cookies einsetzen, ist keine Einwilligung erforderlich. Sie können Cookies und lokale Speicherinhalte jederzeit in den Einstellungen Ihres Browsers ansehen, deaktivieren oder löschen. Bitte beachten Sie, dass danach einzelne Funktionen der Website eingeschränkt sein können.
                        </p>
                    </section>

                    <section className="bg-marke-primaer/5 p-8 rounded-3xl border border-marke-primaer/10">
                        <h2 className="text-xl font-bold text-text-haupt mb-4">Rechtliche Grundlage</h2>
                        <p className="text-sm italic">
                            Das Speichern und Auslesen technisch notwendiger Informationen auf Ihrem Endgerät erfolgt auf Grundlage von § 25 Abs. 2 Nr. 2 TDDDG. Die anschließende Verarbeitung stützt sich auf unser berechtigtes Interesse an einem sicheren und funktionsfähigen Angebot (Art. 6 Abs. 1 lit. f DSGVO). Sollten künftig einwilligungspflichtige Cookies eingesetzt werden, holen wir dafür vorab Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO ein.
                        </p>
                    </section>

                </div>
            </div>
        </div>
    );
};

export default Cookies;
