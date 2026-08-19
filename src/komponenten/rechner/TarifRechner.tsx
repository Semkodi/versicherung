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
    Sparkles 
} from 'lucide-react';
import { supabase } from '../../lib/supabase';

// Definition der einzelnen Schritte
type SchrittId = 'sparte' | 'beruf' | 'gesundheit' | 'ergebnis' | 'kontakt' | 'erfolg';
type BerufsTyp = 'beamter' | 'angestellter' | 'selbststaendig' | 'student';
type GesundheitsTyp = 'perfekt' | 'normal' | 'vorerkrankung';

const TarifRechner = () => {
    // Rechner-Zustände
    const [aktuellerSchritt, setAktuellerSchritt] = useState<SchrittId>('sparte');
    
    // Benutzereingaben
    const [sparte, setSparte] = useState<'pkv' | 'du' | null>(null);
    const [beruf, setBeruf] = useState<BerufsTyp | null>(null);
    const [einkommen, setEinkommen] = useState<number>(3500);
    const [alter, setAlter] = useState<number>(28);
    const [gesundheitsStatus, setGesundheitsStatus] = useState<GesundheitsTyp>('normal');
    const [zusatzChefarzt, setZusatzChefarzt] = useState(false);
    const [zusatzZahn, setZusatzZahn] = useState(false);
    const [zusatzTagegeld, setZusatzTagegeld] = useState(false);

    // Kontaktdaten
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [telefon, setTelefon] = useState('');

    // System-Zustände
    const [laedt, setLaedt] = useState(false);
    const [fehler, setFehler] = useState<string | null>(null);

    // Beitragsberechnung (Dynamische Demo-Formel für Premium-Feeling)
    const berechneBeitrag = () => {
        if (!sparte) return { min: 0, max: 0 };
        
        let basis = sparte === 'pkv' ? 180 : 45;
        
        // Berufs-Multiplikatoren
        if (beruf === 'beamter') basis *= 0.65; // Beihilfetarif ist günstiger
        else if (beruf === 'selbststaendig') basis *= 1.2;
        else if (beruf === 'student') basis *= 0.4;

        // Alters-Multiplikator
        const altersFaktor = 1 + (alter - 18) * 0.025;
        let berechnet = basis * altersFaktor;

        // Gesundheits-Multiplikator
        if (gesundheitsStatus === 'perfekt') berechnet *= 0.9;
        else if (gesundheitsStatus === 'vorerkrankung') berechnet *= 1.35;

        // Zusatzleistungen
        if (zusatzChefarzt) berechnet += sparte === 'pkv' ? 35 : 10;
        if (zusatzZahn) berechnet += sparte === 'pkv' ? 25 : 5;
        if (zusatzTagegeld) berechnet += sparte === 'pkv' ? 15 : 15;

        return {
            min: Math.round(berechnet),
            max: Math.round(berechnet * 1.25)
        };
    };

    const beitragsBereich = berechneBeitrag();

    // Navigation zwischen Schritten
    const naechsterSchritt = (ziel: SchrittId) => {
        setAktuellerSchritt(ziel);
    };

    const vorherigerSchritt = (ziel: SchrittId) => {
        setAktuellerSchritt(ziel);
    };

    // Daten an Supabase senden
    const handleSenden = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !email || !telefon) {
            setFehler('Bitte fülle alle Pflichtfelder aus.');
            return;
        }

        setLaedt(true);
        setFehler(null);

        const spartenTitel = sparte === 'pkv' ? 'Private Krankenversicherung (PKV)' : 'Dienstunfähigkeitsversicherung (DU)';
        const berufsTitel = beruf 
            ? beruf.charAt(0).toUpperCase() + beruf.slice(1) 
            : 'Unbekannt';

        const notizenText = `--- Tarifrechner Anfrage ---
Gewählte Sparte: ${spartenTitel}
Berufsstatus: ${berufsTitel}
Einkommen (Monatlich Netto): ${einkommen.toLocaleString('de-DE')} €
Alter: ${alter} Jahre
Gesundheitszustand: ${gesundheitsStatus}
Zusatzleistungen: Chefarzt: ${zusatzChefarzt ? 'Ja' : 'Nein'}, Zahn: ${zusatzZahn ? 'Ja' : 'Nein'}, Tagegeld: ${zusatzTagegeld ? 'Ja' : 'Nein'}
Geschätzter Beitrag: ${beitragsBereich.min} - ${beitragsBereich.max} €/Monat`;

        try {
            const { error } = await supabase
                .from('leads')
                .insert([
                    {
                        name,
                        email,
                        phone: telefon,
                        category: spartenTitel,
                        sub_category: `Kalkulation: ~${beitragsBereich.min}€`,
                        channel: 'Tarifrechner',
                        status: 'Neu',
                        priority: beruf === 'beamter' || gesundheitsStatus === 'vorerkrankung' ? 'Hoch' : 'Normal',
                        notes: notizenText
                    }
                ]);

            if (error) throw error;
            setAktuellerSchritt('erfolg');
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
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-bold tracking-[0.2em] uppercase text-marke-highlight mb-4">
                        <Sparkles className="w-3.5 h-3.5" /> Premium-Konfigurator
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
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${isPast ? 'bg-marke-primaer text-white shadow-lg shadow-marke-primaer/30 border-transparent' : 'bg-[#0b154d] text-white/40 border border-white/10'}`}>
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
                                        className={`p-8 bg-[#0b154d]/60 border-2 rounded-3xl text-left transition-all duration-300 group hover:border-marke-primaer hover:scale-[1.02] hover:bg-[#0b154d]/90 ${sparte === 'pkv' ? 'border-marke-primaer bg-[#0b154d]' : 'border-white/5'}`}
                                    >
                                        <div className="w-12 h-12 rounded-2xl bg-marke-primaer/20 flex items-center justify-center mb-6 text-marke-primaer group-hover:scale-110 transition-transform">
                                            <HeartPulse className="w-6 h-6" />
                                        </div>
                                        <h4 className="text-xl font-bold mb-2">Private Krankenversicherung (PKV)</h4>
                                        <p className="text-sm text-gray-400 font-light leading-relaxed">
                                            Premium-Schutz auf Lebenszeit mit garantierten Leistungen, Beihilfetarifen für Beamte und exzellentem Service.
                                        </p>
                                    </button>

                                    <button 
                                        onClick={() => { setSparte('du'); naechsterSchritt('beruf'); }}
                                        className={`p-8 bg-[#0b154d]/60 border-2 rounded-3xl text-left transition-all duration-300 group hover:border-marke-highlight hover:scale-[1.02] hover:bg-[#0b154d]/90 ${sparte === 'du' ? 'border-marke-highlight bg-[#0b154d]' : 'border-white/5'}`}
                                    >
                                        <div className="w-12 h-12 rounded-2xl bg-marke-highlight/20 flex items-center justify-center mb-6 text-marke-highlight group-hover:scale-110 transition-transform">
                                            <ShieldAlert className="w-6 h-6" />
                                        </div>
                                        <h4 className="text-xl font-bold mb-2">Dienstunfähigkeit (DU)</h4>
                                        <p className="text-sm text-gray-400 font-light leading-relaxed">
                                            Exklusive Absicherung deiner Arbeitskraft. Wichtig für Beamte bei Verlust des Dienstbezugs.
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
                                    <label className="text-white/60 font-bold uppercase tracking-widest text-xs">Dein Berufsstatus</label>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        {[
                                            { id: 'beamter' as const, name: 'Beamter' },
                                            { id: 'angestellter' as const, name: 'Angestellter' },
                                            { id: 'selbststaendig' as const, name: 'Selbstständig' },
                                            { id: 'student' as const, name: 'Anwärter / Stud.' }
                                        ].map((b) => (
                                            <button
                                                key={b.id}
                                                type="button"
                                                onClick={() => setBeruf(b.id)}
                                                className={`py-4 px-2 text-center rounded-xl border text-sm font-bold transition-all ${beruf === b.id ? 'bg-marke-primaer border-marke-primaer shadow-md' : 'bg-[#0b154d]/40 border-white/10 hover:border-white/30'}`}
                                            >
                                                {b.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-4 pt-4">
                                    <div className="flex justify-between">
                                        <label className="text-white/60 font-bold uppercase tracking-widest text-xs">Monatliches Netto-Einkommen</label>
                                        <span className="text-marke-highlight font-black">{einkommen.toLocaleString('de-DE')} €</span>
                                    </div>
                                    <input 
                                        type="range" 
                                        min="1500" 
                                        max="15000" 
                                        step="250" 
                                        value={einkommen}
                                        onChange={(e) => setEinkommen(parseInt(e.target.value))}
                                        className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-marke-primaer"
                                    />
                                </div>

                                <div className="flex justify-between pt-8 border-t border-white/10">
                                    <button 
                                        onClick={() => vorherigerSchritt('sparte')}
                                        className="flex items-center gap-2 text-white/50 hover:text-white transition-colors text-sm font-bold"
                                    >
                                        <ChevronLeft className="w-4 h-4" /> Zurück
                                    </button>
                                    <button 
                                        onClick={() => naechsterSchritt('gesundheit')}
                                        disabled={!beruf}
                                        className="flex items-center gap-2 px-6 py-3 bg-marke-primaer text-white rounded-xl text-sm font-bold hover:bg-marke-primaer/80 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                                    >
                                        Weiter <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* SCHRITT 3: Gesundheit & Alter */}
                        {aktuellerSchritt === 'gesundheit' && (
                            <motion.div key="gesundheit" variants={slideVariants} initial="hidden" animate="visible" exit="exit" className="space-y-8">
                                <h3 className="text-2xl font-bold text-center">Alter & Gesundheitszustand</h3>
                                
                                <div className="grid md:grid-cols-2 gap-8">
                                    {/* Alter */}
                                    <div className="space-y-4">
                                        <div className="flex justify-between">
                                            <label className="text-white/60 font-bold uppercase tracking-widest text-xs">Eintrittsalter</label>
                                            <span className="text-marke-highlight font-black">{alter} Jahre</span>
                                        </div>
                                        <input 
                                            type="range" 
                                            min="18" 
                                            max="65" 
                                            step="1" 
                                            value={alter}
                                            onChange={(e) => setAlter(parseInt(e.target.value))}
                                            className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-marke-primaer"
                                        />
                                        <p className="text-[10px] text-gray-400">Hinweis: Je jünger der Eintritt, desto günstiger die langfristigen Beiträge.</p>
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
                                                    className={`py-3 px-4 text-left rounded-xl border text-xs font-bold transition-all flex items-center justify-between ${gesundheitsStatus === g.id ? 'bg-marke-primaer border-marke-primaer' : 'bg-[#0b154d]/40 border-white/10 hover:border-white/30'}`}
                                                >
                                                    {g.label}
                                                    {gesundheitsStatus === g.id && <Check className="w-4 h-4" />}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Optionale Zusätze */}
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
                                    {beruf === 'beamter' && (
                                        <div className="flex gap-3 text-left border-t border-white/5 pt-4">
                                            <UserCheck className="w-5 h-5 text-marke-primaer shrink-0 mt-0.5" />
                                            <div>
                                                <p className="text-xs font-bold text-white">Beamten-Vorteil aktiviert</p>
                                                <p className="text-[11px] text-gray-400 leading-relaxed">Als Beamter profitierst du von speziellen Beihilfetarifen bzw. Heilfürsorge-Ergänzungen, was deine Prämie massiv reduziert.</p>
                                            </div>
                                        </div>
                                    )}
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
                                    Sven Kegler berechnet nun dein passgenaues Angebot. Hinterlasse hier deine Kontaktdaten, um die Auswertung kostenfrei per E-Mail und WhatsApp zu erhalten.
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

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-white/60 font-bold uppercase tracking-widest text-[10px]">E-Mail-Adresse</label>
                                            <input 
                                                type="email" 
                                                required 
                                                placeholder="max@beispiel.de" 
                                                value={email} 
                                                onChange={(e) => setEmail(e.target.value)} 
                                                className="w-full bg-[#0b154d]/60 border border-white/10 rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-marke-primaer/20"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-white/60 font-bold uppercase tracking-widest text-[10px]">Telefonnummer (für Rückfragen)</label>
                                            <input 
                                                type="tel" 
                                                required 
                                                placeholder="0176 12345678" 
                                                value={telefon} 
                                                onChange={(e) => setTelefon(e.target.value)} 
                                                className="w-full bg-[#0b154d]/60 border border-white/10 rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-marke-primaer/20"
                                            />
                                        </div>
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
                                            className="flex items-center gap-2 px-8 py-3 bg-marke-primaer text-white rounded-xl text-sm font-bold hover:bg-marke-primaer/80 transition-all disabled:opacity-30"
                                        >
                                            {laedt ? (
                                                <>Wird gesendet...</>
                                            ) : (
                                                <>
                                                    Berechnung anfordern <Send className="w-4 h-4" />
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
                                            setTelefon('');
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
