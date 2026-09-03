import React from 'react';
import { Check, X, Minus } from 'lucide-react';
import { ScrollReveal } from '@/komponenten/layout';

interface FeatureZeile {
    titel: string;
    subtext: string;
    makler: { text: string; status: 'positiv' | 'neutral' | 'negativ' };
    vertreter: { text: string; status: 'positiv' | 'neutral' | 'negativ' };
    portal: { text: string; status: 'positiv' | 'neutral' | 'negativ' };
}

const VERGLEICH_FEATURES: FeatureZeile[] = [
    {
        titel: "Gesetzlicher Auftrag",
        subtext: "In wessen rechtlichem Lager steht der Berater?",
        makler: { text: "Sachwalter des Kunden – rechtlich nur dir verpflichtet", status: "positiv" },
        vertreter: { text: "Vertritt per Gesetz die Interessen seiner Gesellschaft", status: "negativ" },
        portal: { text: "Vermittler im Rahmen von Werbe- und Klickkooperationen", status: "neutral" }
    },
    {
        titel: "Auswahl am Markt",
        subtext: "Wie viele Gesellschaften werden verglichen?",
        makler: { text: "Über 400 Gesellschaften & VEMA-Sonderkonzepte", status: "positiv" },
        vertreter: { text: "Nur 1 einzige Versicherungsgesellschaft", status: "negativ" },
        portal: { text: "Nur werbende Partnergesellschaften (Provisionsfokus)", status: "neutral" }
    },
    {
        titel: "Persönlicher Ansprechpartner",
        subtext: "Wer betreut dich langfristig?",
        makler: { text: "Sven Kegler persönlich (direkt erreichbar)", status: "positiv" },
        vertreter: { text: "Fester Vertreter vor Ort (bei Wechsel neu)", status: "neutral" },
        portal: { text: "Anonymes Callcenter mit ständig wechselndem Personal", status: "negativ" }
    },
    {
        titel: "Hilfe & Verhandlung im Schadenfall",
        subtext: "Wer kämpft für deine Auszahlung?",
        makler: { text: "Aktive Begleitung & Durchsetzung gegen Gesellschaften", status: "positiv" },
        vertreter: { text: "Weisungsgebunden an die Ablehnungen seines Arbeitgebers", status: "negativ" },
        portal: { text: "Kein Beistand – Weiterleitung an die Schadenshotline", status: "negativ" }
    },
    {
        titel: "Anonyme Risikovoranfrage (PKV / DU)",
        subtext: "Schutz vor Sperreinträgen bei Vorerkrankungen",
        makler: { text: "Inklusive – anonyme Vorprüfung bei Gesellschaften", status: "positiv" },
        vertreter: { text: "Nicht möglich – bindender Antrag mit Speicherung", status: "negativ" },
        portal: { text: "Nicht möglich – standardisierte Online-Formulare", status: "negativ" }
    },
    {
        titel: "Kosten & Honorar für dich",
        subtext: "Gibt es Beratungsgebühren oder Aufschläge?",
        makler: { text: "0 € – Vergütung zahlt Gesellschaft (gleicher Tarifpreis)", status: "positiv" },
        vertreter: { text: "0 € – im Monatsbeitrag der Gesellschaft enthalten", status: "positiv" },
        portal: { text: "0 € – finanziert über Werbe- und Klickprovisionen", status: "positiv" }
    }
];

