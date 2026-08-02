import React, { useState } from 'react';
import { motion } from 'framer-motion';

import { 
    GraduationCap, 
    ShieldCheck, 
    Award, 
    Check, 
    ArrowRight, 
    Sparkles, 
    Calculator,
    Users,
    MapPin,
    HelpCircle
} from 'lucide-react';

export type StatusTyp = 'anwaerter' | 'probe_lebenszeit' | 'pensionaer';
export type DienstherrTyp = 'bund' | 'hessen' | 'bayern' | 'nrw' | 'sonstige';

export const BeihilfeRechner: React.FC = () => {
    const [status, setStatus] = useState<StatusTyp>('anwaerter');
    const [dienstherr, setDienstherr] = useState<DienstherrTyp>('bund');
    const [kinder, setKinder] = useState<number>(0);

    // Beihilfe-Berechnungslogik nach Bundesland und Familienstand
    const berechneBeihilfe = () => {
        if (status === 'pensionaer') {
            return { beihilfe: 70, pkv: 30, richtwert: "ab ca. 180 € - 280 € / mtl." };
        }

        // Hessen & Bayern haben Sonderregeln bei Kindern
        if (dienstherr === 'hessen') {
            if (kinder >= 2) return { beihilfe: 70, pkv: 30, richtwert: status === 'anwaerter' ? "ab ca. 55 € - 85 € / mtl." : "ab ca. 190 € - 290 € / mtl." };
            if (kinder === 1) return { beihilfe: 60, pkv: 40, richtwert: status === 'anwaerter' ? "ab ca. 65 € - 95 € / mtl." : "ab ca. 220 € - 330 € / mtl." };
            return { beihilfe: 50, pkv: 50, richtwert: status === 'anwaerter' ? "ab ca. 69 € - 105 € / mtl." : "ab ca. 240 € - 360 € / mtl." };
        }

        if (kinder >= 2) {
            return { beihilfe: 70, pkv: 30, richtwert: status === 'anwaerter' ? "ab ca. 55 € - 85 € / mtl." : "ab ca. 190 € - 290 € / mtl." };
        }

        return { beihilfe: 50, pkv: 50, richtwert: status === 'anwaerter' ? "ab ca. 69 € - 105 € / mtl." : "ab ca. 240 € - 360 € / mtl." };
    };

    const ergebnis = berechneBeihilfe();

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
        <section className="py-16 md:py-24 bg-gradient-to-b from-[#f8f9fc] via-white to-[#f8f9fc] relative overflow-hidden" id="beihilferechner">
            {/* Hintergrund Dekoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#1e5adb]/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#4f46e5]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header Sektion */}
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1e5adb]/10 text-[#1e5adb] text-xs md:text-sm font-extrabold uppercase tracking-wider mb-4 border border-[#1e5adb]/20">
                        <Calculator className="w-4 h-4" />
                        Interaktiver Beihilfe- & Restkosten-Rechner
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0a1930] tracking-tight leading-tight mb-4">
                        Wie viel zahlt dein <span className="bg-gradient-to-r from-[#1e5adb] to-[#4f46e5] bg-clip-text text-transparent">Dienstherr?</span>
                    </h2>
                    <p className="text-base sm:text-lg text-[#718096] font-normal leading-relaxed">
                        Berechne in 3 Klicks deinen genauen Beihilfe-Prozentsatz und erfahre, wie günstig dein privater Restkostenschutz als Beamter oder Anwärter ist.
                    </p>
                </div>

                {/* Haupt-Rechner Kachel */}
                <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-gray-900/5 overflow-hidden p-6 sm:p-8 md:p-12">
                    <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        
                        {/* Linke Spalte: Eingaben */}
                        <div className="lg:col-span-7 space-y-8">
                            
                            {/* Schritt 1: Status */}
                            <div>
                                <label className="flex items-center gap-2 text-xs font-extrabold text-[#0a1930] uppercase tracking-wider mb-3">
                                    <GraduationCap className="w-4 h-4 text-[#1e5adb]" />
                                    1. Deinen aktuellen Status auswählen
                                </label>
                                <div className="grid sm:grid-cols-3 gap-3">
                                    {[
                                        { id: 'anwaerter', title: 'Anwärter / Ref.', sub: 'Sondertarife', icon: GraduationCap },
                                        { id: 'probe_lebenszeit', title: 'Beamter', sub: 'Probe & Lebenszeit', icon: ShieldCheck },
                                        { id: 'pensionaer', title: 'Pensionär', sub: 'Ruhestand', icon: Award },
                                    ].map((item) => {
                                        const Icon = item.icon;
                                        const istAusgewaehlt = status === item.id;
                                        return (
                                            <button
                                                key={item.id}
                                                type="button"
                                                onClick={() => setStatus(item.id as StatusTyp)}
                                                className={`p-4 rounded-2xl border-2 text-left transition-all duration-300 flex flex-col justify-between group cursor-pointer ${
                                                    istAusgewaehlt
                                                        ? 'border-[#1e5adb] bg-[#1e5adb]/5 shadow-md'
                                                        : 'border-gray-100 bg-[#f8f9fc] hover:border-gray-300'
                                                }`}
                                            >
                                                <div className="flex items-center justify-between mb-2">
                                                    <Icon className={`w-5 h-5 ${istAusgewaehlt ? 'text-[#1e5adb]' : 'text-[#718096]'}`} />
                                                    {istAusgewaehlt && <Check className="w-4 h-4 text-[#1e5adb] stroke-[3]" />}
                                                </div>
                                                <div>
                                                    <p className="font-extrabold text-sm text-[#0a1930]">{item.title}</p>
                                                    <p className="text-xs text-[#718096] font-normal">{item.sub}</p>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Schritt 2: Dienstherr / Bundesland */}
                            <div>
                                <label className="flex items-center gap-2 text-xs font-extrabold text-[#0a1930] uppercase tracking-wider mb-3">
                                    <MapPin className="w-4 h-4 text-[#1e5adb]" />
                                    2. Deinen Dienstherrn auswählen
                                </label>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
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
                                            className={`py-3 px-4 rounded-xl border text-xs sm:text-sm font-bold transition-all text-center cursor-pointer ${
                                                dienstherr === item.id
                                                    ? 'border-[#1e5adb] bg-[#1e5adb] text-white shadow-md'
                                                    : 'border-gray-200 bg-[#f8f9fc] text-[#0a1930] hover:bg-gray-100'
                                            }`}
                                        >
                                            {item.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Schritt 3: Kinderanzahl */}
                            <div>
                                <label className="flex items-center gap-2 text-xs font-extrabold text-[#0a1930] uppercase tracking-wider mb-3">
                                    <Users className="w-4 h-4 text-[#1e5adb]" />
                                    3. Berücksichtigungsfähige Kinder
                                </label>
                                <div className="grid grid-cols-3 gap-3">
                                    {[
                                        { anz: 0, label: 'Keine Kinder' },
                                        { anz: 1, label: '1 Kind' },
                                        { anz: 2, label: '2+ Kinder' },
                                    ].map((item) => (
                                        <button
                                            key={item.anz}
                                            type="button"
                                            onClick={() => setKinder(item.anz)}
                                            className={`py-3 px-4 rounded-xl border text-xs sm:text-sm font-bold transition-all text-center cursor-pointer ${
                                                kinder === item.anz
                                                    ? 'border-[#1e5adb] bg-[#1e5adb]/10 text-[#1e5adb] ring-2 ring-[#1e5adb]'
                                                    : 'border-gray-200 bg-[#f8f9fc] text-[#718096] hover:bg-gray-100'
                                            }`}
                                        >
                                            {item.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                        </div>

                        {/* Rechte Spalte: Live-Ergebnis-Karte */}
                        <div className="lg:col-span-5">
                            <div className="bg-gradient-to-br from-[#0a1930] to-[#102a45] rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-white/10">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#1e5adb]/20 rounded-full blur-2xl pointer-events-none" />

                                <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
                                    <span className="text-xs font-extrabold uppercase tracking-widest text-[#1e5adb] flex items-center gap-1.5">
                                        <Sparkles className="w-4 h-4" /> Dein Beihilfe-Ergebnis
                                    </span>
                                    <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
                                        Echtzeit-Analyse
                                    </span>
                                </div>

                                {/* Beihilfe Visualisierung */}
                                <div className="space-y-6">
                                    <div>
                                        <div className="flex justify-between items-end mb-2">
                                            <span className="text-sm font-medium text-gray-300">Staatliche Beihilfe:</span>
                                            <span className="text-3xl font-black text-white">{ergebnis.beihilfe}%</span>
                                        </div>
                                        {/* Fortschrittsbalken Beihilfe */}
                                        <div className="h-4 bg-white/10 rounded-full overflow-hidden p-0.5">
                                            <motion.div 
                                                className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full"
                                                initial={{ width: 0 }}
                                                animate={{ width: `${ergebnis.beihilfe}%` }}
                                                transition={{ duration: 0.5, ease: 'easeOut' }}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex justify-between items-end mb-2">
                                            <span className="text-sm font-medium text-gray-300">Private PKV-Restkosten:</span>
                                            <span className="text-2xl font-extrabold text-[#1e5adb]">{ergebnis.pkv}%</span>
                                        </div>
                                        {/* Fortschrittsbalken PKV */}
                                        <div className="h-3 bg-white/10 rounded-full overflow-hidden p-0.5">
                                            <motion.div 
                                                className="h-full bg-gradient-to-r from-[#1e5adb] to-[#4f46e5] rounded-full"
                                                initial={{ width: 0 }}
                                                animate={{ width: `${ergebnis.pkv}%` }}
                                                transition={{ duration: 0.5, ease: 'easeOut' }}
                                            />
                                        </div>
                                    </div>

                                    {/* Monatsbeitrag Richtwert */}
                                    <div className="bg-white/5 rounded-2xl p-4 border border-white/10 mt-6">
                                        <p className="text-xs text-gray-400 uppercase tracking-wider font-extrabold mb-1">
                                            Geschätzter Beihilfe-Tarif
                                        </p>
                                        <p className="text-xl sm:text-2xl font-black text-white">
                                            {ergebnis.richtwert}
                                        </p>
                                        <p className="text-[11px] text-gray-400 mt-1 leading-snug">
                                            Inkl. freie Arztwahl, Chefarzt & erstklassigem Restkostenschutz.
                                        </p>
                                    </div>

                                    {/* Call to Action Button */}
                                    <button
                                        type="button"
                                        onClick={scrollToKontakt}
                                        className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#1e5adb] to-[#4f46e5] text-white font-extrabold text-sm sm:text-base tracking-wide hover:from-[#1b50c7] hover:to-[#4338ca] transition-all duration-300 shadow-lg shadow-[#1e5adb]/30 flex items-center justify-center gap-2 group cursor-pointer"
                                    >
                                        <span>Individuelles Angebot anfordern</span>
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </button>

                                    <p className="text-[11px] text-gray-400 text-center flex items-center justify-center gap-1">
                                        <HelpCircle className="w-3.5 h-3.5" /> 100% unabhängig & kostenfreie Tarifanalyse
                                    </p>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default BeihilfeRechner;
