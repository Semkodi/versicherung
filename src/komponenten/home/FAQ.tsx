import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
    HelpCircle, 
    ChevronDown, 
    Search, 
    X, 
    ShieldCheck, 
    GraduationCap, 
    Smartphone, 
    FileText, 
    AlertTriangle,
    CheckCircle2,
    MessageCircle,
    UserCheck,
    Home,
    ArrowRight
} from 'lucide-react';

import { ScrollReveal } from '@/komponenten/layout';

export type FAQKategorie = 'alle' | 'makler' | 'beamte' | 'privat' | 'schaden' | 'app' | 'wechsel';

export type FAQItem = {
    id: string;
    kategorie: FAQKategorie;
    zielgruppe?: ('privat' | 'beamte' | 'alle')[];
    frage: string;
    antwort: string;
    highlights?: string[];
    cta?: { text: string; link: string };
};

const FAQ_DATEN: FAQItem[] = [
    // ── BEAMTE SPEZIFISCH ──
    {
        id: 'b1',
        kategorie: 'beamte',
        zielgruppe: ['beamte', 'alle'],
        frage: "Warum reicht eine normale Berufsunfähigkeitsversicherung (BU) für Beamte nicht aus?",
        antwort: "Ein gewöhnlicher BU-Tarif prüft nach medizinischen Maßstäben der freien Wirtschaft. Der Dienstherr prüft jedoch nach dem öffentlichen Beamtentreurecht. Wirst du vom Amtsarzt dienstunfähig geschrieben und versetzt oder entlassen, zahlt eine normale BU ohne 'echte Dienstunfähigkeitsklausel' (DU) oft nicht. Du benötigst zwingend eine Klausel, bei der der Versicherer das Amtsarzt-Urteil bedingungslos anerkennt.",
        highlights: ["Echte DU-Klausel erforderlich", "Amtsarzt-Entscheidung wird anerkannt", "Schutz vor Verweisung"]
    },
    {
        id: 'b2',
        kategorie: 'beamte',
        zielgruppe: ['beamte', 'alle'],
        frage: "Wie funktioniert die staatliche Beihilfe und wie viel % muss ich privat absichern?",
        antwort: "Dein Dienstherr (Bund oder Bundesland) übernimmt je nach Familienstand 50 % bis 80 % deiner Krankheitskosten (z. B. 50 % für ledige Beamte, 70 % bei 2+ Kindern oder im Ruhestand). Die verbleibenden 20 % bis 50 % deckst du über eine beihilfekonforme private Krankenversicherung (PKV). Dadurch zahlst du nur einen Bruchteil des normalen PKV-Beitrags.",
        highlights: ["50% bis 80% zahlt der Staat", "Günstige Beihilfe-Restkostentarife", "Freie Arzt- & Chefarztwahl"]
    },
    {
        id: 'b3',
        kategorie: 'beamte',
        zielgruppe: ['beamte', 'alle'],
        frage: "Was passiert im Referendariat oder auf Probe bei einer Dienstunfähigkeit?",
        antwort: "In den ersten 5 Dienstjahren (als Beamter auf Widerruf oder auf Probe) hast du bei Dienstunfähigkeit in der Regel noch keinerlei staatliche Pensionsansprüche! Wirst du dienstunfähig entlassen, wirst du in der gesetzlichen Rente nachversichert und stehst ohne Einkommen da. Eine private DU-Absicherung ist ab dem 1. Tag im Referendariat existenziell.",
        highlights: ["Keine staatliche Rente in den ersten 5 Jahren", "Spezielle Anwärter-Vergünstigungen", "Lückenloser Schutz ab Tag 1"]
    },
    {
        id: 'b4',
        kategorie: 'beamte',
        zielgruppe: ['beamte', 'alle'],
        frage: "Was ist eine Anwartschaftsversicherung und warum sollte ich sie früh abschließen?",
        antwort: "Mit einer Anwartschaft frierst du deinen aktuellen Gesundheitszustand und dein Eintrittsalter ein. Wenn du z. B. als Polizist zunächst Heilfürsorge erhältst oder während des Studiums noch gesetzlich versichert bist, garantiert dir die Anwartschaft den späteren reibungslosen Wechsel in die PKV ohne erneute Gesundheitsprüfung.",
        highlights: ["Gesundheitszustand sichern", "Keine Risikozuschläge bei späterem Wechsel", "Ideal für Heilfürsorge-Empfänger"]
    },
    {
        id: 'b5',
        kategorie: 'beamte',
        zielgruppe: ['beamte', 'alle'],
        frage: "Kann ich als Beamter auch in der gesetzlichen Krankenversicherung (GKV) bleiben?",
        antwort: "In den meisten Bundesländern müsstest du in der GKV den vollen Beitrag (Arbeitnehmer- UND Arbeitgeberanteil ca. 18-19%) alleine zahlen, ohne dass die Beihilfe greift (Ausnahme: Pauschale Beihilfe). Eine beihilfekonforme PKV bietet Beamten in 90% der Fälle erstklassige Privatpatienten-Leistungen bei oft spürbar geringeren Monatsbeiträgen.",
        highlights: ["GKV oft doppelt so teuer für Beamte", "PKV sichert Chefarzt & Einbettzimmer"]
    },
    {
        id: 'b6',
        kategorie: 'beamte',
        zielgruppe: ['beamte', 'alle'],
        frage: "Warum brauchen Lehrer, Polizisten & Verwaltungsbeamte eine Diensthaftpflicht?",
        antwort: "Wenn im Dienst Eigentum des Dienstherrn beschädigt wird (z. B. Schul-Laptop, Dienstwagen) oder ein Schüler/Dritter verletzt wird, kann dich der Dienstherr bei grober Fahrlässigkeit finanziell in Regress nehmen. Die Diensthaftpflicht wehrt unberechtigte Ansprüche ab und schützt dein Privatvermögen.",
        highlights: ["Regress-Schutz beim Dienstherrn", "Schlüsselverlust-Abdeckung", "Passiver Rechtsschutz inkludiert"]
    },

    // ── PRIVATKUNDEN SPEZIFISCH ──
    {
        id: 'p1',
        kategorie: 'privat',
        zielgruppe: ['privat', 'alle'],
        frage: "Welche privaten Versicherungen brauche ich als Privatperson wirklich?",
        antwort: "Absolut unverzichtbar ist die Privathaftpflichtversicherung, da du per Gesetz für alle verursachten Schäden unbegrenzt mit deinem Vermögen haftest. Ebenfalls essenziell ist der Einkommensschutz (Berufsunfähigkeitsversicherung), um deinen Lebensstandard abzusichern. Sachwerte wie Hausrat oder Gebäude sicherst du ab, wenn ein Verlust dich finanziell hart treffen würde.",
        highlights: ["Privathaftpflicht = Pflicht", "Berufsunfähigkeit = Existenzschutz", "Kein Überversicherungs-Chaos"]
    },
    {
        id: 'p2',
        kategorie: 'wechsel',
        zielgruppe: ['privat', 'alle'],
        frage: "Wie läuft der Wechsel meiner bestehenden Versicherungen ab?",
        antwort: "Völlig stressfrei und lückenlos! Wir analysieren deine alten Verträge kostenfrei per Foto oder Video-Call. Wir decken gefährliche Leistungslücken auf und zeigen dir, wo du zu viel bezahlst. Den Kündigungsservice und den nahtlosen Übergang übernehmen wir zu 100% für dich.",
        highlights: ["100% kostenloser Kündigungsservice", "Keine Schutzlücke beim Wechsel", "Bessere Leistungen zum fairen Preis"]
    },
    {
        id: 'p3',
        kategorie: 'privat',
        zielgruppe: ['privat', 'alle'],
        frage: "Reicht eine normale Hausratversicherung bei Starkregen & Überschwemmung?",
        antwort: "Nein! Eine Standard-Hausratversicherung zahlt nur bei Leitungswasser (z. B. Rohrbruch). Schäden durch Starkregen, Rückstau oder Uferübertritt sind nur gedeckt, wenn der Baustein 'Erweiterte Elementarschäden' explizit eingeschlossen ist. Wir prüfen deine Police auf diese kritische Klausel.",
        highlights: ["Elementarschutz für Starkregen", "Rückstau & Überschwemmung gedeckt", "Neuwert-Ersatz für Inventar"]
    },
    {
        id: 'p4',
        kategorie: 'privat',
        zielgruppe: ['privat', 'alle'],
        frage: "Worauf sollte ich bei einer guten Kfz-Versicherung achten?",
        antwort: "Achte neben dem Preis besonders auf drei Klauseln: 1. Erweiterte Wildschadenabdeckung (Zusammenstoß mit Tieren aller Art, nicht nur Haarwild), 2. Marderbiß inkl. Folgeschäden, 3. Kaufpreis- / Neupreisschutz für mindestens 24 Monate. Wir vergleichen die Top-Tarife am Markt neutral.",
        highlights: ["Tiere aller Art gedeckt", "Marderschaden-Folgeschutz", "Kaufpreisschutz bis 24 Monate"]
    },
    {
        id: 'p5',
        kategorie: 'makler',
        zielgruppe: ['privat', 'beamte', 'alle'],
        frage: "Entstehen für mich zusätzliche Kosten durch eure Beratung?",
        antwort: "Nein, unsere gesamte Beratung, Vertragsanalyse und Betreuung sind für dich zu 100% kostenlos. Im Falle eines Vergleiches oder Abschlusses erhalten wir eine Courtage direkt vom jeweiligen Versicherer. Für dich gilt garantierte Beitragsgleichheit gegenüber einem Direktabschluss.",
        highlights: ["100% kostenlose Beratung", "Garantierte Beitragsgleichheit"]
    },
    {
        id: 'p6',
        kategorie: 'schaden',
        zielgruppe: ['privat', 'beamte', 'alle'],
        frage: "Was tue ich im Schadenfall und wie helft ihr mir?",
        antwort: "Du meldest deinen Schaden in wenigen Minuten 100% digital über unseren 24/7 Online-Schadensmelder oder direkt über die simplr App. Sven Kegler übernimmt die komplette Kommunikation und Regulierung mit der Gesellschaft – du musst dich mit keinem Callcenter herumärgern.",
        highlights: ["24/7 Online-Schadensmeldung", "Persönliche Regulierung durch Sven Kegler", "Keine Callcenter-Warteschleifen"],
        cta: { text: "Zum 24/7 Online-Schadensmelder", link: "/schaden-melden" }
    }
];

