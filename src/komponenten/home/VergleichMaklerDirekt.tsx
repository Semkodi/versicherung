import React from 'react';
import { 
    XCircle, 
    CheckCircle2, 
    ShieldAlert, 
    Sparkles, 
    ArrowRight,
    FileCheck,
    UserCheck,
    Lock
} from 'lucide-react';

import { ScrollReveal } from '@/komponenten/layout';

export const VergleichMaklerDirekt: React.FC = () => {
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

    const vergleichsPunkte = [
        {
            thema: "Ansprechpartner & Betreuung",
            portal: "Wechselnde Callcenter-Agenten oder nur Chatbots. Keine persönliche Betreuung.",
            makler: "Fester, persönlicher Ansprechpartner (Sven Kegler) von der Beratung bis zum Schadensfall.",
        },
        {
            thema: "Verhalten im Schadenfall",
            portal: "Du musst Formulare selbst ausfüllen und mit dem Versicherer streiten. Bei Kürzung stehst du allein da.",
            makler: "Wir übernehmen die Schadensabwicklung komplett, verhandeln mit der Gesellschaft und fordern deine Auszahlung ein.",
        },
        {
            thema: "Tarifauswahl & Unabhängigkeit",
            portal: "Standardisierte Massen-Tarife. Oft fehlen essenzielle Klauseln (z. B. echte Dienstunfähigkeit oder Elementarschäden).",
            makler: "100% unabhängiger Marktvergleich aus allen Top-Anbieter – maßgeschneidert auf deine Lebensphase.",
        },
        {
            thema: "Digitale Vertragsverwaltung",
            portal: "Zerstückelte Zugänge bei verschiedenen Versicherern oder unübersichtlicher Papierkram.",
            makler: "Alle Policen, Dokumente & Notfallkontakte übersichtlich an einem Ort in deiner kostenlosen simplr-App.",
        },
        {
            thema: "Kosten für den Service",
            portal: "Kostenlos (Portal kassiert Provisionen, bietet aber keinen persönlichen Schadens-Service).",
            makler: "100% kostenlos für dich – garantierte Beitragsgleichheit inklusive persönlichem Rundum-Service.",
        }
    ];

    const schadensBeispiele = [
        {
            kategorie: "Gebäude & Sturm",
            titel: "Sturmschaden am Wohnhaus",
            schadenhoehe: "4.850 €",
            auszahlung: "4.850 € ausgezahlt",
            fallstrick: "Versicherer wollte die Abdeckung zunächst wegen angeblicher Vorab-Abnutzung um 30% kürzen.",
            lösung: "Sven Kegler reichte Gutachten-Einspruch ein – der Versicherer übernahm die Kosten zu 100%.",
            icon: ShieldAlert
        },
        {
            kategorie: "Kfz & Kasko",
            titel: "Wildunfall auf der Landstraße",
            schadenhoehe: "2.400 €",
            auszahlung: "Vollständig reguliert",
            fallstrick: "Unklarheit, ob es sich laut Schein um 'Haarwild' handelte.",
            lösung: "Dank der von uns gewählten 'Erweiterten Wildschaden-Klausel' wurde der Schaden innerhalb von 48 Std. beglichen.",
            icon: FileCheck
        },
        {
            kategorie: "Beamte & Beihilfe",
            titel: "Dienstunfähigkeit im Referendariat",
            schadenhoehe: "1.250 € / Monat Rente",
            auszahlung: "Monatliche DU-Rente",
            fallstrick: "Ohne echte DU-Klausel hätte der Versicherer auf Verweisung gewartet; Dienstherr entließ ohne Pension.",
            lösung: "Die private DU-Versicherung zahlt zuverlässig die monatliche Rente bis zum Ruhestand.",
            icon: UserCheck
        }
    ];

    return (
        <section className="py-24 md:py-36 bg-[#f8f9fc] relative overflow-hidden border-b border-[#e2e8f0]" id="vergleich">
            {/* Hintergrund Deko */}
            <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#1e5adb]/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#4f46e5]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-[1650px] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
                
                {/* ─── TEIL 1: DIREKTVERGLEICH ALS GROSSE VERGLEICHSTABELLE ─── */}
                <div className="text-center max-w-4xl mx-auto mb-16">
                    <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#1e5adb]/10 text-[#1e5adb] text-xs sm:text-sm font-black uppercase tracking-wider mb-5 border border-[#1e5adb]/20">
                        <Lock className="w-4 h-4" /> Transparent erklärt
                    </span>
                    <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-[#0a1930] tracking-tight leading-tight mb-5">
                        Warum ein maklergeführter Service <span className="bg-gradient-to-r from-[#1e5adb] to-[#4f46e5] bg-clip-text text-transparent">besser schützt</span>
                    </h2>
                    <p className="text-lg sm:text-xl text-[#2d3748] font-medium leading-relaxed">
                        Ein Online-Portal vergleicht Preise – wir vergleiche Leistungen und begleiten dich persönlich, wenn es darauf ankommt: im echten Schadenfall.
                    </p>
                </div>

                {/* ─── BREITE TABELLE FÜR DIREKTVERGLEICH ─── */}
                <div className="mb-28 overflow-x-auto shadow-sm rounded-3xl border border-gray-200 bg-white">
                    <table className="w-full text-left border-collapse min-w-[900px]">
                        <thead>
                            <tr className="border-b-2 border-gray-300 bg-white">
                                <th className="py-6 px-8 font-black text-[#0a1930] text-base md:text-lg uppercase tracking-wider w-1/4">
                                    Leistungs-Kriterium
                                </th>
                                <th className="py-6 px-8 font-black text-[#2d3748] text-lg md:text-xl w-3/8 bg-gray-50 border-r border-gray-200">
                                    <div className="flex items-center gap-3">
                                        <XCircle className="w-6 h-6 text-slate-500" />
                                        <span>Anonyme Online-Portale</span>
                                    </div>
                                </th>
                                <th className="py-6 px-8 font-black text-[#0a1930] text-lg md:text-xl w-3/8 bg-[#1e5adb]/10 text-[#1e5adb] relative">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <CheckCircle2 className="w-6 h-6 text-[#1e5adb]" />
                                            <span>Simply Switch (Sven Kegler)</span>
                                        </div>
                                        <span className="text-xs bg-[#1e5adb] text-white font-extrabold uppercase px-3 py-1 rounded-full shadow-sm">
                                            Empfehlung
                                        </span>
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                            {vergleichsPunkte.map((item, i) => (
                                <tr 
                                    key={i} 
                                    className={`transition-colors hover:bg-gray-50/80 ${
                                        i % 2 === 0 ? 'bg-white' : 'bg-[#f8f9fc]'
                                    }`}
                                >
                                    {/* Spalte 1: Thema */}
                                    <td className="py-6 px-8 font-black text-[#0a1930] text-base md:text-lg align-top">
                                        {item.thema}
                                    </td>

                                    {/* Spalte 2: Portal */}
                                    <td className="py-6 px-8 text-base md:text-lg text-[#2d3748] font-semibold leading-relaxed align-top bg-gray-50/50 border-r border-gray-200">
                                        <div className="flex items-start gap-3">
                                            <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-1" />
                                            <span>{item.portal}</span>
                                        </div>
                                    </td>

                                    {/* Spalte 3: Simply Switch (Sven Kegler) */}
                                    <td className="py-6 px-8 text-base md:text-lg text-[#0a1930] font-black leading-relaxed align-top bg-[#1e5adb]/5">
                                        <div className="flex items-start gap-3">
                                            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-1" />
                                            <span>{item.makler}</span>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* ─── TEIL 2: ECHTE SCHADENSBEISPIELE AUS DER PRAXIS ─── */}
                <div className="text-center max-w-4xl mx-auto mb-16">
                    <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/10 text-emerald-700 text-xs sm:text-sm font-black uppercase tracking-wider mb-5 border border-emerald-500/20">
                        <Sparkles className="w-4 h-4" /> Schadensfall-Praxis
                    </span>
                    <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-[#0a1930] tracking-tight mb-5">
                        Aus der Praxis: <span className="text-emerald-600">Reale Schadensbeispiele</span>
                    </h2>
                    <p className="text-lg sm:text-xl text-[#2d3748] font-medium leading-relaxed">
                        So unterstützt Sven Kegler Kunden im Ernstfall, wenn Versicherungen ohne Makler erst einmal versuchen abzuwimmeln.
                    </p>
                </div>

                {/* Schadensbeispiele in voller Breite */}
                <div className="space-y-6">
                    {schadensBeispiele.map((sb, idx) => {
                        const Icon = sb.icon;
                        return (
                            <ScrollReveal key={idx} direction="up" delay={idx * 0.08}>
                                <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300">
                                    <div className="grid lg:grid-cols-12 gap-8 items-center">
                                        
                                        {/* Titel & Betrag */}
                                        <div className="lg:col-span-4">
                                            <div className="flex items-center gap-2 mb-3">
                                                <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-black uppercase tracking-widest text-[#1e5adb] bg-[#1e5adb]/10 px-3 py-1 rounded-md">
                                                    <Icon className="w-4 h-4" />
                                                    {sb.kategorie}
                                                </span>
                                            </div>
                                            <h3 className="text-xl sm:text-2xl font-black text-[#0a1930] mb-2">{sb.titel}</h3>
                                            <div className="flex items-baseline gap-3 mt-2">
                                                <span className="text-2xl sm:text-3xl font-black text-[#0a1930]">{sb.schadenhoehe}</span>
                                                <span className="text-xs sm:text-sm font-black text-emerald-700 bg-emerald-100 px-3 py-1 rounded-md">
                                                    {sb.auszahlung}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Problem & Lösung */}
                                        <div className="lg:col-span-8 space-y-4">
                                            <div className="flex items-start gap-3 bg-red-50 p-4 rounded-2xl border border-red-100 text-sm sm:text-base">
                                                <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                                                <div>
                                                    <span className="font-black text-red-800 uppercase tracking-wider mr-2">Problem:</span>
                                                    <span className="text-red-950 font-semibold">{sb.fallstrick}</span>
                                                </div>
                                            </div>

                                            <div className="flex items-start gap-3 bg-emerald-50 p-4 rounded-2xl border border-emerald-100 text-sm sm:text-base">
                                                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                                                <div>
                                                    <span className="font-black text-emerald-800 uppercase tracking-wider mr-2">Makler-Lösung:</span>
                                                    <span className="text-emerald-950 font-black">{sb.lösung}</span>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </ScrollReveal>
                        );
                    })}
                </div>

                {/* Bottom Call to Action */}
                <div className="mt-20 text-center">
                    <button
                        type="button"
                        onClick={scrollToKontakt}
                        className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-[#1e5adb] text-white font-black text-lg shadow-xl shadow-[#1e5adb]/25 hover:bg-[#1b50c7] transition-all cursor-pointer group"
                    >
                        <span>Jetzt eigenen Vertragscheck buchen</span>
                        <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

            </div>
        </section>
    );
};

export default VergleichMaklerDirekt;
