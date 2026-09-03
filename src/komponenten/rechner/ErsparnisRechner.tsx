import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
    PiggyBank, 
    TrendingDown, 
    ShieldCheck, 
    ArrowRight, 
    Users, 
    User, 
    HeartHandshake,
    CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';

type HaushaltsTyp = 'single' | 'paar' | 'familie';

interface VertragOption {
    id: string;
    label: string;
    iconText: string;
    durchschnittMonat: number;
    sparpotenzialProzent: number;
}

const VERTRAGS_OPTIONEN: VertragOption[] = [
    { id: 'kfz', label: 'Kfz-Versicherung', iconText: '🚗', durchschnittMonat: 65, sparpotenzialProzent: 32 },
    { id: 'haftpflicht', label: 'Privathaftpflicht', iconText: '🛡️', durchschnittMonat: 9, sparpotenzialProzent: 28 },
    { id: 'hausrat', label: 'Hausrat & Glas', iconText: '🏠', durchschnittMonat: 18, sparpotenzialProzent: 30 },
    { id: 'rechtsschutz', label: 'Rechtsschutz', iconText: '⚖️', durchschnittMonat: 28, sparpotenzialProzent: 25 },
    { id: 'bu', label: 'Berufsunfähigkeit / Unfall', iconText: '💼', durchschnittMonat: 75, sparpotenzialProzent: 20 },
    { id: 'zahn', label: 'Zahnzusatz / Krankenzusatz', iconText: '🦷', durchschnittMonat: 24, sparpotenzialProzent: 22 },
];

