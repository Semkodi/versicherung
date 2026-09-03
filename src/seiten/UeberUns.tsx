import React from 'react';
import { usePageMetadata } from '@/hooks/usePageMetadata';
import { 
    ShieldCheck, 
    CheckCircle2, 
    HeartHandshake, 
    Smartphone, 
    TrendingUp
} from 'lucide-react';

import { ScrollReveal, UnterseitenHero, StructuredData } from '@/komponenten/layout';
import {
    UeberMich,
    SoArbeiteIch,
    Bewertungen,
    VertrauensLeiste
} from '@/komponenten/home';
import { TimelineWerdegang } from '@/komponenten/ueber-uns/TimelineWerdegang';
import { MaklerVergleichNeutral } from '@/komponenten/ueber-uns/MaklerVergleichNeutral';
import { TransparenzKostenfrei } from '@/komponenten/ueber-uns/TransparenzKostenfrei';
import { KontaktBereich } from '@/komponenten/kontakt';
import ueberUnsHeroImg from '@/assets/bilder/013.webp';


const METADATA = {
    title: "Über Simply Switch & Sven Kegler | Dein persönlicher Makler",
    description: "Lerne Sven Kegler und das Konzept von Simply Switch kennen: Unabhängige Maklerberatung auf Augenhöhe – modern, transparent und persönlich.",
};

const SCHEMA_DATA = {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    "name": "simply switch Versicherungsmakler Sven Kegler",
    "description": "Unabhängiger Versicherungsmakler für Privatkunden, Gewerbekunden und Beamte. Digital & persönlich.",
    "url": "https://simply-switch.de/ueber-uns",
    "telephone": "+4964362869917",
    "founder": {
        "@type": "Person",
        "name": "Sven Kegler",
        "jobTitle": "Inhaber & Freier Versicherungsmakler"
    }
};

const STATS = [
    { wert: "20+", label: "Jahre Markterfahrung", desc: "Seit fast 2 Jahrzehnten an deiner Seite" },
    { wert: "100%", label: "Unabhängig", desc: "Keinem Versicherungskonzern verpflichtet" },
    { wert: "24/7", label: "Digitaler Ordner", desc: "Verwaltung bequem per simplr App" },
    { wert: "1", label: "Fester Ansprechpartner", desc: "Persönlicher Service ohne Callcenter" },
];

const WERTE = [
    {
        icon: ShieldCheck,
        titel: "100% Unabhängigkeit",
        text: "Als freier Versicherungsmakler bin ich gesetzlich ausschließlich meinen Kunden verpflichtet – nicht den Versicherungsgesellschaften. Ich filtere objektiv die besten Konditionen für dich am Markt heraus."
    },
    {
        icon: HeartHandshake,
        titel: "Beratung auf Augenhöhe",
        text: "Kein Fach-Chinesisch, keine versteckten Klauseln und kein Verkaufsdruck. Ich erkläre dir Verträge verständlich und ehrlich, sodass du stets die volle Kontrolle behältst."
    },
    {
        icon: Smartphone,
        titel: "Digital & Immer nah",
        text: "Moderne simplr App für Verträge, Dokumente und Schadensmeldungen im Hosentaschenformat – kombiniert mit persönlicher Online-Beratung per Video-Call oder E-Mail."
    },
    {
        icon: TrendingUp,
        titel: "Aktive Schadenshilfe",
        text: "Im Ernstfall kämpfen wir für deine Rechte. Wir verhandeln direkt mit den Regulierern der Gesellschaften und sorgen für eine schnelle und faire Schadenabwicklung."
    }
];

