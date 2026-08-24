import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Check, 
    Mail, 
    User, 
    Send, 
    HeartHandshake, 
    Loader2, 
    Phone, 
    MessageSquare, 
    Video, 
    Clock, 
    Calendar,
    ChevronDown,
    ShieldCheck,
    MessageCircle
} from 'lucide-react';
import { sendeFormular } from '@/lib/mailService';

type KontaktBereichProps = {
    hintergrund?: 'weiss' | 'hellblau';
};

type KanalTyp = 'WhatsApp' | 'Telefon' | 'Video-Call' | 'E-Mail';

const KontaktBereich = ({ hintergrund = 'weiss' }: KontaktBereichProps) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [telefon, setTelefon] = useState('');
    const [wunschtag, setWunschtag] = useState('Jeder Werktag (Flexibel)');
    const [wunschzeit, setWunschzeit] = useState('Flexibel (zu Bürozeiten)');
    const [nachricht, setNachricht] = useState('');
    const [kanal, setKanal] = useState<KanalTyp>('Telefon');
    const [gesendet, setGesendet] = useState(false);
    const [wirdGesendet, setWirdGesendet] = useState(false);
    const [sendefehler, setSendefehler] = useState<string | null>(null);
    const [honeypot, setHoneypot] = useState('');

    const behandleAbsenden = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (honeypot) {
            // Stillschweigend als Erfolg werten
            setGesendet(true);
            return;
        }

        if (!name.trim()) {
            setSendefehler('Bitte gib deinen Namen ein.');
            return;
        }

        if ((kanal === 'E-Mail' || kanal === 'Video-Call') && !email.trim()) {
            setSendefehler(`Bitte gib deine E-Mail-Adresse an${kanal === 'Video-Call' ? ' (für den Video-Einladungslink)' : ''}.`);
            return;
        }

        if ((kanal === 'Telefon' || kanal === 'WhatsApp') && !telefon.trim()) {
            setSendefehler(`Bitte gib deine ${kanal === 'WhatsApp' ? 'WhatsApp-Nummer' : 'Telefonnummer'} ein.`);
            return;
        }

        setWirdGesendet(true);
        setSendefehler(null);

        let nachrichtInhalt = `Bevorzugter Kontaktkanal: ${kanal}\n`;
        if (kanal === 'Video-Call') {
            nachrichtInhalt += `Format: Video-Call via Microsoft Teams / Zoom\n`;
        }
        if (telefon) nachrichtInhalt += `${kanal === 'WhatsApp' ? 'WhatsApp-Nummer' : 'Telefonnummer'}: ${telefon}\n`;
        if (email) nachrichtInhalt += `E-Mail-Adresse: ${email}\n`;
        if (wunschtag) nachrichtInhalt += `Wunsch-Tag: ${wunschtag}\n`;
        if (wunschzeit) nachrichtInhalt += `Wunsch-Uhrzeit: ${wunschzeit}\n`;
        if (nachricht.trim()) {
            nachrichtInhalt += `\nAnliegen / Wünsche des Kunden:\n${nachricht.trim()}`;
        } else {
            nachrichtInhalt += `\nKunde wünscht ein unverbindliches Infogespräch und die Simply Switch Checkliste.`;
        }

        const ergebnis = await sendeFormular({
            kategorie: `Infogespräch (${kanal})`,
            betreff: `💬 Neue Infogespräch-Anfrage von ${name} [${kanal}]`,
            name: name,
            email: email.trim() || 'kunde-ohne-mail@simply-switch.de',
            telefon: telefon || undefined,
            terminDatum: wunschtag || undefined,
            terminUhrzeit: wunschzeit || undefined,
            terminArt: `Infogespräch (${kanal})`,
            nachricht: nachrichtInhalt,
            honeypot: honeypot
        });

        setWirdGesendet(false);

        if (ergebnis.erfolg) {
            setGesendet(true);
        } else {
            setSendefehler(ergebnis.fehler || 'Übertragung fehlgeschlagen. Bitte versuche es erneut.');
        }
    };

    const formularZuruecksetzen = () => {
        setName('');
        setEmail('');
        setTelefon('');
        setWunschtag('Jeder Werktag (Flexibel)');
        setWunschzeit('Flexibel (zu Bürozeiten)');
        setNachricht('');
        setKanal('Telefon');
        setHoneypot('');
        setSendefehler(null);
        setWirdGesendet(false);
        setGesendet(false);
    };

    return (
        <section
            id="kontakt"
            className={`py-20 lg:py-28 relative overflow-hidden border-b border-[#e2e8f0] ${
                hintergrund === 'hellblau' ? 'bg-hintergrund-alt' : 'bg-white'
            }`}
        >
            {/* Hintergrund Highlights */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-marke-primaer/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 right-10 w-[500px] h-[300px] bg-marke-highlight/5 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10 w-full">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
                    <span className="text-marke-primaer text-xs sm:text-sm font-extrabold tracking-widest uppercase mb-3 block">
                        Dein erster Schritt
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-5 text-[#0a1930] leading-tight tracking-tight">
                        Jetzt dein kostenfreies<br className="hidden md:block" />
                        <span className="bg-gradient-to-r from-[#1e5adb] to-[#4f46e5] bg-clip-text text-transparent"> Infogespräch anfordern</span>
                    </h2>
                    <p className="text-[#4a5568] text-base sm:text-lg lg:text-xl font-normal max-w-2xl mx-auto">
                        Vereinbare direkt dein unverbindliches Beratungsgespräch – kostenlos, persönlich und ganz nach deinen Wünschen.
                    </p>
                </div>

                {/* Großzügige, breite Haupt-Karte (max-w-5xl) */}
                <div className="max-w-4xl lg:max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-[#0a1930] rounded-[2.5rem] p-6 sm:p-10 lg:p-14 text-white relative overflow-hidden shadow-[0_30px_70px_rgba(10,25,48,0.2)] border border-white/10"
                    >
                        {/* Glows */}
                        <div className="absolute -right-24 -top-24 w-96 h-96 bg-[#1e5adb] rounded-full blur-[140px] opacity-25 pointer-events-none" />
                        <div className="absolute -left-16 -bottom-16 w-80 h-80 bg-marke-highlight rounded-full blur-[130px] opacity-15 pointer-events-none" />

                        <AnimatePresence mode="wait">
                            {!gesendet ? (
                                <motion.div
                                    key="kontaktformular"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="relative z-10"
                                >
                                    {/* Titel & Subheader */}
                                    <div className="text-center mb-8 sm:mb-10">
                                        <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2">
                                            Dein Weg zum Infogespräch
                                        </h3>
                                        <p className="text-gray-300 text-xs sm:text-sm font-light">
                                            Wähle einfach, wie du am liebsten mit Sven Kegler sprechen möchtest.
                                        </p>
                                    </div>

                                    <form onSubmit={behandleAbsenden} className="space-y-6">
                                        {/* Honeypot Spam-Schutz */}
                                        <div className="hidden" aria-hidden="true">
                                            <input 
                                                type="text" 
                                                name="website_url" 
                                                value={honeypot} 
                                                onChange={(e) => setHoneypot(e.target.value)} 
                                                tabIndex={-1} 
                                                autoComplete="off" 
                                            />
                                        </div>

                                        {/* ─── 4 KANÄLE ZUR AUSWAHL ─── */}
                                        <div className="space-y-2.5">
                                            <label className="block text-xs font-extrabold text-gray-300 uppercase tracking-wider ml-1">
                                                1. Wie möchtest du beraten werden?
                                            </label>
                                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                                                {[
                                                    { id: 'Telefon', label: 'Telefon', sub: 'Rückruf', icon: Phone },
                                                    { id: 'WhatsApp', label: 'WhatsApp', sub: 'Direkt-Chat', icon: MessageCircle },
                                                    { id: 'Video-Call', label: 'Video-Call', sub: 'Teams / Zoom', icon: Video },
                                                    { id: 'E-Mail', label: 'E-Mail', sub: 'Schriftlich', icon: Mail }
                                                ].map((k) => {
                                                    const istAktiv = kanal === k.id;
                                                    const IconKomponente = k.icon;
                                                    return (
                                                        <button
                                                            key={k.id}
                                                            type="button"
                                                            onClick={() => setKanal(k.id as KanalTyp)}
                                                            className={`p-4 text-left rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                                                                istAktiv
                                                                    ? 'bg-marke-highlight border-marke-highlight text-[#0a1930] shadow-lg shadow-marke-highlight/20 scale-[1.02]'
                                                                    : 'bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-white/20'
                                                            }`}
                                                        >
                                                            <div className="flex items-center justify-between w-full mb-2">
                                                                <IconKomponente className={`w-5 h-5 ${istAktiv ? 'text-[#0a1930]' : 'text-marke-highlight'}`} />
                                                                {istAktiv && <Check className="w-4 h-4 text-[#0a1930] stroke-[3]" />}
                                                            </div>
                                                            <div>
                                                                <div className="font-extrabold text-sm sm:text-base leading-tight">
                                                                    {k.label}
                                                                </div>
                                                                <div className={`text-[11px] font-medium mt-0.5 ${istAktiv ? 'text-[#0a1930]/80' : 'text-gray-400'}`}>
                                                                    {k.sub}
                                                                </div>
                                                            </div>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        {/* ─── EINGABEFELDER ─── */}
                                        <div className="space-y-4 pt-2">
                                            <label className="block text-xs font-extrabold text-gray-300 uppercase tracking-wider ml-1">
                                                2. Deine Kontaktdaten
                                            </label>

                                            {/* Zeile 1: Name + Dynamisches Primärfeld */}
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {/* Name */}
                                                <div className="relative">
                                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                    <input 
                                                        type="text" 
                                                        required
                                                        value={name}
                                                        onChange={(e) => setName(e.target.value)}
                                                        placeholder="Dein Vor- & Nachname *" 
                                                        className="w-full pl-12 pr-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder:text-gray-400 focus:outline-none focus:border-marke-highlight focus:ring-1 focus:ring-marke-highlight transition-all font-medium text-sm sm:text-base"
                                                    />
                                                </div>

                                                {/* Dynamisches Primärfeld je nach Kanal */}
                                                {kanal === 'WhatsApp' && (
                                                    <div className="relative">
                                                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-marke-highlight" />
                                                        <input 
                                                            type="tel" 
                                                            required
                                                            value={telefon}
                                                            onChange={(e) => setTelefon(e.target.value)}
                                                            placeholder="Deine WhatsApp-Nummer *" 
                                                            className="w-full pl-12 pr-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder:text-gray-400 focus:outline-none focus:border-marke-highlight focus:ring-1 focus:ring-marke-highlight transition-all font-medium text-sm sm:text-base"
                                                        />
                                                    </div>
                                                )}

                                                {kanal === 'Telefon' && (
                                                    <div className="relative">
                                                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-marke-highlight" />
                                                        <input 
                                                            type="tel" 
                                                            required
                                                            value={telefon}
                                                            onChange={(e) => setTelefon(e.target.value)}
                                                            placeholder="Deine Telefonnummer *" 
                                                            className="w-full pl-12 pr-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder:text-gray-400 focus:outline-none focus:border-marke-highlight focus:ring-1 focus:ring-marke-highlight transition-all font-medium text-sm sm:text-base"
                                                        />
                                                    </div>
                                                )}

                                                {kanal === 'Video-Call' && (
                                                    <div className="relative">
                                                        <Video className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-marke-highlight" />
                                                        <input 
                                                            type="email" 
                                                            required
                                                            value={email}
                                                            onChange={(e) => setEmail(e.target.value)}
                                                            placeholder="Deine E-Mail (für Teams/Zoom-Link) *" 
                                                            className="w-full pl-12 pr-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder:text-gray-400 focus:outline-none focus:border-marke-highlight focus:ring-1 focus:ring-marke-highlight transition-all font-medium text-sm sm:text-base"
                                                        />
                                                    </div>
                                                )}

                                                {kanal === 'E-Mail' && (
                                                    <div className="relative">
                                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-marke-highlight" />
                                                        <input 
                                                            type="email" 
                                                            required
                                                            value={email}
                                                            onChange={(e) => setEmail(e.target.value)}
                                                            placeholder="Deine E-Mail-Adresse *" 
                                                            className="w-full pl-12 pr-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder:text-gray-400 focus:outline-none focus:border-marke-highlight focus:ring-1 focus:ring-marke-highlight transition-all font-medium text-sm sm:text-base"
                                                        />
                                                    </div>
                                                )}
                                            </div>

                                            {/* Zeile 2: Optionale Zusatzfelder (E-Mail / Telefon + Wunschtag & Wunschuhrzeit) */}
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {kanal === 'WhatsApp' || kanal === 'Telefon' ? (
                                                    <div className="relative">
                                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                                                        <input 
                                                            type="email" 
                                                            value={email}
                                                            onChange={(e) => setEmail(e.target.value)}
                                                            placeholder="Deine E-Mail (optional für Bestätigung)" 
                                                            className="w-full pl-12 pr-6 py-4 bg-white/5 border border-white/15 rounded-2xl text-white placeholder:text-gray-400 focus:outline-none focus:border-marke-highlight focus:ring-1 focus:ring-marke-highlight transition-all font-medium text-sm sm:text-base"
                                                        />
                                                    </div>
                                                ) : (
                                                    <div className="relative">
                                                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                                                        <input 
                                                            type="tel" 
                                                            value={telefon}
                                                            onChange={(e) => setTelefon(e.target.value)}
                                                            placeholder="Deine Telefonnummer (optional)" 
                                                            className="w-full pl-12 pr-6 py-4 bg-white/5 border border-white/15 rounded-2xl text-white placeholder:text-gray-400 focus:outline-none focus:border-marke-highlight focus:ring-1 focus:ring-marke-highlight transition-all font-medium text-sm sm:text-base"
                                                        />
                                                    </div>
                                                )}

                                                {/* Wunschtermin: Tag & Uhrzeit nebeneinander */}
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                    {/* Wunschtag */}
                                                    <div className="relative">
                                                        <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-marke-highlight pointer-events-none" />
                                                        <select 
                                                            value={wunschtag}
                                                            onChange={(e) => setWunschtag(e.target.value)}
                                                            className="w-full pl-10 pr-8 py-4 bg-white/5 border border-white/15 rounded-2xl text-white focus:outline-none focus:border-marke-highlight focus:ring-1 focus:ring-marke-highlight transition-all font-medium text-xs sm:text-sm appearance-none cursor-pointer"
                                                            title="Wunschtag auswählen"
                                                        >
                                                            <option value="Jeder Werktag (Flexibel)" className="bg-[#0a1930] text-white">Flexibel (jeder Werktag)</option>
                                                            <option value="Montag" className="bg-[#0a1930] text-white">Montag</option>
                                                            <option value="Dienstag" className="bg-[#0a1930] text-white">Dienstag</option>
                                                            <option value="Mittwoch" className="bg-[#0a1930] text-white">Mittwoch</option>
                                                            <option value="Donnerstag" className="bg-[#0a1930] text-white">Donnerstag</option>
                                                            <option value="Freitag (bis 13 Uhr)" className="bg-[#0a1930] text-white">Freitag (bis 13 Uhr)</option>
                                                        </select>
                                                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                                    </div>

                                                    {/* Wunschzeit */}
                                                    <div className="relative">
                                                        <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-marke-highlight pointer-events-none" />
                                                        <select 
                                                            value={wunschzeit}
                                                            onChange={(e) => setWunschzeit(e.target.value)}
                                                            className="w-full pl-10 pr-8 py-4 bg-white/5 border border-white/15 rounded-2xl text-white focus:outline-none focus:border-marke-highlight focus:ring-1 focus:ring-marke-highlight transition-all font-medium text-xs sm:text-sm appearance-none cursor-pointer"
                                                            title="Wunschuhrzeit auswählen (Bürozeiten)"
                                                        >
                                                            <option value="Flexibel (zu Bürozeiten)" className="bg-[#0a1930] text-white">Flexibel (zu Bürozeiten)</option>
                                                            <option value="Vormittags (10:00 – 12:00 Uhr)" className="bg-[#0a1930] text-white">Vormittags (10 – 12 Uhr)</option>
                                                            <option value="Mittags (12:00 – 14:00 Uhr)" className="bg-[#0a1930] text-white">Mittags (12 – 14 Uhr)</option>
                                                            <option value="Nachmittags (14:00 – 17:00 Uhr)" className="bg-[#0a1930] text-white">Nachmittags (14 – 17 Uhr)</option>
                                                            <option value="10:00 Uhr" className="bg-[#0a1930] text-white">10:00 Uhr</option>
                                                            <option value="10:30 Uhr" className="bg-[#0a1930] text-white">10:30 Uhr</option>
                                                            <option value="11:00 Uhr" className="bg-[#0a1930] text-white">11:00 Uhr</option>
                                                            <option value="11:30 Uhr" className="bg-[#0a1930] text-white">11:30 Uhr</option>
                                                            <option value="12:00 Uhr" className="bg-[#0a1930] text-white">12:00 Uhr</option>
                                                            <option value="12:30 Uhr" className="bg-[#0a1930] text-white">12:30 Uhr</option>
                                                            <option value="13:00 Uhr" className="bg-[#0a1930] text-white">13:00 Uhr</option>
                                                            <option value="14:00 Uhr (Mo–Do)" className="bg-[#0a1930] text-white">14:00 Uhr (Mo–Do)</option>
                                                            <option value="15:00 Uhr (Mo–Do)" className="bg-[#0a1930] text-white">15:00 Uhr (Mo–Do)</option>
                                                            <option value="16:00 Uhr (Mo–Do)" className="bg-[#0a1930] text-white">16:00 Uhr (Mo–Do)</option>
                                                            <option value="16:30 Uhr (Mo–Do)" className="bg-[#0a1930] text-white">16:30 Uhr (Mo–Do)</option>
                                                        </select>
                                                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Nachrichtenfeld / Anliegen */}
                                            <div className="relative">
                                                <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                                                <textarea 
                                                    rows={3}
                                                    value={nachricht}
                                                    onChange={(e) => setNachricht(e.target.value)}
                                                    placeholder={
                                                        kanal === 'Video-Call'
                                                            ? 'Worum soll es im Video-Call gehen? (z.B. PKV-Vergleich, Beamten-Vorsorge, Dienstunfähigkeit...)'
                                                            : kanal === 'WhatsApp'
                                                            ? 'Was ist dein Anliegen oder deine Frage? (z.B. Tarifcheck, Angebot anfordern...)'
                                                            : 'Dein Anliegen oder deine Fragen (optional)...'
                                                    }
                                                    className="w-full pl-12 pr-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder:text-gray-400 focus:outline-none focus:border-marke-highlight focus:ring-1 focus:ring-marke-highlight transition-all font-medium text-sm sm:text-base resize-none"
                                                />
                                            </div>
                                        </div>

                                        {sendefehler && (
                                            <div className="text-red-300 text-xs font-semibold bg-red-950/60 p-4 rounded-2xl border border-red-500/30 text-center">
                                                {sendefehler}
                                            </div>
                                        )}

                                        {/* Absende-Button */}
                                        <button
                                            type="submit"
                                            disabled={wirdGesendet}
                                            className="w-full py-4 sm:py-5 bg-white text-[#0a1930] rounded-2xl font-black text-base sm:text-lg hover:bg-marke-highlight transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 flex items-center justify-center gap-3 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                                        >
                                            {wirdGesendet ? (
                                                <>
                                                    <Loader2 className="w-5 h-5 animate-spin" />
                                                    <span>Wird übermittelt...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Send className="w-5 h-5" />
                                                    <span>Kostenfreies Infogespräch anfordern</span>
                                                </>
                                            )}
                                        </button>

                                        {/* Vertrauens-Hinweise in der Karte */}
                                        <div className="pt-3 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-2 text-center text-xs text-gray-300">
                                            <div className="flex items-center justify-center gap-1.5 py-1">
                                                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                                                <span>100% kostenfrei</span>
                                            </div>
                                            <div className="flex items-center justify-center gap-1.5 py-1">
                                                <Clock className="w-4 h-4 text-marke-highlight" />
                                                <span>Antwort in 24h</span>
                                            </div>
                                            <div className="col-span-2 sm:col-span-1 flex items-center justify-center gap-1.5 py-1">
                                                <HeartHandshake className="w-4 h-4 text-blue-400" />
                                                <span>Ohne Verkaufsdruck</span>
                                            </div>
                                        </div>
                                    </form>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="kontakt-erfolg"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="relative z-10 text-center py-10 sm:py-16 flex flex-col items-center justify-center"
                                >
                                    <div className="w-20 h-20 rounded-full bg-[#10b981]/20 flex items-center justify-center mb-6 shadow-xl border border-[#10b981]/30">
                                        <Check className="w-10 h-10 text-[#10b981] stroke-[3]" />
                                    </div>
                                    <h3 className="text-2xl sm:text-4xl font-black text-white mb-4 tracking-tight">
                                        Anfrage erfolgreich gesendet!
                                    </h3>
                                    <p className="text-gray-300 text-base sm:text-lg max-w-lg mb-8 leading-relaxed">
                                        Vielen Dank, <span className="font-bold text-white">{name}</span>! Deine Anfrage für ein Infogespräch via <strong className="text-marke-highlight">{kanal}</strong> ist direkt bei Sven Kegler eingegangen. Wir melden uns in Kürze bei dir.
                                    </p>
                                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 max-w-lg text-sm text-gray-300 leading-relaxed mb-8 flex gap-4 text-left items-start shadow-inner">
                                        <HeartHandshake className="w-6 h-6 text-marke-highlight flex-shrink-0 mt-0.5" />
                                        <span>
                                            Wir freuen uns auf den Austausch! Solltest du vorab dringende Fragen haben, erreichst du Sven Kegler jederzeit auch telefonisch oder per WhatsApp.
                                        </span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={formularZuruecksetzen}
                                        className="text-base font-bold text-marke-highlight hover:text-white hover:underline transition-colors cursor-pointer"
                                    >
                                        Weitere Anfrage senden
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default KontaktBereich;

