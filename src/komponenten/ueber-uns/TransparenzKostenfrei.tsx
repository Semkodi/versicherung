import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '@/komponenten/layout';
import vemaLogo from '@/assets/bilder/vema_logo.png';

export const TransparenzKostenfrei: React.FC = () => {
    return (
        <section className="py-24 bg-white border-b border-gray-200/80 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
                
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    
                    {/* Linke Seite: 3-Schritte-Transparenz (Visuell & Modern) */}
                    <div className="lg:col-span-7 space-y-8">
                        <ScrollReveal direction="right">
                            <span className="text-xs font-bold uppercase tracking-widest text-[#1e5adb] block mb-2">
                                Offene Vergütungstransparenz
                            </span>

                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0a1930] tracking-tight leading-tight">
                                Warum kostet mich die Beratung <br />
                                <span className="text-[#1e5adb]">zu 100 % keinen Cent?</span>
                            </h2>

                            <p className="text-base text-gray-600 leading-relaxed font-normal">
                                Keine Stundensätze, keine Rechnungen für Telefongespräche und kein verstecktes Honorar. So funktioniert das Maklerprinzip in 3 einfachen Schritten:
                            </p>

                            {/* 3 Moderne Workflow-Steps */}
                            <div className="space-y-4 pt-2">
                                <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200/70 flex items-start gap-4 hover:border-[#1e5adb] transition-colors">
                                    <div className="w-9 h-9 rounded-xl bg-[#1e5adb] text-white flex items-center justify-center font-black text-sm flex-shrink-0 shadow-sm">
                                        1
                                    </div>
                                    <div>
                                        <h4 className="font-extrabold text-[#0a1930] text-sm sm:text-base mb-1">
                                            Kostenfreie Analyse & Tarifvergleich
                                        </h4>
                                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                            Wir analysieren deine bestehenden Verträge oder finden die optimale Absicherung – vollkommen unverbindlich und ohne Risiko für dich.
                                        </p>
                                    </div>
                                </div>

                                <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200/70 flex items-start gap-4 hover:border-[#1e5adb] transition-colors">
                                    <div className="w-9 h-9 rounded-xl bg-[#1e5adb] text-white flex items-center justify-center font-black text-sm flex-shrink-0 shadow-sm">
                                        2
                                    </div>
                                    <div>
                                        <h4 className="font-extrabold text-[#0a1930] text-sm sm:text-base mb-1">
                                            Vergütung übernimmt die Versicherungsgesellschaft
                                        </h4>
                                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                            Nur wenn du dich für eine Empfehlung entscheidest, erhalte ich eine gesetzlich geregelte Courtage direkt vom Anbieter.
                                        </p>
                                    </div>
                                </div>

                                <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200/70 flex items-start gap-4 hover:border-emerald-500 transition-colors">
                                    <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black text-sm flex-shrink-0 shadow-sm">
                                        3
                                    </div>
                                    <div>
                                        <h4 className="font-extrabold text-[#0a1930] text-sm sm:text-base mb-1">
                                            Garantierte Preisgleichheit (oder günstiger)
                                        </h4>
                                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                            Dein monatlicher Beitrag ist exakt derselbe wie beim Direktabschluss beim Versicherer. Durch Maklerrabatte oft sogar spürbar günstiger!
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                                <Link
                                    to="/termin-vereinbaren"
                                    className="px-8 py-4 rounded-xl bg-marke-primaer hover:bg-marke-primaer-hover text-white text-sm sm:text-base font-bold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
                                >
                                    <span>Kostenloses Erstgespräch buchen</span>
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                                <span className="text-xs text-gray-500 flex items-center justify-center gap-1.5">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                    100% unverbindlich
                                </span>
                            </div>
                        </ScrollReveal>
                    </div>

                    {/* Rechte Seite: VEMA-Genossenschafts-Showcase */}
                    <div className="lg:col-span-5">
                        <ScrollReveal direction="left">
                            <div className="relative rounded-[2.5rem] bg-[#0a1930] text-white p-8 sm:p-10 shadow-xl overflow-hidden border border-slate-800">
                                {/* Deko Glüh-Effekt */}
                                <div className="absolute top-0 right-0 w-72 h-72 bg-[#1e5adb]/20 rounded-full blur-3xl pointer-events-none" />

                                <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-6">
                                    <div>
                                        <span className="text-xs font-black uppercase tracking-widest text-[#3b7ef8] block mb-1">
                                            Partner-Netzwerk
                                        </span>
                                        <h3 className="text-xl sm:text-2xl font-black text-white">
                                            VEMA eG Verbund
                                        </h3>
                                    </div>
                                    <div className="bg-white px-3 py-2 rounded-xl shadow-xs">
                                        <img 
                                            src={vemaLogo} 
                                            alt="VEMA Maklergenossenschaft Logo" 
                                            className="h-8 w-auto object-contain"
                                            loading="lazy"
                                        />
                                    </div>
                                </div>

                                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                                    Simply Switch nutzt die Kraft der <strong>VEMA Versicherungs-Makler-Genossenschaft eG</strong> – Deutschlands größtem Maklerverbund mit über 4.000 Betrieben.
                                </p>

                                {/* 3 Starke Fakten-Blöcke */}
                                <div className="space-y-3.5 border-t border-white/10 pt-6 text-xs sm:text-sm">
                                    <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10">
                                        <div className="w-2 h-2 rounded-full bg-[#1e5adb] mt-1.5 flex-shrink-0" />
                                        <div>
                                            <strong className="text-white block">Exklusive VEMA-Klauseln</strong>
                                            <span className="text-slate-300 text-xs leading-relaxed">
                                                Leistungserweiterungen, die man als Einzelkunde am Markt gar nicht kaufen kann.
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10">
                                        <div className="w-2 h-2 rounded-full bg-[#1e5adb] mt-1.5 flex-shrink-0" />
                                        <div>
                                            <strong className="text-white block">Garantierte Besserstellung</strong>
                                            <span className="text-slate-300 text-xs leading-relaxed">
                                                Kein Tarifwechsel ohne Schutzgarantie vor schlechteren Alt-Bedingungen.
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10">
                                        <div className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                                        <div>
                                            <strong className="text-white block">Juristischer Schlichtungs-Rückhalt</strong>
                                            <span className="text-slate-300 text-xs leading-relaxed">
                                                Bei blockierenden Gesellschaften schalten wir direkt die Genossenschafts-Juristen ein.
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-8 pt-4 border-t border-white/10 text-center text-xs text-slate-400">
                                    Über 4.000 Partnerbetriebe • Maximaler Kundenschutz
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default TransparenzKostenfrei;
