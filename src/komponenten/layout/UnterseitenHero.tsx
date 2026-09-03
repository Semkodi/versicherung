import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

type HeroLink = {
    text: string;
    href: string;
};

type UnterseitenHeroProps = {
    label: string;
    titel: string;
    hervorhebung: string;
    beschreibung: string;
    punkte: string[];
    bild: string;
    bildAlt: string;
    bildKlasse?: string;
    primaer: HeroLink;
    sekundaer?: HeroLink;
    akzent?: 'blau' | 'rot';
    children?: React.ReactNode;
};

const UnterseitenHero = ({
    label,
    titel,
    hervorhebung,
    beschreibung,
    punkte,
    bild,
    bildAlt,
    bildKlasse = '',
    primaer,
    sekundaer,
    akzent = 'blau',
    children,
}: UnterseitenHeroProps) => {
    const istRot = akzent === 'rot';

    return (
        <section className={`unterseiten-hero unterseiten-hero--vollbild ${istRot ? 'unterseiten-hero--rot' : ''} pt-24 pb-12 sm:pt-28 sm:pb-16 lg:py-20 relative overflow-hidden bg-gradient-to-b from-[#f8f9fc] via-white to-[#f8f9fc]`}>
            {/* Desktop / Ultrawide Hintergrundbild (ab lg) */}
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="absolute inset-0 z-0 overflow-hidden hidden lg:block"
            >
                <img
                    src={bild}
                    alt={bildAlt}
                    className={`unterseiten-hero__hintergrundbild ${bildKlasse}`}
                    fetchPriority="high"
                />
            </motion.div>

            <div className="unterseiten-hero__verlauf hidden lg:block" aria-hidden="true" />

            <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10 w-full">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-16 items-center min-h-[500px] sm:min-h-[560px] lg:min-h-[640px]">
                    
                    {/* Text- & Aktionsbereich */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="col-span-1 md:col-span-7 lg:col-span-6 max-w-2xl flex flex-col justify-center"
                    >
                        <span className="unterseiten-hero__label">
                            {label}
                        </span>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.8rem] font-extrabold text-text-haupt leading-[1.18] mb-4 sm:mb-6 tracking-tight">
                            {titel}<br />
                            <span className={istRot
                                ? 'bg-gradient-to-r from-red-500 to-rose-600 bg-clip-text text-transparent'
                                : 'bg-gradient-to-r from-marke-primaer to-[#4f46e5] bg-clip-text text-transparent'
                            }>
                                {hervorhebung}
                            </span>
                        </h1>

                        <p className="text-base sm:text-lg md:text-xl text-text-neben mb-6 sm:mb-8 max-w-xl font-normal leading-relaxed">
                            {beschreibung}
                        </p>

                        {/* Mobile Visual Card (nur auf kleinen Screens bis md sichtbar) */}
                        <div className="md:hidden my-6 relative rounded-2xl overflow-hidden shadow-lg border border-slate-200/80">
                            <img
                                src={bild}
                                alt={bildAlt}
                                className={`w-full h-56 sm:h-64 object-cover ${bildKlasse.includes('kontakt') || bildKlasse.includes('beamte') || bildKlasse.includes('ueber-uns') ? 'object-[center_12%]' : 'object-center'}`}
                                loading="eager"
                            />
                        </div>

                        <ul className="space-y-3 mb-8">
                            {punkte.map((punkt) => (
                                <li key={punkt} className="flex items-center gap-3 text-text-haupt font-semibold">
                                    <span className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${istRot ? 'bg-red-500' : 'bg-marke-primaer'}`}>
                                        <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white stroke-[3]" />
                                    </span>
                                    <span className="text-sm sm:text-base md:text-lg">{punkt}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="flex flex-col sm:flex-row gap-3.5 mb-4">
                            <a
                                href={primaer.href}
                                className={`inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 text-white font-bold text-sm sm:text-base rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer ${istRot ? 'bg-red-500 hover:bg-red-600' : 'bg-marke-primaer hover:bg-marke-primaer-hover'}`}
                            >
                                {primaer.text}
                                <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
                            </a>

                            {sekundaer ? (
                                <a
                                    href={sekundaer.href}
                                    className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-white text-text-haupt font-bold text-sm sm:text-base rounded-xl border border-slate-200 hover:bg-hintergrund-hell transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
                                >
                                    {sekundaer.text}
                                    <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
                                </a>
                            ) : null}
                        </div>

                        {children && (
                            <div className="mt-2">
                                {children}
                            </div>
                        )}
                    </motion.div>

                    {/* Tablet Visual Card (auf md bis lg als rechte Spalte sichtbar) */}
                    <div className="hidden md:block lg:hidden md:col-span-5">
                        <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200/90 aspect-[4/3]">
                            <img
                                src={bild}
                                alt={bildAlt}
                                className={`w-full h-full object-cover ${bildKlasse.includes('kontakt') || bildKlasse.includes('beamte') || bildKlasse.includes('ueber-uns') ? 'object-[center_12%]' : 'object-center'}`}
                                loading="eager"
                            />
                        </div>
                    </div>

                    {/* Platzhalter für Desktop Hintergrund (ab lg) */}
                    <div className="hidden lg:block lg:col-span-6 min-h-[460px]" aria-hidden="true" />
                </div>
            </div>
        </section>
    );
};

export default UnterseitenHero;