export const MaklerVergleichNeutral: React.FC = () => {
    const renderStatusBadge = (status: 'positiv' | 'neutral' | 'negativ', text: string, istMakler: boolean = false) => {
        if (istMakler) {
            return (
                <div className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-xs">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span className="font-bold text-[#0a1930] text-xs sm:text-sm leading-snug">
                        {text}
                    </span>
                </div>
            );
        }

        if (status === 'positiv') {
            return (
                <div className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                    <span className="text-gray-700 text-xs sm:text-sm leading-snug">{text}</span>
                </div>
            );
        }

        if (status === 'negativ') {
            return (
                <div className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <X className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                    <span className="text-gray-600 text-xs sm:text-sm leading-snug">{text}</span>
                </div>
            );
        }

        return (
            <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
                <span className="text-gray-600 text-xs sm:text-sm leading-snug">{text}</span>
            </div>
        );
    };

    return (
        <section className="py-24 bg-gradient-to-b from-white via-slate-50 to-white border-b border-gray-200/80 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
                
                {/* Header ohne Pill-Rahmen und ohne Deko-Icons */}
                <ScrollReveal direction="up">
                    <div className="text-center max-w-3xl mx-auto mb-14">
                        <span className="text-xs font-black uppercase tracking-widest text-[#1e5adb] block mb-2">
                            Transparenter Marktvergleich
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0a1930] tracking-tight mb-4">
                            Drei Wege zum Schutz – <br />
                            <span className="text-[#1e5adb]">wer steht wirklich an deiner Seite?</span>
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto">
                            Versicherungen versprechen alle Sicherheit. Doch im Leistungs- und Schadenfall entscheidet allein der rechtliche Status deines Beraters.
                        </p>
                    </div>
                </ScrollReveal>

                {/* Mobiler Wisch-Hinweis */}
                <div className="md:hidden text-[11px] text-gray-400 font-medium text-center mb-3">
                    ← Tabelle horizontal wischen zum Vergleichen →
                </div>

                {/* Moderne Vergleichs-Matrix mit horizontalem Wisch-Schutz für Mobile & Tablet */}
                <ScrollReveal direction="up" delay={0.1}>
                    <div className="bg-white rounded-[2rem] border border-gray-200/80 shadow-[0_20px_60px_rgba(0,0,0,0.04)] overflow-hidden">
                        <div className="overflow-x-auto">
                            <div className="min-w-[760px] md:min-w-0">
                                
                                {/* Spalten-Header ohne Icons und ohne billige Rahmen */}
                                <div className="grid grid-cols-12 border-b border-gray-200/80 bg-gray-50/50">
                                    <div className="col-span-4 p-6 sm:p-8 flex flex-col justify-end">
                                        <span className="text-xs font-extrabold uppercase tracking-widest text-gray-400">
                                            Entscheidende Kriterien
                                        </span>
                                    </div>

                                    {/* Spalte 1: Simply Switch (Hervorgehoben mit klarem Akzentbalken) */}
                                    <div className="col-span-4 p-6 sm:p-8 bg-blue-50/40 border-x border-blue-200/60 relative flex flex-col justify-end">
                                        <div className="absolute top-0 left-0 right-0 h-1 bg-[#1e5adb]" />
                                        <span className="text-[11px] font-black uppercase tracking-wider text-[#1e5adb] block mb-1">
                                            Unabhängige Maklerberatung
                                        </span>
                                        <h3 className="text-lg sm:text-xl font-black text-[#0a1930]">
                                            Freier Makler <br />
                                            <span className="text-[#1e5adb]">simply switch</span>
                                        </h3>
                                        <p className="text-xs text-gray-500 mt-1">
                                            Gesetzlicher Sachwalter des Kunden
                                        </p>
                                    </div>

                                    {/* Spalte 2: Gebundener Vertreter */}
                                    <div className="col-span-2 p-6 sm:p-8 border-r border-gray-200/80 flex flex-col justify-end">
                                        <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                                            Modell 1
                                        </span>
                                        <h3 className="text-sm sm:text-base font-bold text-gray-800">
                                            Gebundener Vertreter
                                        </h3>
                                        <p className="text-[11px] text-gray-500 mt-1">
                                            Feste Gesellschaft
                                        </p>
                                    </div>

                                    {/* Spalte 3: Online-Portal */}
                                    <div className="col-span-2 p-6 sm:p-8 flex flex-col justify-end">
                                        <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                                            Modell 2
                                        </span>
                                        <h3 className="text-sm sm:text-base font-bold text-gray-800">
                                            Online-Portal
                                        </h3>
                                        <p className="text-[11px] text-gray-500 mt-1">
                                            Vergleichsmaschine
                                        </p>
                                    </div>
                                </div>

                        {/* Zeilen */}
                        <div className="divide-y divide-gray-100">
                            {VERGLEICH_FEATURES.map((zeile, idx) => (
                                <div 
                                    key={idx} 
                                    className={`grid grid-cols-1 md:grid-cols-12 transition-colors hover:bg-blue-50/10 ${
                                        idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/20'
                                    }`}
                                >
                                    {/* Kriterium Titel */}
                                    <div className="md:col-span-4 p-5 sm:p-6 flex flex-col justify-center border-b md:border-b-0 border-gray-100">
                                        <h4 className="font-extrabold text-[#0a1930] text-sm sm:text-base">
                                            {zeile.titel}
                                        </h4>
                                        <p className="text-xs text-gray-500 mt-0.5">
                                            {zeile.subtext}
                                        </p>
                                    </div>

                                    {/* Simply Switch Wert */}
                                    <div className="md:col-span-4 p-5 sm:p-6 bg-blue-50/30 border-x border-blue-200/50 flex items-center">
                                        {renderStatusBadge(zeile.makler.status, zeile.makler.text, true)}
                                    </div>

                                    {/* Vertreter Wert */}
                                    <div className="md:col-span-2 p-5 sm:p-6 border-r border-gray-100 flex items-center">
                                        {renderStatusBadge(zeile.vertreter.status, zeile.vertreter.text)}
                                    </div>

                                    {/* Portal Wert */}
                                    <div className="md:col-span-2 p-5 sm:p-6 flex items-center">
                                        {renderStatusBadge(zeile.portal.status, zeile.portal.text)}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Footer Fußnote */}
                        <div className="p-4 sm:p-6 bg-gray-50 border-t border-gray-200/80 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-500">
                            <span className="italic">
                                *Rechtlicher Grundsatz: BGH-Urteil vom 22.05.1985 (Sachwalterentscheidung des Bundesgerichtshofs).
                            </span>
                            <span className="font-bold text-[#0a1930]">
                                Simply Switch ist unabhängig nach § 34d Abs. 1 GewO registriert.
                            </span>
                        </div>

                            </div>
                        </div>
                    </div>
                </ScrollReveal>

            </div>
        </section>
    );
};

export default MaklerVergleichNeutral;
