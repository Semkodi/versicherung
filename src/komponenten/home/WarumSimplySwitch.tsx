import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import warumImg from '@/assets/bilder/012.webp';

const WarumSimplySwitch = () => {
    const vorteile = [
        {
            titel: "Transparenter Versicherungsmakler",
            text: "Wir sind an keine einzelne Versicherungsgesellschaft gebunden. Unsere Beratung ist neutral, objektiv und orientiert sich zu 100% an deinen Interessen."
        },
        {
            titel: "Zertifizierte & ganzheitliche Beratung",
            text: "Mit fundierter Fachausbildung und Spezialisierung schließen wir Versorgungslücken, vermeiden Überversicherungen und senken durch eine bedarfsgerechte Absicherung unnötige Versicherungsbeiträge."
        },
        {
            titel: "Digitaler Service & Verträge",
            text: "Über die simplr App verwaltest du deine Verträge, Dokumente und Schäden papierlos und bequem von überall aus."
        },
        {
            titel: "Individuell & vertrauensvoll",
            text: "Kein Verkaufsdruck, keine Vertriebsziele. Die Beratung erfolgt verständlich, transparent und auf Augenhöhe."
        },
        {
            titel: "Schnelle Schadensbearbeitung",
            text: "Im Notfall stehen wir dir persönlich zur Seite und kümmern uns um eine reibungslose und schnelle Schadenregulierung."
        }
    ];

    return (
        <section id="warum-wir" className="py-24 bg-[#f8f9fc] relative overflow-hidden min-h-[850px] flex items-center border-b border-[#e2e8f0]">
            
            {/* GROSSES HINTERGRUNDBILD AUF DER RECHTEN SEITE MIT NAHTLOSEM FARBVERLAUF */}
            <div className="absolute top-0 right-0 w-full lg:w-[55%] h-full z-0 overflow-hidden pointer-events-none">
                <img
                    src={warumImg}
                    alt="Sven Kegler - Beratung auf Augenhöhe"
                    className="w-full h-full object-cover object-[center_-5%]"
                    loading="lazy"
                />
                {/* Dezenter, klarer Verlauf von links für beste Bildschärfe */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#f8f9fc] via-[#f8f9fc]/40 to-transparent" />

            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-12 items-center">
                    
                    {/* Linke Seite: Text & Liste direkt auf dem Bildverlauf */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="max-w-xl"
                    >
                        <div className="inline-flex items-center gap-2 bg-[#1e5adb]/10 text-[#1e5adb] px-4 py-1.5 rounded-full mb-6 font-extrabold text-xs uppercase tracking-wide border border-[#1e5adb]/20 backdrop-blur-md">
                            Deine Sicherheit
                        </div>
                        
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 text-[#0a1930] leading-tight">
                            Warum Sven Kegler und simply switch?
                        </h2>

                        <div className="space-y-4 text-[#2d3748] text-base sm:text-lg leading-relaxed mb-8 font-medium">
                            <p>
                                Seit fast <strong className="text-[#0a1930] font-black">20 Jahren</strong> beraten wir Beamte, Beamtenanwärter und Privatkunden kompetent und transparent in allen Versicherungs- und Vorsorgefragen.
                            </p>
                            <p>
                                Unser Leitbild <strong className="text-[#1e5adb] font-extrabold">„Ehrlich, einfach, transparent und digital"</strong> drückt unser Verständnis einer partnerschaftlichen Zusammenarbeit aus. Wir begleiten dich in allen Lebensphasen.
                            </p>
                        </div>

                        {/* Vorteils-Liste im Apple-Style */}
                        <ul className="space-y-5 mb-10">
                            {vorteile.map((item, idx) => (
                                <motion.li
                                    key={idx}
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                                    className="flex items-start gap-4 group p-3 rounded-2xl bg-white/70 backdrop-blur-sm border border-gray-200/60 shadow-sm"
                                >
                                    <div className="w-6 h-6 rounded-full bg-[#1e5adb]/10 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm group-hover:bg-[#1e5adb] transition-colors duration-300">
                                        <Check className="w-3.5 h-3.5 text-[#1e5adb] group-hover:text-white stroke-[3] transition-colors duration-300" />
                                    </div>
                                    <div>
                                        <h3 className="font-black text-[#0a1930] text-base mb-0.5 group-hover:text-[#1e5adb] transition-colors duration-300">
                                            {item.titel}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-[#2d3748] leading-relaxed font-medium">
                                            {item.text}
                                        </p>
                                    </div>
                                </motion.li>
                            ))}
                        </ul>

                        <a
                            href="/#kontakt"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-marke-primaer text-white font-extrabold rounded-xl hover:bg-marke-primaer-hover transition-all shadow-xl hover:-translate-y-1 cursor-pointer text-sm sm:text-base"
                        >
                            Erstgespräch vereinbaren
                            <ArrowRight className="w-5 h-5" />
                        </a>
                    </motion.div>
                    
                    {/* Rechte Seite bleibt frei für das Hintergrund-Bild im Verlauf */}
                    <div className="hidden lg:block min-h-[500px]" aria-hidden="true" />

                </div>
            </div>
        </section>
    );
};

export default WarumSimplySwitch;
