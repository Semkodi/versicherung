import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
    GraduationCap, 
    Check, 
    ArrowRight, 
    Sparkles, 
    Users, 
    MapPin, 
    HelpCircle, 
    TrendingDown, 
    Building2, 
    HeartHandshake, 
    AlertTriangle, 
    BadgePercent 
} from 'lucide-react';

export type StatusTyp = 'anwaerter' | 'a9_a11' | 'a12_a13' | 'a14_plus';
export type DienstherrTyp = 'bund' | 'hessen' | 'bayern' | 'nrw' | 'sonstige';

// ─────────────────────────────────────────────────────────────────────────────
//  RECHENGRUNDLAGEN – zentral gepflegt
//  STAND: Januar 2026
//  Quellen: GKV-Spitzenverband (Rechengrößen 2026), vdek
//
//  >>> Beim jährlichen Update AUSSCHLIESSLICH diesen Block anpassen. <<<
//  Danach RECHENSTAND hochsetzen – der Hinweis in der Oberfläche zieht
//  den Wert automatisch nach.
// ─────────────────────────────────────────────────────────────────────────────

const RECHENSTAND = 'Januar 2026';

const GKV_SAETZE = {
    allgemeinerBeitragssatz: 14.6,          // % – gesetzlich festgelegt
    zusatzbeitragDurchschnitt: 2.9,         // % – Durchschnitt 2026, kassenabhängig
    pflegeMitKind: 3.6,                     // %
    pflegeKinderlos: 4.2,                   // % – 3,6 % + 0,6 % Kinderlosenzuschlag
    beitragsbemessungsgrenzeMonat: 5812.50, // € – BBG Kranken-/Pflegeversicherung 2026
} as const;

// Angenommene monatliche Bruttobezüge je Status.
// Richtwerte für die Beispielrechnung – bitte von Sven Kegler bestätigen.
const BEZUEGE: Record<StatusTyp, { brutto: number; name: string }> = {
    anwaerter:  { brutto: 1550, name: 'Anwärterbezüge (ca. 1.550 €)' },
    a9_a11:     { brutto: 3300, name: 'Besoldung A9–A11 (ca. 3.300 €)' },
    a12_a13:    { brutto: 4500, name: 'Besoldung A12–A13 (ca. 4.500 €)' },
    a14_plus:   { brutto: GKV_SAETZE.beitragsbemessungsgrenzeMonat, name: 'Besoldung A14+ (Höchstbeitrag)' },
};

// Geschätzte PKV-Restkostenbeiträge (Marktmittelwerte).
// Fachliche Werte – bitte von Sven Kegler bestätigen bzw. pflegen.
const PKV_BEITRAEGE: Record<StatusTyp, { abBeihilfe70: number; beiBeihilfe50: number }> = {
    anwaerter:  { abBeihilfe70: 59,  beiBeihilfe50: 79 },
    a9_a11:     { abBeihilfe70: 198, beiBeihilfe50: 278 },
    a12_a13:    { abBeihilfe70: 225, beiBeihilfe50: 318 },
    a14_plus:   { abBeihilfe70: 245, beiBeihilfe50: 345 },
};

