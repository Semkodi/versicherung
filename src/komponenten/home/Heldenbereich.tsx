import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Pause, Play, Star, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImg from '@/assets/bilder/013.webp';

import privatImg from '@/assets/bilder/haftpflicht_card.webp';
import beamteImg from '@/assets/bilder/011.webp';

import '@/styles/heldenbereich.css';

const slides = [
    {
        title: "Sven Kegler Versicherungsmakler",
        subtitle: "Nah und transparent für deine Sicherheit",
        description: "Seit fast 20 Jahren betreue ich Privatkunden und Beamte in partnerschaftlicher Zusammenarbeit. Als Versicherungsmakler bin ich an keine Versicherungsgesellschaft gebunden und vertrete ausschließlich deine Interessen.",
        checkmarks: [
            "Transparent & objektiv beraten",
            "Persönlicher Ansprechpartner",
            "Digital & unkompliziert"
        ],
        btnText: "Kostenfrei beraten lassen",
        btnLink: "/#kontakt",
        img: heroImg,
        bildKlasse: "heldenbereich__portrait--sven",
        vollflaechig: true
    },
    {
        title: "Privater Versicherungsschutz",
        subtitle: "simply switch – Deine Experten für optimale Vorsorge",
        description: "Wir helfen dir, die richtige Absicherung zu finden – verständlich, transparent und vollkommen digital. Finde heraus, wie einfach moderne Absicherung für dich ist.",
        checkmarks: [
            "Optimale Tarife mit Best-Leistungsgarantie",
            "Transparenter Marktvergleich"
        ],
        btnText: "Schutz prüfen",
        btnLink: "/privatkunden",
        img: privatImg,
        bildKlasse: "heldenbereich__portrait--privat",
        vollflaechig: true
    },
    {
        title: "Beihilfe & Beamtenversorgung",
        subtitle: "Sven Kegler – Spezialist für Beamte & Anwärter",
        description: "Für Beamte und Anwärter gelten besondere Absicherungsregeln. Ich navigiere dich sicher durch Beihilfe, Dienstunfähigkeit, Heilfürsorge und begleite dich kompetent ab dem Referendariat.",
        checkmarks: [
            "ÖD Sondertarife",
            "Private Krankenversicherung",
            "Dienstunfähigkeitsschutz",
            "Referendariat-Spezialtarife"
        ],
        btnText: "Beamten-Kompass ansehen",
        btnLink: "/beamte",
        img: beamteImg,
        bildKlasse: "heldenbereich__portrait--beamte",
        vollflaechig: true
    }
];