const UeberUns: React.FC = () => {
    usePageMetadata(METADATA);

    return (
        <main className="relative z-10 overflow-hidden bg-white text-[#2d3748]">
            <StructuredData data={SCHEMA_DATA as unknown as Record<string, unknown>} />

            {/* ─── HERO HEADER ─── */}
            <UnterseitenHero
                label="Über simply switch"
                titel="Versicherungen persönlich"
                hervorhebung="und verständlich"
                beschreibung="Sven Kegler verbindet erstklassige persönliche Beratung mit einfachen digitalen Wegen. Transparent, unabhängig und mit einem festen Ansprechpartner."
                punkte={[
                    "Fast 20 Jahre Markterfahrung",
                    "100% unabhängiger Maklerstatus",
                    "Persönlich & digital erreichbar",
                ]}
                bild={ueberUnsHeroImg}
                bildAlt="Sven Kegler, Versicherungsmakler und Inhaber von simply switch"
                bildKlasse="unterseiten-hero__bild--ueber-uns"
                primaer={{ text: "Sven kennenlernen", href: "#ueber-mich" }}
                sekundaer={{ text: "Unsere Werte entdecken", href: "#philosophie" }}
            />


            {/* ─── VERTRAUENSLEISTE ─── */}
            <VertrauensLeiste />

            {/* ─── STATISTIK & ERFOLGSZAHLEN ─── */}
            <section className="py-20 bg-[#0a1930] text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[#1e5adb]/10 blur-[120px] pointer-events-none" />
                <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                        {STATS.map((stat, i) => (
                            <ScrollReveal key={i} direction="up" delay={i * 0.08}>
                                <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-[#1e5adb] transition-all">
                                    <span className="text-4xl md:text-6xl font-black text-[#1e5adb] block mb-2">{stat.wert}</span>
                                    <h3 className="font-extrabold text-base md:text-lg text-white mb-1">{stat.label}</h3>
                                    <p className="text-xs md:text-sm text-slate-300 font-normal">{stat.desc}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── UBER MICH / INHABER STORY ─── */}
            <section id="ueber-mich" className="py-12 bg-white">
                <UeberMich />
            </section>

            {/* ─── WERDEGANG & STORY (TIMELINE) ─── */}
            <TimelineWerdegang />

            {/* ─── NEUTRALER 3-WEGE-VERGLEICH: MAKLER VS. VERTRETER VS. PORTAL ─── */}
            <MaklerVergleichNeutral />

            {/* ─── TRANSPARENZ: 100% KOSTENFREI & VEMA-GENOSSENSCHAFT ─── */}
            <TransparenzKostenfrei />

            {/* ─── UNSERE PHILOSOPHIE & WERTE ─── */}
            <section id="philosophie" className="py-24 bg-[#f8f9fc] border-y border-[#e2e8f0]">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <ScrollReveal direction="up">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <span className="text-[#1e5adb] font-extrabold text-xs uppercase tracking-widest block mb-3">Unsere Philosophie</span>
                            <h2 className="text-3xl md:text-5xl font-extrabold text-[#0a1930] tracking-tight mb-5">
                                Warum wir anders arbeiten als andere
                            </h2>
                            <p className="text-[#2d3748] text-base md:text-lg font-medium leading-relaxed">
                                Wir haben simply switch gegründet, um Versicherungen frei von Konzerninteressen und unverständlichem Fachchinesisch zu machen.
                            </p>
                        </div>
                    </ScrollReveal>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {WERTE.map((wert, index) => {
                            const Icon = wert.icon;
                            return (
                                <ScrollReveal key={index} direction="up" delay={index * 0.08}>
                                    <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm hover:shadow-md transition-all h-full flex flex-col justify-between group hover:border-[#1e5adb]">
                                        <div>
                                            <div className="w-14 h-14 rounded-2xl bg-[#1e5adb]/10 text-[#1e5adb] flex items-center justify-center mb-6 group-hover:bg-[#1e5adb] group-hover:text-white transition-all">
                                                <Icon className="w-7 h-7" />
                                            </div>
                                            <h3 className="text-xl font-extrabold text-[#0a1930] mb-3">{wert.titel}</h3>
                                            <p className="text-sm text-[#2d3748] font-medium leading-relaxed mb-6">
                                                {wert.text}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs font-extrabold text-[#1e5adb]">
                                            <CheckCircle2 className="w-4 h-4" />
                                            <span>Garantierter Standard</span>
                                        </div>
                                    </div>
                                </ScrollReveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ─── DER BERATUNGSPROZESS (SO ARBEITE ICH) ─── */}
            <SoArbeiteIch hintergrund="weiss" />

            {/* ─── KUNDENBEWERTUNGEN ─── */}
            <Bewertungen />

            {/* ─── KONTAKT BEREICH ─── */}
            <KontaktBereich hintergrund="hellblau" />
        </main>
    );
};

export default UeberUns;
