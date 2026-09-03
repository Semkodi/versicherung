import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, User, ChevronDown, ShieldAlert, Home, ShieldCheck, GraduationCap, Mail, FileCheck, LogIn, MessageSquare, Calendar, Accessibility, Smartphone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logo from '@/assets/bilder/logo_simply.png';

// Typen für Navigationslinks
interface NavSubItem { name: string; pfad: string; }
interface NavLink { name: string; pfad: string; icon: React.ReactNode; sub?: NavSubItem[]; }

// Moderne Dropdown-Komponente mit Framer Motion für den Desktop-Header
const DropdownMenu = ({ link, aktiv }: { link: NavLink; aktiv: boolean }) => {
    const [offen, setOffen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOffen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    return (
        <div
            ref={ref}
            className="relative py-1"
            onMouseEnter={() => setOffen(true)}
            onMouseLeave={() => setOffen(false)}
        >
            {/* Trigger-Link */}
            <Link
                to={link.pfad}
                className={`relative text-[15px] font-bold transition-colors flex items-center gap-1.5 pb-1 ${
                    aktiv ? 'text-[#1e5adb]' : 'text-text-haupt hover:text-[#1e5adb]'
                }`}
            >
                {link.name}
                <motion.span
                    animate={{ rotate: offen ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="inline-flex"
                >
                    <ChevronDown className="w-4 h-4" />
                </motion.span>
                {aktiv && (
                    <motion.span
                        layoutId="nav-indikator"
                        className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#1e5adb] rounded-full"
                        transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    />
                )}
            </Link>

            {/* Dropdown-Inhalt */}
            <AnimatePresence>
                {offen && (
                    <motion.div
                        initial={{ scaleY: 0, opacity: 0.6 }}
                        animate={{ scaleY: 1, opacity: 1 }}
                        exit={{ scaleY: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
                        style={{
                            transformOrigin: 'top center',
                            minWidth: '18rem',
                        }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50"
                    >
                        <div className="bg-white border border-gray-200/70 rounded-2xl shadow-[0_16px_48px_rgba(2,10,57,0.12)] overflow-hidden">
                            <div className="h-[2px] w-full bg-gradient-to-r from-[#1e5adb] via-[#3b7ef8] to-[#0253ee]" />
                            <div className="py-2 px-1">
                                {link.sub!.map((subItem, idx) => (
                                    <motion.span
                                        key={subItem.name}
                                        initial={{ opacity: 0, y: -6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{
                                            delay: 0.03 + idx * 0.04,
                                            duration: 0.18,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                        style={{ display: 'block' }}
                                    >
                                        {subItem.name === 'Kontakt aufnehmen' && (
                                            <span className="block mx-4 my-1.5 border-t border-gray-100" />
                                        )}
                                        <Link
                                            to={subItem.pfad}
                                            onClick={() => setOffen(false)}
                                            className={`group flex items-center gap-3 px-3.5 py-2 text-sm font-semibold transition-all duration-200 rounded-xl hover:translate-x-1 ${
                                                subItem.name === 'Kontakt aufnehmen'
                                                    ? 'text-[#1e5adb] hover:bg-[#e8effd]/70'
                                                    : 'text-gray-600 hover:text-[#1e5adb] hover:bg-[#1e5adb]/5'
                                            }`}
                                        >
                                            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-all duration-200 group-hover:scale-125 ${
                                                subItem.name === 'Kontakt aufnehmen' ? 'bg-[#1e5adb]' : 'bg-gray-300 group-hover:bg-[#1e5adb]'
                                            }`} />
                                            {subItem.name}
                                        </Link>
                                    </motion.span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const Navigationsleiste = () => {
    const [istGescrollt, setIstGescrollt] = useState(false);
    const [menueOffen, setMenueOffen] = useState(false);
    const [scrollFortschritt, setScrollFortschritt] = useState(0);
    const [expandedMenu, setExpandedMenu] = useState<string | null>(null);

    const aktuellerOrt = useLocation();
    const istStartseite = aktuellerOrt.pathname === '/';

    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIstGescrollt(latest > 60);
        const gesamtHoehe = document.documentElement.scrollHeight - window.innerHeight;
        setScrollFortschritt(gesamtHoehe > 0 ? Math.min(100, Math.round((latest / gesamtHoehe) * 100)) : 0);
    });

    // Menü schließen bei Routenwechsel (während Render)
    const [prevOrt, setPrevOrt] = useState(aktuellerOrt.pathname);
    if (prevOrt !== aktuellerOrt.pathname) {
        setPrevOrt(aktuellerOrt.pathname);
        setMenueOffen(false);
        setExpandedMenu(null);
    }

    // Body Scroll sperren wenn mobiles Menü geöffnet ist
    useEffect(() => {
        if (menueOffen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [menueOffen]);

    const toggleMenu = () => {
        setMenueOffen(!menueOffen);
        setExpandedMenu(null);
    };

    const toggleExpand = (name: string) => {
        setExpandedMenu(expandedMenu === name ? null : name);
    };

    const handleNavClick = (pfad: string) => {
        const [pfadName, hashPart] = pfad.split('#');
        if (aktuellerOrt.pathname === pfadName) {
            if (hashPart) {
                const element = document.getElementById(hashPart);
                if (element) {
                    const yOffset = -90;
                    const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
                    window.scrollTo({ top: y, behavior: 'smooth' });
                }
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }
    };

    const navigationsLinks: NavLink[] = [
        {
            name: 'Startseite',
            pfad: '/',
            icon: <Home className="w-5 h-5" />
        },
        {
            name: 'Über uns',
            pfad: '/ueber-uns',
            icon: <User className="w-5 h-5" />
        },
        {
            name: 'Vertragscheck',
            pfad: '/#ordner-check',
            icon: <FileCheck className="w-5 h-5" />
        },
        {
            name: 'Privat',
            pfad: '/privatkunden',
            icon: <ShieldCheck className="w-5 h-5" />,
            sub: [
                { name: 'Haftpflicht', pfad: '/privatkunden#haftpflicht' },
                { name: 'Einkommensschutz & Vorsorge', pfad: '/privatkunden#vorsorge' },
                { name: 'Hausrat', pfad: '/privatkunden#hausrat' },
                { name: 'Kfz-Versicherung', pfad: '/privatkunden#kfz-versicherung' },
                { name: 'Kontakt aufnehmen', pfad: '/privatkunden#kontakt' }
            ]
        },
        {
            name: 'Beamte',
            pfad: '/beamte',
            icon: <GraduationCap className="w-5 h-5" />,
            sub: [
                { name: 'Dienstunfähigkeitsversicherung', pfad: '/beamte#dienstunfaehigkeit' },
                { name: 'Private Krankenversicherung', pfad: '/beamte#krankenversicherung' },
                { name: 'Beihilfe & Heilfürsorge', pfad: '/beamte#beihilfe' },
                { name: 'Schutz im Referendariat', pfad: '/beamte#referendariat' },
                { name: 'Kontakt aufnehmen', pfad: '/beamte#kontakt' }
            ]
        },
        { 
            name: 'Kontakt', 
            pfad: '/termin-vereinbaren',
            icon: <Mail className="w-5 h-5" />
        }
    ];

    return (
        <>
            {/* Header: Immer schlank & kompakt von Anfang an */}
            <header
                className={`fixed w-full z-50 top-0 left-0 right-0 border-b transition-all duration-200 ${
                    istGescrollt 
                        ? 'bg-[#dde1e6]/95 backdrop-blur-md shadow-md border-gray-300/70' 
                        : 'bg-[#dde1e6] border-gray-300/50'
                }`}
            >
                {/* Scroll-Fortschrittsbalken */}
                <motion.div
                    className="absolute bottom-0 left-0 h-[2.5px] bg-gradient-to-r from-[#1e5adb] via-[#3b7ef8] to-[#0253ee] z-50 origin-left rounded-r-full"
                    style={{ width: `${scrollFortschritt}%` }}
                    transition={{ ease: 'linear', duration: 0.1 }}
                />

                {/* Hauptnavigation - kompakt gehalten */}
                <div className={`transition-all duration-200 ${istGescrollt ? 'py-1.5 sm:py-2 lg:py-2.5' : 'py-2 sm:py-2.5 lg:py-3'}`}>
                    <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between">
                        {/* Logo */}
                        <Link
                            to="/"
                            className="flex items-center shrink-0 relative z-10"
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        >
                            <img
                                src={logo}
                                alt="simply switch logo"
                                className="w-auto object-contain transition-all duration-200 h-9 sm:h-10 lg:h-12"
                            />
                        </Link>

                        {/* Desktop-Navigation in der Mitte */}
                        <nav className="hidden lg:flex items-center gap-7 xl:gap-10">
                            {navigationsLinks.map((link) => {
                                const aktiv = link.pfad === '/'
                                    ? aktuellerOrt.pathname === '/'
                                    : (link.pfad === '/ueber-uns'
                                        ? aktuellerOrt.pathname === '/ueber-uns'
                                        : aktuellerOrt.pathname.startsWith(link.pfad.split('#')[0]));

                                if (link.sub) {
                                    return (
                                        <DropdownMenu
                                            key={link.name}
                                            link={link}
                                            aktiv={aktiv}
                                        />
                                    );
                                }

                                // Sonderbehandlung für Startseite & Vertragscheck
                                if (link.name === 'Startseite' || link.name === 'Vertragscheck') {
                                    const istAktiv = link.name === 'Startseite'
                                        ? (istStartseite && aktuellerOrt.hash !== '#ordner-check')
                                        : (istStartseite && aktuellerOrt.hash === '#ordner-check');
                                    return (
                                        <Link
                                            key={link.name}
                                            to={link.pfad}
                                            onClick={() => handleNavClick(link.pfad)}
                                            className={`relative text-[15px] font-bold transition-colors pb-1 ${
                                                istAktiv ? 'text-[#1e5adb]' : 'text-text-haupt hover:text-[#1e5adb]'
                                            }`}
                                        >
                                            {link.name}
                                            {istAktiv && (
                                                <motion.span
                                                    layoutId="nav-indikator"
                                                    className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#1e5adb] rounded-full"
                                                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                                                />
                                            )}
                                        </Link>
                                    );
                                }

                                return (
                                    <Link
                                        key={link.name}
                                        to={link.pfad}
                                        onClick={() => handleNavClick(link.pfad)}
                                        className={`relative text-[15px] font-bold transition-colors pb-1 ${
                                            aktiv ? 'text-[#1e5adb]' : 'text-text-haupt hover:text-[#1e5adb]'
                                        }`}
                                    >
                                        {link.name}
                                        {aktiv && (
                                            <motion.span
                                                layoutId="nav-indikator"
                                                className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#1e5adb] rounded-full"
                                                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                                            />
                                        )}
                                    </Link>
                                );
                            })}
                        </nav>

                        {/* Desktop-Aktionen rechts */}
                        <div className="hidden lg:flex items-center gap-3">
                            <Link
                                to="/schaden-melden"
                                className="flex items-center gap-1.5 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                                <ShieldAlert className="w-3.5 h-3.5 text-orange-200" />
                                <span>Schaden melden</span>
                            </Link>
                            <a
                                href="https://login.simplr.de/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1.5 px-4 py-2 bg-marke-primaer text-white text-xs font-semibold rounded-lg hover:bg-marke-primaer-hover transition-colors shadow-sm"
                            >
                                <span>Kundenlogin</span>
                                <LogIn className="w-3.5 h-3.5" />
                            </a>
                        </div>

                        {/* Mobile & Tablet Quick Actions (Menü liegt in der unteren App-Leiste) */}
                        <div className="flex items-center gap-2 lg:hidden">
                            <Link
                                to="/schaden-melden"
                                className="flex items-center gap-1.5 px-3 py-2 bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-extrabold rounded-xl shadow-xs active:scale-95 transition-all"
                            >
                                <ShieldAlert className="w-4 h-4 text-orange-100" />
                                <span>Schaden</span>
                            </Link>
                            <a
                                href="https://login.simplr.de/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1.5 px-3 py-2 bg-marke-primaer hover:bg-marke-primaer-hover text-white text-xs sm:text-sm font-extrabold rounded-xl shadow-xs active:scale-95 transition-all"
                            >
                                <LogIn className="w-4 h-4" />
                                <span>Login</span>
                            </a>
                        </div>
                    </div>
                </div>
            </header>

            {/* Modernes, scrollbares Slide-Over Mobile & Tablet Menü */}
            <AnimatePresence>
                {menueOffen && (
                    <>
                        {/* Dunkles Backdrop mit Blur */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]"
                            onClick={toggleMenu}
                        />

                        {/* Slide-in Menü Container von Rechts */}
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
                            className="fixed top-0 right-0 bottom-0 w-full max-w-sm sm:max-w-md bg-white z-[9999] shadow-2xl flex flex-col overflow-hidden"
                        >
                            {/* Menü Header */}
                            <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/70">
                                <img
                                    src={logo}
                                    alt="simply switch logo"
                                    className="h-8 sm:h-9 w-auto object-contain"
                                />
                                <button
                                    onClick={toggleMenu}
                                    className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-200/80 rounded-full transition-colors cursor-pointer"
                                    aria-label="Menü schließen"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Scrollbarer Navigationsbereich */}
                            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5">
                                {navigationsLinks.map((item) => {
                                    const istAktiv = item.pfad === '/'
                                        ? aktuellerOrt.pathname === '/'
                                        : (item.pfad === '/ueber-uns'
                                            ? aktuellerOrt.pathname === '/ueber-uns'
                                            : aktuellerOrt.pathname.startsWith(item.pfad.split('#')[0]));

                                    if (item.sub) {
                                        const isExpanded = expandedMenu === item.name;
                                        return (
                                            <div key={item.name} className="rounded-xl overflow-hidden">
                                                <div
                                                    className={`flex items-center justify-between w-full rounded-xl transition-colors ${
                                                        istAktiv ? 'bg-blue-50/80 text-[#1e5adb]' : 'hover:bg-gray-50 text-gray-800'
                                                    }`}
                                                >
                                                    {/* Klick auf Name & Icon führt direkt zur Hauptseite */}
                                                    <Link
                                                        to={item.pfad}
                                                        onClick={() => {
                                                            handleNavClick(item.pfad);
                                                            toggleMenu();
                                                        }}
                                                        className="flex items-center gap-3 p-3 flex-1 text-left"
                                                    >
                                                        <div className={istAktiv ? 'text-[#1e5adb]' : 'text-gray-500'}>
                                                            {item.icon}
                                                        </div>
                                                        <span className="text-base font-bold">
                                                            {item.name}
                                                        </span>
                                                    </Link>

                                                    {/* Klick auf Pfeil klappt das Untermenü auf/zu */}
                                                    <button
                                                        type="button"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            toggleExpand(item.name);
                                                        }}
                                                        className="p-3.5 text-gray-500 hover:text-[#1e5adb] hover:bg-black/5 rounded-r-xl transition-colors cursor-pointer"
                                                        aria-label={`${item.name} Untermenü umschalten`}
                                                    >
                                                        <ChevronDown
                                                            className={`w-4 h-4 transition-transform duration-200 ${
                                                                isExpanded ? 'rotate-180 text-[#1e5adb]' : 'text-gray-400'
                                                            }`}
                                                        />
                                                    </button>
                                                </div>

                                                {/* Akkordeon Unterpunkte */}
                                                <AnimatePresence>
                                                    {isExpanded && (
                                                        <motion.div
                                                            initial={{ height: 0, opacity: 0 }}
                                                            animate={{ height: 'auto', opacity: 1 }}
                                                            exit={{ height: 0, opacity: 0 }}
                                                            transition={{ duration: 0.2 }}
                                                            className="pl-9 pr-2 py-1 space-y-1 bg-gray-50/50 rounded-b-xl border-l-2 border-[#1e5adb] ml-4 my-1"
                                                        >
                                                            {/* Prominenter Link zur Hauptseite */}
                                                            <Link
                                                                to={item.pfad}
                                                                onClick={() => {
                                                                    handleNavClick(item.pfad);
                                                                    toggleMenu();
                                                                }}
                                                                className="block py-2 px-2 text-xs font-black text-[#1e5adb] bg-blue-50/70 rounded-lg hover:bg-blue-100 transition-colors uppercase tracking-wider"
                                                            >
                                                                ➔ Zur Hauptseite ({item.name})
                                                            </Link>

                                                            {item.sub.map((subItem) => (
                                                                <Link
                                                                    key={subItem.name}
                                                                    to={subItem.pfad}
                                                                    onClick={() => {
                                                                        handleNavClick(subItem.pfad);
                                                                        toggleMenu();
                                                                    }}
                                                                    className={`block py-2 px-2 text-sm font-semibold rounded-lg transition-colors ${
                                                                        subItem.name === 'Kontakt aufnehmen'
                                                                            ? 'text-[#1e5adb] font-bold hover:bg-blue-100/50'
                                                                            : 'text-gray-600 hover:text-[#1e5adb] hover:bg-white'
                                                                    }`}
                                                                >
                                                                    {subItem.name}
                                                                </Link>
                                                            ))}
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                        );
                                    }

                                    return (
                                        <Link
                                            key={item.name}
                                            to={item.pfad}
                                            onClick={() => {
                                                handleNavClick(item.pfad);
                                                toggleMenu();
                                            }}
                                            className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                                                istAktiv
                                                    ? 'bg-blue-50 text-[#1e5adb] font-bold'
                                                    : 'text-gray-800 hover:bg-gray-50 font-semibold'
                                            }`}
                                        >
                                            <div className={istAktiv ? 'text-[#1e5adb]' : 'text-gray-500'}>
                                                {item.icon}
                                            </div>
                                            <span className="text-base">
                                                {item.name}
                                            </span>
                                        </Link>
                                    );
                                })}

                                {/* Schnellaktionen im mobilen Menü */}
                                <div className="pt-4 mt-3 border-t border-gray-100 space-y-2.5">
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 px-2 block">
                                        Schnellzugriff
                                    </span>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                        <Link
                                            to="/schaden-melden"
                                            onClick={toggleMenu}
                                            className="flex items-center justify-center gap-2 py-2.5 px-3 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold rounded-xl transition-all shadow-sm active:scale-98"
                                        >
                                            <ShieldAlert className="w-4 h-4 text-orange-200" />
                                            <span>Schaden melden</span>
                                        </Link>
                                        <a
                                            href="https://login.simplr.de/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 py-2.5 px-3 bg-marke-primaer hover:bg-marke-primaer-hover text-white text-sm font-semibold rounded-xl transition-all shadow-sm active:scale-98"
                                        >
                                            <span>Kundenlogin</span>
                                            <LogIn className="w-4 h-4" />
                                        </a>
                                    </div>
                                    <Link
                                        to="/termin-vereinbaren"
                                        onClick={toggleMenu}
                                        className="w-full flex items-center justify-center gap-2 py-2.5 px-3 bg-white hover:bg-blue-50/50 text-[#1e5adb] text-sm font-bold rounded-xl transition-all border-2 border-[#1e5adb] shadow-xs active:scale-98"
                                    >
                                        <Calendar className="w-4 h-4 text-[#1e5adb]" />
                                        <span>Termin vereinbaren</span>
                                    </Link>

                                    {/* 📲 App-Installations Button mit Logo & starkem Werbespruch */}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            toggleMenu();
                                            window.dispatchEvent(new CustomEvent('open-app-install'));
                                        }}
                                        className="w-full text-left p-3.5 rounded-2xl bg-gradient-to-r from-[#012d99] via-[#0253ee] to-[#1e5adb] text-white shadow-[0_6px_22px_rgba(1,45,153,0.28)] hover:shadow-[0_8px_28px_rgba(1,45,153,0.36)] transition-all border border-blue-400/40 flex items-center gap-3.5 cursor-pointer active:scale-[0.98] group"
                                    >
                                        <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                                            <img src={logo} alt="simply switch Logo" className="w-full h-full object-contain" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-1.5 mb-0.5">
                                                <span className="text-[9px] font-black uppercase tracking-wider text-amber-300 bg-amber-400/20 px-1.5 py-0.5 rounded-md">
                                                    Gratis App
                                                </span>
                                                <span className="text-[10px] text-blue-200 font-semibold">1-Klick Speichern</span>
                                            </div>
                                            <h4 className="text-sm font-black text-white leading-tight">
                                                simply switch App
                                            </h4>
                                            <p className="text-[11px] text-blue-100/90 leading-tight truncate">
                                                Dein persönlicher Berater als App
                                            </p>
                                        </div>
                                        <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center shrink-0 group-hover:bg-white/25 transition-colors">
                                            <Smartphone className="w-4 h-4 text-white" />
                                        </div>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            toggleMenu();
                                            window.dispatchEvent(new CustomEvent('open-chatbot'));
                                        }}
                                        className="w-full flex items-center justify-center gap-2 py-2.5 px-3 bg-blue-50/90 hover:bg-blue-100/90 text-[#1e5adb] text-sm font-bold rounded-xl transition-all border border-blue-200/60 shadow-xs cursor-pointer active:scale-98"
                                    >
                                        <MessageSquare className="w-4 h-4" />
                                        <span>Digitaler Berater (Chat)</span>
                                    </button>
                                </div>
                            </div>

                            {/* Menü Footer mit Barrierefreiheit */}
                            <div className="p-3 border-t border-gray-100 bg-gray-50/80">
                                <button
                                    type="button"
                                    onClick={() => {
                                        toggleMenu();
                                        window.dispatchEvent(new CustomEvent('open-barrierefreiheit'));
                                    }}
                                    className="w-full flex items-center justify-center gap-1.5 py-1 text-xs font-semibold text-gray-500 hover:text-[#1e5adb] transition-colors cursor-pointer"
                                >
                                    <Accessibility className="w-3.5 h-3.5 text-[#1e5adb]" />
                                    <span>♿ Barrierefreiheit & Lesemodi</span>
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* ─── OPTION A: APP-STYLE MOBILE BOTTOM NAVIGATION BAR ─── */}
            {!menueOffen && (
                <nav 
                    aria-label="Mobile Schnellnavigation"
                    className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200/90 py-1 px-3 flex lg:hidden justify-around items-center shadow-[0_-4px_25px_rgba(2,10,57,0.12)] h-[56px]"
                >
                    <Link
                        to="/"
                        onClick={() => handleNavClick('/')}
                        className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-colors ${
                            aktuellerOrt.pathname === '/' ? 'text-[#1e5adb]' : 'text-slate-500 hover:text-slate-800'
                        }`}
                    >
                        <Home className="w-5 h-5 mb-0.5" />
                        <span className="text-[11px] font-bold">Start</span>
                    </Link>
                    <Link
                        to="/beamte"
                        onClick={() => handleNavClick('/beamte')}
                        className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-colors ${
                            aktuellerOrt.pathname === '/beamte' ? 'text-[#1e5adb]' : 'text-slate-500 hover:text-slate-800'
                        }`}
                    >
                        <GraduationCap className="w-5 h-5 mb-0.5" />
                        <span className="text-[11px] font-bold">Beamte</span>
                    </Link>
                    <Link
                        to="/privatkunden"
                        onClick={() => handleNavClick('/privatkunden')}
                        className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-colors ${
                            aktuellerOrt.pathname === '/privatkunden' ? 'text-[#1e5adb]' : 'text-slate-500 hover:text-slate-800'
                        }`}
                    >
                        <ShieldCheck className="w-5 h-5 mb-0.5" />
                        <span className="text-[11px] font-bold">Privat</span>
                    </Link>
                    <button
                        type="button"
                        onClick={() => window.dispatchEvent(new CustomEvent('open-chatbot'))}
                        className="flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-colors text-slate-500 hover:text-[#1e5adb] cursor-pointer"
                        aria-label="Digitalen Berater öffnen"
                    >
                        <MessageSquare className="w-5 h-5 mb-0.5 text-[#1e5adb]" />
                        <span className="text-[11px] font-bold text-slate-700">Berater</span>
                    </button>
                    <button
                        type="button"
                        onClick={toggleMenu}
                        className="flex flex-col items-center justify-center py-1 px-2.5 rounded-xl text-slate-500 hover:text-slate-800 cursor-pointer"
                        aria-label="Hauptmenü öffnen"
                    >
                        <Menu className="w-5 h-5 mb-0.5" />
                        <span className="text-[11px] font-bold">Menü</span>
                    </button>
                </nav>
            )}
        </>
    );
};

export default Navigationsleiste;
