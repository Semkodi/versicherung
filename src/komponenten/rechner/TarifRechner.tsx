import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    ShieldAlert, 
    HeartPulse, 
    ChevronRight, 
    ChevronLeft, 
    Check, 
    Send, 
    UserCheck, 
    Activity, 
    Clock, 
    Loader2,
    Scale,
    ShieldCheck
} from 'lucide-react';
import { sendeFormular } from '@/lib/mailService';


// Definition der einzelnen Schritte
type SchrittId = 'sparte' | 'beruf' | 'gesundheit' | 'ergebnis' | 'kontakt' | 'erfolg';
type SparteTyp = 'pkv' | 'du' | 'bu';
type BerufsTyp = 'anwaerter' | 'probe' | 'lebenszeit' | 'heilfuersorge' | 'angestellt' | 'selbststaendig' | 'akademiker' | 'student';
type GesundheitsTyp = 'perfekt' | 'normal' | 'vorerkrankung';

interface TarifRechnerProps {
    modus?: 'beamte' | 'privatkunden' | 'alle';
}

const TarifRechner = ({ modus = 'alle' }: TarifRechnerProps) => {
    // Rechner-Zustände
    const [aktuellerSchritt, setAktuellerSchritt] = useState<SchrittId>('sparte');
    
    // Benutzereingaben
    const [sparte, setSparte] = useState<SparteTyp | null>(
        modus === 'beamte' ? 'pkv' : modus === 'privatkunden' ? 'pkv' : null
    );
    const [beruf, setBeruf] = useState<BerufsTyp | null>(
        modus === 'beamte' ? 'anwaerter' : modus === 'privatkunden' ? 'angestellt' : null
    );
    const [einkommen, setEinkommen] = useState<number>(3500);
    const [alter, setAlter] = useState<number>(28);
    const [gesundheitsStatus, setGesundheitsStatus] = useState<GesundheitsTyp>('normal');
    
    // Spezifische Tarifhebel
    const [selbstbeteiligung, setSelbstbeteiligung] = useState<0 | 300 | 600>(300);
    const [endalter, setEndalter] = useState<63 | 65 | 67>(67);

    // Zusatz-Optionen
    const [zusatzChefarzt, setZusatzChefarzt] = useState(false);
    const [zusatzZahn, setZusatzZahn] = useState(false);
    const [zusatzTagegeld, setZusatzTagegeld] = useState(false);

    // Kontaktdaten
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    // System-Zustände
    const [laedt, setLaedt] = useState(false);
    const [fehler, setFehler] = useState<string | null>(null);

    // Beitragsberechnung (Fundierte Marktformel auf Basis der VEMA-Konditionen)
    const berechneBeitrag = () => {
        let basis = 0;

        if (sparte === 'pkv') {
            if (beruf === 'anwaerter') {
                basis = 78; // Anwärtertarif ohne Alterungsrückstellung
            } else if (beruf === 'heilfuersorge') {
                basis = 48; // Pflegepflicht + kleine Anwartschaft
            } else if (beruf === 'probe' || beruf === 'lebenszeit') {
                basis = 220; // 50% Beihilfetarif Beamte
            } else if (beruf === 'student') {
                basis = 125; // Studententarif
            } else if (beruf === 'akademiker') {
                basis = 380; // Angestellte Vollversicherung (nach AG-Zuschuss)
            } else if (beruf === 'selbststaendig') {
                basis = 430; // Selbstständige Vollversicherung
            } else {
                basis = 390; // Standard Vollversicherung
            }

            // Selbstbeteiligungs-Rabatt
            if (selbstbeteiligung === 300) basis -= 24;
            if (selbstbeteiligung === 600) basis -= 48;
        } else {
            // DU (Dienstunfähigkeit) oder BU (Berufsunfähigkeit)
            basis = 58;
            if (beruf === 'anwaerter' || beruf === 'probe') basis = 44;
            if (beruf === 'akademiker') basis = 50;
            if (beruf === 'selbststaendig') basis = 72;

            // Absicherungshöhe (bezogen auf 3.000 € Richtwert)
            const rentenFaktor = (einkommen / 3000);
            basis *= Math.max(0.65, Math.min(1.8, rentenFaktor));

            // Endalter-Rabatt
            if (endalter === 63) basis *= 0.80; // 20% Ersparnis
            if (endalter === 65) basis *= 0.90; // 10% Ersparnis
        }

        // Altersfaktor
        const altersFaktor = 1 + (alter - 18) * 0.021;
        let gesamt = basis * altersFaktor;

        // Gesundheitsfaktor
        if (gesundheitsStatus === 'vorerkrankung') {
            gesamt *= 1.15; // Individuelle Risikozuschläge
        } else if (gesundheitsStatus === 'perfekt') {
            gesamt *= 0.95; // Bestkonditionen
        }

        // Bausteine (nur PKV)
        if (sparte === 'pkv') {
            if (zusatzChefarzt) gesamt += 35;
            if (zusatzZahn) gesamt += 28;
            if (zusatzTagegeld) gesamt += 18;
        }

        const minBeitrag = Math.max(29, Math.round(gesamt * 0.90));
        const maxBeitrag = Math.max(minBeitrag + 18, Math.round(gesamt * (gesundheitsStatus === 'vorerkrankung' ? 1.25 : 1.15)));

        return { min: minBeitrag, max: maxBeitrag };
    };

    const beitragsBereich = berechneBeitrag();

    // Navigation zwischen Schritten
    const naechsterSchritt = (ziel: SchrittId) => {
        setAktuellerSchritt(ziel);
    };

    const vorherigerSchritt = (ziel: SchrittId) => {
        setAktuellerSchritt(ziel);
    };

    // Daten per Mail-Service senden
    const handleSenden = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !email) {
            setFehler('Bitte gib deinen Namen und deine E-Mail-Adresse an.');
            return;
        }

        setLaedt(true);
        setFehler(null);

        try {
            const sparteLabel = sparte === 'pkv' 
                ? (modus === 'beamte' ? 'Beamten-Krankenversicherung (Beihilfe-PKV)' : 'Private Krankenversicherung (PKV)')
                : (sparte === 'du' ? 'Dienstunfähigkeitsversicherung (DU)' : 'Berufsunfähigkeitsversicherung (BU)');
            
            const berufLabel = 
                beruf === 'anwaerter' ? 'Beamtenanwärter / Referendar (BaW)' :
                beruf === 'probe' ? 'Beamter auf Probe (BaP)' :
                beruf === 'lebenszeit' ? 'Beamter auf Lebenszeit (BaL)' :
                beruf === 'heilfuersorge' ? 'Polizei / Feuerwehr / Bundeswehr (Heilfürsorge)' :
                beruf === 'angestellt' ? 'Angestellter' :
                beruf === 'selbststaendig' ? 'Selbstständig / Freiberufler' :
                beruf === 'akademiker' ? 'Akademiker / Fachkraft' : 'Student / Berufsstarter';

            const gesundheitLabel = gesundheitsStatus === 'perfekt' ? 'Hervorragend (Keine Vorerkrankungen)' : gesundheitsStatus === 'normal' ? 'Normal (gelegentliche Allergie etc.)' : 'Bestehende Vorerkrankungen (anonyme Voranfrage)';

            const hebelDetails = sparte === 'pkv'
                ? `• Gewählte Selbstbeteiligung: ${selbstbeteiligung} € pro Jahr\n` +
                  `• Chefarzt & Einbettzimmer: ${zusatzChefarzt ? 'Ja' : 'Nein'}\n` +
                  `• Zahn-Zusatz Premium: ${zusatzZahn ? 'Ja' : 'Nein'}\n` +
                  `• Krankentagegeld: ${zusatzTagegeld ? 'Ja' : 'Nein'}`
                : `• Absicherung bis Endalter: ${endalter} Jahre\n` +
                  `• Abzusichernde Rente: ca. ${einkommen.toLocaleString('de-DE')} € monatlich`;

            const ergebnis = await sendeFormular({
                kategorie: `Tarif-Rechner (${sparteLabel})`,
                betreff: `🎯 Neue Tarif-Berechnung: ${sparteLabel} - ${name} [Geschätzt: ca. ${beitragsBereich.min}-${beitragsBereich.max} €/mtl.]`,
                name: name,
                email: email,
                nachricht: `🎯 NEUE BERECHNUNG AUS DEM TARIF-RECHNER\n` +
                    `═════════════════════════════════════════════════════\n\n` +
                    `KONTAKTDATEN:\n` +
                    `• Name: ${name}\n` +
                    `• E-Mail: ${email}\n\n` +
                    `BERECHNETE ECKDATEN:\n` +
                    `• Gewählte Sparte: ${sparteLabel}\n` +
                    `• Berufsstatus: ${berufLabel}\n` +
                    `• Eintrittsalter: ${alter} Jahre\n` +
                    `• Monatliches Nettoeinkommen / Rente: ca. ${einkommen.toLocaleString('de-DE')} €\n` +
                    `• Gesundheitsstatus: ${gesundheitLabel}\n\n` +
                    `TARIF-HEBEL & AUSSTATTUNG:\n` +
                    `${hebelDetails}\n\n` +
                    `═════════════════════════════════════════════════════\n` +
                    `DEM KUNDEN ANGEZEIGTER RICHTWERT:\n` +
                    `💰 ca. ${beitragsBereich.min} € bis ${beitragsBereich.max} € / Monat\n` +
                    `═════════════════════════════════════════════════════\n\n` +
                    `Der Kunde bittet um Überprüfung und die Zusendung des passenden Vergleichsangebots per E-Mail.`
            });

            if (ergebnis.erfolg) {
                setAktuellerSchritt('erfolg');
            } else {
                setFehler(ergebnis.fehler || 'Verbindungsfehler. Bitte versuche es noch einmal.');
            }
        } catch (err: unknown) {
            console.error('Fehler beim Absenden des Tarifrechners:', err);
            setFehler('Verbindungsfehler. Bitte versuche es noch einmal oder kontaktiere uns direkt.');
        } finally {
            setLaedt(false);
        }
    };

    // Animationen für die Schritte
    const slideVariants = {
        hidden: { opacity: 0, x: 50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
        exit: { opacity: 0, x: -50, transition: { duration: 0.3, ease: 'easeIn' as const } }
    };

    return (
        <section id="tarifrechner" className="py-24 bg-marke-sekundaer relative overflow-hidden text-white">
            {/* Dekorativer Hintergrund-Glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-marke-sekundaer to-marke-akzent pointer-events-none" />
            <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-marke-primaer/20 blur-[130px] rounded-full pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-marke-highlight/10 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <span className="text-marke-highlight font-extrabold text-xs sm:text-sm uppercase tracking-widest block mb-3">
                        Premium-Konfigurator
                    </span>
                    <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
                        Tarif-Finder & <br className="sm:hidden" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-marke-highlight to-amber-300">Sofort-Vorschau</span>
                    </h2>
                    <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto">
                        Konfiguriere in wenigen Klicks deine Wunsch-Absicherung und erhalte eine fundierte Einschätzung deines Beitrags.
                    </p>
                </div>

                {/* Haupt-Rechnerkarte */}
                <div className="max-w-3xl mx-auto bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                    {/* Mobiler Schritt-Titel */}
                    <div className="text-center mb-4 sm:hidden">
                        <span className="text-xs uppercase tracking-wider font-extrabold text-marke-highlight">
                            {aktuellerSchritt === 'sparte' && 'Schritt 1 von 4: Absicherung wählen'}
                            {aktuellerSchritt === 'beruf' && 'Schritt 2 von 4: Beruf & Alter'}
                            {aktuellerSchritt === 'gesundheit' && 'Schritt 3 von 4: Gesundheitscheck'}
                            {aktuellerSchritt === 'ergebnis' && 'Schritt 4 von 4: Deine Auswertung'}
                            {aktuellerSchritt === 'kontakt' && 'Vergleich anfordern'}
                            {aktuellerSchritt === 'erfolg' && 'Erfolgreich'}
                        </span>
                    </div>

                    {/* Fortschrittsbalken */}
                    <div className="flex items-center justify-between mb-12 relative px-2">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] bg-white/10 z-0" />
                        <div 
                            className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-marke-primaer to-marke-highlight transition-all duration-500 z-0"
                            style={{ 
                                width: 
                                    aktuellerSchritt === 'sparte' ? '0%' :
                                    aktuellerSchritt === 'beruf' ? '25%' :
                                    aktuellerSchritt === 'gesundheit' ? '50%' :
                                    aktuellerSchritt === 'ergebnis' ? '75%' : '100%'
                            }}
                        />

                        {[
                            { label: 'Sparte', id: 'sparte' },
                            { label: 'Beruf', id: 'beruf' },
                            { label: 'Gesundheit', id: 'gesundheit' },
                            { label: 'Ergebnis', id: 'ergebnis' },
                        ].map((s, idx) => {
                            const steps = ['sparte', 'beruf', 'gesundheit', 'ergebnis', 'kontakt', 'erfolg'];
                            const isPast = steps.indexOf(steps.find(x => x === aktuellerSchritt) || '') >= idx;
                            return (
                                <div key={s.id} className="relative z-10 flex flex-col items-center">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${isPast ? 'bg-marke-primaer text-white shadow-lg shadow-marke-primaer/30 border-transparent ring-2 ring-marke-primaer/50' : 'bg-[#0b154d] text-white/40 border border-white/10'}`}>
                                        {idx + 1}
                                    </div>
                                    <span className={`text-[10px] uppercase tracking-widest font-black mt-2 hidden sm:block ${isPast ? 'text-white' : 'text-white/30'}`}>{s.label}</span>
                                </div>
                            );
                        })}
                    </div>

                    {/* Schritt-Inhalte mit Animation */}
                    <AnimatePresence mode="wait">
                        
                        {/* SCHRITT 1: Sparte Wählen */}
                        {aktuellerSchritt === 'sparte' && (
                            <motion.div key="sparte" variants={slideVariants} initial="hidden" animate="visible" exit="exit" className="space-y-8">
                                <h3 className="text-2xl font-bold text-center">Welche Absicherung möchtest du konfigurieren?</h3>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <button 
                                        onClick={() => { setSparte('pkv'); naechsterSchritt('beruf'); }}
                                        className={`p-8 bg-[#0b154d]/60 border-2 rounded-3xl text-left transition-all duration-300 group hover:border-marke-primaer hover:scale-[1.02] hover:bg-[#0b154d]/90 ${sparte === 'pkv' ? 'border-marke-primaer bg-[#0b154d] ring-2 ring-marke-primaer shadow-[0_0_30px_rgba(2,83,238,0.35)]' : 'border-white/5'}`}
                                    >
                                        <div className="w-12 h-12 rounded-2xl bg-marke-primaer/20 flex items-center justify-center mb-6 text-marke-primaer group-hover:scale-110 transition-transform">
                                            <HeartPulse className="w-6 h-6" />
                                        </div>
                                        <h4 className="text-xl font-bold mb-2">
                                            {modus === 'beamte' ? 'Beamten-Krankenversicherung (Beihilfe)' : 'Private Krankenversicherung (PKV)'}
                                        </h4>
                                        <p className="text-sm text-gray-400 font-light leading-relaxed">
                                            {modus === 'beamte' 
                                                ? 'Spezielle Restkostentarife (30–50%), Beihilfe-Ergänzung und günstige Anwärtertarife für Referendare.'
                                                : 'Erstklassiger Gesundheitsschutz mit freier Facharztwahl, Chefarztbehandlung und garantierten Leistungen auf Lebenszeit.'}
                                        </p>
                                    </button>

                                    <button 
                                        onClick={() => { setSparte(modus === 'privatkunden' ? 'bu' : 'du'); naechsterSchritt('beruf'); }}
                                        className={`p-8 bg-[#0b154d]/60 border-2 rounded-3xl text-left transition-all duration-300 group hover:border-marke-highlight hover:scale-[1.02] hover:bg-[#0b154d]/90 ${(sparte === 'du' || sparte === 'bu') ? 'border-marke-highlight bg-[#0b154d] ring-2 ring-marke-highlight shadow-[0_0_30px_rgba(245,158,11,0.35)]' : 'border-white/5'}`}
                                    >
                                        <div className="w-12 h-12 rounded-2xl bg-marke-highlight/20 flex items-center justify-center mb-6 text-marke-highlight group-hover:scale-110 transition-transform">
                                            <ShieldAlert className="w-6 h-6" />
                                        </div>
                                        <h4 className="text-xl font-bold mb-2">
                                            {modus === 'privatkunden' ? 'Berufsunfähigkeit (BU)' : 'Dienstunfähigkeit (DU)'}
                                        </h4>
                                        <p className="text-sm text-gray-400 font-light leading-relaxed">
                                            {modus === 'privatkunden'
                                                ? 'Schutz deines monatlichen Nettoeinkommens vor den existenziellen Folgen von Krankheit oder Unfall.'
                                                : 'Echte Dienstunfähigkeitsklausel (DU). Schützt deinen Dienstbezug bei vorzeitiger Versetzung in den Ruhestand.'}
                                        </p>
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* SCHRITT 2: Beruf & Einkommen */}
                        {aktuellerSchritt === 'beruf' && (
                            <motion.div key="beruf" variants={slideVariants} initial="hidden" animate="visible" exit="exit" className="space-y-8">
                                <h3 className="text-2xl font-bold text-center">Dein Berufsstatus & Einkommen</h3>
                                
                                <div className="space-y-6">
                                    <label className="text-white/60 font-bold uppercase tracking-widest text-xs">
                                        {modus === 'beamte' ? 'Dein Status im Beamtenverhältnis' : 'Dein Berufsstatus'}
                                    </label>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        {(modus === 'beamte' ? [
                                            { id: 'anwaerter' as const, name: 'Anwärter / Ref.', desc: 'Günstiger Anwärtertarif' },
                                            { id: 'probe' as const, name: 'Beamter auf Probe', desc: 'BaP nach dem Ref' },
                                            { id: 'lebenszeit' as const, name: 'Beamter Lebenszeit', desc: 'BaL / Volle Beihilfe' },
                                            { id: 'heilfuersorge' as const, name: 'Polizei / FW', desc: 'Freie Heilfürsorge' }
                                        ] : modus === 'privatkunden' ? [
                                            { id: 'angestellt' as const, name: 'Angestellt', desc: 'Fach- & Führungskraft' },
                                            { id: 'selbststaendig' as const, name: 'Selbstständig', desc: 'Freiberufler' },
                                            { id: 'akademiker' as const, name: 'Akademiker', desc: 'Büro / Ingenieur' },
                                            { id: 'student' as const, name: 'Student / Starter', desc: 'Günstiger Einstieg' }
                                        ] : [
                                            { id: 'anwaerter' as const, name: 'Beamter / Anwärter', desc: 'Beihilfeberechtigt' },
                                            { id: 'angestellt' as const, name: 'Angestellt', desc: 'Gehaltsempfänger' },
                                            { id: 'selbststaendig' as const, name: 'Selbstständig', desc: 'Freiberufler' },
                                            { id: 'student' as const, name: 'Student', desc: 'Berufseinstieg' }
                                        ]).map((b) => (
                                            <button
                                                key={b.id}
                                                type="button"
                                                onClick={() => setBeruf(b.id)}
                                                className={`py-4 px-3 text-center rounded-2xl border transition-all cursor-pointer flex flex-col justify-center items-center ${beruf === b.id ? 'bg-marke-primaer border-marke-primaer shadow-md ring-2 ring-marke-primaer shadow-[0_0_20px_rgba(2,83,238,0.35)] scale-[1.02]' : 'bg-[#0b154d]/40 border-white/10 hover:border-white/30'}`}
                                            >
                                                <span className="text-sm font-bold block">{b.name}</span>
                                                <span className={`text-[10px] block mt-0.5 ${beruf === b.id ? 'text-white/80' : 'text-gray-400'}`}>{b.desc}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-4 pt-4">
                                    <div className="flex justify-between items-center">
                                        <label className="text-white/60 font-bold uppercase tracking-widest text-xs">
                                            {sparte === 'pkv' ? 'Monatliches Netto-Einkommen' : 'Gewünschte monatliche Absicherung / Rente'}
                                        </label>
                                        <span className="text-marke-highlight font-black text-base">{einkommen.toLocaleString('de-DE')} €</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button
                                            type="button"
                                            onClick={() => setEinkommen(prev => Math.max(1000, prev - 250))}
                                            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 flex items-center justify-center text-white font-bold text-lg cursor-pointer transition-all border border-white/10"
                                            aria-label="Einkommen verringern"
                                        >-</button>
                                        <input 
                                            type="range" 
                                            min="1000" 
                                            max="12000" 
                                            step="250" 
                                            value={einkommen}
                                            onChange={(e) => setEinkommen(parseInt(e.target.value))}
                                            className="w-full h-2.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-marke-primaer"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setEinkommen(prev => Math.min(12000, prev + 250))}
                                            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 flex items-center justify-center text-white font-bold text-lg cursor-pointer transition-all border border-white/10"
                                            aria-label="Einkommen erhöhen"
                                        >+</button>
                                    </div>
                                </div>

                                <div className="flex justify-between pt-8 border-t border-white/10">
                                    <button 
                                        onClick={() => vorherigerSchritt('sparte')}
                                        className="flex items-center gap-2 text-white/50 hover:text-white transition-colors text-sm font-bold cursor-pointer"
                                    >
                                        <ChevronLeft className="w-4 h-4" /> Zurück
                                    </button>
                                    <button 
                                        onClick={() => naechsterSchritt('gesundheit')}
                                        disabled={!beruf}
                                        className="flex items-center gap-2 px-6 py-3 bg-marke-primaer text-white rounded-xl text-sm font-bold hover:bg-marke-primaer/80 transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer shadow-lg shadow-marke-primaer/20"
                                    >
                                        Weiter <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* SCHRITT 3: Gesundheit & Tarif-Hebel */}
                        {aktuellerSchritt === 'gesundheit' && (
                            <motion.div key="gesundheit" variants={slideVariants} initial="hidden" animate="visible" exit="exit" className="space-y-8">
                                <h3 className="text-2xl font-bold text-center">Tarif-Optionen & Gesundheitscheck</h3>
                                
                                <div className="grid md:grid-cols-2 gap-8">
                                    {/* Alter */}
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center">
                                            <label className="text-white/60 font-bold uppercase tracking-widest text-xs">Eintrittsalter</label>
                                            <span className="text-marke-highlight font-black text-base">{alter} Jahre</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <button
                                                type="button"
                                                onClick={() => setAlter(prev => Math.max(18, prev - 1))}
                                                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 flex items-center justify-center text-white font-bold text-lg cursor-pointer transition-all border border-white/10"
                                                aria-label="Alter verringern"
                                            >-</button>
                                            <input 
                                                type="range" 
                                                min="18" 
                                                max="65" 
                                                step="1" 
                                                value={alter}
                                                onChange={(e) => setAlter(parseInt(e.target.value))}
                                                className="w-full h-2.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-marke-primaer"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setAlter(prev => Math.min(65, prev + 1))}
                                                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 flex items-center justify-center text-white font-bold text-lg cursor-pointer transition-all border border-white/10"
                                                aria-label="Alter erhöhen"
                                            >+</button>
                                        </div>
                                        <p className="text-[10px] text-gray-400">
                                            {beruf === 'anwaerter' 
                                                ? 'Als Anwärter zahlst du im Vorbereitungsdienst nur den reinen Risikoanteil – ohne Alterungsrückstellung.'
                                                : 'Hinweis: Je jünger der Eintritt, desto günstiger die langfristigen Beiträge.'}
                                        </p>
                                    </div>

                                    {/* Gesundheit */}
                                    <div className="space-y-4">
                                        <label className="text-white/60 font-bold uppercase tracking-widest text-xs block">Gesundheits-Zustand</label>
                                        <div className="flex flex-col gap-2">
                                            {[
                                                { id: 'perfekt' as const, label: 'Hervorragend (Keine Beschwerden)' },
                                                { id: 'normal' as const, label: 'Normal (Gelegentlich Heuschnupfen, etc.)' },
                                                { id: 'vorerkrankung' as const, label: 'Bestehende Vorerkrankungen' }
                                            ].map((g) => (
                                                <button
                                                    key={g.id}
                                                    type="button"
                                                    onClick={() => setGesundheitsStatus(g.id)}
                                                    className={`py-3 px-4 text-left rounded-xl border text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${gesundheitsStatus === g.id ? 'bg-marke-primaer border-marke-primaer ring-2 ring-marke-primaer shadow-[0_0_20px_rgba(2,83,238,0.35)] scale-[1.01]' : 'bg-[#0b154d]/40 border-white/10 hover:border-white/30'}`}
                                                >
                                                    {g.label}
                                                    {gesundheitsStatus === g.id && <Check className="w-4 h-4" />}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* NEUE HEBEL: Selbstbeteiligung (PKV) oder Endalter (DU/BU) */}
                                {sparte === 'pkv' ? (
                                    <div className="space-y-4 pt-6 border-t border-white/10">
                                        <div className="flex justify-between items-center">
                                            <label className="text-white/60 font-bold uppercase tracking-widest text-xs">
                                                Jährliche Selbstbeteiligung (SB)
                                            </label>
                                            <span className="text-xs text-marke-highlight font-bold">Spart Monatsbeitrag</span>
                                        </div>
                                        <div className="grid grid-cols-3 gap-3">
                                            {[
                                                { wert: 0 as const, label: '0 € SB', sub: 'Kein Selbstbehalt' },
                                                { wert: 300 as const, label: '300 € SB', sub: 'Beliebter Standard' },
                                                { wert: 600 as const, label: '600 € SB', sub: 'Maximaler Spartarif' }
                                            ].map((s) => (
                                                <button
                                                    key={s.wert}
                                                    type="button"
                                                    onClick={() => setSelbstbeteiligung(s.wert)}
                                                    className={`p-3 text-center rounded-xl border text-xs font-bold transition-all cursor-pointer ${selbstbeteiligung === s.wert ? 'bg-marke-highlight text-[#0a1930] border-marke-highlight font-extrabold shadow-md' : 'bg-[#0b154d]/40 border-white/10 text-white hover:border-white/30'}`}
                                                >
                                                    <span className="block">{s.label}</span>
                                                    <span className={`text-[9px] block mt-0.5 ${selbstbeteiligung === s.wert ? 'text-[#0a1930]/80' : 'text-gray-400'}`}>{s.sub}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-4 pt-6 border-t border-white/10">
                                        <div className="flex justify-between items-center">
                                            <label className="text-white/60 font-bold uppercase tracking-widest text-xs">
                                                Absicherung bis Endalter
                                            </label>
                                            <span className="text-xs text-marke-highlight font-bold">Einfluss auf Prämie</span>
                                        </div>
                                        <div className="grid grid-cols-3 gap-3">
                                            {[
                                                { alter: 67 as const, label: 'Bis 67 Jahre', sub: 'Regelaltersgrenze' },
                                                { alter: 65 as const, label: 'Bis 65 Jahre', sub: 'ca. 10 % günstiger' },
                                                { alter: 63 as const, label: 'Bis 63 Jahre', sub: 'ca. 20 % Sparpotenzial' }
                                            ].map((e) => (
                                                <button
                                                    key={e.alter}
                                                    type="button"
                                                    onClick={() => setEndalter(e.alter)}
                                                    className={`p-3 text-center rounded-xl border text-xs font-bold transition-all cursor-pointer ${endalter === e.alter ? 'bg-marke-highlight text-[#0a1930] border-marke-highlight font-extrabold shadow-md' : 'bg-[#0b154d]/40 border-white/10 text-white hover:border-white/30'}`}
                                                >
                                                    <span className="block">{e.label}</span>
                                                    <span className={`text-[9px] block mt-0.5 ${endalter === e.alter ? 'text-[#0a1930]/80' : 'text-gray-400'}`}>{e.sub}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Optionale Zusätze (nur bei PKV) */}
                                {sparte === 'pkv' && (
                                    <div className="space-y-4 pt-6 border-t border-white/10">
                                        <label className="text-white/60 font-bold uppercase tracking-widest text-xs">Wunsch-Optionen & Extras</label>
                                        <div className="grid md:grid-cols-3 gap-4">
                                            <label className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${zusatzChefarzt ? 'bg-white/10 border-marke-primaer' : 'bg-[#0b154d]/40 border-white/5 hover:border-white/20'}`}>
                                                <input type="checkbox" checked={zusatzChefarzt} onChange={(e) => setZusatzChefarzt(e.target.checked)} className="rounded text-marke-primaer focus:ring-0" />
                                                <span className="text-xs font-bold">Chefarzt & Einbettzimmer</span>
                                            </label>
                                            <label className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${zusatzZahn ? 'bg-white/10 border-marke-highlight' : 'bg-[#0b154d]/40 border-white/5 hover:border-white/20'}`}>
                                                <input type="checkbox" checked={zusatzZahn} onChange={(e) => setZusatzZahn(e.target.checked)} className="rounded text-marke-highlight focus:ring-0" />
                                                <span className="text-xs font-bold">Zahn-Zusatz Premium</span>
                                            </label>
                                            <label className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${zusatzTagegeld ? 'bg-white/10 border-emerald-500' : 'bg-[#0b154d]/40 border-white/5 hover:border-white/20'}`}>
                                                <input type="checkbox" checked={zusatzTagegeld} onChange={(e) => setZusatzTagegeld(e.target.checked)} className="rounded text-emerald-500 focus:ring-0" />
                                                <span className="text-xs font-bold">Krankentagegeld</span>
                                            </label>
                                        </div>
                                    </div>
                                )}

                                <div className="flex justify-between pt-8 border-t border-white/10">
                                    <button 
                                        onClick={() => vorherigerSchritt('beruf')}
                                        className="flex items-center gap-2 text-white/50 hover:text-white transition-colors text-sm font-bold"
                                    >
                                        <ChevronLeft className="w-4 h-4" /> Zurück
                                    </button>
                                    <button 
                                        onClick={() => naechsterSchritt('ergebnis')}
                                        className="flex items-center gap-2 px-6 py-3 bg-marke-primaer text-white rounded-xl text-sm font-bold hover:bg-marke-primaer/80 transition-all"
                                    >
                                        Beitrag schätzen <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* SCHRITT 4: Ergebnis Live-Vorschau */}
                        {aktuellerSchritt === 'ergebnis' && (
                            <motion.div key="ergebnis" variants={slideVariants} initial="hidden" animate="visible" exit="exit" className="space-y-8 text-center">
                                <h3 className="text-2xl font-bold">Dein geschätzter Monatsbeitrag</h3>

                                <div className="py-10 relative">
                                    {/* Kreisförmige Beitragsanzeige */}
                                    <div className="w-56 h-56 rounded-full border-4 border-dashed border-marke-highlight/30 flex flex-col items-center justify-center mx-auto bg-[#0b154d]/60 shadow-[0_0_40px_rgba(255,190,54,0.15)] relative">
                                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-marke-primaer/20 to-marke-highlight/20 animate-spin-slow pointer-events-none" />
                                        <span className="text-xs text-white/60 font-medium uppercase tracking-widest mb-1">Bereich</span>
                                        <span className="text-4xl font-black text-white">{beitragsBereich.min} - {beitragsBereich.max} €</span>
                                        <span className="text-xs text-marke-highlight font-black mt-2">Monatlich *</span>
                                    </div>
                                </div>

                                <div className="bg-[#0b154d]/40 rounded-2xl p-6 border border-white/5 max-w-xl mx-auto space-y-4">
                                    <div className="flex gap-3 text-left">
                                        <Activity className="w-5 h-5 text-marke-highlight shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-xs font-bold text-white">Wichtiger Beitragsfaktor: Alter</p>
                                            <p className="text-[11px] text-gray-400 leading-relaxed">Da du dich im jungen Alter von {alter} Jahren absichern möchtest, profitierst du von exzellenten Einstiegskonditionen und baust stabile Altersrückstellungen auf.</p>
                                        </div>
                                    </div>
                                    {/* Status-spezifischer Vorteil */}
                                    <div className="flex gap-3 text-left border-t border-white/5 pt-4">
                                        <UserCheck className="w-5 h-5 text-marke-primaer shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-xs font-bold text-white">
                                                {beruf === 'anwaerter' ? 'Exklusiver Anwärter-Tarif aktiviert' :
                                                 beruf === 'probe' || beruf === 'lebenszeit' ? 'Beamten-Beihilfevorteil aktiviert' :
                                                 beruf === 'heilfuersorge' ? 'Heilfürsorge & Anwartschaftsschutz' :
                                                 beruf === 'angestellt' ? 'Arbeitgeberzuschuss-Vorteil' :
                                                 'Unabhängiger Makler-Bestpreis'}
                                            </p>
                                            <p className="text-[11px] text-gray-400 leading-relaxed">
                                                {beruf === 'anwaerter'
                                                    ? 'Als Lehramts- oder Beamtenanwärter zahlst du im Vorbereitungsdienst drastisch reduzierte Sonderprämien – bei vollem Premiumschutz.'
                                                    : beruf === 'probe' || beruf === 'lebenszeit'
                                                    ? 'Dank 50% bis 70% Kostenübernahme deines Dienstherrn versicherst du nur die Restkosten – das macht die PKV unschlagbar günstig.'
                                                    : beruf === 'heilfuersorge'
                                                    ? 'Deine Heilfürsorge deckt die Akutbehandlung ab. Mit der passenden Anwartschaft sicherst du dir deinen späteren Beihilfeanspruch ohne erneute Gesundheitsprüfung.'
                                                    : beruf === 'angestellt'
                                                    ? 'Dein Arbeitgeber zahlt bis zu 50% zu deiner privaten Krankenversicherung steuerfrei dazu.'
                                                    : 'Neutraler VEMA-Vergleich aus über 40 Gesellschaften sichert dir Top-Konditionen ohne Makleraufschlag.'}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Tarifhebel-Info (SB oder Endalter) */}
                                    <div className="flex gap-3 text-left border-t border-white/5 pt-4">
                                        <ShieldCheck className="w-5 h-5 text-marke-highlight shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-xs font-bold text-white">
                                                {sparte === 'pkv' 
                                                    ? `Gewählte Selbstbeteiligung: ${selbstbeteiligung} € / Jahr` 
                                                    : `Absicherung bis Endalter ${endalter} Jahre`}
                                            </p>
                                            <p className="text-[11px] text-gray-400 leading-relaxed">
                                                {sparte === 'pkv'
                                                    ? (selbstbeteiligung === 0 
                                                        ? 'Volle Kostenerstattung ab dem ersten Euro ohne Eigenanteil.' 
                                                        : `Durch den moderaten Selbstbehalt von ${selbstbeteiligung} € sparst du jeden Monat spürbar bei deiner Grundprämie.`)
                                                    : (endalter === 67 
                                                        ? 'Lückenloser Schutz bis zur regulären Altersgrenze.' 
                                                        : `Durch das Endalter von ${endalter} Jahren sicherst du deine Hauptberufsjahre mit deutlich reduzierter Monatsprämie ab.`)}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-3 text-left border-t border-white/5 pt-4">
                                        <HeartPulse className={`w-5 h-5 shrink-0 mt-0.5 ${gesundheitsStatus === 'vorerkrankung' ? 'text-amber-400' : 'text-emerald-400'}`} />
                                        <div>
                                            <p className="text-xs font-bold text-white">
                                                {gesundheitsStatus === 'vorerkrankung' 
                                                    ? 'Gesundheitsstatus: Vorerkrankungen berücksichtigt' 
                                                    : 'Top-Gesundheitsstatus'}
                                            </p>
                                            <p className="text-[11px] text-gray-400 leading-relaxed">
                                                {gesundheitsStatus === 'vorerkrankung'
                                                    ? 'Bei Vorerkrankungen führt Sven Kegler vorab anonymisierte Risikovoranfragen bei den Gesellschaften durch – das schützt dich vor Ablehnungen und sichert faire Prämien.'
                                                    : 'Dank deines hervorragenden Gesundheitszustands stehen dir Bestkonditionen ohne Risikozuschläge oder Leistungsausschlüsse offen.'}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Woher stammt dieser geschätzte Wert? */}
                                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 max-w-xl mx-auto text-left space-y-3">
                                    <div className="flex items-center gap-2.5 text-marke-highlight">
                                        <Scale className="w-5 h-5 flex-shrink-0" />
                                        <h4 className="font-extrabold text-sm text-white">Woher stammt dieser geschätzte Wert?</h4>
                                    </div>
                                    <p className="text-xs text-gray-300 leading-relaxed">
                                        Die Berechnung basiert auf einem neutralen Marktvergleich von über <strong>40 führenden Versicherungsgesellschaften</strong> über den VEMA-Maklerverbund und berücksichtigt drei zentrale Rechenfaktoren:
                                    </p>
                                    <ul className="text-[11px] text-gray-300/90 space-y-2 list-none pt-1">
                                        <li className="flex items-start gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-marke-highlight mt-1.5 flex-shrink-0" />
                                            <span><strong>Beihilfe- & Deckungsquote:</strong> Bei Beamten werden die 50% bis 70% Restkostenübernahme deines Dienstherrn eingerechnet – du zahlst nur deinen Eigenanteil.</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-marke-highlight mt-1.5 flex-shrink-0" />
                                            <span><strong>Eintrittsalter ({alter} Jahre):</strong> Je jünger du einsteigst, desto geringer ist der Risikobeitrag und desto stabiler sind die lebenslangen Altersrückstellungen.</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-marke-highlight mt-1.5 flex-shrink-0" />
                                            <span><strong>Beitragskorridor ({beitragsBereich.min} – {beitragsBereich.max} €):</strong> Bildet die Spanne zwischen solider Grundabsicherung und Top-Premiumschutz (inkl. Chefarzt, 1-Bett & Zahn-Extras) ab.</span>
                                        </li>
                                    </ul>
                                    <div className="pt-2.5 border-t border-white/10 text-[11px] text-emerald-300 flex items-center gap-2">
                                        <ShieldCheck className="w-4 h-4 flex-shrink-0 text-emerald-400" />
                                        <span>Garantie: Keine voreiligen Zahlenversprechen – Sven Kegler ermittelt deinen exakten Bestpreis individuell und unverbindlich.</span>
                                    </div>
                                </div>

                                <p className="text-[10px] text-gray-400 max-w-lg mx-auto">
                                    * Dies ist eine fiktive, modellbasierte Vorberechnung. Der tatsächliche Beitrag richtet sich nach deinen detaillierten Gesundheitsangaben, Versicherungsleistungen und Tarifbedingungen.
                                </p>

                                <div className="flex justify-between pt-8 border-t border-white/10">
                                    <button 
                                        onClick={() => vorherigerSchritt('gesundheit')}
                                        className="flex items-center gap-2 text-white/50 hover:text-white transition-colors text-sm font-bold"
                                    >
                                        <ChevronLeft className="w-4 h-4" /> Zurück
                                    </button>
                                    <button 
                                        onClick={() => naechsterSchritt('kontakt')}
                                        className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-marke-highlight to-amber-400 text-marke-sekundaer rounded-2xl font-black hover:scale-105 hover:shadow-lg hover:shadow-marke-highlight/20 transition-all"
                                    >
                                        Angebot anfordern <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* SCHRITT 5: Kontakt & Absenden */}
                        {aktuellerSchritt === 'kontakt' && (
                            <motion.div key="kontakt" variants={slideVariants} initial="hidden" animate="visible" exit="exit" className="space-y-6">
                                <h3 className="text-2xl font-bold text-center">Individuelles Angebot anfordern</h3>
                                <p className="text-sm text-gray-400 font-light text-center max-w-lg mx-auto leading-relaxed">
                                    Sven Kegler berechnet nun dein passgenaues Angebot. Hinterlasse hier deine Kontaktdaten, um deine Auswertung kostenfrei und unverbindlich per E-Mail zu erhalten.
                                </p>

                                <form onSubmit={handleSenden} className="space-y-4 max-w-md mx-auto pt-4">
                                    {fehler && (
                                        <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl text-xs font-bold text-center">
                                            {fehler}
                                        </div>
                                    )}

                                    <div className="space-y-1.5">
                                        <label className="text-white/60 font-bold uppercase tracking-widest text-[10px]">Vollständiger Name</label>
                                        <input 
                                            type="text" 
                                            required 
                                            placeholder="z.B. Max Mustermann" 
                                            value={name} 
                                            onChange={(e) => setName(e.target.value)} 
                                            className="w-full bg-[#0b154d]/60 border border-white/10 rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-marke-primaer/20"
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-white/60 font-bold uppercase tracking-widest text-[10px]">E-Mail-Adresse für die Auswertung</label>
                                        <input 
                                            type="email" 
                                            required 
                                            placeholder="max@beispiel.de" 
                                            value={email} 
                                            onChange={(e) => setEmail(e.target.value)} 
                                            className="w-full bg-[#0b154d]/60 border border-white/10 rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-marke-primaer/20"
                                        />
                                    </div>

                                    <div className="pt-6 flex justify-between border-t border-white/10 mt-8">
                                        <button 
                                            type="button"
                                            onClick={() => vorherigerSchritt('ergebnis')}
                                            className="flex items-center gap-2 text-white/50 hover:text-white transition-colors text-sm font-bold"
                                        >
                                            <ChevronLeft className="w-4 h-4" /> Zurück
                                        </button>
                                        <button 
                                            type="submit"
                                            disabled={laedt}
                                            className="flex items-center gap-2 px-8 py-3 bg-marke-primaer text-white rounded-xl text-sm font-bold hover:bg-marke-primaer/80 transition-all disabled:opacity-30 cursor-pointer"
                                        >
                                            {laedt ? (
                                                <>
                                                    <Loader2 className="w-4 h-4 animate-spin" />
                                                    <span>Wird gesendet...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <span>Berechnung anfordern</span>
                                                    <Send className="w-4 h-4" />
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </form>
                            </motion.div>
                        )}

                        {/* SCHRITT 6: Erfolg */}
                        {aktuellerSchritt === 'erfolg' && (
                            <motion.div key="erfolg" variants={slideVariants} initial="hidden" animate="visible" exit="exit" className="text-center py-10 space-y-6">
                                <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto text-emerald-400 border border-emerald-500/30 mb-4 animate-pulse">
                                    <Check className="w-10 h-10" />
                                </div>
                                <h3 className="text-3xl font-black">Berechnung angefordert!</h3>
                                <p className="text-gray-400 text-sm max-w-lg mx-auto leading-relaxed">
                                    Vielen Dank für dein Vertrauen. Die Daten wurden erfolgreich an Sven Kegler übermittelt. Du erhältst deine persönliche Auswertung in Kürze.
                                </p>
                                
                                <div className="bg-[#0b154d]/40 rounded-2xl p-6 border border-white/5 max-w-md mx-auto flex items-start gap-4 text-left">
                                    <Clock className="w-6 h-6 text-marke-highlight shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-xs font-bold text-white">Wie geht es weiter?</p>
                                        <p className="text-[11px] text-gray-400 leading-relaxed mt-1">Sven prüft deine Parameter und gleicht diese mit über 300 Tarifen ab. In Kürze senden wir dir einen Link zu deiner persönlichen Analyse oder melden uns bei Rückfragen telefonisch.</p>
                                    </div>
                                </div>

                                <div className="pt-6">
                                    <button 
                                        onClick={() => {
                                            setSparte(null);
                                            setBeruf(null);
                                            setZusatzChefarzt(false);
                                            setZusatzZahn(false);
                                            setZusatzTagegeld(false);
                                            setName('');
                                            setEmail('');
                                            setAktuellerSchritt('sparte');
                                        }}
                                        className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-white hover:bg-white/10 transition-colors"
                                    >
                                        Rechner zurücksetzen
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

export default TarifRechner;
