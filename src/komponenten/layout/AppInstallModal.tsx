import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Smartphone, Share, PlusSquare, MoreVertical, Download, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import logo from '@/assets/bilder/logo_simply.png';

interface BeforeInstallPromptEvent extends Event {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const AppInstallModal: React.FC = () => {
    const [offen, setOffen] = useState(false);
    const [istIos] = useState(() => {
        if (typeof window === 'undefined') return false;
        const userAgent = window.navigator.userAgent.toLowerCase();
        return /iphone|ipad|ipod/.test(userAgent);
    });
    const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
    const [wurdeInstalliert, setWurdeInstalliert] = useState(false);

    useEffect(() => {
        // Erfasse PWA Install-Prompt für Android / Chrome
        const handleBeforeInstallPrompt = (e: Event) => {
            e.preventDefault();
            setInstallPrompt(e as BeforeInstallPromptEvent);
        };

        const handleAppInstalled = () => {
            setWurdeInstalliert(true);
            setInstallPrompt(null);
        };

        const handleOpenEvent = () => {
            setOffen(true);
        };

        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
        window.addEventListener('appinstalled', handleAppInstalled);
        window.addEventListener('open-app-install', handleOpenEvent);

        return () => {
            window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
            window.removeEventListener('appinstalled', handleAppInstalled);
            window.removeEventListener('open-app-install', handleOpenEvent);
        };
    }, []);

    const handleNativeInstall = async () => {
        if (!installPrompt) return;
        try {
            await installPrompt.prompt();
            const choice = await installPrompt.userChoice;
            if (choice.outcome === 'accepted') {
                setWurdeInstalliert(true);
            }
        } catch {
            // Fallback
        }
    };

    return (
        <AnimatePresence>
            {offen && (
                <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setOffen(false)}
                        className="fixed inset-0 bg-[#020A39]/70 backdrop-blur-sm"
                    />

                    {/* Modal Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92, y: 20 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-7 shadow-[0_25px_60px_rgba(2,10,57,0.3)] border border-slate-100 z-10 overflow-hidden text-[#020A39]"
                    >
                        {/* Schließen Button */}
                        <button
                            type="button"
                            onClick={() => setOffen(false)}
                            aria-label="Modal schließen"
                            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Header mit App Icon */}
                        <div className="flex items-center gap-3.5 mb-5">
                            <div className="w-14 h-14 rounded-2xl bg-white p-2 flex items-center justify-center shadow-md flex-shrink-0 border border-slate-200">
                                <img src={logo} alt="simply switch App Icon" className="w-full h-full object-contain" />
                            </div>
                            <div>
                                <span className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider text-[#1e5adb]">
                                    <Smartphone className="w-3.5 h-3.5" />
                                    Web-App Schnellzugriff
                                </span>
                                <h3 className="text-lg font-black text-[#020A39] leading-tight">
                                    simply switch als App speichern
                                </h3>
                            </div>
                        </div>

                        {wurdeInstalliert ? (
                            <div className="py-6 text-center space-y-3">
                                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                                    <CheckCircle2 className="w-8 h-8" />
                                </div>
                                <h4 className="text-lg font-black text-[#020A39]">Erfolgreich installiert!</h4>
                                <p className="text-xs text-slate-500">
                                    Die simply switch App ist jetzt auf deinem Startbildschirm verfügbar.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <p className="text-xs sm:text-sm text-[#4b5a8a] leading-relaxed">
                                    Nutze unsere 1-Klick Schadensmeldung, Beitragsrechner und den digitalen Berater direkt im Vollbild auf deinem Smartphone:
                                </p>

                                {/* Vorteile-Leiste */}
                                <div className="grid grid-cols-2 gap-2 py-1">
                                    <div className="flex items-center gap-2 p-2.5 rounded-xl bg-blue-50/80 border border-blue-100/60 text-xs font-bold text-[#1e5adb]">
                                        <Zap className="w-4 h-4 flex-shrink-0" />
                                        <span>Ohne App Store</span>
                                    </div>
                                    <div className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-50/80 border border-emerald-100/60 text-xs font-bold text-emerald-700">
                                        <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                                        <span>100 % Kostenlos</span>
                                    </div>
                                </div>

                                {/* 1-Klick Button bei nativem Support (Chrome/Android/Desktop) */}
                                {installPrompt && (
                                    <button
                                        type="button"
                                        onClick={handleNativeInstall}
                                        className="w-full py-3.5 px-4 bg-[#1e5adb] hover:bg-[#113f9c] text-white font-black text-sm rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 cursor-pointer"
                                    >
                                        <Download className="w-4 h-4" />
                                        <span>Jetzt mit 1 Klick installieren</span>
                                    </button>
                                )}

                                {/* Schritt-für-Schritt Anleitung */}
                                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#020A39] flex items-center gap-1.5">
                                        <span>So geht's in 5 Sekunden:</span>
                                    </div>

                                    {istIos ? (
                                        /* Anleitung für Apple iPhone / iPad */
                                        <div className="space-y-2.5 text-xs text-[#020A39]">
                                            <div className="flex items-start gap-2.5">
                                                <span className="w-5 h-5 rounded-full bg-[#1e5adb] text-white flex items-center justify-center font-black text-[10px] flex-shrink-0 mt-0.5">1</span>
                                                <p className="leading-snug">
                                                    Tippe unten in Safari auf das <strong>Teilen-Symbol</strong> <Share className="w-3.5 h-3.5 inline text-[#1e5adb] mb-0.5" />.
                                                </p>
                                            </div>
                                            <div className="flex items-start gap-2.5">
                                                <span className="w-5 h-5 rounded-full bg-[#1e5adb] text-white flex items-center justify-center font-black text-[10px] flex-shrink-0 mt-0.5">2</span>
                                                <p className="leading-snug">
                                                    Scrolle etwas nach unten und wähle <strong>„Zum Home-Bildschirm“</strong> <PlusSquare className="w-3.5 h-3.5 inline text-[#1e5adb] mb-0.5" />.
                                                </p>
                                            </div>
                                        </div>
                                    ) : (
                                        /* Anleitung für Android & Co */
                                        <div className="space-y-2.5 text-xs text-[#020A39]">
                                            <div className="flex items-start gap-2.5">
                                                <span className="w-5 h-5 rounded-full bg-[#1e5adb] text-white flex items-center justify-center font-black text-[10px] flex-shrink-0 mt-0.5">1</span>
                                                <p className="leading-snug">
                                                    Tippe oben rechts im Browser auf die <strong>drei Punkte</strong> <MoreVertical className="w-3.5 h-3.5 inline text-[#1e5adb] mb-0.5" />.
                                                </p>
                                            </div>
                                            <div className="flex items-start gap-2.5">
                                                <span className="w-5 h-5 rounded-full bg-[#1e5adb] text-white flex items-center justify-center font-black text-[10px] flex-shrink-0 mt-0.5">2</span>
                                                <p className="leading-snug">
                                                    Wähle <strong>„App installieren“</strong> oder <strong>„Zum Startbildschirm hinzufügen“</strong>.
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setOffen(false)}
                                    className="w-full py-2.5 text-xs font-bold text-slate-500 hover:text-[#020A39] transition-colors cursor-pointer"
                                >
                                    Verstanden & Schließen
                                </button>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default AppInstallModal;
