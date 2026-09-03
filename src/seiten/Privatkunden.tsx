import React from 'react';
import { usePageMetadata } from '@/hooks/usePageMetadata';
import { motion } from 'framer-motion';
import { 
    ShieldCheck, 
    Home, 
    Car, 
    HeartPulse, 
    ArrowRight, 
    Check,
    AlertTriangle,
    Info,
    CheckCircle2
} from 'lucide-react';

import { ScrollReveal, StructuredData, UnterseitenHero } from '@/komponenten/layout';
import { BedarfsRechner, ErsparnisRechner, TarifRechner } from '@/komponenten/rechner';
import { KontaktBereich } from '@/komponenten/kontakt';
import { FAQ } from '@/komponenten/home';


// Importiere die neu generierten Bilder fuer die Karten
import haftpflichtImg from '@/assets/bilder/haftpflicht_card.webp';
import einkommenImg    from '@/assets/bilder/einkommen_card.webp';
import hausratImg      from '@/assets/bilder/hausrat_card.webp';
import kfzImg          from '@/assets/bilder/kfz_card.webp';
import privatHeroImg  from '@/assets/bilder/premium_privatkunden.webp';

const METADATA = {
    title: "Private Versicherungen unabhängig vergleichen | Simply Switch",
    description: "Transparenter Versicherungsvergleich für Privatkunden bei Simply Switch. Haftpflicht, Hausrat, Rechtsschutz & Vorsorge mit Best-Leistungsgarantie.",
};

const SCHEMA_DATA = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Service",
            "name": "Private Versicherungsberatung",
            "description": "Transparente Beratung für Privatkunden: Haftpflicht, Einkommensschutz, Hausrat und Kfz-Versicherung deutschlandweit.",
            "provider": {
                "@type": "InsuranceAgency",
                "name": "simply switch Versicherungsmakler Sven Kegler",
                "url": "https://simply-switch.de/",
                "telephone": "+4964362869917"
            },
            "serviceType": "Private Versicherungsberatung",
            "areaServed": { "@type": "Country", "name": "DE" },
            "url": "https://simply-switch.de/privatkunden"
        },
        {
            "@type": "FAQPage",
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": "Welche Versicherungen brauche ich als Privatperson wirklich?",
                    "acceptedAnswer": { "@type": "Answer", "text": "Absolut unverzichtbar ist die Privathaftpflichtversicherung, da du laut Gesetz für alle verursachten Schäden unbegrenzt mit deinem gesamten Vermögen haftest. Ebenfalls essenziell ist eine Berufsunfähigkeitsversicherung (Einkommensschutz), um deine Arbeitskraft abzusichern. Alle weiteren Versicherungen hängen von deinen persönlichen Lebensumständen ab." }
                },
                {
                    "@type": "Question",
                    "name": "Warum sollte ich meine Versicherungen über einen Makler abschließen?",
                    "acceptedAnswer": { "@type": "Answer", "text": "Als transparenter Versicherungsmakler bin ich nicht an eine bestimmte Gesellschaft gebunden, sondern vertrete ausschließlich deine Interessen. Ich habe Zugriff auf fast den gesamten deutschen Versicherungsmarkt und filtere die besten Tarife für dich heraus." }
                },
                {
                    "@type": "Question",
                    "name": "Wie läuft eine Bedarfsanalyse bei Sven Kegler ab?",
                    "acceptedAnswer": { "@type": "Answer", "text": "Völlig stressfrei! Im ersten Schritt analysieren wir flexibel per Video-Call oder digital deine aktuelle Lebenssituation und deine bestehenden Verträge. Wir decken Deckungslücken auf und sortieren unnötige Policen aus." }
                },
                {
                    "@type": "Question",
                    "name": "Kann ich meine bestehenden Versicherungen einfach optimieren?",
                    "acceptedAnswer": { "@type": "Answer", "text": "Ja, absolut! Ältere Verträge sind oft teurer und bieten schlechtere Leistungen als moderne Tarife. Ich prüfe deine bestehenden Policen kostenfrei. Oft sparen wir bei gleicher Leistung mehrere hundert Euro pro Jahr." }
                }
            ]
        }
    ]
};

// Typdefinitionen
type DetailliertesProdukt = {
    id: string;
    icon: React.ComponentType<{ className?: string }>;
    titel: string;
    untertitel: string;
    einleitung: string;
    prioritaet: 'Essenziell' | 'Sehr wichtig' | 'Empfohlen';
    image: string;
    punkte: { titel: string; text: string }[];
};