const Heldenbereich = () => {
    const [aktiverSlide, setAktiverSlide] = useState(0);
    const [richtung, setRichtung] = useState(0);
    const [pausiert, setPausiert] = useState(false);

    const wechsleSlide = (neuerIndex: number) => {
        setRichtung(neuerIndex > aktiverSlide ? 1 : -1);
        setAktiverSlide(neuerIndex);
    };

    // Preload der Bilder zur Vermeidung von Flimmern
    useEffect(() => {
        slides.forEach((slide) => {
            const img = new Image();
            img.src = slide.img;
        });
    }, []);

    // Autoplay-Interval: Wechselt alle 6 Sekunden zum nächsten Slide
    useEffect(() => {
        if (pausiert) return;
        const timer = setInterval(() => {
            setRichtung(1);
            setAktiverSlide((prev) => (prev + 1) % slides.length);
        }, 6000);
        return () => clearInterval(timer);
    }, [aktiverSlide, pausiert]);

    const uebergangSanft = { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] };

    const textVarianten = {
        initial: (richtung: number) => ({
            x: richtung > 0 ? -40 : 40,
            opacity: 0,
        }),
        active: {
            x: 0,
            opacity: 1,
            transition: { ...uebergangSanft, staggerChildren: 0.08 },
        },
        exit: (richtung: number) => ({
            x: richtung > 0 ? 40 : -40,
            opacity: 0,
            transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
        }),
    };

    const bildVarianten = {
        initial: (richtung: number) => ({
            x: richtung > 0 ? 60 : -60,
            opacity: 0,
            scale: 0.98,
        }),
        active: {
            x: 0,
            opacity: 1,
            scale: 1,
            transition: { ...uebergangSanft, delay: 0.05 },
        },
        exit: (richtung: number) => ({
            x: richtung > 0 ? -60 : 60,
            opacity: 0,
            scale: 0.98,
            transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
        }),
    };

    const kindVariante = {
        initial: { y: 12, opacity: 0 },
        active: { y: 0, opacity: 1, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
        exit: { y: -8, opacity: 0, transition: { duration: 0.3 } },
    };


    const aktuellerSlideInhalt = slides[aktiverSlide];

    return (
        <section className={`relative pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20 bg-gradient-to-br from-[#f8f9fc] to-[#eef2f9] overflow-hidden min-h-0 sm:min-h-[620px] lg:min-h-[720px] 2xl:min-h-[800px] flex items-center ${aktuellerSlideInhalt.vollflaechig ? 'heldenbereich--portrait-aktiv' : ''}`}>
            <AnimatePresence mode="wait" custom={richtung}>
                {aktuellerSlideInhalt.vollflaechig ? (
                    <motion.div
                        key={`vollbild-${aktiverSlide}`}
                        custom={richtung}
                        variants={bildVarianten}
                        initial="initial"
                        animate="active"
                        exit="exit"
                        className="absolute inset-0 z-0 overflow-hidden hidden lg:block"
                    >
                        <img
                            src={aktuellerSlideInhalt.img}
                            alt={aktuellerSlideInhalt.title}
                            className={`heldenbereich__portrait ${aktuellerSlideInhalt.bildKlasse}`}
                            fetchPriority="high"
                        />
                        <div className="heldenbereich__verlauf absolute inset-0 z-10 pointer-events-none hidden lg:block" />
                    </motion.div>
                ) : null}
            </AnimatePresence>

            <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10 w-full">

                {/* Split-Slide-Layout */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-16 items-center min-h-[500px] sm:min-h-[560px] lg:min-h-[640px]">

                    {/* LINKE SEITE: Text schiebt von links herein */}
                    <div className="col-span-1 md:col-span-7 lg:col-span-6 min-h-0 sm:min-h-[500px] lg:min-h-[640px] flex flex-col justify-center">
                        <AnimatePresence mode="wait" custom={richtung}>
                            <motion.div
                                key={`text-${aktiverSlide}`}
                                custom={richtung}
                                variants={textVarianten}
                                initial="initial"
                                animate="active"
                                exit="exit"
                                className="heldenbereich__inhalt max-w-2xl"
                            >
                            {/* Google-Bewertungs-Trust-Badge */}
                            <motion.div variants={kindVariante} className="mb-4 sm:mb-5">
                                <a 
                                    href="#bewertungen"
                                    className="inline-flex items-center gap-2.5 px-4 py-2 bg-white/90 backdrop-blur-md border border-gray-200/80 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-md hover:border-marke-primaer/30 transition-all group"
                                >
                                    <div className="flex items-center gap-0.5 text-amber-400">
                                        {[...Array(5)].map((_, i) => (
                                             <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                                        ))}
                                    </div>
                                    <span className="text-xs font-black text-[#020A39]">5,0</span>
                                    <span className="text-xs text-[#4b5a8a] font-medium border-l border-gray-200 pl-2">
                                        Google Rezensionen (70+)
                                    </span>
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                </a>
                            </motion.div>

                            {/* Headline */}
                            <motion.h1
                                variants={kindVariante}
                                className="heldenbereich__titel text-3xl sm:text-4xl md:text-5xl lg:text-[4rem] font-extrabold text-[#020A39] leading-[1.18] mb-4 sm:mb-6 tracking-tight"
                            >
                                {aktuellerSlideInhalt.title}<br />
                                <span className="bg-gradient-to-r from-marke-primaer to-[#4f46e5] bg-clip-text text-transparent">
                                    {aktuellerSlideInhalt.subtitle}
                                </span>
                            </motion.h1>

                            {/* Beschreibung */}
                            <motion.p
                                variants={kindVariante}
                                className="heldenbereich__beschreibung text-base sm:text-lg md:text-xl text-[#4b5a8a] mb-6 sm:mb-8 max-w-xl font-normal leading-relaxed"
                            >
                                {aktuellerSlideInhalt.description}
                            </motion.p>

                            {/* ─── MOBILE VISUAL CARD (nur auf kleinen Screens bis md sichtbar) ─── */}
                            {aktuellerSlideInhalt.vollflaechig ? (
                                <motion.div variants={kindVariante} className="md:hidden my-6 relative rounded-2xl overflow-hidden shadow-lg border border-slate-200/80">
                                    <img
                                        src={aktuellerSlideInhalt.img}
                                        alt={aktuellerSlideInhalt.title}
                                        className={`w-full h-56 sm:h-64 object-cover ${aktuellerSlideInhalt.bildKlasse === 'heldenbereich__portrait--privat' ? 'object-center' : 'object-[center_12%]'}`}
                                        loading="eager"
                                    />
                                </motion.div>
                            ) : null}

                            {/* Checkmarks */}
                            <motion.ul variants={kindVariante} className="heldenbereich__checkliste space-y-3 mb-8">
                                {aktuellerSlideInhalt.checkmarks.map((item, idx) => (
                                    <li key={idx} className="flex items-center gap-3 text-[#020A39] font-semibold">
                                        <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-marke-primaer flex items-center justify-center flex-shrink-0 shadow-sm">
                                            <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white stroke-[3]" />
                                        </div>
                                        <span className="text-sm sm:text-base md:text-lg">{item}</span>
                                    </li>
                                ))}
                            </motion.ul>

                            {/* Buttons */}
                            <motion.div variants={kindVariante} className="flex flex-col sm:flex-row gap-3.5 mb-4">
                                {aktuellerSlideInhalt.btnLink.startsWith('/#') ? (
                                    <a
                                        href={aktuellerSlideInhalt.btnLink.substring(1)}
                                        className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-marke-primaer text-white font-bold text-sm sm:text-base rounded-xl hover:bg-marke-primaer-hover transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
                                    >
                                        {aktuellerSlideInhalt.btnText}
                                        <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
                                    </a>
                                ) : (
                                    <Link
                                        to={aktuellerSlideInhalt.btnLink}
                                        className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-marke-primaer text-white font-bold text-sm sm:text-base rounded-xl hover:bg-marke-primaer-hover transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
                                    >
                                        {aktuellerSlideInhalt.btnText}
                                        <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
                                    </Link>
                                )}
                                <Link
                                    to="/termin-vereinbaren"
                                    className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 bg-white/90 hover:bg-white text-marke-sekundaer border border-slate-200/80 font-bold text-sm sm:text-base rounded-xl hover:border-marke-primaer/40 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
                                >
                                    <Calendar className="w-4 sm:w-5 h-4 sm:h-5 text-marke-primaer" />
                                    <span>Termin buchen</span>
                                </Link>
                            </motion.div>

                            
                        </motion.div>
                    </AnimatePresence>
                    </div>

                    {/* TABLET VISUAL CARD (auf md bis lg als rechte Spalte sichtbar) */}
                    <div className="hidden md:block lg:hidden md:col-span-5">
                        <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200/90 aspect-[4/3]">
                            <img
                                src={aktuellerSlideInhalt.img}
                                alt={aktuellerSlideInhalt.title}
                                className={`w-full h-full object-cover ${aktuellerSlideInhalt.bildKlasse === 'heldenbereich__portrait--privat' ? 'object-center' : 'object-[center_12%]'}`}
                                loading="eager"
                            />
                        </div>
                    </div>

                    {/* RECHTE SEITE: Bild schiebt von rechts herein */}
                    <AnimatePresence mode="wait" custom={richtung}>
                        {!aktuellerSlideInhalt.vollflaechig ? (
                            <motion.div
                                key={`bild-${aktiverSlide}`}
                                custom={richtung}
                                variants={bildVarianten}
                                initial="initial"
                                animate="active"
                                exit="exit"
                                className="relative hidden lg:flex items-center justify-end h-full min-h-[420px]"
                            >
                                <div className="relative z-10 w-full flex justify-end">
                                        <img
                                        src={aktuellerSlideInhalt.img}
                                        alt={aktuellerSlideInhalt.title}
                                        className="w-full h-[400px] object-cover rounded-[2rem] [mask-image:linear-gradient(to_right,transparent_0%,black_25%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_25%)] shadow-md"
                                        loading="lazy"
                                    />
                                </div>
                            </motion.div>
                        ) : (
                            <div key={`bildplatzhalter-${aktiverSlide}`} className="hidden lg:block min-h-[420px]" aria-hidden="true" />
                        )}
                    </AnimatePresence>
                </div>

                {/* Slider-Dots + Pause-Button */}
                <div className="flex justify-center items-center gap-1 mt-8 relative z-20">
                    {slides.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => wechsleSlide(idx)}
                            className="flex items-center justify-center p-[5px]"
                            aria-label={`Gehe zu Slide ${idx + 1}`}
                            aria-current={aktiverSlide === idx}
                        >
                            <span
                                className={`h-3.5 rounded-full transition-all duration-300 ${
                                    aktiverSlide === idx
                                        ? 'bg-marke-primaer w-10 shadow-[0_2px_8px_rgba(17,63,156,0.4)]'
                                        : 'bg-gray-300 hover:bg-gray-400 w-3.5'
                                }`}
                            />
                        </button>
                    ))}
                    <button
                        onClick={() => setPausiert(prev => !prev)}
                        className="w-7 h-7 rounded-full bg-white/30 backdrop-blur-sm border border-white/40 flex items-center justify-center hover:bg-white/50 transition-all duration-200 ml-1"
                        aria-label={pausiert ? 'Autoplay fortsetzen' : 'Autoplay pausieren'}
                    >
                        {pausiert
                            ? <Play className="w-3 h-3 text-[#020A39] fill-[#020A39]" />
                            : <Pause className="w-3 h-3 text-[#020A39] fill-[#020A39]" />
                        }
                    </button>
                </div>

            </div>
        </section>
    );
};

export default Heldenbereich;
