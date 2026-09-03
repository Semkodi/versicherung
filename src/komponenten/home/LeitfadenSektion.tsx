import React from 'react';
import { 
    FileDown, 
    BookOpen, 
    CheckCircle2, 
    MapPin, 
    ShieldAlert, 
    Sparkles, 
    ArrowRight,
    Scale
} from 'lucide-react';

export const LeitfadenSektion: React.FC = () => {
    const pdfPfad = `${import.meta.env.BASE_URL}leitfaden-beamtenanwaerter.pdf`;

    return (
        <section id="leitfaden" className="py-24 bg-[#0a1930] text-white relative overflow-hidden">
            {/* Hintergrund-Effekte */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#061020] via-[#0a1930] to-[#0f2444] pointer-events-none" />
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#1e5adb]/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    
                    {/* Linke Spalte: Inhalt & Argumente */}
                    <div className="lg:col-span-7 space-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1e5adb]/20 border border-[#1e5adb]/40 text-blue-300 text-xs font-black uppercase tracking-wider">
                            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                            Kostenloser Experten-Leitfaden 2026
                        </div>

                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight">
                            Dein Fahrplan durch den <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-200">
                                Beihilfe- & PKV-Dschungel
                            </span>
                        </h2>

                        <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
                            Der Eintritt in das Beamtenverhältnis bringt maximale Sicherheit – aber auch komplexe Vorgaben bei Beihilfe und Krankenversicherung. Dieser Leitfaden bündelt das Praxiswissen unabhängiger Beamten-Spezialisten auf 12 kompakten Seiten.
                        </p>

                        {/* Die 4 Kernkapitel als Grid */}
                        <div className="grid sm:grid-cols-2 gap-4 pt-2">
                            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:border-white/20 transition-colors">
                                <div className="flex items-center gap-3 mb-2 text-amber-400">
                                    <MapPin className="w-5 h-5 flex-shrink-0" />
                                    <h4 className="font-extrabold text-sm text-white">Große Bundesländer-Matrix</h4>
                                </div>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                    Alle 16 Bundesländer + Bund im Beihilfe-Vergleich (50% bis 70%, Hessen-Spezial & pauschale Beihilfe).
                                </p>
                            </div>

                            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:border-white/20 transition-colors">
                                <div className="flex items-center gap-3 mb-2 text-amber-400">
                                    <ShieldAlert className="w-5 h-5 flex-shrink-0" />
                                    <h4 className="font-extrabold text-sm text-white">Die 5 teuersten Fehler</h4>
                                </div>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                    Wie du falsche Öffnungsaktionen, unnötige Risikozuschläge und verhängnisvolle Fristversäumnisse vermeidest.
                                </p>
                            </div>

                            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:border-white/20 transition-colors">
                                <div className="flex items-center gap-3 mb-2 text-amber-400">
                                    <Scale className="w-5 h-5 flex-shrink-0" />
                                    <h4 className="font-extrabold text-sm text-white">GKV vs. PKV für Beamte</h4>
                                </div>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                    Warum 93% der Beamten privat versichert sind und weshalb die gesetzliche Kasse ohne Arbeitgeberzuschuss oft teurer ist.
                                </p>
                            </div>

                            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:border-white/20 transition-colors">
                                <div className="flex items-center gap-3 mb-2 text-amber-400">
                                    <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                                    <h4 className="font-extrabold text-sm text-white">Gesundheitsprüfung-Check</h4>
                                </div>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                    Wie eine anonyme Risikovoranfrage vor Ablehnungen in der Wagnisauskunft schützt.
                                </p>
                            </div>
                        </div>

                        {/* Call-to-Action Buttons */}
                        <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                            <a
                                href={pdfPfad}
                                download="Beamtenanwaerter_Leitfaden_Simply_Switch.pdf"
                                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-[#0a1930] font-black text-sm sm:text-base flex items-center justify-center gap-3 transition-all duration-300 shadow-xl shadow-amber-400/20 hover:scale-[1.02] cursor-pointer"
                            >
                                <FileDown className="w-5 h-5" />
                                <span>Leitfaden kostenlos herunterladen (PDF)</span>
                            </a>

                            <a
                                href="#tarifrechner"
                                className="px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all cursor-pointer"
                            >
                                <span>Vorab Beitrag berechnen</span>
                                <ArrowRight className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Rechte Spalte: Visuelles Dokument-Mockup */}
                    <div className="lg:col-span-5">
                        <div className="relative mx-auto max-w-sm lg:max-w-none">
                            {/* Glow-Hintergrund */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#1e5adb] to-amber-400 rounded-3xl blur-2xl opacity-20 transform -rotate-3" />
                            
                            {/* Mockup Card */}
                            <div className="relative bg-[#061020] border-2 border-white/15 rounded-3xl p-8 sm:p-10 shadow-2xl backdrop-blur-xl space-y-6">
                                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                                    <div className="flex items-center gap-2">
                                        <BookOpen className="w-5 h-5 text-amber-400" />
                                        <span className="text-xs font-black uppercase tracking-widest text-slate-300">Simply Switch Dossier</span>
                                    </div>
                                    <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                                        100% Kostenlos
                                    </span>
                                </div>

                                <div>
                                    <h3 className="text-xl sm:text-2xl font-black text-white mb-2 leading-snug">
                                        Der Beamtenanwärter-Leitfaden
                                    </h3>
                                    <p className="text-xs text-slate-400">
                                        Vollständige Checkliste für Lehramt, Justiz, Polizei, Verwaltung & Finanzamt.
                                    </p>
                                </div>

                                <ul className="space-y-2.5 text-xs text-slate-300 border-t border-b border-white/10 py-5">
                                    <li className="flex items-center gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                                        <span>Aktualisiert mit den Rechengrößen 2026</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                                        <span>Keine Registrierung oder Abo erforderlich</span>
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                                        <span>Inkl. 1-Klick-Links zu Beratung & Tarifrechner</span>
                                    </li>
                                </ul>

                                <a
                                    href={pdfPfad}
                                    download="Beamtenanwaerter_Leitfaden_Simply_Switch.pdf"
                                    className="w-full py-3.5 rounded-xl bg-white text-[#0a1930] hover:bg-slate-100 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                                >
                                    <FileDown className="w-4 h-4 text-[#1e5adb]" />
                                    <span>Jetzt als PDF herunterladen</span>
                                </a>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default LeitfadenSektion;