const Privatkunden = () => {
    usePageMetadata(METADATA);


    // Hochprofessionelle Produktdaten inklusive fachlich fundierten Info-Punkten
    const produkte: DetailliertesProdukt[] = [
        {
            id: "haftpflicht",
            icon: ShieldCheck,
            titel: "Privathaftpflichtversicherung",
            untertitel: "Der wichtigste Schutz für dich & deine Familie",
            einleitung: "Wer anderen einen Schaden zufügt, haftet laut BGB unbegrenzt mit seinem gesamten gegenwärtigen und zukünftigen Vermögen. Die Privathaftpflicht schützt dich vor diesem existenzbedrohenden Risiko.",
            prioritaet: 'Essenziell',
            image: haftpflichtImg,
            punkte: [
                {
                    titel: "Forderungsausfalldeckung",
                    text: "Fügt dir jemand einen Schaden zu, der selbst keine Haftpflicht besitzt und zahlungsunfähig ist, springt deine eigene Versicherung ein und übernimmt die Kosten."
                },
                {
                    titel: "Schlüsselverlust-Schutz",
                    text: "Verlierst du private Schlüssel oder den Generalschlüssel einer beruflichen Schließanlage (z. B. deines Arbeitgebers), sind die extremen Austauschkosten voll abgedeckt."
                },
                {
                    titel: "Schäden bei Gefälligkeiten",
                    text: "Hilfst du Freunden beim Umzug oder renovieren und beschädigst dabei versehentlich einen teuren Fernseher, reguliert deine Haftpflicht den Schaden anstandslos."
                },
                {
                    titel: "Beitragsfreie Mitversicherung",
                    text: "Ehepartner, Lebenspartner und deine Kinder (während der Erstausbildung) sind in deinem Tarif ohne zusätzliche Kosten vollumfänglich mitversichert."
                }
            ]
        },
        {
            id: "vorsorge",
            icon: HeartPulse,
            titel: "Einkommensschutz & Vorsorge",
            untertitel: "Deine Arbeitskraft ist dein größtes Kapital",
            einleitung: "Wenn du aus gesundheitlichen Gründen (Krankheit oder Unfall) deinen Beruf nicht mehr ausüben kannst, bricht dein Einkommen weg. Eine Berufsunfähigkeitsversicherung sichert deinen Lebensstandard.",
            prioritaet: 'Essenziell',
            image: einkommenImg,
            punkte: [
                {
                    titel: "Zahlung ab 50% Berufsunfähigkeit",
                    text: "Sobald ein Arzt bestätigt, dass du deinen aktuellen Beruf zu mindestens 50% für voraussichtlich sechs Monate nicht mehr ausüben kannst, fließt die vereinbarte Rente."
                },
                {
                    titel: "Verzicht auf abstrakte Verweisung",
                    text: "Der Versicherer kann dich im Ernstfall nicht zwingen, eine andere theoretische Tätigkeit auszuüben, die zwar deinem Zustand entspricht, aber nicht deiner Lebensstellung."
                },
                {
                    titel: "Flexibilität durch Nachversicherungsgarantien",
                    text: "Bei wichtigen Lebensereignissen (Heirat, Geburt eines Kindes, Immobilienkauf oder Gehaltssprung) kannst du deinen Schutz ohne erneute Gesundheitsprüfung anheben."
                },
                {
                    titel: "Sicherheitsnetz bei schweren Krankheiten",
                    text: "Finanzielle Absicherung sichert dir die beste medizinische Behandlung und sorgt dafür, dass laufende Kosten wie Miete oder Kredite gedeckt bleiben."
                }
            ]
        },
        {
            id: "hausrat",
            icon: Home,
            titel: "Hausratversicherung",
            untertitel: "Sicherheit für deine eigenen vier Wände",
            einleitung: "Egal ob Mietwohnung oder Eigenheim – dein Hausrat repräsentiert einen hohen finanziellen Wert. Bei Schäden durch Feuer, Leitungswasser, Sturm oder Einbruch sorgt diese Versicherung für Ersatz.",
            prioritaet: 'Empfohlen',
            image: hausratImg,
            punkte: [
                {
                    titel: "Neuwertentschädigung",
                    text: "Im Schadensfall erhältst du immer den aktuellen Wiederbeschaffungswert deines Inventars zur Neuanschaffung erstattet, nicht nur den verringerten Zeitwert."
                },
                {
                    titel: "Schutz bei grober Fahrlässigkeit",
                    text: "Lässt du die Waschmaschine laufen, gehst einkaufen und es kommt zum Wasserschaden, reguliert die Versicherung den Schaden dennoch zu 100% ohne Kürzungen."
                },
                {
                    titel: "Fahrraddiebstahl weltweit",
                    text: "Dein Fahrrad oder E-Bike ist nicht nur in der Wohnung oder im Keller geschützt, sondern auch unterwegs beim einfachen Diebstahl (z. B. am Bahnhof)."
                },
                {
                    titel: "Elementarschaden-Zusatzschutz",
                    text: "Erweiterung für extreme Naturereignisse wie Überschwemmungen durch Starkregen, Rückstau in der Kanalisation, Erdbeben oder Schneedruck."
                }
            ]
        },
        {
            id: "kfz-versicherung",
            icon: Car,
            titel: "Kfz-Versicherung",
            untertitel: "Deine smarte Absicherung auf der Straße",
            einleitung: "Eine Kfz-Haftpflicht ist gesetzliche Pflicht – doch auf die Kaskodetails kommt es an. Wir vergleichen transparent Tarife, die dich bei Diebstahl, Unfällen und Pannen optimal begleiten.",
            prioritaet: 'Sehr wichtig',
            image: kfzImg,
            punkte: [
                {
                    titel: "Freie Werkstattwahl",
                    text: "Entscheide im Schadensfall völlig frei, in welcher Marken-Fachwerkstatt dein Auto repariert werden soll, um den Wert und Garantien deines Fahrzeugs zu erhalten."
                },
                {
                    titel: "Mallorca-Police inklusive",
                    text: "Erhöht die oft viel zu geringen gesetzlichen Haftpflicht-Deckungssummen von Mietwagen im europäischen Ausland auf deutsches Sicherheitsniveau."
                },
                {
                    titel: "Erweiterte Wildschaden-Klausel",
                    text: "Schutz bei Zusammenstößen mit Tieren aller Art (z. B. auch Kühen, Hunden oder Vögeln) und nicht nur bei Unfällen mit klassischem 'Haarwild'."
                },
                {
                    titel: "Kaufpreis- & Neupreisschutz",
                    text: "Bei einem Totalschaden oder Diebstahl erstattet dir der Versicherer bis zu 24 Monate den vollen Neupreis (bei Neuwagen) bzw. Kaufpreis (bei Gebrauchtwagen)."
                }
            ]
        }
    ];



    const listVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.12
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 15 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.5 }
        }
    };

    return (
        <main className="relative z-10 overflow-hidden bg-white text-[#2d3748]">
            <StructuredData data={SCHEMA_DATA as unknown as Record<string, unknown>} />
            <UnterseitenHero
                label="Transparente Beratung für dein Leben"
                titel="Sicherheit, die zu"
                hervorhebung="deinem Alltag passt"
                beschreibung="Kein Kauderwelsch, kein Verkaufsdruck. Wir filtern transparent die stärksten Tarife am Markt heraus und bauen dir ein Schutzschild auf, das zu deiner Lebensphase passt."
                punkte={[
                    "Existenzielle Risiken zuerst sichern",
                    "Transparenter Marktvergleich",
                    "Schnelle digitale Hilfe im Schadensfall",
                ]}
                bild={privatHeroImg}
                bildAlt="Paar bei der gemeinsamen digitalen Versicherungsberatung"
                bildKlasse="unterseiten-hero__bild--privat"
                primaer={{ text: "Erstgespräch vereinbaren", href: "#kontakt" }}
                sekundaer={{ text: "Schutzschild prüfen", href: "#haftpflicht" }}
            />

            {/* ─── ORIENTIERUNGS- & EINSTIEGSSEKTION ─── */}
            <section className="py-24 bg-white border-b border-[#e2e8f0]">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-[#1e5adb] font-extrabold text-xs uppercase tracking-widest block mb-3">Wegweiser & Orientierung</span>
                        <h2 className="text-3xl md:text-5xl font-extrabold text-[#0a1930] tracking-tight mb-6">
                            Das private Schutzschild: Was wirklich wichtig ist
                        </h2>
                        <p className="text-[#2d3748] text-lg font-medium">
                            Bevor du dir die einzelnen Absicherungen im Detail anschaust, hilft dir unser 3-Säulen-Modell und unsere goldenen Regeln, um die richtige Reihenfolge und Struktur zu verstehen.
                        </p>
                    </div>

                    {/* Das 3-Säulen-Modell */}
                    <div className="grid md:grid-cols-3 gap-8 mb-16">
                        <div className="bg-[#f8f9fc] border border-gray-100 rounded-3xl p-8 hover:shadow-md transition-shadow">
                            <span className="text-[#1e5adb] font-extrabold text-2xl mb-4 block">01</span>
                            <h3 className="text-xl font-extrabold text-[#0a1930] mb-3">Existenz sichern</h3>
                            <p className="text-sm text-[#2d3748] font-medium leading-relaxed">
                                Absolut unersetzbar. Hierzu gehören alle Gefahren, die dich im schlimmsten Fall finanziell ruinieren können. Eine Privathaftpflicht und die Absicherung deiner Arbeitskraft (Einkommensschutz) haben oberste Priorität.
                            </p>
                        </div>
                        <div className="bg-[#f8f9fc] border border-gray-100 rounded-3xl p-8 hover:shadow-md transition-shadow">
                            <span className="text-[#1e5adb] font-extrabold text-2xl mb-4 block">02</span>
                            <h3 className="text-xl font-extrabold text-[#0a1930] mb-3">Werte schützen</h3>
                            <p className="text-sm text-[#2d3748] font-medium leading-relaxed">
                                Dein Hab und Gut absichern. Hier schützen wir Sachwerte wie dein Zuhause, deine Möbel oder dein Auto (Hausrat, Kfz-Kasko). Versichert wird nur das, was du nicht ohne Weiteres selbst ersetzen kannst.
                            </p>
                        </div>
                        <div className="bg-[#f8f9fc] border border-gray-100 rounded-3xl p-8 hover:shadow-md transition-shadow">
                            <span className="text-[#1e5adb] font-extrabold text-2xl mb-4 block">03</span>
                            <h3 className="text-xl font-extrabold text-[#0a1930] mb-3">Zukunft planen</h3>
                            <p className="text-sm text-[#2d3748] font-medium leading-relaxed">
                                Vermögen aufbauen und Vorsorge treffen. Von der privaten Altersvorsorge über smarte Investments bis hin zu Krankenzusatzversicherungen, um im Alter die beste Versorgung zu genießen.
                            </p>
                        </div>
                    </div>


                    {/* Die 3 Goldenen Regeln der Absicherung */}
                    <div className="bg-[#0a1930] rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden shadow-xl">
                        <div className="absolute inset-0 bg-[#1e5adb]/10 blur-[100px] pointer-events-none" />
                        <h3 className="text-2xl font-extrabold mb-8 relative z-10">Die 3 goldenen Regeln der Absicherung</h3>
                        <div className="grid md:grid-cols-3 gap-8 relative z-10">
                            <div>
                                <h4 className="font-extrabold text-base text-white mb-2">Rule #1: Existenzrisiken zuerst</h4>
                                <p className="text-slate-300 text-xs leading-relaxed font-normal">
                                    Stelle dir immer die Frage: "Kann mich dieser Schaden ruinieren?" Wenn ja (wie z. B. schwere Krankheit oder ein verursachter Großbrand), muss dieses Risiko als Erstes abgesichert sein.
                                </p>
                            </div>
                            <div>
                                <h4 className="font-extrabold text-base text-white mb-2">Rule #2: Nur Unersetzbares versichern</h4>
                                <p className="text-slate-300 text-xs leading-relaxed font-normal">
                                    Vermeide Kleinstversicherungen (wie Handy- oder Brillenversicherungen). Spare dir diese Beiträge lieber und investiere sie in die wirklich existentiellen Bausteine deines Schutzschilds.
                                </p>
                            </div>
                            <div>
                                <h4 className="font-extrabold text-base text-white mb-2">Rule #3: Verträge dynamisch anpassen</h4>
                                <p className="text-slate-300 text-xs leading-relaxed font-normal">
                                    Versicherungen sind kein 'Starr-und-Vergessen'-Produkt. Bei Heirat, Nachwuchs, Immobilienkauf oder Gehaltserhöhungen müssen deine Verträge sofort angepasst und modernisiert werden.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── DETALLIERTE PRODUKT-SEKTIONEN (Abwechselndes Apple-Style Layout) ─── */}
            <section className="bg-white">
                {produkte.map((p, idx) => {
                    const istGerade = idx % 2 === 0;
                    return (
                        <div 
                            key={p.id} 
                            id={p.id} // Anker-ID für das direkte Scrollen!
                            className={`py-28 border-b border-[#e2e8f0] scroll-mt-28 relative ${
                                istGerade ? 'bg-white' : 'bg-hintergrund-alt'
                            }`}
                        >
                            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                                <div className="grid lg:grid-cols-2 gap-16 items-center">
                                    
                                    {/* Bild-Container (Links bei gerade, rechts bei ungerade) */}
                                    <div className={`w-full ${istGerade ? 'lg:order-1' : 'lg:order-2'}`}>
                                        <ScrollReveal direction={istGerade ? "left" : "right"}>
                                            <div className="relative rounded-[2rem] overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.06)] border border-gray-100 aspect-[4/3] lg:aspect-square">
                                                <img 
                                                    src={p.image} 
                                                    alt={`${p.titel} für Privatkunden - Sven Kegler Online-Makler`}
                                                    loading="lazy"
                                                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                                                />
                                                <div className="absolute top-6 right-6 bg-[#0a1930]/60 backdrop-blur-md text-white px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider shadow-md">
                                                    {p.prioritaet}
                                                </div>
                                            </div>
                                        </ScrollReveal>
                                    </div>

                                    {/* Text- & Info-Container */}
                                    <div className={`w-full ${istGerade ? 'lg:order-2' : 'lg:order-1'}`}>
                                        <ScrollReveal direction="up">
                                            {/* Badge / Subline */}
                                            <div className="flex items-center gap-2 text-[#1e5adb] font-extrabold text-xs sm:text-sm uppercase tracking-widest mb-3">
                                                <p.icon className="w-4 h-4" />
                                                <span>{p.untertitel}</span>
                                            </div>

                                            {/* Headline */}
                                            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0a1930] mb-6 leading-tight">
                                                {p.titel}
                                            </h2>

                                            {/* Einleitung */}
                                            <p className="text-[#4a5568] text-base mb-10 leading-relaxed font-normal">
                                                {p.einleitung}
                                            </p>

                                            {/* Strukturierte Info-Punkte */}
                                            <motion.ul 
                                                variants={listVariants}
                                                initial="hidden"
                                                whileInView="visible"
                                                viewport={{ once: true, margin: "-100px" }}
                                                className="space-y-6 mb-10"
                                            >
                                                {p.punkte.map((punkt, pIdx) => (
                                                    <motion.li 
                                                        key={pIdx} 
                                                        variants={itemVariants}
                                                        className="flex items-start gap-4 pb-5 border-b border-gray-100 last:border-b-0 last:pb-0 group cursor-default"
                                                    >
                                                        <div className="w-8 h-8 rounded-full bg-[#1e5adb]/10 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#1e5adb]/20">
                                                            <Check className="w-4 h-4 text-[#1e5adb] stroke-[3] transition-colors duration-300" />
                                                        </div>
                                                        <div className="transition-all duration-300 transform group-hover:translate-x-1">
                                                            <h4 className="font-extrabold text-base text-[#0a1930] mb-1.5 transition-colors duration-300 group-hover:text-[#1e5adb]">{punkt.titel}</h4>
                                                            <p className="text-sm text-[#4a5568] leading-relaxed font-normal">{punkt.text}</p>
                                                        </div>
                                                    </motion.li>
                                                ))}
                                            </motion.ul>

                                            {/* CTA Button */}
                                            <a 
                                                href="#kontakt"
                                                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0a1930] text-white text-sm font-semibold rounded-xl hover:bg-[#152a4f] transition-all shadow-md hover:shadow-lg"
                                            >
                                                <span>Erstgespräch vereinbaren</span>
                                                <ArrowRight className="w-4 h-4" />
                                            </a>
                                        </ScrollReveal>
                                    </div>

                                </div>
                            </div>
                        </div>
                    );
                })}
            </section>

            {/* ─── BEDARFS-AMPEL SEKTION ─── */}
            <section className="py-24 bg-white relative border-b border-[#e2e8f0]">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <span className="text-[#1e5adb] font-semibold text-xs uppercase tracking-widest block mb-2">Wie viel Absicherung ist klug?</span>
                        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#0a1930]">Die Bedarfs-Ampel</h2>
                        <p className="text-[#4a5568] font-normal mt-3 max-w-xl mx-auto">Vermeide Überversicherung und schließe gefährliche Lücken. Ein ehrlicher Wegweiser.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Rot - Essenziell */}
                        <ScrollReveal direction="left" delay={0.1}>
                            <div className="p-8 bg-white border border-[#e2e8f0] rounded-3xl relative h-full flex flex-col shadow-sm hover:shadow-md transition-shadow">
                                <div className="absolute top-4 right-4 text-red-400/20">
                                    <AlertTriangle className="w-8 h-8" />
                                </div>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-4 h-4 bg-red-500 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.4)]" />
                                    <h3 className="text-xl font-bold text-red-600">Essenziell</h3>
                                </div>
                                <p className="text-xs text-[#718096] font-normal mb-6 flex-grow">Diese Versicherungen sollte absolut JEDER besitzen. Sie schützen vor dem finanziellen Ruin bei Extremschäden.</p>
                                <div className="space-y-3 border-t border-[#e2e8f0] pt-6">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-semibold text-[#2d3748]">Privathaftpflicht</span>
                                        <span className="bg-red-50 text-red-600 border border-red-150 px-2 py-0.5 rounded text-[10px] font-bold uppercase">Muss</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-semibold text-[#2d3748]">Krankenversicherung</span>
                                        <span className="bg-red-50 text-red-600 border border-red-150 px-2 py-0.5 rounded text-[10px] font-bold uppercase">Pflicht</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-semibold text-[#2d3748]">Berufsunfähigkeit (BU)</span>
                                        <span className="bg-red-50 text-red-600 border border-red-150 px-2 py-0.5 rounded text-[10px] font-bold uppercase">Dringend</span>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>

                        {/* Gelb - Wichtig */}
                        <ScrollReveal direction="up" delay={0.2}>
                            <div className="p-8 bg-white border border-[#e2e8f0] rounded-3xl relative h-full flex flex-col shadow-sm hover:shadow-md transition-shadow">
                                <div className="absolute top-4 right-4 text-orange-400/20">
                                    <Info className="w-8 h-8" />
                                </div>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-4 h-4 bg-orange-500 rounded-full shadow-[0_0_10px_rgba(249,115,22,0.4)]" />
                                    <h3 className="text-xl font-bold text-orange-600">Sehr wichtig</h3>
                                </div>
                                <p className="text-xs text-[#718096] font-normal mb-6 flex-grow">Je nach Besitz oder Lebensumständen hochgradig empfohlen. Fehlender Schutz kann teure Folgen haben.</p>
                                <div className="space-y-3 border-t border-[#e2e8f0] pt-6">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-semibold text-[#2d3748]">Kfz-Haftpflicht</span>
                                        <span className="bg-orange-50 text-orange-600 border border-orange-150 px-2 py-0.5 rounded text-[10px] font-bold uppercase">Bei Auto</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-semibold text-[#2d3748]">Altersvorsorge</span>
                                        <span className="bg-orange-50 text-orange-600 border border-orange-150 px-2 py-0.5 rounded text-[10px] font-bold uppercase">Vorsorge</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-semibold text-[#2d3748]">Auslands-Kranken</span>
                                        <span className="bg-orange-50 text-orange-600 border border-orange-150 px-2 py-0.5 rounded text-[10px] font-bold uppercase">Reisen</span>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>

                        {/* Grün - Ergänzung */}
                        <ScrollReveal direction="right" delay={0.3}>
                            <div className="p-8 bg-white border border-[#e2e8f0] rounded-3xl relative h-full flex flex-col shadow-sm hover:shadow-md transition-shadow">
                                <div className="absolute top-4 right-4 text-green-400/20">
                                    <CheckCircle2 className="w-8 h-8" />
                                </div>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-4 h-4 bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.4)]" />
                                    <h3 className="text-xl font-bold text-green-600">Ergänzend</h3>
                                </div>
                                <p className="text-xs text-[#718096] font-normal mb-6 flex-grow">Sinnvoller Schutz für Eigentum und spezielle Streitfälle. Individuelle Absicherung nach persönlichem Bedarf.</p>
                                <div className="space-y-3 border-t border-[#e2e8f0] pt-6">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-semibold text-[#2d3748]">Hausratversicherung</span>
                                        <span className="bg-green-50 text-green-600 border border-green-150 px-2 py-0.5 rounded text-[10px] font-bold uppercase">Inventar</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-semibold text-[#2d3748]">Rechtsschutz</span>
                                        <span className="bg-green-50 text-green-600 border border-green-150 px-2 py-0.5 rounded text-[10px] font-bold uppercase">Streit</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-semibold text-[#2d3748]">Zahnzusatzschutz</span>
                                        <span className="bg-green-50 text-green-600 border border-green-150 px-2 py-0.5 rounded text-[10px] font-bold uppercase">Zähne</span>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* ─── INTERAKTIVER LÜCKEN-CHECK ─── */}
            <ScrollReveal direction="up">
                <BedarfsRechner modus="privatkunden" />
            </ScrollReveal>

            {/* ─── INTERAKTIVER TARIF-FINDER & SOFORT-VORSCHAU ─── */}
            <ScrollReveal direction="up">
                <TarifRechner modus="privatkunden" />
            </ScrollReveal>

            {/* ─── BU RATGEBER VERGLEICHSTABELLE ─── */}
            <section id="bu-ratgeber" className="py-24 bg-[#f8f9fc] border-b border-[#e2e8f0]">

                <div className="max-w-[1650px] mx-auto px-6 lg:px-12">
                    <ScrollReveal direction="up">
                        <div className="text-center max-w-4xl mx-auto mb-16">
                            <span className="text-[#1e5adb] font-black text-xs sm:text-sm uppercase tracking-widest block mb-3">Ratgeber & Kompaktwissen</span>
                            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-[#0a1930] tracking-tight mb-5">
                                Berufsunfähigkeitsversicherung – <span className="text-[#1e5adb]">alles auf einen Blick</span>
                            </h2>
                            <p className="text-base sm:text-xl text-[#2d3748] font-medium max-w-3xl mx-auto leading-relaxed">
                                Die BU ist eine der wichtigsten Absicherungen überhaupt. Hier findest du alle Fakten übersichtlich in unserer Ratgeber-Tabelle zusammengefasst.
                            </p>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal direction="up" delay={0.05}>
                        <div className="overflow-x-auto shadow-sm rounded-3xl border border-gray-200 bg-white mb-12">
                            <table className="w-full text-left border-collapse min-w-[850px]">
                                <thead>
                                    <tr className="border-b-2 border-gray-300 bg-white">
                                        <th className="py-6 px-8 font-black text-[#0a1930] text-base md:text-lg uppercase tracking-wider w-1/3">
                                            Themenbereich / Frage
                                        </th>
                                        <th className="py-6 px-8 font-black text-[#0a1930] text-base md:text-lg uppercase tracking-wider w-2/3 bg-gray-50/80">
                                            Erklärung & Absicherungs-Fakten
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 bg-white">
                                    
                                    {/* Zeile 1: Was ist eine BU */}
                                    <tr className="bg-white hover:bg-gray-50/80 transition-colors">
                                        <td className="py-6 px-8 font-black text-[#0a1930] text-base md:text-lg align-top">
                                            Was ist eine Berufsunfähigkeitsversicherung?
                                        </td>
                                        <td className="py-6 px-8 text-base md:text-lg text-[#2d3748] font-semibold leading-relaxed align-top bg-gray-50/30">
                                            <p className="mb-3">
                                                Die BU sichert dein monatliches Einkommen ab, wenn du deinen Beruf aus gesundheitlichen Gründen (Krankheit, Unfall oder körperlicher Verschleiß) dauerhaft oder für mindestens 6 Monate nicht mehr ausüben kannst.
                                            </p>
                                            <p className="text-sm md:text-base text-[#1e5adb] font-extrabold">
                                                ✓ Maßgeblich ist deine zuletzt ausgeübte Tätigkeit – keine abstrakte Verweisung auf andere Berufe.
                                            </p>
                                        </td>
                                    </tr>

                                    {/* Zeile 2: Warum so wichtig */}
                                    <tr className="bg-[#f8f9fc] hover:bg-gray-50/80 transition-colors">
                                        <td className="py-6 px-8 font-black text-[#0a1930] text-base md:text-lg align-top">
                                            Warum ist die BU so essenziell?
                                        </td>
                                        <td className="py-6 px-8 text-base md:text-lg text-[#2d3748] font-semibold leading-relaxed align-top">
                                            <p className="mb-4">
                                                Jeder 4. Arbeitnehmer wird im Laufe seines Erwerbslebens berufsunfähig. Die häufigsten Ursachen sind psychische Erkrankungen (Burnout/Depression), Krebs oder Rückenprobleme – Unfälle machen nur ca. 10% aus.
                                            </p>
                                            <div className="grid sm:grid-cols-2 gap-2 text-sm font-bold text-[#0a1930]">
                                                <span className="flex items-center gap-2">✓ Psychische Erkrankungen (34%)</span>
                                                <span className="flex items-center gap-2">✓ Krebs & Tumore (20%)</span>
                                                <span className="flex items-center gap-2">✓ Skelett & Gelenke (20%)</span>
                                                <span className="flex items-center gap-2">✓ Unfälle & Sonstiges (26%)</span>
                                            </div>
                                        </td>
                                    </tr>

                                    {/* Zeile 3: Für wen sinnvoll */}
                                    <tr className="bg-white hover:bg-gray-50/80 transition-colors">
                                        <td className="py-6 px-8 font-black text-[#0a1930] text-base md:text-lg align-top">
                                            Für wen ist eine BU sinnvoll?
                                        </td>
                                        <td className="py-6 px-8 text-base md:text-lg text-[#2d3748] font-semibold leading-relaxed align-top bg-gray-50/30">
                                            <div className="grid sm:grid-cols-2 gap-4 text-sm md:text-base">
                                                <div className="p-3.5 rounded-xl bg-white border border-gray-200">
                                                    <h4 className="font-black text-[#0a1930] mb-1">Angestellte & Berufseinsteiger</h4>
                                                    <p className="text-xs md:text-sm text-[#4a5568] font-medium">Schützt vor sofortigem Einkommensverlust bei Krankheit.</p>
                                                </div>
                                                <div className="p-3.5 rounded-xl bg-white border border-gray-200">
                                                    <h4 className="font-black text-[#0a1930] mb-1">Studierende & Referendare</h4>
                                                    <p className="text-xs md:text-sm text-[#4a5568] font-medium">Früher Abschluss bringt günstige Beiträge & saubere Gesundheit.</p>
                                                </div>
                                                <div className="p-3.5 rounded-xl bg-white border border-gray-200">
                                                    <h4 className="font-black text-[#0a1930] mb-1">Selbstständige</h4>
                                                    <p className="text-xs md:text-sm text-[#4a5568] font-medium">Hier besteht meist keinerlei staatlicher Absicherungsnetz.</p>
                                                </div>
                                                <div className="p-3.5 rounded-xl bg-white border border-gray-200">
                                                    <h4 className="font-black text-[#0a1930] mb-1">Beamte & Anwärter</h4>
                                                    <p className="text-xs md:text-sm text-[#4a5568] font-medium">Zwingend echte DU-Klausel für Dienstunfähigkeit erforderlich.</p>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>

                                    {/* Zeile 4: Die 5 Top-Kriterien */}
                                    <tr className="bg-[#f8f9fc] hover:bg-gray-50/80 transition-colors">
                                        <td className="py-6 px-8 font-black text-[#0a1930] text-base md:text-lg align-top">
                                            Die 5 wichtigsten Qualitäts-Kriterien
                                        </td>
                                        <td className="py-6 px-8 text-base md:text-lg text-[#2d3748] font-semibold leading-relaxed align-top">
                                            <ul className="space-y-3 text-sm md:text-base">
                                                <li className="flex items-start gap-2.5">
                                                    <span className="w-6 h-6 rounded-full bg-[#1e5adb] text-white text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
                                                    <span><strong>Verzicht auf abstrakte Verweisung:</strong> Der Versicherer darf dich im Schadenfall auf keinen anderen Beruf verweisen.</span>
                                                </li>
                                                <li className="flex items-start gap-2.5">
                                                    <span className="w-6 h-6 rounded-full bg-[#1e5adb] text-white text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
                                                    <span><strong>60 % bis 80 % Netto-Rente:</strong> Absicherungshöhe muss zum aktuellen Lebensstandard passen.</span>
                                                </li>
                                                <li className="flex items-start gap-2.5">
                                                    <span className="w-6 h-6 rounded-full bg-[#1e5adb] text-white text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5">3</span>
                                                    <span><strong>Leistung ab 50 % Einschränkung:</strong> Schon bei halber Erwerbsunfähigkeit zahlt die Rente in voller Höhe.</span>
                                                </li>
                                                <li className="flex items-start gap-2.5">
                                                    <span className="w-6 h-6 rounded-full bg-[#1e5adb] text-white text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5">4</span>
                                                    <span><strong>Nachversicherungsgarantie:</strong> Rente bei Hochzeit, Gehaltssprung oder Nachwuchs ohne neue Gesundheitsprüfung erhöhen.</span>
                                                </li>
                                                <li className="flex items-start gap-2.5">
                                                    <span className="w-6 h-6 rounded-full bg-[#1e5adb] text-white text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5">5</span>
                                                    <span><strong>Anonyme Risikovoranfrage:</strong> Vorprüfung der Gesundheit ohneHIS-Eintragungsrisiko.</span>
                                                </li>
                                            </ul>
                                        </td>
                                    </tr>

                                    {/* Zeile 5: Empfehlung & Fazit */}
                                    <tr className="bg-white hover:bg-gray-50/80 transition-colors">
                                        <td className="py-6 px-8 font-black text-[#0a1930] text-base md:text-lg align-top">
                                            Fazit & Empfehlung von Sven Kegler
                                        </td>
                                        <td className="py-6 px-8 text-base md:text-lg text-[#0a1930] font-bold leading-relaxed align-top bg-gray-50/30">
                                            <p className="mb-4">
                                                Je früher du dich absicherst, desto günstiger ist der Beitrag und desto sauberer ist die Gesundheitsprüfung. Wir prüfen deine Situation anonym und neutral am Markt.
                                            </p>
                                            <a
                                                href="#kontakt"
                                                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1e5adb] text-white font-extrabold text-sm md:text-base rounded-xl hover:bg-[#1b50c7] transition-all shadow-md"
                                            >
                                                Persönliche BU-Prüfung vereinbaren
                                                <ArrowRight className="w-5 h-5" />
                                            </a>
                                        </td>
                                    </tr>

                                </tbody>
                            </table>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* ─── INTERAKTIVER ERSPARNIS-RECHNER ─── */}
            <ScrollReveal direction="up">
                <ErsparnisRechner />
            </ScrollReveal>

            {/* ─── DUNKELBLAUER CTA ─── */}
            <section className="py-24 bg-hintergrund-alt relative">
                <div className="max-w-5xl mx-auto px-4 text-center">
                    <div className="bg-[#0a1930] rounded-[3rem] p-12 md:p-16 relative overflow-hidden shadow-2xl text-white">
                        <div className="absolute inset-0 bg-[#1e5adb]/10 blur-[120px] pointer-events-none" />
                        
                        <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">Bereit für den optimalen Schutz?</h2>
                        <p className="text-slate-300 font-normal mb-10 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
                            Keine Lust mehr auf unklare Verträge und teure Zusatzpakete? Lass uns gemeinsam aufräumen. Transparent, digital und ehrlich.
                        </p>
                        
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="/termin-vereinbaren"
                            className="inline-flex items-center gap-3 px-10 py-5 bg-marke-primaer text-white font-bold rounded-2xl hover:bg-marke-primaer-hover transition-all shadow-xl relative z-10 border border-marke-primaer/20"
                        >
                            Jetzt kostenfreie Erstberatung sichern
                            <ArrowRight className="w-5 h-5" />
                        </motion.a>
                    </div>
                </div>
            </section>

            <ScrollReveal direction="up">
                <FAQ zielgruppe="privat" />
            </ScrollReveal>

            <KontaktBereich />

        </main>
    );
};

export default Privatkunden;
