import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, Calendar, PhoneCall, AlertTriangle, Upload } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const StickyBottomBanner = () => {
    const location = useLocation();
    const [sichtbar, setSichtbar] = useState(false);
    const [geschlossen, setGeschlossen] = useState(false);
    const [istGeoeffnet, setIstGeoeffnet] = useState(false);

    // Auf Formular-Seiten nicht anzeigen
    const formSeiten = ['/termin-vereinbaren', '/schaden-melden', '/rueckruf-anfordern', '/aenderungen-mitteilen'];
    const istFormularSeite = formSeiten.includes(location.pathname);

    useEffect(() => {
        const behandleScrollen = () => {
            if (geschlossen || istFormularSeite) return;
            const naheAmEnde = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 350;
            setSichtbar(window.scrollY > 200 && !naheAmEnde);
        };
        window.addEventListener('scroll', behandleScrollen);
        return () => window.removeEventListener('scroll', behandleScrollen);
    }, [geschlossen, istFormularSeite]);

    if (istFormularSeite || !sichtbar || geschlossen) return null;

    const overlayItems = [
        {
            title: "Termin vereinbaren",
            link: "/termin-vereinbaren",
            linkText: "zum Terminformular",
            icon: Calendar
        },
        {
            title: "Rückruf anfordern",
            link: "/rueckruf-anfordern",
            linkText: "zum Rückrufformular",
            icon: PhoneCall
        },
        {
            title: "Schaden melden online",
            link: "/schaden-melden",
            linkText: "Schaden melden",
            icon: AlertTriangle
        },
        {
            title: "Änderungen mitteilen",
            link: "/aenderungen-mitteilen",
            linkText: "Änderungen mitteilen",
            icon: Upload
        }
    ];

    return (
        <AnimatePresence mode="wait">
            {!istGeoeffnet ? (
                // ─── ZUSTAND 1: SCHMALES BLAUES BANNER ────────────────────────
                <motion.div
                    key="schmales-banner"
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                    className="fixed bottom-[56px] lg:bottom-0 left-0 right-0 z-40 bg-gradient-to-r from-[#0253ee] to-[#1e5adb] text-white py-3 sm:py-5 px-4 sm:px-6 md:px-12 border-t border-[#0042c7] shadow-[0_-8px_30px_rgba(2,83,238,0.25)] cursor-pointer select-none"
                    onClick={() => setIstGeoeffnet(true)}
                >
                    {/* Schwebendes X oberhalb des Banners mit blauer Umrandung */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setGeschlossen(true);
                        }}
                        className="absolute -top-[18px] sm:-top-[22px] right-3 sm:right-6 md:right-12 z-50 w-[38px] sm:w-[44px] h-[38px] sm:h-[44px] rounded-full bg-white border-2 border-[#0253ee] text-[#0253ee] hover:bg-[#e8effd] hover:text-[#020a39] flex items-center justify-center shadow-md hover:shadow-lg transition-all cursor-pointer"
                        aria-label="Banner schließen"
                    >
                        <X className="w-4 sm:w-5 h-4 sm:h-5 stroke-[2.5]" />
                    </button>

                    <div className="max-w-[1650px] mx-auto flex items-center justify-center pr-12 sm:pr-16 lg:pr-0">
                        <span className="text-xs sm:text-sm md:text-base font-bold tracking-wide hover:underline text-center leading-snug">
                            <span className="text-amber-300 font-black mr-1.5">⚡ Online-Formulare:</span> Schaden melden, Termin vereinbaren, Rückruf anfordern oder Änderungen mitteilen?
                        </span>
                    </div>
                </motion.div>
            ) : (
                // ─── ZUSTAND 2: GEÖFFNETER DRAWER / OVERLAY ──────────────────
                <motion.div
                    key="geoeffneter-drawer"
                    initial={{ y: 250, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 250, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                    className="fixed bottom-[56px] lg:bottom-0 left-0 right-0 z-40 bg-[#f8f9fc] text-[#020A39] border-t-4 border-[#0253ee] shadow-[0_-15px_40px_rgba(0,0,0,0.2)] pb-6 pt-7 px-4 sm:px-6 md:px-12 max-h-[80vh] overflow-y-auto"
                >
                    {/* Schließen Button (Blaues Quadrat mit weißem X) */}
                    <button
                        onClick={() => setIstGeoeffnet(false)}
                        className="absolute -top-1 right-0 bg-[#0253ee] hover:bg-[#020a39] text-white p-3 transition-colors cursor-pointer flex items-center justify-center w-11 sm:w-12 h-11 sm:h-12 shadow-md rounded-bl-xl"
                        aria-label="Menü schließen"
                    >
                        <X className="w-5 sm:w-6 h-5 sm:h-6 stroke-[2.5]" />
                    </button>

                    <div className="max-w-[1450px] mx-auto mt-1">
                        <p className="text-xs sm:text-sm font-extrabold text-[#1e5adb] uppercase tracking-wider text-center mb-4">
                            Wähle deinen gewünschten Online-Service
                        </p>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
                            {overlayItems.map((item, index) => {
                                const Icon = item.icon;
                                return (
                                    <Link 
                                        key={index} 
                                        to={item.link}
                                        onClick={() => setIstGeoeffnet(false)}
                                        className="flex flex-col items-center text-center p-3.5 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md hover:border-[#1e5adb]/40 transition-all group cursor-pointer"
                                    >
                                        <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-blue-50 text-[#0253ee] flex items-center justify-center mb-2.5 group-hover:bg-[#0253ee] group-hover:text-white transition-colors duration-200 shadow-xs">
                                            <Icon className="w-5 sm:w-6 h-5 sm:h-6 stroke-[1.8]" />
                                        </div>
                                        <h4 className="font-extrabold text-xs sm:text-sm text-[#020A39] mb-1 group-hover:text-[#0253ee] transition-colors leading-tight">
                                            {item.title}
                                        </h4>
                                        <span className="text-[11px] sm:text-xs font-semibold text-[#0253ee] group-hover:underline">
                                            {item.linkText}
                                        </span>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default StickyBottomBanner;