export const BeihilfeRechner: React.FC = () => {
    const [status, setStatus] = useState<StatusTyp>('a12_a13');
    const [dienstherr, setDienstherr] = useState<DienstherrTyp>('hessen');
    const [kinder, setKinder] = useState<number>(0);
    const [imRuhestand, setImRuhestand] = useState<boolean>(false);
    const [aktiverTab, setAktiverTab] = useState<'vergleich' | 'beihilfe'>('vergleich');

    // Berechnungslogik basierend auf aktuellen GKV-Beitragssätzen & PKV-Marktmittelwerten
    const berechnung = useMemo(() => {
        // 1. Beihilfesatz ermitteln
        let beihilfeSatz = 50;
        if (imRuhestand) {
            beihilfeSatz = 70; // Gesetzlich 70% Beihilfe für Pensionäre / im Ruhestand
        } else if (dienstherr === 'hessen' && kinder === 1) {
            beihilfeSatz = 60;
        } else if (kinder >= 2) {
            beihilfeSatz = 70;
        }
        const pkvRestkostenSatz = 100 - beihilfeSatz;

        // 2. GKV-Beitrag – Beamte zahlen ihn ohne Dienstherrn-Zuschuss allein.
        //    Berechnung: beitragspflichtige Bezüge (max. BBG) x Gesamtbeitragssatz.
        //    Die Sätze stehen im Block RECHENGRUNDLAGEN ganz oben.
        const pflegeSatz = kinder > 0
            ? GKV_SAETZE.pflegeMitKind
            : GKV_SAETZE.pflegeKinderlos;

        const gesamtBeitragssatz =
            GKV_SAETZE.allgemeinerBeitragssatz +
            GKV_SAETZE.zusatzbeitragDurchschnitt +
            pflegeSatz;

        const bezuege = BEZUEGE[status];
        const beitragspflichtigeBezuege = Math.min(
            bezuege.brutto,
            GKV_SAETZE.beitragsbemessungsgrenzeMonat
        );

        const gkvMonat = Math.round(beitragspflichtigeBezuege * gesamtBeitragssatz / 100);
        const einkommenName = bezuege.name;

        // 3. PKV-Restkostenbeitrag je nach erreichtem Beihilfesatz
        const pkvMonat = beihilfeSatz >= 70
            ? PKV_BEITRAEGE[status].abBeihilfe70
            : PKV_BEITRAEGE[status].beiBeihilfe50;

        const monatlicheErsparnis = Math.max(0, gkvMonat - pkvMonat);
        const jahresErsparnis = monatlicheErsparnis * 12;
        const dreissigJahreErsparnis = monatlicheErsparnis * 12 * 30;

        return {
            beihilfeSatz,
            pkvRestkostenSatz,
            gesamtBeitragssatz,
            gkvMonat,
            pkvMonat,
            einkommenName,
            monatlicheErsparnis,
            jahresErsparnis,
            dreissigJahreErsparnis
        };
    }, [status, dienstherr, kinder, imRuhestand]);

    const scrollToKontakt = () => {
        const kontaktEl = document.getElementById('kontakt') || document.getElementById('termin');
        if (kontaktEl) {
            const offset = 120;
            const elementPosition = kontaktEl.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        } else {
            window.location.href = '#kontakt';
        }
    };

    return (
        <section className="py-20 md:py-28 bg-gradient-to-b from-[#f8f9fc] via-white to-[#f8f9fc] relative overflow-hidden" id="pkv-gkv-rechner">
            {/* Hintergrund Glows */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#1e5adb]/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#4f46e5]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl xl:max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* Header Sektion */}
                <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16">
                    <span className="text-[#1e5adb] font-extrabold text-sm sm:text-base uppercase tracking-widest block mb-3.5">
                        Transparenter Systemvergleich
                    </span>
                    <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#020A39] tracking-tight leading-[1.15] mb-5">
                        PKV vs. GKV: Wie viel sparst du als <span className="bg-gradient-to-r from-[#1e5adb] to-[#4f46e5] bg-clip-text text-transparent">Beamter?</span>
                    </h2>
                    <p className="text-lg sm:text-xl md:text-2xl text-[#4b5a8a] font-normal leading-relaxed max-w-3xl mx-auto">
                        Da dein Dienstherr keinen Arbeitgeberzuschuss zur gesetzlichen Kasse zahlt, verschenken viele Beamte hunderte Euro monatlich. Berechne hier deine echte Ersparnis durch staatliche Beihilfe.
                    </p>
                </div>

                {/* Haupt-Rechner Container */}
                <div className="bg-white rounded-[2.5rem] lg:rounded-[3rem] border border-slate-200/90 shadow-[0_20px_50px_rgba(2,10,57,0.08)] overflow-hidden p-6 sm:p-10 lg:p-14">
                    
                    {/* Tab Navigation (Vergleich vs. Beihilfe-Details) */}
                    <div className="flex justify-center mb-10 sm:mb-14">
                        <div className="inline-flex p-2 rounded-2xl bg-slate-100/90 border border-slate-200">
                            <button
                                type="button"
                                onClick={() => setAktiverTab('vergleich')}
                                className={`px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-extrabold text-sm sm:text-base transition-all cursor-pointer flex items-center gap-2.5 ${
                                    aktiverTab === 'vergleich'
                                        ? 'bg-white text-[#020A39] shadow-md'
                                        : 'text-[#4b5a8a] hover:text-[#020A39]'
                                }`}
                            >
                                <TrendingDown className="w-5 h-5 text-[#1e5adb]" />
                                PKV vs. GKV Ersparnis
                            </button>
                            <button
                                type="button"
                                onClick={() => setAktiverTab('beihilfe')}
                                className={`px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-extrabold text-sm sm:text-base transition-all cursor-pointer flex items-center gap-2.5 ${
                                    aktiverTab === 'beihilfe'
                                        ? 'bg-white text-[#020A39] shadow-md'
                                        : 'text-[#4b5a8a] hover:text-[#020A39]'
                                }`}
                            >
                                <BadgePercent className="w-5 h-5 text-[#1e5adb]" />
                                Beihilfe-Aufteilung
                            </button>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                        
                        {/* Linke Spalte: Konfiguration (Eingaben) */}
                        <div className="lg:col-span-6 space-y-8 sm:space-y-10">
                            
                            {/* 1. Status & Besoldung */}
                            <div>
                                <label className="flex items-center gap-2.5 text-sm sm:text-base font-extrabold text-[#020A39] uppercase tracking-wider mb-4">
                                    <GraduationCap className="w-5 h-5 text-[#1e5adb]" />
                                    1. Deinen Status / Besoldungsgruppe wählen
                                </label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                    {[
                                        { id: 'anwaerter', title: 'Anwärter / Ref.', sub: 'Sondertarife ab Dienststart' },
                                        { id: 'a9_a11', title: 'Beamter A9–A11', sub: 'Gehobener Dienst' },
                                        { id: 'a12_a13', title: 'Beamter A12–A13', sub: 'z. B. Lehramt / Rat' },
                                        { id: 'a14_plus', title: 'Beamter A14+', sub: 'Höherer Dienst / Leitung' },
                                    ].map((item) => {
                                        const istAusgewaehlt = status === item.id;
                                        return (
                                            <button
                                                key={item.id}
                                                type="button"
                                                onClick={() => setStatus(item.id as StatusTyp)}
                                                className={`p-4 sm:p-5 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                                                    istAusgewaehlt
                                                        ? 'border-[#1e5adb] bg-[#1e5adb]/10 shadow-sm ring-2 ring-[#1e5adb]/20'
                                                        : 'border-slate-200/90 bg-[#f8f9fc] hover:border-slate-300 hover:bg-slate-100/60'
                                                }`}
                                            >
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="font-extrabold text-base sm:text-lg text-[#020A39]">{item.title}</span>
                                                    {istAusgewaehlt && <Check className="w-5 h-5 text-[#1e5adb] stroke-[3]" />}
                                                </div>
                                                <span className="text-xs sm:text-sm text-[#4b5a8a] font-medium">{item.sub}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* 2. Dienstherr / Bundesland */}
                            <div>
                                <label className="flex items-center gap-2.5 text-sm sm:text-base font-extrabold text-[#020A39] uppercase tracking-wider mb-4">
                                    <MapPin className="w-5 h-5 text-[#1e5adb]" />
                                    2. Dienstherr / Bundesland
                                </label>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
                                    {[
                                        { id: 'bund', name: 'Bund / Allgemein' },
                                        { id: 'hessen', name: 'Hessen' },
                                        { id: 'bayern', name: 'Bayern' },
                                        { id: 'nrw', name: 'NRW' },
                                        { id: 'sonstige', name: 'Andere Länder' },
                                    ].map((item) => (
                                        <button
                                            key={item.id}
                                            type="button"
                                            onClick={() => setDienstherr(item.id as DienstherrTyp)}
                                            className={`py-3 sm:py-3.5 px-4 rounded-xl border text-sm sm:text-base font-extrabold transition-all text-center cursor-pointer ${
                                                dienstherr === item.id
                                                    ? 'border-[#1e5adb] bg-[#1e5adb] text-white shadow-md'
                                                    : 'border-slate-200 bg-[#f8f9fc] text-[#020A39] hover:bg-slate-100'
                                            }`}
                                        >
                                            {item.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* 3. Kinderanzahl */}
                            <div>
                                <label className="flex items-center gap-2.5 text-sm sm:text-base font-extrabold text-[#020A39] uppercase tracking-wider mb-4">
                                    <Users className="w-5 h-5 text-[#1e5adb]" />
                                    3. Berücksichtigungsfähige Kinder
                                </label>
                                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                                    {[
                                        { anz: 0, label: 'Keine Kinder', badge: '50% Beihilfe' },
                                        { anz: 1, label: '1 Kind', badge: dienstherr === 'hessen' ? '60% Beihilfe' : '50% Beihilfe' },
                                        { anz: 2, label: '2+ Kinder', badge: '70% Beihilfe' },
                                    ].map((item) => (
                                        <button
                                            key={item.anz}
                                            type="button"
                                            onClick={() => setKinder(item.anz)}
                                            className={`p-3.5 sm:p-4 rounded-2xl border-2 text-center transition-all cursor-pointer ${
                                                kinder === item.anz
                                                    ? 'border-[#1e5adb] bg-[#1e5adb]/10 text-[#020A39] ring-2 ring-[#1e5adb]/20'
                                                    : 'border-slate-200 bg-[#f8f9fc] text-[#4b5a8a] hover:bg-slate-100'
                                            }`}
                                        >
                                            <p className="font-extrabold text-sm sm:text-base text-[#020A39]">{item.label}</p>
                                            <p className="text-xs sm:text-sm text-[#1e5adb] font-extrabold mt-1">{item.badge}</p>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* 4. Dienstform & Lebensphase */}
                            <div>
                                <label className="flex items-center gap-2.5 text-sm sm:text-base font-extrabold text-[#020A39] uppercase tracking-wider mb-4">
                                    <Sparkles className="w-5 h-5 text-[#1e5adb]" />
                                    4. Dienstphase / Ruhestand
                                </label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                                    <button
                                        type="button"
                                        onClick={() => setImRuhestand(false)}
                                        className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between ${
                                            !imRuhestand
                                                ? 'border-[#1e5adb] bg-[#1e5adb]/10 text-[#020A39] ring-2 ring-[#1e5adb]/20'
                                                : 'border-slate-200 bg-[#f8f9fc] text-[#4b5a8a] hover:bg-slate-100'
                                        }`}
                                    >
                                        <span className="font-extrabold text-sm sm:text-base text-[#020A39]">Aktiv im Dienst</span>
                                        <span className="text-xs text-[#4b5a8a] font-medium mt-1">Regulärer Dienstbetrieb (Vollzeit oder Teilzeit)</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setImRuhestand(true)}
                                        className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between ${
                                            imRuhestand
                                                ? 'border-emerald-500 bg-emerald-50 text-[#020A39] ring-2 ring-emerald-400/20'
                                                : 'border-slate-200 bg-[#f8f9fc] text-[#4b5a8a] hover:bg-slate-100'
                                        }`}
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="font-extrabold text-sm sm:text-base text-[#020A39]">Ruhestand / Pension</span>
                                            <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded bg-emerald-500 text-white">70% Beihilfe</span>
                                        </div>
                                        <span className="text-xs text-emerald-800 font-medium mt-1">Staatliche Beihilfe steigt gesetzlich auf 70 %</span>
                                    </button>
                                </div>
                            </div>

                            {/* Teilzeit-Garantie Info-Box */}
                            <div className="bg-blue-50/90 border border-blue-200 rounded-2xl p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-blue-950 leading-relaxed">
                                <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                <div>
                                    <strong className="block text-blue-900 font-bold mb-0.5">💡 Gesetzliche Teilzeit-Garantie für Beamte:</strong>
                                    <span>Auch wenn du im aktiven Dienst deine Wochenstunden reduzierst (z. B. für Familie oder Pflege), bleibt dein Beihilfesatz zu 100 % in voller Höhe bestehen. Der Dienstherr übernimmt unverändert seine Quote!</span>
                                </div>
                            </div>

                            {/* Fachhinweis Box */}
                            <div className="bg-amber-50/90 border border-amber-200 rounded-2xl p-4 sm:p-5 flex items-start gap-3 text-sm sm:text-base text-amber-950 leading-relaxed">
                                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                                <span>
                                    <strong>Wichtiger Fakt:</strong> Als Beamter in der GKV zahlst du den vollen Arbeitnehmer- und Arbeitgeberbeitrag (ca. 19,8 % vom Bruttoeinkommen) komplett aus eigener Tasche.
                                </span>
                            </div>

                        </div>

                        {/* Rechte Spalte: Live Gegenüberstellung & Ersparnis */}
                        <div className="lg:col-span-6">
                            
                            {aktiverTab === 'vergleich' ? (
                                <div className="space-y-6 sm:space-y-7">
                                    
                                    {/* Gegenüberstellungs-Karten */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                                        
                                        {/* GKV Karte */}
                                        <div className="bg-slate-50 rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm flex flex-col justify-between">
                                            <div>
                                                <div className="flex items-center justify-between mb-4">
                                                    <span className="text-xs sm:text-sm font-extrabold uppercase text-[#718096] flex items-center gap-2">
                                                        <Building2 className="w-4 h-4" /> Gesetzliche Kasse
                                                    </span>
                                                    <span className="text-xs bg-red-100 text-red-700 px-2.5 py-1 rounded-md font-extrabold">100% Selbstzahler</span>
                                                </div>
                                                <div className="mb-5">
                                                    <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#020A39] tracking-tight">
                                                        ca. {berechnung.gkvMonat} €
                                                    </span>
                                                    <span className="text-sm sm:text-base text-[#718096] block font-semibold mt-1">pro Monat</span>
                                                </div>
                                            </div>
                                            <ul className="text-xs sm:text-sm space-y-2.5 text-[#4a5568] font-medium border-t border-slate-200/80 pt-4">
                                                <li className="flex items-center gap-2">✕ Kein Dienstherrn-Zuschuss</li>
                                                <li className="flex items-center gap-2">✕ Kassenarzt-Wartezeiten</li>
                                                <li className="flex items-center gap-2">✕ Gesetzliche Zuzahlungen</li>
                                            </ul>
                                        </div>

                                        {/* PKV Karte */}
                                        <div className="bg-gradient-to-br from-[#020A39] to-[#0a1930] text-white rounded-3xl p-6 sm:p-7 border border-[#1e5adb]/40 shadow-xl relative overflow-hidden flex flex-col justify-between">
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#1e5adb]/30 rounded-full blur-2xl pointer-events-none" />
                                            <div>
                                                <div className="flex items-center justify-between mb-4">
                                                    <span className="text-xs sm:text-sm font-extrabold uppercase text-[#1e5adb] flex items-center gap-2">
                                                        <HeartHandshake className="w-4 h-4" /> PKV + Beihilfe
                                                    </span>
                                                    <span className="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2.5 py-1 rounded-md font-extrabold">
                                                        {berechnung.beihilfeSatz}% Staatshilfe
                                                    </span>
                                                </div>
                                                <div className="mb-5">
                                                    <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                                                        ca. {berechnung.pkvMonat} €
                                                    </span>
                                                    <span className="text-sm sm:text-base text-slate-300 block font-semibold mt-1">pro Monat (Restkosten)</span>
                                                </div>
                                            </div>
                                            <ul className="text-xs sm:text-sm space-y-2.5 text-slate-200 border-t border-white/10 pt-4">
                                                <li className="flex items-center gap-2 text-emerald-400 font-bold">✓ Freie Arzt- & Klinikwahl</li>
                                                <li className="flex items-center gap-2 text-emerald-400 font-bold">✓ Chefarzt & 1-Bett-Zimmer</li>
                                                <li className="flex items-center gap-2 text-emerald-400 font-bold">✓ Bis 100% Zahnersatz</li>
                                            </ul>
                                        </div>

                                    </div>

                                    {/* Großes Ersparnis-Highlight Banner */}
                                    <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-emerald-900/15">
                                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5">
                                            <div>
                                                <span className="text-xs sm:text-sm uppercase tracking-widest font-extrabold text-emerald-100 block mb-1.5 flex items-center gap-1.5">
                                                    <Sparkles className="w-5 h-5 text-emerald-200" /> Deine monatliche Ersparnis:
                                                </span>
                                                <div className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight">
                                                    + ca. {berechnung.monatlicheErsparnis} € <span className="text-lg sm:text-xl font-bold text-emerald-100">/ mtl.</span>
                                                </div>
                                            </div>
                                            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/25 sm:text-right w-full sm:w-auto">
                                                <span className="text-xs sm:text-sm uppercase tracking-wider text-emerald-100 block font-extrabold">Auf 30 Dienstjahre:</span>
                                                <span className="text-2xl sm:text-3xl lg:text-4xl font-black text-white block mt-0.5">
                                                    ca. {berechnung.dreissigJahreErsparnis.toLocaleString('de-DE')} €
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Transparenz-Hinweis zur Rechengrundlage */}
                                    <p className="text-[11px] sm:text-xs text-[#718096] leading-relaxed text-center px-2">
                                        Beispielrechnung, Stand {RECHENSTAND}. Der GKV-Beitrag beruht auf einem
                                        Gesamtsatz von {berechnung.gesamtBeitragssatz.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}&nbsp;%
                                        (Krankenversicherung, durchschnittlicher Zusatzbeitrag und Pflegeversicherung)
                                        auf angenommene Bezüge. Der tatsächliche Zusatzbeitrag ist von der gewählten
                                        Krankenkasse abhängig, PKV-Beiträge von Alter, Gesundheitszustand und Tarif.
                                        Die Angaben dienen der Orientierung und ersetzen keine persönliche Beratung.
                                    </p>

                                    {/* Call to Action Button */}
                                    <button
                                        type="button"
                                        onClick={scrollToKontakt}
                                        className="w-full py-4 sm:py-5 px-8 rounded-2xl bg-gradient-to-r from-[#1e5adb] to-[#4f46e5] text-white font-extrabold text-base sm:text-lg lg:text-xl tracking-wide hover:from-[#1b50c7] hover:to-[#4338ca] transition-all duration-300 shadow-xl shadow-[#1e5adb]/30 flex items-center justify-center gap-3 group cursor-pointer hover:-translate-y-0.5"
                                    >
                                        <span>Persönlichen Beihilfe-Vergleich anfordern</span>
                                        <ArrowRight className="w-6 h-6 group-hover:translate-x-1.5 transition-transform" />
                                    </button>

                                    {/* Direktsprung zum Tarif-Finder */}
                                    <div className="text-center pt-2">
                                        <a 
                                            href="#tarifrechner"
                                            className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#1e5adb] hover:text-[#020A39] hover:underline transition-all cursor-pointer"
                                        >
                                            <span>Möchtest du deinen Beitrag mit Chefarzt & Selbstbehalt berechnen? Zum Tarif-Finder ↓</span>
                                        </a>
                                    </div>

                                </div>
                            ) : (
                                /* Tab 2: Beihilfe Prozent-Aufteilung */
                                <div className="bg-[#020A39] text-white rounded-3xl p-6 sm:p-10 space-y-8 border border-white/10 shadow-2xl">
                                    <div className="flex items-center justify-between pb-5 border-b border-white/10">
                                        <span className="text-sm font-extrabold uppercase tracking-widest text-[#1e5adb]">
                                            Beihilfe-Analyse
                                        </span>
                                        <span className="text-xs sm:text-sm bg-emerald-500/20 text-emerald-300 px-3.5 py-1.5 rounded-full font-extrabold border border-emerald-400/30">
                                            {berechnung.beihilfeSatz}% Staat zahlt
                                        </span>
                                    </div>

                                    <div>
                                        <div className="flex justify-between items-end mb-2.5">
                                            <span className="text-base sm:text-lg text-slate-300 font-medium">Staatliche Beihilfe (Dienstherr):</span>
                                            <span className="text-3xl sm:text-4xl font-black text-emerald-400">{berechnung.beihilfeSatz}%</span>
                                        </div>
                                        <div className="h-5 bg-white/10 rounded-full overflow-hidden p-0.5">
                                            <motion.div 
                                                className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full"
                                                initial={{ width: 0 }}
                                                animate={{ width: `${berechnung.beihilfeSatz}%` }}
                                                transition={{ duration: 0.4 }}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex justify-between items-end mb-2.5">
                                            <span className="text-base sm:text-lg text-slate-300 font-medium">Dein privater Restkosten-Tarif:</span>
                                            <span className="text-3xl sm:text-4xl font-black text-[#1e5adb]">{berechnung.pkvRestkostenSatz}%</span>
                                        </div>
                                        <div className="h-5 bg-white/10 rounded-full overflow-hidden p-0.5">
                                            <motion.div 
                                                className="h-full bg-gradient-to-r from-[#1e5adb] to-[#4f46e5] rounded-full"
                                                initial={{ width: 0 }}
                                                animate={{ width: `${berechnung.pkvRestkostenSatz}%` }}
                                                transition={{ duration: 0.4 }}
                                            />
                                        </div>
                                    </div>

                                    <div className="bg-white/5 rounded-2xl p-5 border border-white/10 text-sm text-slate-200 space-y-2 leading-relaxed">
                                        <p className="font-extrabold text-base text-white">Warum ist der Restkosten-Tarif so günstig?</p>
                                        <p>Du musst in der PKV nicht 100% der Behandlungskosten absichern, sondern nur die verbleibende Lücke von {berechnung.pkvRestkostenSatz}%. Den Löwenanteil von {berechnung.beihilfeSatz}% erstattet deine Beihilfestelle direkt.</p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={scrollToKontakt}
                                        className="w-full py-4 sm:py-4.5 px-6 rounded-2xl bg-marke-primaer text-white font-extrabold text-base hover:bg-marke-primaer-hover transition-all flex items-center justify-center gap-2.5 cursor-pointer shadow-lg"
                                    >
                                        <span>Jetzt Beihilfe-Tarif prüfen</span>
                                        <ArrowRight className="w-5 h-5" />
                                    </button>
                                </div>
                            )}

                            <p className="text-xs sm:text-sm text-[#718096] text-center mt-5 flex items-center justify-center gap-1.5 font-medium">
                                <HelpCircle className="w-4 h-4 text-[#1e5adb]" /> Richtwerte zur Orientierung • Individuelle Tarifanalyse durch Sven Kegler
                            </p>

                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default BeihilfeRechner;
