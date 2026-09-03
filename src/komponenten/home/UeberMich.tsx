import { Heart, ShieldCheck } from 'lucide-react';

import profilBild from '@/assets/bilder/012.webp';
import { ScrollReveal } from '@/komponenten/layout';

// Badges fuer Google und Apple
import appStoreBadge   from '@/assets/icons/app-store-badge.svg';
import googlePlayBadge from '@/assets/icons/google-play-badge.svg';
import simplrLogo      from '@/assets/bilder/simplr_logo.webp';

const UeberMich = () => {
    return (
        <section id="ueber-mich" className="py-24 bg-[#f8f9fc] relative overflow-hidden border-b border-[#e2e8f0] scroll-mt-20 min-h-[800px] flex items-center">
            
            {/* GROSSES HINTERGRUNDBILD AUF DER RECHTEN SEITE MIT NAHTLOSEM FARBVERLAUF */}
            <div className="absolute top-0 right-0 w-full lg:w-[55%] h-full z-0 overflow-hidden pointer-events-none">
                <img
                    src={profilBild}
                    alt="Sven Kegler – Gründer von simply switch & freier Versicherungsmakler"
                    className="w-full h-full object-cover object-[center_-5%]"
                    loading="lazy"
                />
                {/* Dezenter, klarer Verlauf von links für beste Bildschärfe */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#f8f9fc] via-[#f8f9fc]/40 to-transparent" />

            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 w-full">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* LINKE SEITE: TEXTDIREKT IM VERLAUF UNMITTELBAR AUF DEM BILD */}
                    <div className="max-w-xl">
                        <ScrollReveal direction="right">
                            <span className="text-[#1e5adb] font-extrabold text-xs sm:text-sm uppercase tracking-widest block mb-3">
                                Wer steht hinter simply switch?
                            </span>

                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 text-[#0a1930] leading-tight">
                                Über mich – Dein Partner für eine{' '}
                                <span className="text-[#1e5adb]">sichere Zukunft</span>
                            </h2>

                            <div className="space-y-5 text-[#2d3748] text-base sm:text-lg leading-relaxed mb-8 font-medium">
                                <p>
                                    <strong className="text-[#0a1930] font-black">Hi! Ich bin Sven Kegler</strong> – freier Versicherungsmakler, Inhaber von simply switch und dein persönlicher Ansprechpartner. Seit fast 20 Jahren betreue ich Kunden ehrlich, unabhängig und ohne Verkaufsdruck.
                                </p>
                                <p>
                                    Mein Spezialgebiet ist die transparente Aufklärung – besonders für Beamte, Referendare und Privatkunden. Keine vertrackten Klauseln, sondern glasklare Empfehlungen auf Augenhöhe.
                                </p>
                            </div>

                            {/* Zitat-Box im edlen Design */}
                            <div className="relative bg-white/90 backdrop-blur-md border-l-4 border-[#1e5adb] p-6 rounded-r-2xl mb-8 border border-gray-200/80 shadow-sm">
                                <p className="text-[#0a1930] font-bold italic text-sm sm:text-base leading-relaxed">
                                    "Meine Mission: Absicherung verständlich, digital und absolut ehrlich zu gestalten. Wir bauen gemeinsam ein Schutzschild auf, das perfekt zu deinem Leben passt."
                                </p>
                            </div>

                            {/* Eigenschaften in Kacheln */}
                            <div className="grid sm:grid-cols-2 gap-4 mb-8">
                                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-[#e2e8f0] shadow-sm">
                                    <div className="flex-shrink-0 p-2.5 bg-[#e8effd] rounded-xl border border-[#d1e0f9]">
                                        <Heart className="w-5 h-5 text-[#1e5adb]" />
                                    </div>
                                    <div>
                                        <h4 className="font-black text-[#0a1930] text-sm mb-1">Ehrlich & Fair</h4>
                                        <p className="text-[#2d3748] text-xs font-medium">100% kostenlose und ehrliche Beratung.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-[#e2e8f0] shadow-sm">
                                    <div className="flex-shrink-0 p-2.5 bg-[#e8effd] rounded-xl border border-[#d1e0f9]">
                                        <ShieldCheck className="w-5 h-5 text-[#1e5adb]" />
                                    </div>
                                    <div>
                                        <h4 className="font-black text-[#0a1930] text-sm mb-1">100% Transparent</h4>
                                        <p className="text-[#2d3748] text-xs font-medium">Unabhängig und nur deinen Interessen verpflichtet.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Digitaler Kundenservice - simplr */}
                            <div className="p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-[#e2e8f0] shadow-sm">
                                <div className="flex items-center gap-4 mb-3">
                                    <img 
                                        src={simplrLogo} 
                                        alt="simplr App Icon" 
                                        className="w-12 h-12 rounded-2xl shadow-md object-contain flex-shrink-0" 
                                    />
                                    <div>
                                        <h3 className="font-black text-[#0a1930] text-base">
                                            Deine digitale Vertragsmappe: simplr
                                        </h3>
                                        <p className="text-xs text-[#718096]">
                                            Kostenlose App für iOS & Android
                                        </p>
                                    </div>
                                </div>
                                <p className="text-xs text-[#2d3748] mb-4 font-medium leading-relaxed">
                                    Verwalte alle deine Verträge papierlos, vergleiche Tarife in Echtzeit und melde Schäden mit nur einem Klick – direkt im Web oder als App auf deinem Smartphone.
                                </p>
                                <div className="flex flex-col sm:flex-row items-center gap-4">
                                    <a
                                        href="https://login.simplr.de/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-3.5 bg-marke-primaer text-white text-xs font-bold rounded-xl hover:bg-marke-primaer-hover transition-all shadow-md cursor-pointer"
                                    >
                                        <img src={simplrLogo} alt="simplr" className="w-5 h-5 rounded-md object-contain" />
                                        <span>simplr Web-Login</span>
                                    </a>
                                    <div className="flex items-center gap-3">
                                        <a
                                            href="https://apps.apple.com/at/app/simplr/id1048913800"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="hover:scale-103 transition-transform cursor-pointer"
                                        >
                                            <img src={appStoreBadge} alt="Download im App Store" className="h-9 w-auto" loading="lazy" />
                                        </a>
                                        <a
                                            href="https://play.google.com/store/apps/details?id=com.markveys.dionera.simplr&hl=de"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="hover:scale-103 transition-transform cursor-pointer"
                                        >
                                            <img src={googlePlayBadge} alt="Download bei Google Play" className="h-9 w-auto" loading="lazy" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>

                    {/* RECHTE SEITE BLEIBT REIN FÜR DAS BILD DURCH DEN NAHTLOSEN VERLAUF FREI */}
                    <div className="hidden lg:block min-h-[500px]" aria-hidden="true" />

                </div>
            </div>
        </section>
    );
};

export default UeberMich;
