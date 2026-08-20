import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FormularNav from '@/komponenten/kontakt/FormularNav';
import { UnterseitenHero } from '@/komponenten/layout';
import { usePageMetadata } from '@/hooks/usePageMetadata';

import schadenHeroImg from '@/assets/bilder/013.webp';

const METADATA = {
    title: "Schaden online melden | 24/7 Service | Simply Switch",
    description: "Melde deinen Versicherungsschaden schnell und unkompliziert online bei Simply Switch. Sven Kegler übernimmt die komplette Regulierung mit der Versicherung.",
};

import {
    Check,
    ArrowRight,
    ArrowLeft,
    Car,
    ShieldAlert,
    Home,
    Briefcase,
    FileText,
    Camera,
    X,
    User,
    Mail,
    Phone,
    FileSignature,
    Clock,
    Loader2
} from 'lucide-react';
import { sendeFormular } from '@/lib/mailService';

interface SchadenDatei {
    id: string;
    name: string;
    size: number;
    progress: number;
    status: 'loading' | 'success';
    file?: File;
    vorschauUrl?: string;
    typ: 'bild' | 'pdf';
}

const SchadenMelden = () => {
    usePageMetadata(METADATA);
    const [schritt, setSchritt] = useState(1);
    const [schadensart, setSchadensart] = useState("");
    const [beschreibung, setBeschreibung] = useState("");
    const [schadensdatum, setSchadensdatum] = useState("");
    const [dateien, setDateien] = useState<SchadenDatei[]>([]);
    const [isDragging, setIsDragging] = useState(false);

    // Kontaktdaten
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [telefon, setTelefon] = useState("");
    const [policenNummer, setPolicenNummer] = useState("");
    const [wurdeGesendet, setWurdeGesendet] = useState(false);
    const [wirdGesendet, setWirdGesendet] = useState(false);
    const [sendefehler, setSendefehler] = useState<string | null>(null);
    const [honeypot, setHoneypot] = useState("");
    const [uploadFehler, setUploadFehler] = useState<string | null>(null);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const heuteStr = new Date().toISOString().split('T')[0];

    const schadensarten = [

        { wert: "kfz", label: "Kfz-Schaden / Unfall", icon: Car, beschreibung: "Unfälle, Wildschäden, Glasschäden am Auto" },
        { wert: "haftpflicht", label: "Haftpflichtschaden", icon: ShieldAlert, beschreibung: "Du hast versehentlich Eigentum anderer beschädigt" },
        { wert: "hausrat", label: "Hausrat / Gebäude", icon: Home, beschreibung: "Brand, Leitungswasser, Einbruchdiebstahl, Sturm" },
        { wert: "sonstiges", label: "Sonstiger Schaden", icon: Briefcase, beschreibung: "Rechtsschutz, Unfall, Krankenzusatz, Sonstiges" }
    ];

    const wizardSchritte = [
        { nr: 1, label: "Schadensart", hinweis: "Was ist betroffen?", icon: ShieldAlert },
        { nr: 2, label: "Details", hinweis: "Was ist passiert?", icon: FileText },
        { nr: 3, label: "Belege", hinweis: "Fotos & Dokumente", icon: Camera },
        { nr: 4, label: "Kontakt", hinweis: "Deine Daten", icon: User }
    ];

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const simuliereUpload = (neueDatei: SchadenDatei) => {
        let aktuellerProgress = 0;
        const interval = setInterval(() => {
            aktuellerProgress += 20;
            setDateien((prev) =>
                prev.map(d => d.id === neueDatei.id ? { ...d, progress: aktuellerProgress } : d)
            );

            if (aktuellerProgress >= 100) {
                clearInterval(interval);
                setDateien((prev) =>
                    prev.map(d => d.id === neueDatei.id ? { ...d, status: 'success' as const } : d)
                );
            }
        }, 100);
    };

    const handleDateien = (fileList: FileList) => {
        const neueDateien: SchadenDatei[] = [];
        let fehlerGefunden = false;

        for (let i = 0; i < fileList.length; i++) {
            const file = fileList[i];

            // Validierung: Dateigröße max. 10 MB (10 * 1024 * 1024 Bytes)
            if (file.size > 10 * 1024 * 1024) {
                setUploadFehler(`Die Datei "${file.name}" überschreitet die maximale Größe von 10 MB.`);
                fehlerGefunden = true;
                continue;
            }

            // Validierung: Dateitypen .pdf, .png, .jpg, .jpeg
            const ext = file.name.split('.').pop()?.toLowerCase();
            const erlaubteEndungen = ['pdf', 'png', 'jpg', 'jpeg'];
            const erlaubteMimes = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg'];

            if (!erlaubteEndungen.includes(ext || '') && !erlaubteMimes.includes(file.type)) {
                setUploadFehler(`Das Dateiformat von "${file.name}" wird nicht unterstützt. Bitte lade nur PDF, PNG oder JPG/JPEG hoch.`);
                fehlerGefunden = true;
                continue;
            }

            const istBild = file.type.startsWith('image/');
            const vorschauUrl = istBild ? URL.createObjectURL(file) : undefined;

            const datei: SchadenDatei = {
                id: Math.random().toString(36).substring(2, 9),
                name: file.name,
                size: Math.round(file.size / 1024),
                progress: 0,
                status: 'loading',
                file: file,
                vorschauUrl: vorschauUrl,
                typ: istBild ? 'bild' : 'pdf'
            };
            neueDateien.push(datei);
        }

        if (fehlerGefunden) {
            setTimeout(() => setUploadFehler(null), 5000);
        }

        if (neueDateien.length > 0) {
            setDateien((prev) => [...prev, ...neueDateien]);
            neueDateien.forEach(d => simuliereUpload(d));
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files) {
            handleDateien(e.dataTransfer.files);
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            handleDateien(e.target.files);
        }
    };

    const dateiEntfernen = (id: string) => {
        setDateien((prev) => {
            const zuLoeschen = prev.find(d => d.id === id);
            if (zuLoeschen?.vorschauUrl) {
                URL.revokeObjectURL(zuLoeschen.vorschauUrl);
            }
            return prev.filter(d => d.id !== id);
        });
    };

    const weiter = () => {
        if (schritt < 4) setSchritt(prev => prev + 1);
    };

    const zurück = () => {
        if (schritt > 1) setSchritt(prev => prev - 1);
    };

    const absenden = async (e: React.FormEvent) => {
        e.preventDefault();

        if (honeypot) {
            // Stillschweigend Erfolg vortäuschen
            setWurdeGesendet(true);
            return;
        }

        if (!name || !email || !telefon) return;

        setWirdGesendet(true);
        setSendefehler(null);

        const schadensartLabel = schadensarten.find(s => s.wert === schadensart)?.label || schadensart.toUpperCase();
        const betreff = `⚠️ Neue Schadensmeldung - ${schadensartLabel} (${name})`;

        const echteDateien = dateien
            .map(d => d.file)
            .filter((f): f is File => f !== undefined);

        const ergebnis = await sendeFormular({
            kategorie: `Schadensmeldung (${schadensartLabel})`,
            betreff: betreff,
            name: name,
            email: email,
            telefon: telefon,
            policenNummer: policenNummer,
            schadensart: schadensartLabel,
            schadensdatum: schadensdatum,
            nachricht: beschreibung,
            dateien: echteDateien,
            honeypot: honeypot
        });

        setWirdGesendet(false);

        if (ergebnis.erfolg) {
            setWurdeGesendet(true);
        } else {
            setSendefehler(ergebnis.fehler || 'Übertragung fehlgeschlagen. Bitte versuche es erneut.');
        }
    };

    const radarReset = () => {
        setSchritt(1);
        setSchadensart("");
        setBeschreibung("");
        setSchadensdatum("");
        setDateien([]);
        setName("");
        setEmail("");
        setTelefon("");
        setPolicenNummer("");
        setHoneypot("");
        setUploadFehler(null);
        setSendefehler(null);
        setWirdGesendet(false);
        setWurdeGesendet(false);
    };

    return (
        <main className="relative z-10 overflow-hidden bg-white text-[#2d3748]">
            <UnterseitenHero
                label="Soforthilfe im Schadenfall"
                titel="Schaden digital"
                hervorhebung="schnell melden"
                beschreibung="Ein Schaden ist ärgerlich genug. Melde alle wichtigen Angaben digital und Sven Kegler kümmert sich persönlich um die weitere Abwicklung."
                punkte={[
                    "Schaden Schritt für Schritt erfassen",
                    "Dokumente und Bilder vorbereiten",
                    "Persönliche Rückmeldung erhalten",
                ]}
                bild={schadenHeroImg}
                bildAlt="Sven Kegler als persönlicher Ansprechpartner"
                bildKlasse="unterseiten-hero__bild--kontakt"
                primaer={{ text: "Schaden jetzt melden", href: "#schadenformular" }}
                akzent="rot"
            />

            {/* ─── MULTI-STEP SCHADENSMELDER ─── */}
            <section id="schadenformular" className="py-16 md:py-24 bg-hintergrund-alt relative scroll-mt-24">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">

                    {!wurdeGesendet ? (
                        <div className="bg-white border border-gray-100 rounded-[2rem] md:rounded-[2.5rem] shadow-[0_30px_80px_rgba(2,10,57,0.08)] overflow-hidden grid lg:grid-cols-[340px_1fr]">

                            {/* Schritt-Navigation (Desktop) */}
                            <aside className="relative hidden lg:flex flex-col bg-[#1b3a6b] p-10 overflow-hidden">
                                <div className="absolute -top-28 -right-28 w-72 h-72 rounded-full bg-red-500/15 blur-3xl" aria-hidden="true" />
                                <div className="absolute -bottom-32 -left-24 w-72 h-72 rounded-full bg-[#0253ee]/15 blur-3xl" aria-hidden="true" />

                                <div className="relative">
                                    <span className="text-red-300 font-extrabold text-xs uppercase tracking-widest block mb-2">
                                        Schadensmeldung
                                    </span>
                                    <h3 className="mt-5 text-2xl font-extrabold text-white tracking-tight leading-snug">
                                        In vier Schritten erledigt
                                    </h3>

                                    <ol className="mt-10 space-y-2">
                                        {wizardSchritte.map((ws) => {
                                            const WsIcon = ws.icon;
                                            const erledigt = schritt > ws.nr;
                                            const aktiv = schritt === ws.nr;
                                            return (
                                                <li key={ws.nr}>
                                                    <div className={`flex items-center gap-4 rounded-2xl px-3 py-3 transition-colors duration-300 ${aktiv ? 'bg-white/10' : ''}`}>
                                                        <span className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${erledigt
                                                                ? 'bg-red-500 border-red-500 text-white'
                                                                : aktiv
                                                                    ? 'bg-white border-white text-[#0a1930]'
                                                                    : 'bg-white/5 border-white/10 text-white/40'
                                                            }`}>
                                                            {erledigt ? <Check className="w-5 h-5 stroke-[3]" /> : <WsIcon className="w-5 h-5" />}
                                                        </span>
                                                        <span>
                                                            <span className={`block text-sm font-extrabold ${aktiv || erledigt ? 'text-white' : 'text-white/40'}`}>{ws.label}</span>
                                                            <span className={`block text-xs font-normal ${aktiv ? 'text-white/70' : 'text-white/30'}`}>{ws.hinweis}</span>
                                                        </span>
                                                    </div>
                                                </li>
                                            );
                                        })}
                                    </ol>
                                </div>

                            </aside>

                            {/* Formular-Inhalt */}
                            <div className="flex flex-col p-6 sm:p-10 lg:p-12">

                                {/* Dynamische Fortschrittsanzeige (Desktop & Mobil) */}
                                <div className="mb-8 pb-6 border-b border-gray-100">
                                    <div className="flex justify-between items-center text-xs font-extrabold uppercase tracking-wider mb-2">
                                        <span className="text-[#718096] flex items-center gap-1.5">
                                            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                            Schritt {schritt} von 4: <span className="text-[#0a1930] font-black">{wizardSchritte[schritt - 1].label}</span>
                                        </span>
                                        <span className="text-red-500 font-black">{schritt * 25}% erledigt</span>
                                    </div>
                                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden p-0.5">
                                        <motion.div
                                            className="h-full bg-gradient-to-r from-red-500 to-red-600 rounded-full"
                                            initial={{ width: 0 }}
                                            animate={{ width: `${schritt * 25}%` }}
                                            transition={{ duration: 0.4, ease: 'easeOut' }}
                                        />
                                    </div>
                                </div>


                                <div className="flex-1">
                                    <AnimatePresence mode="wait">
                                        {/* Schritt 1: Schadensart */}
                                        {schritt === 1 && (
                                            <motion.div
                                                key="schritt1"
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                className="space-y-6"
                                            >
                                                <h3 className="font-extrabold text-2xl md:text-3xl text-[#0a1930] tracking-tight mb-2">Welche Schadensart liegt vor?</h3>
                                                <p className="text-sm md:text-base text-[#718096] mb-8 font-normal">Wähle den passenden Bereich aus, um die Schadensmeldung optimal zu starten.</p>

                                                <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
                                                    {schadensarten.map((art) => {
                                                        const Icon = art.icon;
                                                        const istAusgewählt = schadensart === art.wert;
                                                        return (
                                                            <button
                                                                key={art.wert}
                                                                type="button"
                                                                onClick={() => { setSchadensart(art.wert); weiter(); }}
                                                                className={`relative p-6 md:p-7 rounded-2xl border-2 text-left flex flex-col items-start gap-5 transition-all duration-300 group cursor-pointer ${istAusgewählt
                                                                        ? 'border-red-500 bg-red-50/60 shadow-xl shadow-red-500/5'
                                                                        : 'border-gray-100 bg-white shadow-sm hover:border-red-200 hover:shadow-xl hover:-translate-y-1'
                                                                    }`}
                                                            >
                                                                {istAusgewählt && (
                                                                    <span className="absolute top-4 right-4 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white">
                                                                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                                                                    </span>
                                                                )}
                                                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all ${istAusgewählt
                                                                        ? 'bg-red-500 border-red-500 text-white'
                                                                        : 'bg-[#f8f9fc] border-gray-100 text-[#718096] group-hover:text-red-500 group-hover:bg-red-50 group-hover:border-red-100'
                                                                    }`}>
                                                                    <Icon className="w-6 h-6" />
                                                                </div>
                                                                <div>
                                                                    <h4 className="font-extrabold text-base md:text-lg text-[#0a1930]">{art.label}</h4>
                                                                    <p className="text-sm text-[#718096] leading-relaxed font-normal mt-1.5">{art.beschreibung}</p>
                                                                </div>
                                                            </button>
                                                        );
                                                    })}
                                                </div>
                                            </motion.div>
                                        )}

                                        {/* Schritt 2: Details */}
                                        {schritt === 2 && (
                                            <motion.div
                                                key="schritt2"
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                className="space-y-6"
                                            >
                                                <h3 className="font-extrabold text-2xl md:text-3xl text-[#0a1930] tracking-tight mb-2">Was ist genau passiert?</h3>
                                                <p className="text-sm md:text-base text-[#718096] mb-8 font-normal">Beschreibe den Schaden kurz in deinen eigenen Worten.</p>

                                                <div className="space-y-5">
                                                    <div>
                                                        <label className="block text-xs font-extrabold text-[#0a1930] uppercase tracking-wider mb-2">Wann ist der Schaden aufgetreten?</label>
                                                        <input
                                                            type="date"
                                                            required
                                                            max={heuteStr}
                                                            value={schadensdatum}
                                                            onChange={(e) => {
                                                                const gewaehltesDatum = e.target.value;
                                                                if (gewaehltesDatum && gewaehltesDatum > heuteStr) {
                                                                    setSchadensdatum(heuteStr);
                                                                } else {
                                                                    setSchadensdatum(gewaehltesDatum);
                                                                }
                                                            }}
                                                            className="w-full sm:max-w-xs bg-[#f8f9fc] border-2 border-gray-100 rounded-xl px-4 py-3.5 text-[15px] focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10 focus:outline-none transition-all font-medium cursor-pointer"
                                                        />

                                                    </div>
                                                    <div>
                                                        <label className="block text-xs font-extrabold text-[#0a1930] uppercase tracking-wider mb-2">Schadensbeschreibung</label>
                                                        <textarea
                                                            rows={6}
                                                            required
                                                            value={beschreibung}
                                                            onChange={(e) => setBeschreibung(e.target.value)}
                                                            placeholder="Beschreibe z. B. wo es passiert ist, was beschädigt wurde und wie hoch du den Schaden schätzt..."
                                                            className="w-full bg-[#f8f9fc] border-2 border-gray-100 rounded-xl px-4 py-3.5 text-[15px] focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10 focus:outline-none transition-all placeholder:text-gray-400 font-medium resize-none leading-relaxed"
                                                        />
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}

                                        {/* Schritt 3: Bilder- & Belege-Upload */}
                                        {schritt === 3 && (
                                            <motion.div
                                                key="schritt3"
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                className="space-y-6"
                                            >
                                                <h3 className="font-extrabold text-2xl md:text-3xl text-[#0a1930] tracking-tight mb-2">Schadensbilder & Dokumente</h3>
                                                <p className="text-sm md:text-base text-[#718096] mb-8 font-normal">Lade hier Fotos vom Schaden, Rechnungen oder Unfallberichte hoch. Je mehr Belege wir haben, desto schneller zahlt der Versicherer.</p>

                                                {/* Fehler-Banner */}
                                                <AnimatePresence>
                                                    {uploadFehler && (
                                                        <motion.div
                                                            initial={{ opacity: 0, y: -10 }}
                                                            animate={{ opacity: 1, y: 0 }}
                                                            exit={{ opacity: 0, y: -10 }}
                                                            className="flex gap-4 p-4 bg-red-50 border border-red-200 rounded-2xl items-start"
                                                        >
                                                            <ShieldAlert className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                                                            <div>
                                                                <h4 className="font-extrabold text-sm text-[#0a1930] mb-0.5">Fehler beim Hochladen</h4>
                                                                <p className="text-xs text-red-600 leading-relaxed font-semibold">
                                                                    {uploadFehler}
                                                                </p>
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>

                                                {/* Dropzone */}
                                                <div
                                                    onDragOver={handleDragOver}
                                                    onDragLeave={handleDragLeave}
                                                    onDrop={handleDrop}
                                                    onClick={() => fileInputRef.current?.click()}
                                                    className={`border-2 border-dashed rounded-2xl p-10 md:p-14 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${isDragging
                                                            ? 'border-red-500 bg-red-50/60 scale-[0.99]'
                                                            : 'border-gray-200 bg-[#f8f9fc] hover:border-red-300 hover:bg-red-50/40'
                                                        }`}
                                                >
                                                    <input
                                                        type="file"
                                                        ref={fileInputRef}
                                                        onChange={handleFileSelect}
                                                        multiple
                                                        accept=".pdf,.png,.jpg,.jpeg"
                                                        className="hidden"
                                                    />
                                                    <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center mb-5 text-red-500">
                                                        <Camera className="w-6 h-6" />
                                                    </div>
                                                    <span className="font-extrabold text-base text-[#0a1930] text-center mb-1">
                                                        Schadensbilder hierhin ziehen
                                                    </span>
                                                    <span className="text-sm text-[#718096] text-center font-normal">
                                                        oder klicken, um Fotos/PDFs auszuwählen (max. 10 MB)
                                                    </span>
                                                </div>

                                                {/* Dateiliste mit Live-Fotovorschau */}
                                                {dateien.length > 0 && (
                                                    <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
                                                        <div className="text-xs font-extrabold text-[#0a1930] uppercase tracking-wider flex items-center justify-between">
                                                            <span>Ausgewählte Belege ({dateien.length})</span>
                                                            <span className="text-[11px] text-[#718096] font-normal">
                                                                Gesamt: {(dateien.reduce((acc, d) => acc + d.size, 0) / 1024).toFixed(1)} MB
                                                            </span>
                                                        </div>
                                                        {dateien.map((datei) => (
                                                            <div
                                                                key={datei.id}
                                                                className="bg-[#f8f9fc] border border-gray-200/80 p-3 rounded-2xl flex items-center justify-between relative overflow-hidden shadow-sm hover:border-gray-300 transition-all"
                                                            >
                                                                {datei.status === 'loading' && (
                                                                    <div
                                                                        className="absolute left-0 top-0 bottom-0 bg-red-50/40 transition-all duration-300 pointer-events-none"
                                                                        style={{ width: `${datei.progress}%` }}
                                                                    />
                                                                )}
                                                                <div className="flex items-center gap-3.5 relative z-10 min-w-0">
                                                                    {datei.typ === 'bild' && datei.vorschauUrl ? (
                                                                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 border border-gray-200 shadow-sm flex-shrink-0 relative group">
                                                                            <img
                                                                                src={datei.vorschauUrl}
                                                                                alt={datei.name}
                                                                                className="w-full h-full object-cover"
                                                                            />
                                                                        </div>
                                                                    ) : (
                                                                        <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-100 flex flex-col items-center justify-center flex-shrink-0 text-red-600 shadow-sm">
                                                                            <FileText className="w-5 h-5" />
                                                                            <span className="text-[9px] font-black uppercase mt-0.5 tracking-tighter">PDF</span>
                                                                        </div>
                                                                    )}
                                                                    <div className="min-w-0">
                                                                        <div className="font-extrabold text-xs text-[#0a1930] truncate max-w-[180px] sm:max-w-[280px]">
                                                                            {datei.name}
                                                                        </div>
                                                                        <div className="text-[11px] text-[#718096] font-medium mt-0.5 flex items-center gap-2">
                                                                            <span>{datei.size > 1024 ? `${(datei.size / 1024).toFixed(1)} MB` : `${datei.size} KB`}</span>
                                                                            {datei.typ === 'bild' && (
                                                                                <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold text-[9px]">Foto</span>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                <div className="flex items-center gap-2.5 relative z-10 flex-shrink-0">
                                                                    {datei.status === 'loading' ? (
                                                                        <span className="font-bold text-[10px] text-red-500 bg-red-50 px-2 py-1 rounded-full">{datei.progress}%</span>
                                                                    ) : (
                                                                        <div className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
                                                                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                                                                        </div>
                                                                    )}
                                                                    <button
                                                                        type="button"
                                                                        onClick={(e) => { e.stopPropagation(); dateiEntfernen(datei.id); }}
                                                                        className="w-7 h-7 rounded-full bg-white hover:bg-red-50 border border-gray-200 flex items-center justify-center text-[#718096] hover:text-red-600 transition-colors shadow-sm cursor-pointer"
                                                                        title="Datei entfernen"
                                                                    >
                                                                        <X className="w-3.5 h-3.5" />
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </motion.div>
                                        )}

                                        {/* Schritt 4: Kontaktdaten */}
                                        {schritt === 4 && (
                                            <motion.div
                                                key="schritt4"
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                className="space-y-6"
                                            >
                                                <h3 className="font-extrabold text-2xl md:text-3xl text-[#0a1930] tracking-tight mb-2">Wie können wir dich erreichen?</h3>
                                                <p className="text-sm md:text-base text-[#718096] mb-8 font-normal">Hinterlasse uns deine Kontaktdaten. Sven Kegler kontaktiert dich sofort persönlich.</p>

                                                <form onSubmit={absenden} className="space-y-5">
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
                                                    <div className="grid sm:grid-cols-2 gap-5">
                                                        <div>
                                                            <label className="block text-xs font-extrabold text-[#0a1930] uppercase tracking-wider mb-2">Vor- & Nachname</label>
                                                            <div className="relative">
                                                                <User className="w-4 h-4 text-gray-300 absolute left-4 top-1/2 -translate-y-1/2" />
                                                                <input
                                                                    type="text"
                                                                    required
                                                                    value={name}
                                                                    onChange={(e) => setName(e.target.value)}
                                                                    placeholder="z. B. Max Mustermann"
                                                                    className="w-full bg-[#f8f9fc] border-2 border-gray-100 rounded-xl pl-11 pr-4 py-3.5 text-[15px] focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10 focus:outline-none transition-all placeholder:text-gray-400 font-medium"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <label className="block text-xs font-extrabold text-[#0a1930] uppercase tracking-wider mb-2">Telefonnummer</label>
                                                            <div className="relative">
                                                                <Phone className="w-4 h-4 text-gray-300 absolute left-4 top-1/2 -translate-y-1/2" />
                                                                <input
                                                                    type="tel"
                                                                    required
                                                                    value={telefon}
                                                                    onChange={(e) => setTelefon(e.target.value)}
                                                                    placeholder="z. B. 0176 1234567"
                                                                    className="w-full bg-[#f8f9fc] border-2 border-gray-100 rounded-xl pl-11 pr-4 py-3.5 text-[15px] focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10 focus:outline-none transition-all placeholder:text-gray-400 font-medium"
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <label className="block text-xs font-extrabold text-[#0a1930] uppercase tracking-wider mb-2">E-Mail-Adresse</label>
                                                        <div className="relative">
                                                            <Mail className="w-4 h-4 text-gray-300 absolute left-4 top-1/2 -translate-y-1/2" />
                                                            <input
                                                                type="email"
                                                                required
                                                                value={email}
                                                                onChange={(e) => setEmail(e.target.value)}
                                                                placeholder="z. B. name@mail.de"
                                                                className="w-full bg-[#f8f9fc] border-2 border-gray-100 rounded-xl pl-11 pr-4 py-3.5 text-[15px] focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10 focus:outline-none transition-all placeholder:text-gray-400 font-medium"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <label className="block text-xs font-extrabold text-[#0a1930] uppercase tracking-wider mb-2">Versicherungsnummer (optional)</label>
                                                        <div className="relative">
                                                            <FileSignature className="w-4 h-4 text-gray-300 absolute left-4 top-1/2 -translate-y-1/2" />
                                                            <input
                                                                type="text"
                                                                value={policenNummer}
                                                                onChange={(e) => setPolicenNummer(e.target.value)}
                                                                placeholder="z. B. SV-123-456-789 (falls zur Hand)"
                                                                className="w-full bg-[#f8f9fc] border-2 border-gray-100 rounded-xl pl-11 pr-4 py-3.5 text-[15px] focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-500/10 focus:outline-none transition-all placeholder:text-gray-400 font-medium"
                                                            />
                                                        </div>
                                                    </div>
                                                </form>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Buttons Footer */}
                                <div className="mt-10 pt-6 border-t border-gray-100 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between relative z-10">
                                    <button
                                        type="button"
                                        onClick={zurück}
                                        disabled={schritt === 1}
                                        className={`flex items-center justify-center sm:justify-start gap-2 font-bold text-sm py-2 transition-all ${schritt === 1
                                                ? 'text-gray-300 cursor-not-allowed'
                                                : 'text-[#718096] hover:text-[#0a1930] cursor-pointer'
                                            }`}
                                    >
                                        <ArrowLeft className="w-4 h-4" />
                                        <span>Zurück</span>
                                    </button>

                                    {schritt < 4 ? (
                                        <button
                                            type="button"
                                            onClick={weiter}
                                            disabled={schritt === 1 && !schadensart || schritt === 2 && (!beschreibung || !schadensdatum)}
                                            className={`w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-sm md:text-base flex items-center justify-center gap-2 shadow-md transition-all ${(schritt === 1 && schadensart) || (schritt === 2 && beschreibung && schadensdatum) || schritt === 3
                                                    ? 'bg-[#0a1930] hover:bg-[#152a4f] text-white hover:-translate-y-0.5 cursor-pointer'
                                                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                                }`}
                                        >
                                            <span>Weiter</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    ) : (
                                        <div className="flex flex-col sm:items-end gap-2 w-full sm:w-auto">
                                            {sendefehler && (
                                                <div className="text-red-600 text-xs font-semibold bg-red-50 px-3 py-1.5 rounded-lg border border-red-200">
                                                    {sendefehler}
                                                </div>
                                            )}
                                            <button
                                                type="button"
                                                onClick={absenden}
                                                disabled={!name || !email || !telefon || wirdGesendet}
                                                className={`w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-sm md:text-base flex items-center justify-center gap-2 shadow-lg transition-all ${name && email && telefon && !wirdGesendet
                                                        ? 'bg-red-500 hover:bg-red-600 text-white hover:-translate-y-0.5 cursor-pointer'
                                                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                                    }`}
                                            >
                                                {wirdGesendet ? (
                                                    <>
                                                        <Loader2 className="w-5 h-5 animate-spin" />
                                                        <span>Wird sicher übertragen...</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <span>Schaden jetzt verbindlich melden</span>
                                                        <ArrowRight className="w-4 h-4" />
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                        </div>
                    ) : (
                        // Erfolgsscreen
                        <motion.div
                            key="erfolgreich"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="max-w-3xl mx-auto bg-white border border-gray-100 rounded-[2.5rem] p-10 md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.03)] text-center flex flex-col items-center justify-center"
                        >
                            <div className="w-20 h-20 rounded-full bg-[#10b981]/10 flex items-center justify-center mb-8 shadow-md border border-[#10b981]/20">
                                <Check className="w-10 h-10 text-[#10b981] stroke-[3]" />
                            </div>
                            <h3 className="font-extrabold text-3xl text-[#0a1930] mb-4 tracking-tight">Schadensmeldung erfolgreich übermittelt!</h3>
                            <p className="text-[#4a5568] text-base max-w-lg mb-8 leading-relaxed font-normal">
                                Hallo <span className="font-bold text-[#0a1930]">{name}</span>, dein Schaden inklusive aller {dateien.length > 0 ? `${dateien.length} hochgeladenen Belege/Fotos` : 'Angaben'} wurde sicher direkt an Sven Kegler übertragen.
                            </p>

                            <div className="bg-[#f8f9fc] border border-gray-100 rounded-3xl p-6 md:p-8 max-w-xl text-left flex gap-5 items-start mb-8 shadow-sm">
                                <Clock className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="font-extrabold text-sm text-[#0a1930] mb-2">So geht es jetzt weiter:</h4>
                                    <p className="text-xs text-[#718096] leading-relaxed font-normal space-y-1.5">
                                        <span className="block"><strong>1. Schadensprüfung:</strong> Sven Kegler prüft deine Angaben und alle Belege sorgfältig auf Vollständigkeit.</span>
                                        <span className="block"><strong>2. Persönliche Rückmeldung:</strong> Du erhältst in der Regel innerhalb von <strong>24 bis 48 Stunden</strong> (an Werktagen zu unseren regulären Bürozeiten) eine persönliche Rückmeldung unter <span className="font-bold text-[#0a1930]">{telefon}</span>.</span>
                                        <span className="block"><strong>3. Voller Maklerservice:</strong> Wir übernehmen den gesamten Schriftverkehr und die Regulierung mit der Versicherung für dich.</span>
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={radarReset}
                                className="font-bold text-sm text-[#1e5adb] hover:text-[#1546b3] transition-colors cursor-pointer"
                            >
                                Neue Schadensmeldung starten
                            </button>
                        </motion.div>

                    )}
                </div>
            </section>


            {/* Raster zur Alternativ-Navigation */}
            <FormularNav />

        </main>
    );
};

export default SchadenMelden;