interface FAQProps {
    zielgruppe?: 'privat' | 'beamte' | 'alle';
    standardKategorie?: FAQKategorie;
}

export const FAQ: React.FC<FAQProps> = ({ zielgruppe = 'alle', standardKategorie }) => {
    const [offenesFAQ, setOffenesFAQ] = useState<string | null>(null);
    const [suchBegriff, setSuchBegriff] = useState<string>('');
    const [aktiveKategorie, setAktiveKategorie] = useState<FAQKategorie>(
        standardKategorie || (zielgruppe === 'beamte' ? 'beamte' : zielgruppe === 'privat' ? 'privat' : 'alle')
    );

    // Relevante FAQs filtern basierend auf Zielgruppe (Beamte, Privat oder Alle)
    const gefilterteFragen = useMemo(() => {
        return FAQ_DATEN.filter((item) => {
            // Zielgruppen-Filter
            const passtZielgruppe = zielgruppe === 'alle' || (item.zielgruppe && item.zielgruppe.includes(zielgruppe));
            
            // Kategorie-Filter
            const passtKategorie = aktiveKategorie === 'alle' || item.kategorie === aktiveKategorie;
            
            // Suchbegriff-Filter
            const begriff = suchBegriff.toLowerCase().trim();
            const passtSuche = !begriff || 
                item.frage.toLowerCase().includes(begriff) || 
                item.antwort.toLowerCase().includes(begriff) ||
                (item.highlights && item.highlights.some(h => h.toLowerCase().includes(begriff)));

            return passtZielgruppe && passtKategorie && passtSuche;
        });
    }, [zielgruppe, aktiveKategorie, suchBegriff]);

    // Passende Kategorien-Buttons je nach Zielgruppe anzeigen
    const verfügbareKategorien = useMemo(() => {
        const basis = [
            { id: 'alle' as FAQKategorie, label: 'Alle Fragen', icon: HelpCircle },
        ];

        if (zielgruppe === 'beamte') {
            basis.push(
                { id: 'beamte' as FAQKategorie, label: 'Beamte & Beihilfe', icon: GraduationCap },
                { id: 'makler' as FAQKategorie, label: 'Makler-Vorteil', icon: ShieldCheck },
                { id: 'schaden' as FAQKategorie, label: 'Schadenfall', icon: AlertTriangle },
                { id: 'app' as FAQKategorie, label: 'simplr App', icon: Smartphone }
            );
        } else if (zielgruppe === 'privat') {
            basis.push(
                { id: 'privat' as FAQKategorie, label: 'Private Absicherung', icon: Home },
                { id: 'makler' as FAQKategorie, label: 'Makler-Vorteil', icon: ShieldCheck },
                { id: 'wechsel' as FAQKategorie, label: 'Wechsel & Kündigung', icon: FileText },
                { id: 'schaden' as FAQKategorie, label: 'Schadenfall', icon: AlertTriangle }
            );
        } else {
            basis.push(
                { id: 'makler' as FAQKategorie, label: 'Makler vs. Online-Portal', icon: ShieldCheck },
                { id: 'beamte' as FAQKategorie, label: 'Beamte & Beihilfe', icon: GraduationCap },
                { id: 'privat' as FAQKategorie, label: 'Privatbereich', icon: UserCheck },
                { id: 'schaden' as FAQKategorie, label: 'Schadenfall', icon: AlertTriangle },
                { id: 'app' as FAQKategorie, label: 'simplr App', icon: Smartphone }
            );
        }

        return basis;
    }, [zielgruppe]);

    const toggleFAQ = (id: string) => {
        setOffenesFAQ(offenesFAQ === id ? null : id);
    };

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

    const headerTitel = zielgruppe === 'beamte' 
        ? 'Häufige Fragen für Beamte & Anwärter'
        : zielgruppe === 'privat'
        ? 'Häufige Fragen für Privatkunden'
        : 'Häufige Fragen (FAQs)';

    const headerUntertitel = zielgruppe === 'beamte'
        ? 'Alles zu Beihilfe, Dienstunfähigkeit, Anwärtertarifen und Krankenversicherung – verständlich erklärt.'
        : zielgruppe === 'privat'
        ? 'Alles zu Haftpflicht, Einkommensschutz, Wechsel und Schadensservice – auf den Punkt aufbereitet.'
        : 'Transparente Antworten auf alle Fragen rund um Versicherungen, Beihilfe, Kündigung und Betreuung.';

    // Strukturiertes FAQPage-Schema für Google Rich Snippets
    const faqSchemaData = useMemo(() => {
        const items = zielgruppe === 'alle' 
            ? FAQ_DATEN 
            : FAQ_DATEN.filter(item => !item.zielgruppe || item.zielgruppe.includes(zielgruppe));

        return {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": items.map(item => ({
                "@type": "Question",
                "name": item.frage,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": item.antwort
                }
            }))
        };
    }, [zielgruppe]);

    return (
        <section id="faq" className="py-24 md:py-32 bg-white relative border-b border-[#e2e8f0] scroll-mt-20">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchemaData) }}
            />
            {/* Deko-Elemente im Hintergrund */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#1e5adb]/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#4f46e5]/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* Header Sektion */}
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-[#1e5adb]/10 rounded-2xl mb-4 border border-[#1e5adb]/20 text-[#1e5adb]">
                        <HelpCircle className="w-7 h-7" />
                    </div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4 text-[#0a1930]">
                        {headerTitel}
                    </h2>
                    <p className="text-base sm:text-lg text-[#2d3748] font-medium leading-relaxed">
                        {headerUntertitel}
                    </p>
                </div>

                {/* Live-Suchfeld */}
                <div className="max-w-2xl mx-auto mb-8 relative">
                    <div className="relative flex items-center">
                        <Search className="w-5 h-5 text-gray-400 absolute left-4 pointer-events-none" />
                        <input
                            type="text"
                            value={suchBegriff}
                            onChange={(e) => setSuchBegriff(e.target.value)}
                            placeholder={zielgruppe === 'beamte' ? "Suche z. B. 'Beihilfe', 'DU', 'Anwärter', 'GKV'..." : "Suche z. B. 'Haftpflicht', 'Kündigung', 'Kosten'..."}
                            className="w-full bg-[#f8f9fc] border-2 border-gray-200 rounded-2xl pl-12 pr-12 py-4 text-base focus:border-[#1e5adb] focus:bg-white focus:ring-4 focus:ring-[#1e5adb]/10 focus:outline-none transition-all font-medium text-[#0a1930] placeholder:text-gray-400 shadow-sm"
                        />
                        {suchBegriff && (
                            <button
                                type="button"
                                onClick={() => setSuchBegriff('')}
                                className="absolute right-4 p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-200 transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Kategorie Tabs */}
                <div className="flex flex-wrap justify-center gap-2 mb-10">
                    {verfügbareKategorien.map((kat) => {
                        const Icon = kat.icon;
                        const istAktiv = aktiveKategorie === kat.id;
                        return (
                            <button
                                key={kat.id}
                                type="button"
                                onClick={() => setAktiveKategorie(kat.id)}
                                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                                    istAktiv
                                        ? 'bg-[#1e5adb] text-white shadow-md shadow-[#1e5adb]/20 scale-[1.02]'
                                        : 'bg-[#f8f9fc] text-[#2d3748] border border-gray-200 hover:bg-gray-100 hover:text-[#0a1930]'
                                }`}
                            >
                                <Icon className={`w-4 h-4 ${istAktiv ? 'text-white' : 'text-[#1e5adb]'}`} />
                                <span>{kat.label}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Treffer-Anzahl Status */}
                <div className="flex justify-between items-center text-xs text-[#2d3748] font-bold mb-4 px-2">
                    <span>Zeige {gefilterteFragen.length} Antworten</span>
                    {suchBegriff && (
                        <span className="text-[#1e5adb] font-bold">Suchfilter: "{suchBegriff}"</span>
                    )}
                </div>

                {/* FAQ Akkordeon Liste */}
                <div className="space-y-4">
                    <AnimatePresence mode="popLayout">
                        {gefilterteFragen.length > 0 ? (
                            gefilterteFragen.map((faq, index) => {
                                const istOffen = offenesFAQ === faq.id;
                                return (
                                    <ScrollReveal key={faq.id} direction="up" delay={Math.min(index * 0.04, 0.2)}>
                                        <div className={`bg-white border-2 rounded-2xl overflow-hidden transition-all duration-300 shadow-sm ${
                                            istOffen ? 'border-[#1e5adb] ring-4 ring-[#1e5adb]/5 shadow-md' : 'border-gray-200 hover:border-gray-300'
                                        }`}>
                                            <button
                                                type="button"
                                                onClick={() => toggleFAQ(faq.id)}
                                                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left font-bold text-[#0a1930] hover:text-[#1e5adb] transition-colors cursor-pointer group"
                                                aria-expanded={istOffen}
                                            >
                                                <span className="text-base sm:text-lg font-extrabold text-[#0a1930] group-hover:text-[#1e5adb] transition-colors leading-snug">
                                                    {faq.frage}
                                                </span>
                                                <motion.div
                                                    animate={{ rotate: istOffen ? 180 : 0 }}
                                                    transition={{ duration: 0.3 }}
                                                    className={`p-2 rounded-full flex-shrink-0 transition-colors ${
                                                        istOffen ? 'bg-[#1e5adb] text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-[#1e5adb]/10 group-hover:text-[#1e5adb]'
                                                    }`}
                                                >
                                                    <ChevronDown className="w-5 h-5" />
                                                </motion.div>
                                            </button>

                                            <AnimatePresence initial={false}>
                                                {istOffen && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                                                    >
                                                        <div className="px-6 pb-6 pt-2 border-t border-gray-100 bg-[#f8f9fc]/80 space-y-4">
                                                            <p className="text-sm sm:text-base text-[#2d3748] font-medium leading-relaxed">
                                                                {faq.antwort}
                                                            </p>

                                                            {/* Highlight Badges */}
                                                            {faq.highlights && (
                                                                <div className="flex flex-wrap gap-2 pt-2">
                                                                    {faq.highlights.map((h, i) => (
                                                                        <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#1e5adb]/10 text-[#1e5adb] text-xs font-extrabold border border-[#1e5adb]/20">
                                                                            <CheckCircle2 className="w-3.5 h-3.5 text-[#1e5adb]" />
                                                                            {h}
                                                                        </span>
                                                                    ))}
                                                                </div>
                                                            )}

                                                            {/* Optionaler Aktions-Button */}
                                                            {faq.cta && (
                                                                <div className="pt-2">
                                                                    <Link 
                                                                        to={faq.cta.link}
                                                                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1e5adb] hover:bg-[#1b50c7] text-white rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all"
                                                                    >
                                                                        <span>{faq.cta.text}</span>
                                                                        <ArrowRight className="w-3.5 h-3.5" />
                                                                    </Link>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    </ScrollReveal>
                                );
                            })
                        ) : (
                            /* Keinerlei Treffer Fallback */
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-center py-12 px-6 bg-[#f8f9fc] rounded-3xl border-2 border-dashed border-gray-200"
                            >
                                <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-3">
                                    <HelpCircle className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-extrabold text-[#0a1930] mb-1">
                                    Keine passende Antwort gefunden?
                                </h3>
                                <p className="text-sm text-[#2d3748] font-medium mb-6 max-w-md mx-auto">
                                    Kein Problem! Stelle deine Frage direkt an Sven Kegler. Wir antworten dir in der Regel innerhalb weniger Stunden.
                                </p>
                                <button
                                    type="button"
                                    onClick={scrollToKontakt}
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1e5adb] text-white font-bold text-sm shadow-md hover:bg-[#1b50c7] transition-all cursor-pointer"
                                >
                                    <MessageCircle className="w-4 h-4" />
                                    Frage direkt stellen
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Untere Hilfekarte */}
                <div className="mt-16 bg-gradient-to-r from-[#0a1930] to-[#1e5adb] rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                    <div>
                        <span className="text-xs uppercase font-extrabold tracking-widest text-blue-200 block mb-2">
                            Noch Fragen offen?
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-black">
                            Lass uns deine Fragen persönlich klären!
                        </h3>
                        <p className="text-sm text-gray-200 mt-1 max-w-xl font-normal">
                            Unverbindlich, transparent und ohne Verkaufsdruck. Wir nehmen uns gerne Zeit für dein Anliegen.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={scrollToKontakt}
                        className="px-8 py-4 rounded-2xl bg-white text-[#0a1930] hover:bg-gray-100 font-extrabold text-sm sm:text-base shadow-lg transition-all flex-shrink-0 cursor-pointer"
                    >
                        Erstgespräch buchen
                    </button>
                </div>

            </div>
        </section>
    );
};

export default FAQ;
