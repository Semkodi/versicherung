import React from 'react';
import { ScrollReveal } from '@/komponenten/layout';

interface ChronikPunkt {
    jahr: string;
    tag: string;
    titel: string;
    text: string;
}

const CHRONIK: ChronikPunkt[] = [
    {
        jahr: "2006",
        tag: "Der Beginn",
        titel: "Einstieg in die Versicherungswelt",
        text: "Sven Kegler startet seine Laufbahn in der Branche. Bereits früh zeigt sich: Starre Produktvorgaben und Vertriebsdruck großer Konzerne nützen selten dem Kunden, sondern vor allem dem Konzernumsatz."
    },
    {
        jahr: "2015",
        tag: "Der Wendepunkt",
        titel: "Der Schritt in die 100% freie Maklerschaft",
        text: "Die logische Konsequenz: Vollständige Trennung von Konzerninteressen. Als zugelassener, freier Versicherungsmakler nach § 34d GewO berät Sven fortan rechtlich unabhängig als 'Sachwalter des Kunden' – ohne Vorgaben, allein deinen Interessen verpflichtet."
    },
    {
        jahr: "2020",
        tag: "Innovation",
        titel: "Gründung & Vision von simply switch",
        text: "Verbindung von ehrlicher, persönlicher Beratung auf Augenhöhe mit moderner digitaler Vertragsverwaltung. Mit der simplr App gehört Aktenchaos der Vergangenheit an: Verträge, Vergleiche und Schadensmeldungen funktionieren papierlos mit einem Fingertipp."
    },
    {
        jahr: "Heute",
        tag: "Starke Gemeinschaft",
        titel: "Über 70 Fünf-Sterne-Rezensionen & VEMA-Netzwerk",
        text: "Als spezialisierter Partner für Beamte, Referendare und Privatkunden bündelt Simply Switch heute persönliche Betreuung mit der Marktmacht der VEMA eG (über 4.000 Maklerbetriebe) – verlässlich, transparent und mit aktiver Hilfe im Schadenfall."
    }
];

export const TimelineWerdegang: React.FC = () => {
    return (
        <section className="py-24 bg-gradient-to-b from-slate-50 to-white border-b border-gray-200/80 relative overflow-hidden">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
                
                <ScrollReveal direction="up">
                    <div className="max-w-2xl mb-16">
                        <span className="text-xs font-bold uppercase tracking-widest text-[#1e5adb] block mb-2">
                            Entstehungsgeschichte
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0a1930] tracking-tight mb-4">
                            Wie simply switch entstanden ist
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
                            Ehrliche Beratung braucht Unabhängigkeit, klare Prinzipien und den Mut, veraltete Branchenmuster hinter sich zu lassen.
                        </p>
                    </div>
                </ScrollReveal>

                {/* Moderne dynamische Chronik-Linie */}
                <div className="relative border-l-2 border-blue-200/80 ml-4 sm:ml-8 space-y-12 pl-6 sm:pl-10">
                    {CHRONIK.map((punkt, idx) => (
                        <ScrollReveal key={punkt.jahr} direction="up" delay={idx * 0.08}>
                            <div className="relative group">
                                {/* Chronik-Punkt mit Puls-Effekt */}
                                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#1e5adb] border-4 border-white shadow-sm transition-transform duration-300 group-hover:scale-125" />

                                <div className="flex flex-wrap items-center gap-3 mb-2">
                                    <span className="text-2xl sm:text-3xl font-black text-[#0a1930] tracking-tight group-hover:text-[#1e5adb] transition-colors">
                                        {punkt.jahr}
                                    </span>
                                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200/70 text-[#1e5adb] text-[11px] font-bold">
                                        {punkt.tag}
                                    </span>
                                </div>

                                <h3 className="text-lg sm:text-xl font-extrabold text-[#0a1930] mb-2 leading-snug">
                                    {punkt.titel}
                                </h3>

                                <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal max-w-3xl">
                                    {punkt.text}
                                </p>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default TimelineWerdegang;