export const ErsparnisRechner: React.FC = () => {
    const [haushalt, setHaushalt] = useState<HaushaltsTyp>('single');
    const [gewaehlteVertraege, setGewaehlteVertraege] = useState<string[]>(['kfz', 'haftpflicht', 'hausrat']);

    const toggleVertrag = (id: string) => {
        setGewaehlteVertraege(prev => 
            prev.includes(id) 
                ? prev.filter(v => v !== id)
                : [...prev, id]
        );
    };

    // Haushaltsmultiplikator
    const haushaltsMultiplikator = haushalt === 'single' ? 1.0 : haushalt === 'paar' ? 1.45 : 1.85;

    // Berechnung
    const basisSummeMonat = gewaehlteVertraege.reduce((sum, id) => {
        const option = VERTRAGS_OPTIONEN.find(v => v.id === id);
        return sum + (option ? option.durchschnittMonat : 0);
    }, 0) * haushaltsMultiplikator;

    const ersparnisMonat = Math.round(basisSummeMonat * 0.28);
    const ersparnisJahr = ersparnisMonat * 12;
    const ersparnis5Jahre = ersparnisJahr * 5;

    return (
        <section className="py-20 lg:py-28 bg-gradient-to-b from-[#f8f9fc] via-white to-[#eef2f9] relative overflow-hidden" id="ersparnis-rechner">
            {/* Hintergrund-Dekoration */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-marke-primaer/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-14">
                    <span className="text-marke-primaer font-extrabold text-xs sm:text-sm uppercase tracking-widest block mb-3">
                        Interaktiver Optimierungs-Check
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0a1930] tracking-tight mb-4">
                        Wie viel kannst du <br className="hidden sm:inline" />
                        <span className="bg-gradient-to-r from-marke-primaer to-[#4f46e5] bg-clip-text text-transparent">
                            jährlich einsparen?
                        </span>
                    </h2>
                    <p className="text-base sm:text-lg text-[#718096] font-normal leading-relaxed">
                        Durch den automatischen VEMA-Marktvergleich optimieren wir bestehende Verträge bei mindestens gleichem oder deutlich besserem Schutz.
                    </p>
                </div>

                {/* Haupt-Rechner Card */}
                <div className="grid lg:grid-cols-12 gap-8 items-stretch">
                    {/* Linke Seite: Konfigurator */}
                    <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-gray-200/80 shadow-[0_15px_40px_rgba(0,0,0,0.04)] flex flex-col justify-between">
                        <div>
                            {/* Schritt 1: Haushaltstyp */}
                            <div className="mb-8">
                                <label className="block text-xs font-black text-[#0a1930] uppercase tracking-wider mb-3">
                                    1. Wähle deinen Haushalt
                                </label>
                                <div className="grid grid-cols-3 gap-3">
                                    {[
                                        { id: 'single' as HaushaltsTyp, label: 'Single', icon: User },
                                        { id: 'paar' as HaushaltsTyp, label: 'Paar', icon: HeartHandshake },
                                        { id: 'familie' as HaushaltsTyp, label: 'Familie', icon: Users },
                                    ].map((item) => {
                                        const Icon = item.icon;
                                        const istAktiv = haushalt === item.id;
                                        return (
                                            <button
                                                key={item.id}
                                                type="button"
                                                onClick={() => setHaushalt(item.id)}
                                                className={`py-3.5 px-3 rounded-2xl border-2 flex flex-col items-center justify-center gap-1.5 transition-all text-xs font-black cursor-pointer ${
                                                    istAktiv 
                                                        ? 'bg-marke-primaer text-white border-marke-primaer shadow-md shadow-marke-primaer/20 scale-[1.02]' 
                                                        : 'bg-[#f8f9fc] text-[#0a1930] border-gray-100 hover:border-gray-300'
                                                }`}
                                            >
                                                <Icon className={`w-5 h-5 ${istAktiv ? 'text-white' : 'text-marke-primaer'}`} />
                                                <span>{item.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Schritt 2: Verträge auswählen */}
                            <div>
                                <div className="flex items-center justify-between mb-3">
                                    <label className="text-xs font-black text-[#0a1930] uppercase tracking-wider">
                                        2. Welche Verträge besitzt du aktuell?
                                    </label>
                                    <span className="text-xs font-bold text-marke-primaer">
                                        {gewaehlteVertraege.length} ausgewählt
                                    </span>
                                </div>
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {VERTRAGS_OPTIONEN.map((vertrag) => {
                                        const istGewaehlt = gewaehlteVertraege.includes(vertrag.id);
                                        return (
                                            <button
                                                key={vertrag.id}
                                                type="button"
                                                onClick={() => toggleVertrag(vertrag.id)}
                                                className={`p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                                                    istGewaehlt 
                                                        ? 'bg-blue-50/60 border-marke-primaer text-[#0a1930] shadow-sm' 
                                                        : 'bg-[#f8f9fc] border-gray-100 text-[#718096] hover:border-gray-200'
                                                }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <span className="text-xl">{vertrag.iconText}</span>
                                                    <span className="text-xs sm:text-sm font-extrabold text-[#0a1930]">
                                                        {vertrag.label}
                                                    </span>
                                                </div>
                                                <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                                                    istGewaehlt 
                                                        ? 'bg-marke-primaer border-marke-primaer text-white' 
                                                        : 'border-gray-300 bg-white'
                                                }`}>
                                                    {istGewaehlt && <CheckCircle2 className="w-3.5 h-3.5" />}
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Hinweis */}
                        <div className="mt-8 pt-6 border-t border-gray-100 flex items-center gap-3 text-xs text-[#718096]">
                            <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                            <span>
                                <strong>Garantie:</strong> Keine Leistungseinbußen. Bei Sven Kegler wird stets nach Best-Leistungs-Garantie optimiert.
                            </span>
                        </div>
                    </div>

                    {/* Rechte Seite: Ergebnis & CTA */}
                    <div className="lg:col-span-5 bg-gradient-to-br from-[#0a1930] via-[#0e2142] to-[#142850] rounded-3xl p-8 sm:p-10 text-white flex flex-col justify-between shadow-[0_20px_50px_rgba(10,25,48,0.3)] relative overflow-hidden">
                        {/* Glow */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-marke-primaer/20 rounded-full blur-[70px] pointer-events-none" />

                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-8">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-emerald-400 text-xs font-black uppercase tracking-wider border border-white/10">
                                    <TrendingDown className="w-3.5 h-3.5" />
                                    Dein Sparpotenzial
                                </span>
                                <PiggyBank className="w-7 h-7 text-marke-highlight" />
                            </div>

                            {/* Große Sparzahl */}
                            <div className="mb-6">
                                <span className="text-xs uppercase font-bold text-gray-400 block mb-1">
                                    Geschätzte jährliche Ersparnis
                                </span>
                                <motion.div 
                                    key={ersparnisJahr}
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight"
                                >
                                    ca. {ersparnisJahr.toLocaleString('de-DE')} €
                                    <span className="text-xl sm:text-2xl text-emerald-400 font-bold ml-2">/ Jahr</span>
                                </motion.div>
                            </div>

                            {/* 5-Jahres Prognose Kachel */}
                            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-8 backdrop-blur-md">
                                <div className="flex items-center justify-between text-xs text-gray-300 mb-1 font-medium">
                                    <span>Ersparnis auf 5 Jahre gerechnet:</span>
                                    <span className="text-sm font-black text-emerald-400">
                                        ca. {ersparnis5Jahre.toLocaleString('de-DE')} €
                                    </span>
                                </div>
                                <p className="text-[11px] text-gray-400 leading-relaxed">
                                    Geld, das du in deine Altersvorsorge oder Freizeit investieren kannst.
                                </p>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="space-y-3 relative z-10 pt-4">
                            <Link
                                to="/termin-vereinbaren"
                                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-marke-primaer to-blue-600 hover:from-blue-600 hover:to-marke-primaer text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-marke-primaer/30 hover:scale-[1.02] transition-all cursor-pointer"
                            >
                                <span>Ersparnis jetzt prüfen lassen</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                to="/rueckruf-anfordern"
                                className="w-full py-3 px-6 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all border border-white/10 cursor-pointer"
                            >
                                <span>Oder Rückruf anfordern</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ErsparnisRechner;
