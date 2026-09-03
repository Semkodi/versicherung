import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageMetadata } from '@/hooks/usePageMetadata';

const Impressum = () => {
    usePageMetadata({
        title: "Impressum | simply switch Versicherungsmakler Sven Kegler",
        description: "Rechtliche Angaben und Pflichtinformationen nach § 5 DDG und § 15 VersVermV für simply switch Sven Kegler Versicherungsmakler in Elbtal."
    });

    return (
        <div className="min-h-screen bg-hintergrund-alt text-text-haupt font-sans pt-32 pb-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link to="/" className="inline-flex items-center gap-2 text-marke-primaer hover:text-marke-sekundaer font-medium mb-8 transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                    Zurück zur Startseite
                </Link>

                <h1 className="text-4xl md:text-5xl font-extrabold mb-12 text-text-haupt">Impressum</h1>

                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 prose prose-lg max-w-none text-[#2d3748] font-medium">

                    <h2 className="text-2xl font-bold text-text-haupt mb-4">Angaben gemäß § 5 DDG sowie Informationspflichten gemäß § 15 VersVermV und § 18 Abs. 2 MStV</h2>
                    <p className="mb-6 leading-relaxed">
                        simply switch Sven Kegler Versicherungsmakler<br />
                        Kirchstraße 10<br />
                        65627 Elbtal
                    </p>

                    <p className="mb-8">
                        <strong>Telefon:</strong> 06436 2869917<br />
                        <strong>Mobil / WhatsApp:</strong> 0151 27042547<br />
                        <strong>E-Mail:</strong> <a href="mailto:kegler@simply-switch.de" className="text-marke-primaer hover:underline">kegler@simply-switch.de</a>
                    </p>

                    <h3 className="text-xl font-bold text-text-haupt mt-8 mb-4">Registereintrag</h3>
                    <p className="mb-6">
                        Registriert beim Amtsgericht in: Amtsgericht Limburg an der Lahn<br />
                        Steuernummer: 030/834/31485
                    </p>

                    <h3 className="text-xl font-bold text-text-haupt mt-8 mb-4">Berufsbezeichnung und Aufsichtsbehörden</h3>
                    <p className="mb-6">
                        <strong>Branche / Tätigkeit:</strong> Versicherungsmakler<br />
                        <strong>Staat, der die Berufsbezeichnung verliehen hat:</strong> Deutschland<br />
                        <strong>Inhaltlich Verantwortlicher gemäß § 18 Abs. 2 MStV:</strong> simply switch Sven Kegler Versicherungsmakler
                    </p>

                    <p className="mb-6">
                        <strong>Zuständiges Finanzamt:</strong><br />
                        Finanzamt Limburg<br />
                        Walderdorffstraße 11<br />
                        65549 Limburg an der Lahn<br />
                        Telefon (Zentrale): 06431-2080<br />
                        Internetseite: <a href="https://finanzamt.hessen.de/limburg-weilburg" target="_blank" rel="noopener noreferrer" className="text-marke-primaer hover:underline">finanzamt.hessen.de/limburg-weilburg</a>
                    </p>

                    <p className="mb-6">
                        <strong>Behörde für die Erlaubnis nach § 34d Abs. 1 Z. 2 GewO:</strong><br />
                        IHK Limburg<br />
                        Walderdorffstraße 7<br />
                        65549 Limburg an der Lahn<br />
                        Telefon (Zentrale): 06431-2100<br />
                        Internetseite: <a href="https://www.ihk.de/limburg" target="_blank" rel="noopener noreferrer" className="text-marke-primaer hover:underline">www.ihk.de/limburg</a>
                    </p>

                    <p className="mb-6">
                        <strong>Behörde für die Aufsicht nach § 34d Abs. 1 Z. 2 GewO:</strong><br />
                        IHK Limburg<br />
                        Walderdorffstraße 7<br />
                        65549 Limburg an der Lahn<br />
                        Telefon (Zentrale): 06431-2100<br />
                        Internetseite: <a href="https://www.ihk.de/limburg" target="_blank" rel="noopener noreferrer" className="text-marke-primaer hover:underline">www.ihk.de/limburg</a>
                    </p>

                    <p className="mb-6">
                        <strong>Status:</strong><br />
                        Zugelassener Versicherungsmakler mit Erlaubnis nach § 34d Abs. 1 Z. 2 GewO mit der Registernummer D-YKID-VFNYI-97
                    </p>

                    <h3 className="text-xl font-bold text-text-haupt mt-8 mb-4">Beteiligungen gemäß § 15 Abs. 1 Nr. 3 und 4 VersVermV</h3>
                    <p className="mb-6">
                        Wir halten weder direkt noch indirekt eine Beteiligung von mehr als 10 % an den Stimmrechten oder am Kapital eines Versicherungsunternehmens.<br /><br />
                        Kein Versicherungsunternehmen oder dessen Mutterunternehmen hält direkt oder indirekt eine Beteiligung von mehr als 10 % an den Stimmrechten oder am Kapital unseres Unternehmens.
                    </p>

                    <h3 className="text-xl font-bold text-text-haupt mt-8 mb-4">Beratungs- und Vergütungsgrundlage</h3>
                    <p className="mb-6">
                        Wir beraten als von Versicherungsunternehmen unabhängige Versicherungsmakler und werden für die Vermittlung und Betreuung von Versicherungsverträgen von den Versicherungsunternehmen auf Grundlage einer im Versicherungsbeitrag einkalkulierten Courtage vergütet. Eine gesonderte Vergütung durch den Kunden erfolgt nur, wenn dies ausdrücklich und schriftlich vereinbart wurde (Honorarvereinbarung).
                    </p>

                    <p className="mb-6">
                        <strong>Behörde für die Erlaubnis und Aufsicht nach § 34c Abs. 1 GewO:</strong><br />
                        Kreisverwaltung Limburg – Weilburg<br />
                        Schiede 43<br />
                        65549 Limburg an der Lahn<br />
                        Telefon (Zentrale): 06431-2960<br />
                        Internetseite: <a href="https://www.landkreis-limburg-weilburg.de" target="_blank" rel="noopener noreferrer" className="text-marke-primaer hover:underline">www.landkreis-limburg-weilburg.de</a>
                    </p>

                    <h3 className="text-xl font-bold text-text-haupt mt-8 mb-4">Vermittlerregister</h3>
                    <p className="mb-6">
                        Die Eintragung im Vermittlerregister kann wie folgt überprüft werden:<br />
                        DIHK | Deutsche Industrie- und Handelskammer<br />
                        Breite Straße 29<br />
                        D-10178 Berlin<br />
                        Telefon +49 30 20308 0<br />
                        E-Mail: <a href="mailto:info@dihk.de" className="text-marke-primaer hover:underline">info@dihk.de</a><br />
                        <a href="https://www.dihk.de/" target="_blank" rel="noopener noreferrer" className="text-marke-primaer hover:underline">www.dihk.de</a><br />
                        Registerabruf unter <a href="https://www.vermittlerregister.info/" target="_blank" rel="noopener noreferrer" className="text-marke-primaer hover:underline">www.vermittlerregister.info</a> oder telefonisch unter 0180-6005850 (0,20 €/Anruf)
                    </p>

                    <h3 className="text-xl font-bold text-text-haupt mt-8 mb-4">Schlichtungsstellen</h3>
                    <p className="mb-6">
                        <strong>Beschwerdemanagement:</strong><br />
                        Bei Beschwerden können Sie sich immer direkt wenden an:<br />
                        simply switch Sven Kegler Versicherungsmakler<br />
                        Kirchstraße 10<br />
                        65627 Elbtal<br />
                        Telefon: 06436 2869917<br />
                        E-Mail: <a href="mailto:kegler@simply-switch.de" className="text-marke-primaer hover:underline">kegler@simply-switch.de</a>
                    </p>
                    <p className="mb-6">
                        Wir sind gemäß § 17 Abs. 4 der Versicherungsvermittlungsverordnung verpflichtet am Streitbeilegungsverfahren vor folgenden Verbraucherschlichtungsstellen teilzunehmen:<br /><br />
                        Versicherungsombudsmann e.V., Postfach 08 06 32, 10006 Berlin<br />
                        Weitere Informationen: <a href="https://www.versicherungsombudsmann.de" target="_blank" rel="noopener noreferrer" className="text-marke-primaer hover:underline">www.versicherungsombudsmann.de</a><br /><br />
                        Ombudsmann Private Kranken- und Pflegeversicherung, Postfach 06 02 22, 10052 Berlin<br />
                        Weitere Informationen: <a href="https://www.pkv-ombudsmann.de" target="_blank" rel="noopener noreferrer" className="text-marke-primaer hover:underline">www.pkv-ombudsmann.de</a><br /><br />
                        Schlichtungsstelle für gewerbliche Versicherungs- und Anlage- und Kreditvermittlung<br />
                        Glockengießerwall 2, 20095 Hamburg
                    </p>

                    <h3 className="text-xl font-bold text-text-haupt mt-8 mb-4">Berufsrechtliche Regelungen</h3>
                    <p className="mb-6">
                        Es gelten insbesondere folgende berufsrechtliche Regelungen:<br />
                        &bull; § 34d Gewerbeordnung (GewO)<br />
                        &bull; §§ 59 bis 68 Gesetz über den Versicherungsvertrag (VVG)<br />
                        &bull; Verordnung über die Versicherungsvermittlung und -beratung (VersVermV)<br />
                        &bull; §§ 11 bis 11b Gewerbeordnung (GewO)<br /><br />
                        Die berufsrechtlichen Regelungen können über die vom Bundesministerium der Justiz betriebene Website <a href="https://www.gesetze-im-internet.de" target="_blank" rel="noopener noreferrer" className="text-marke-primaer hover:underline">www.gesetze-im-internet.de</a> eingesehen werden.
                    </p>

                    <h3 className="text-xl font-bold text-text-haupt mt-8 mb-4">Haftung für Inhalte</h3>
                    <p className="mb-6">
                        Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
                    </p>

                    <h3 className="text-xl font-bold text-text-haupt mt-8 mb-4">Haftung für Links</h3>
                    <p className="mb-6">
                        Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
                    </p>

                    <h3 className="text-xl font-bold text-text-haupt mt-8 mb-4">Urheberrecht</h3>
                    <p className="mb-6">
                        Die durch simply switch Sven Kegler Versicherungsmakler erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der vorherigen schriftlichen Zustimmung. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.
                    </p>
                    <p className="mb-6">
                        Soweit die Inhalte auf dieser Seite nicht von uns erstellt wurden, werden die Urheberrechte Dritter beachtet und als solche gekennzeichnet. Sollten Sie dennoch auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
                    </p>

                    <h3 className="text-xl font-bold text-text-haupt mt-8 mb-4">Nachhaltigkeitsrisiken (ESG)</h3>
                    <p className="mb-6">
                        Der Versicherungsmakler verfolgt keine gezielte Nachhaltigkeitsstrategie, angebotene Produkte können aber nachhaltig sein. Im Rahmen der Auswahl von Gesellschaften und Produkten berücksichtigen wir die etwaigen Nachhaltigkeitsaspekte nicht gezielt. Die Vergütung für die Vermittlung von Produkten wird grundsätzlich nicht von den Nachhaltigkeitsrisiken beeinflusst.
                    </p>

                    <h3 className="text-xl font-bold text-text-haupt mt-8 mb-4">Konzeption, Design & Technische Umsetzung</h3>
                    <p className="mb-6">
                        <strong>Semir Borogovac</strong><br />
                        Webentwicklung & UI/UX Design<br />
                        Website: <a href="https://www.semirborogovac.de" target="_blank" rel="noopener noreferrer" className="text-marke-primaer hover:underline font-semibold">www.semirborogovac.de</a>
                    </p>

                    <p className="mb-6 mt-12 text-sm text-gray-500">
                        Online-Streitbeilegung (Art. 14 Abs. 1 ODR-Verordnung): Die Europäische Kommission stellt unter <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-marke-primaer hover:underline">ec.europa.eu/consumers/odr/</a> eine Plattform zur Online-Streitbeilegung bereit.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Impressum;
