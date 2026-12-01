import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Loader2, ChevronDown } from 'lucide-react';
import FormularNav from '@/komponenten/kontakt/FormularNav';
import { UnterseitenHero } from '@/komponenten/layout';
import { usePageMetadata } from '@/hooks/usePageMetadata';
import { sendeFormular } from '@/lib/mailService';
import kontaktHeroImg from '@/assets/bilder/013.webp';


const METADATA = {
    title: "Wunschtermin vereinbaren | Simply Switch – Sven Kegler",
    description: "Vereinbare deinen Wunschtermin bei Simply Switch zur Online-Videoberatung, Telefonberatung oder einem persönlichen Gespräch vor Ort in Elbtal.",
};

const TerminVereinbaren = () => {
    usePageMetadata(METADATA);

    const heuteDatum = new Date().toISOString().split('T')[0];

    const [aktiverTab, setAktiverTab] = useState<'calendly' | 'formular'>('calendly');
    const [terminwunsch, setTerminwunsch] = useState("");
    const [vorname, setVorname] = useState("");
    const [nachname, setNachname] = useState("");
    const [email, setEmail] = useState("");
    const [telefon, setTelefon] = useState("");
    const [datum, setDatum] = useState("");
    const [uhrzeit, setUhrzeit] = useState("");
    const [nachricht, setNachricht] = useState("");
    const [datenschutzAkzeptiert, setDatenschutzAkzeptiert] = useState(false);
    const [hcaptchaChecked, setHcaptchaChecked] = useState(false);
    const [wurdeGesendet, setWurdeGesendet] = useState(false);
    const [wirdGesendet, setWirdGesendet] = useState(false);
    const [sendefehler, setSendefehler] = useState<string | null>(null);
    const [honeypot, setHoneypot] = useState("");

    const absenden = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (honeypot) {
            // Stillschweigend Erfolg vortäuschen
            setWurdeGesendet(true);
            return;
        }

        if (!vorname || !nachname || !email || !telefon || !terminwunsch || !datenschutzAkzeptiert || !hcaptchaChecked) return;

        setWirdGesendet(true);
        setSendefehler(null);

        const ergebnis = await sendeFormular({
            kategorie: `Terminvereinbarung (${terminwunsch})`,
            betreff: `📅 Neue Terminanfrage: ${terminwunsch} - ${vorname} ${nachname}`,
            name: `${vorname} ${nachname}`,
            email: email,
            telefon: telefon,
            terminDatum: datum || undefined,
            terminUhrzeit: uhrzeit || undefined,
            terminArt: `Terminvereinbarung (${terminwunsch})`,
            nachricht: `Wunsch-Art: ${terminwunsch}\nBevorzugtes Datum: ${datum || 'Flexibel'}\nBevorzugte Uhrzeit: ${uhrzeit || 'Flexibel'}\n\nNachricht des Kunden:\n${nachricht || 'Keine zusätzlichen Anmerkungen'}`,
            honeypot: honeypot
        });

        setWirdGesendet(false);

        if (ergebnis.erfolg) {
            setWurdeGesendet(true);
        } else {
            setSendefehler(ergebnis.fehler || 'Übertragung fehlgeschlagen. Bitte versuche es erneut.');
        }
    };

    return (
        <main className="relative z-10 overflow-hidden bg-hintergrund-alt text-[#020A39]">
            <UnterseitenHero
                label="Persönliche Beratung"
                titel="Dein Wunschtermin"
                hervorhebung="direkt mit Sven"
                beschreibung="Wähle den passenden Termin für deine persönliche Beratung. Online, telefonisch oder vor Ort: Wir nehmen uns Zeit für deine Fragen."
                punkte={[
                    "Persönlicher Ansprechpartner",
                    "Online, telefonisch oder vor Ort",
                    "Unverbindlich und transparent",
                ]}
                bild={kontaktHeroImg}
                bildAlt="Sven Kegler als persönlicher Versicherungsmakler"
                bildKlasse="unterseiten-hero__bild--kontakt"
                primaer={{ text: "Termin auswählen", href: "#terminformular" }}
            />
            
            {/* Formular & Kontakt-Info */}
            <section id="terminformular" className="py-12 sm:py-16 pb-24 bg-hintergrund-alt relative scroll-mt-24">
                <div className="max-w-[1650px] mx-auto px-3 sm:px-6 lg:px-12 relative z-10">
                    <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">
                        
                        {/* Formular-Spalte (Links) */}
                        <div className="lg:col-span-8">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#020A39] tracking-tight">
                                Termin vereinbaren
                            </h2>
                            <div className="w-16 h-[3px] bg-[#0253ee] mt-3 sm:mt-4 mb-6" />

                            <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-8 max-w-3xl">
                                Wir sind für dich da bei der Suche nach der passenden Versicherungslösung, bei der Verwaltung deiner Unterlagen und natürlich auch im Schadensfall. Buche deinen Wunschtermin direkt online über Calendly oder sende uns eine individuelle Anfrage über das Formular.
                            </p>

                            {/* Tab-Auswahl */}
                            <div className="flex bg-gray-100 p-1.5 rounded-2xl max-w-md mb-6 sm:mb-8 border border-gray-200/80">
                                <button
                                    onClick={() => setAktiverTab('calendly')}
                                    className={`flex-1 py-2.5 sm:py-3 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer ${
                                        aktiverTab === 'calendly'
                                            ? 'bg-white text-[#0253ee] shadow-sm'
                                            : 'text-gray-500 hover:text-gray-900'
                                    }`}
                                >
                                    Online Wunschtermin
                                </button>
                                <button
                                    onClick={() => setAktiverTab('formular')}
                                    className={`flex-1 py-2.5 sm:py-3 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer ${
                                        aktiverTab === 'formular'
                                            ? 'bg-white text-[#0253ee] shadow-sm'
                                            : 'text-gray-500 hover:text-gray-900'
                                    }`}
                                >
                                    Anfrage senden
                                </button>
                            </div>

                            {aktiverTab === 'calendly' ? (
                                <div className="w-full bg-white rounded-2xl sm:rounded-3xl border border-gray-200/70 overflow-hidden shadow-sm">
                                    <iframe
                                        src="https://calendly.com/kegler/dein-persoenliches-gespraech-mit-sven?hide_landing_page_details=1&hide_gdpr_banner=1&primary_color=0253ee"
                                        width="100%"
                                        height="100%"
                                        frameBorder="0"
                                        title="Calendly Terminvereinbarung"
                                        className="w-full h-[850px] sm:h-[950px] md:h-[1050px] lg:h-[900px] rounded-2xl border-0"
                                        scrolling="auto"
                                    />
                                </div>
                            ) : !wurdeGesendet ? (
                                <form onSubmit={absenden} className="space-y-6">
                                    {/* Honeypot Spam-Schutz */}
                                    <div className="hidden" aria-hidden="true">
                                        <input 
                                            type="text" 
                                            name="website_url" 
                                            value={honeypot} 
                                            onChange={(e) => setHoneypot(e.target.value)} 
                                            tabIndex={-1} 
                                            autoComplete="off" 
                                        />
                                    </div>
                                    
                                    {/* Termin-Art Dropdown */}
                                    <div>
                                        <label className="block text-xs font-bold text-[#020A39] uppercase tracking-wider mb-2">Termin vereinbaren *</label>
                                        <select
                                            required
                                            value={terminwunsch}
                                            onChange={(e) => setTerminwunsch(e.target.value)}
                                            className="w-full bg-white border border-gray-400 rounded-lg px-4 py-3 text-sm focus:border-[#0253ee] focus:ring-1 focus:ring-[#0253ee] focus:outline-none transition-all font-medium text-gray-700"
                                        >
                                            <option value="">-- Bitte auswählen --</option>
                                            <option value="Online-Meeting (Videoberatung)">Online-Meeting (Videoberatung)</option>
                                            <option value="Telefonmeeting (Rückruf)">Telefonmeeting (Rückruf)</option>
                                            <option value="Persönlich vor Ort (Kirchstraße 10, Elbtal)">Persönliches Gespräch vor Ort in Elbtal</option>
                                            <option value="Persönlich bei Ihnen zu Hause">Persönliches Gespräch bei dir zu Hause</option>
                                        </select>
                                    </div>

                                    {/* Zwischenüberschrift: Ihre Daten */}
                                    <div className="pt-4 border-b border-gray-100 pb-2">
                                        <h3 className="font-bold text-lg text-[#020A39]">Ihre Daten</h3>
                                    </div>

                                    {/* Vorname, Nachname, E-Mail in einer 3er-Reihe */}
                                    <div className="grid md:grid-cols-3 gap-4">
                                        <div>
                                            <input
                                                type="text"
                                                required
                                                value={vorname}
                                                onChange={(e) => setVorname(e.target.value)}
                                                placeholder="Vorname*"
                                                className="w-full bg-white border border-gray-400 rounded-lg px-4 py-3 text-sm focus:border-[#0253ee] focus:ring-1 focus:ring-[#0253ee] focus:outline-none transition-all placeholder:text-gray-400 font-medium"
                                            />
                                        </div>
                                        <div>
                                            <input
                                                type="text"
                                                required
                                                value={nachname}
                                                onChange={(e) => setNachname(e.target.value)}
                                                placeholder="Name*"
                                                className="w-full bg-white border border-gray-400 rounded-lg px-4 py-3 text-sm focus:border-[#0253ee] focus:ring-1 focus:ring-[#0253ee] focus:outline-none transition-all placeholder:text-gray-400 font-medium"
                                            />
                                        </div>
                                        <div>
                                            <input
                                                type="email"
                                                required
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="E-Mail*"
                                                className="w-full bg-white border border-gray-400 rounded-lg px-4 py-3 text-sm focus:border-[#0253ee] focus:ring-1 focus:ring-[#0253ee] focus:outline-none transition-all placeholder:text-gray-400 font-medium"
                                            />
                                        </div>
                                    </div>

                                    {/* Telefon in eigener Zeile */}
                                    <div>
                                        <input
                                            type="tel"
                                            required
                                            value={telefon}
                                            onChange={(e) => setTelefon(e.target.value)}
                                            placeholder="Telefon*"
                                            className="w-full bg-white border border-gray-400 rounded-lg px-4 py-3 text-sm focus:border-[#0253ee] focus:ring-1 focus:ring-[#0253ee] focus:outline-none transition-all placeholder:text-gray-400 font-medium"
                                        />
                                    </div>

                                    {/* Zwischenüberschrift: Terminwunsch */}
                                    <div className="pt-4 border-b border-gray-100 pb-2">
                                        <h3 className="font-bold text-lg text-[#020A39]">Terminwunsch</h3>
                                    </div>

                                    {/* Datumsauswahl & Dropdown für Erreichbarkeit / Uhrzeit */}
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div className="relative">
                                            <input
                                                type="date"
                                                min={heuteDatum}
                                                value={datum}
                                                onChange={(e) => setDatum(e.target.value)}
                                                className="w-full bg-white border border-gray-400 rounded-lg px-4 py-3 text-sm focus:border-[#0253ee] focus:ring-1 focus:ring-[#0253ee] focus:outline-none transition-all font-medium text-gray-700 cursor-pointer"
                                                title="Wunschdatum wählen (ab heute)"
                                            />
                                        </div>
                                        <div className="relative">
                                            <select
                                                value={uhrzeit}
                                                onChange={(e) => setUhrzeit(e.target.value)}
                                                className="w-full bg-white border border-gray-400 rounded-lg pl-4 pr-10 py-3 text-sm focus:border-[#0253ee] focus:ring-1 focus:ring-[#0253ee] focus:outline-none transition-all font-medium text-gray-700 appearance-none cursor-pointer"
                                                title="Wann bist du am besten zu erreichen? (Uhrzeit wählen)"
                                            >
                                                <option value="">Wann bist du am besten zu erreichen?</option>
                                                <option value="Flexibel (zu Bürozeiten 10:00 – 17:00 Uhr)">Flexibel (zu Bürozeiten 10:00 – 17:00 Uhr)</option>
                                                <option value="Vormittags (10:00 – 12:00 Uhr)">Vormittags (10:00 – 12:00 Uhr)</option>
                                                <option value="Mittags (12:00 – 14:00 Uhr)">Mittags (12:00 – 14:00 Uhr)</option>
                                                <option value="Nachmittags (14:00 – 17:00 Uhr)">Nachmittags (14:00 – 17:00 Uhr, Mo–Do)</option>
                                                <option value="10:00 Uhr">10:00 Uhr</option>
                                                <option value="10:30 Uhr">10:30 Uhr</option>
                                                <option value="11:00 Uhr">11:00 Uhr</option>
                                                <option value="11:30 Uhr">11:30 Uhr</option>
                                                <option value="12:00 Uhr">12:00 Uhr</option>
                                                <option value="12:30 Uhr">12:30 Uhr</option>
                                                <option value="13:00 Uhr">13:00 Uhr</option>
                                                <option value="13:30 Uhr (Mo–Do)">13:30 Uhr (Mo–Do)</option>
                                                <option value="14:00 Uhr (Mo–Do)">14:00 Uhr (Mo–Do)</option>
                                                <option value="14:30 Uhr (Mo–Do)">14:30 Uhr (Mo–Do)</option>
                                                <option value="15:00 Uhr (Mo–Do)">15:00 Uhr (Mo–Do)</option>
                                                <option value="15:30 Uhr (Mo–Do)">15:30 Uhr (Mo–Do)</option>
                                                <option value="16:00 Uhr (Mo–Do)">16:00 Uhr (Mo–Do)</option>
                                                <option value="16:30 Uhr (Mo–Do)">16:30 Uhr (Mo–Do)</option>
                                                <option value="Individuelle Vereinbarung (Abend / Wochenende)">Individuelle Vereinbarung (Abend / Wochenende)</option>
                                            </select>
                                            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                                        </div>
                                    </div>

                                    {/* Zwischenüberschrift: Ihre Nachricht */}
                                    <div className="pt-4 border-b border-gray-100 pb-2">
                                        <h3 className="font-bold text-lg text-[#020A39]">Ihre Nachricht</h3>
                                    </div>

                                    {/* Nachricht Textarea */}
                                    <div>
                                        <textarea
                                            rows={5}
                                            value={nachricht}
                                            onChange={(e) => setNachricht(e.target.value)}
                                            placeholder="Ihre Nachricht"
                                            className="w-full bg-white border border-gray-400 rounded-lg px-4 py-3 text-sm focus:border-[#0253ee] focus:ring-1 focus:ring-[#0253ee] focus:outline-none transition-all placeholder:text-gray-400 font-medium resize-none leading-relaxed"
                                        />
                                    </div>

                                    {/* Datenschutz Checkbox */}
                                    <div className="flex items-start gap-3 pt-2">
                                        <input
                                            type="checkbox"
                                            id="dsgvo"
                                            required
                                            checked={datenschutzAkzeptiert}
                                            onChange={(e) => setDatenschutzAkzeptiert(e.target.checked)}
                                            className="mt-1 h-4 w-4 rounded border-gray-300 text-[#0253ee] focus:ring-[#0253ee]"
                                        />
                                        <label htmlFor="dsgvo" className="text-xs text-gray-500 leading-relaxed font-normal">
                                            Ich stimme den <a href="/datenschutz" target="_blank" className="text-[#0253ee] font-semibold hover:underline">Datenschutzbestimmungen</a> zu. Ich stimme zu, dass meine Angaben aus dem Formular zur Bearbeitung erhoben und verarbeitet werden. Die Daten werden nach abgeschlossener Bearbeitung der Anfrage gelöscht. Hinweis: Sie können Ihre Einwilligung jederzeit per E-Mail widerrufen. *
                                        </label>
                                    </div>

                                    {/* hCaptcha-Dummy */}
                                    <div className="bg-white border border-gray-400 rounded-md p-4 flex items-center justify-between max-w-[300px] shadow-sm my-4">
                                        <div className="flex items-center gap-3">
                                            <input 
                                                type="checkbox" 
                                                id="hcaptcha-dummy" 
                                                required
                                                checked={hcaptchaChecked}
                                                onChange={(e) => setHcaptchaChecked(e.target.checked)}
                                                className="h-5 w-5 rounded border-gray-300 text-[#0253ee] focus:ring-[#0253ee]" 
                                            />
                                            <label htmlFor="hcaptcha-dummy" className="text-xs font-semibold text-gray-700 select-none cursor-pointer">
                                                Ich bin ein Mensch
                                            </label>
                                        </div>
                                        <div className="flex flex-col items-end text-right">
                                            <div className="flex items-center gap-1">
                                                <span className="text-[9px] font-bold text-gray-500 uppercase tracking-wider">hCaptcha</span>
                                                <div className="w-2.5 h-2.5 rounded-full bg-[#25c2a0]" />
                                            </div>
                                            <span className="text-[7px] text-gray-400 mt-0.5 leading-none">Datenschutz - Impressum</span>
                                        </div>
                                    </div>

                                    {/* Fehlermeldung */}
                                    {sendefehler && (
                                        <div className="text-red-600 text-xs font-semibold bg-red-50 p-3 rounded-lg border border-red-200">
                                            {sendefehler}
                                        </div>
                                    )}

                                    {/* Absenden Button */}
                                    <button
                                        type="submit"
                                        disabled={!vorname || !nachname || !email || !telefon || !terminwunsch || !datenschutzAkzeptiert || !hcaptchaChecked || wirdGesendet}
                                        className={`px-8 py-3.5 rounded-md font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                                            vorname && nachname && email && telefon && terminwunsch && datenschutzAkzeptiert && hcaptchaChecked && !wirdGesendet
                                                ? 'bg-[#0253ee] hover:bg-[#020a39] text-white hover:shadow-md cursor-pointer'
                                                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                        }`}
                                    >
                                        {wirdGesendet ? (
                                            <>
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                                <span>Wird gesendet...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Anfrage jetzt absenden</span>
                                                <ArrowRight className="w-4 h-4" />
                                            </>
                                        )}
                                    </button>
                                </form>
                            ) : (
                                // Erfolgsscreen
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="border border-gray-150 rounded-lg p-10 md:p-16 text-center flex flex-col items-center justify-center bg-white shadow-sm"
                                >
                                    <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mb-8 border border-green-100">
                                        <Check className="w-10 h-10 text-green-600 stroke-[3]" />
                                    </div>
                                    <h3 className="font-extrabold text-3xl text-[#020A39] mb-4 tracking-tight">Termin-Anfrage erfolgreich gesendet!</h3>
                                    <p className="text-gray-600 text-base max-w-lg mb-8 leading-relaxed font-normal">
                                        Hallo <span className="font-bold text-[#020A39]">{vorname}</span>, dein Terminwunsch wurde erfolgreich direkt an Sven Kegler übermittelt. Wir prüfen deinen Wunschtermin und melden uns schnellstmöglich bei dir zur Bestätigung.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setWurdeGesendet(false);
                                            setSendefehler(null);
                                        }}
                                        className="font-bold text-sm text-[#0253ee] hover:underline cursor-pointer"
                                    >
                                        Weiteren Termin anfragen
                                    </button>
                                </motion.div>
                            )}
                        </div>

                        {/* Kontaktdaten-Spalte (Rechts) */}
                        <div className="lg:col-span-4">
                            <div className="bg-[#f5f6f8] rounded-lg p-8 md:p-10 space-y-6">
                                <div>
                                    <h4 className="font-bold text-gray-900 text-xl">Sven Kegler</h4>
                                    <p className="text-sm text-gray-500 font-semibold mt-1">Versicherungsmakler</p>
                                    <p className="text-sm text-gray-500 font-normal mt-3">Kirchstraße 10</p>
                                    <p className="text-sm text-gray-500 font-normal">65627 Elbtal</p>
                                </div>

                                <div className="border-t border-gray-200 pt-6">
                                    <h5 className="font-bold text-xs text-gray-900 uppercase tracking-wider mb-3">Bürozeiten / Erreichbarkeit</h5>
                                    <p className="text-xs text-gray-500 leading-relaxed font-normal">
                                        Montag – Donnerstag: 10:00 – 17:00 Uhr <br />
                                        Freitag: 10:00 – 13:00 Uhr <br />
                                        Sowie nach Vereinbarung am Abend oder Wochenende.
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Raster zur Alternativ-Navigation */}
            <FormularNav />
        </main>
    );
};

export default TerminVereinbaren;
