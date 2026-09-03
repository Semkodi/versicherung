import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUp, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';
import { botFlow, type BotFlowUserData } from './chatFlow';
import { sendeFormular } from '@/lib/mailService';

type Nachricht = {
    id: string;
    text: string;
    sender: 'bot' | 'user';
    timestamp: Date;
    type?: 'text' | 'options' | 'summary';
    options?: string[];
};

const ChatStep = {
    Idle: 'idle',
    ChooseCategory: 'chooseCategory',
    ChooseCategoryDetail: 'chooseCategoryDetail',
    AskName: 'askName',
    AskEmail: 'askEmail',
    AskPhone: 'askPhone',
    ChooseContactMethod: 'chooseContactMethod',
    ConfirmSend: 'confirmSend',
    Completed: 'completed'
} as const;

type ChatStep = (typeof ChatStep)[keyof typeof ChatStep];

const initialUserData: BotFlowUserData = {
    category: '',
    subCategory: '',
    name: '',
    email: '',
    phone: '',
    channel: ''
};

const getId = () =>
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : Math.random().toString(36).substring(2, 11);

const Chatbot: React.FC = () => {
    const [istOffen, setIstOffen] = useState(false);
    const [nachrichten, setNachrichten] = useState<Nachricht[]>([]);
    const [eingabeWert, setEingabeWert] = useState('');
    const [tipptGerade, setTipptGerade] = useState(false);
    const [schritt, setSchritt] = useState<ChatStep>(ChatStep.Idle);
    const [benutzerDaten, setBenutzerDaten] = useState<BotFlowUserData>(initialUserData);

    const nachrichtenEndeRef = useRef<HTMLDivElement>(null);
    const botTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (botTimeoutRef.current) {
                clearTimeout(botTimeoutRef.current);
            }
        };
    }, []);

    const scrollToBottom = useCallback(() => {
        nachrichtenEndeRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [nachrichten, tipptGerade, scrollToBottom]);

    const addMessage = useCallback((message: Nachricht) => {
        setNachrichten(prev => [...prev, message]);
    }, []);

    const sendBotMessage = useCallback(
        (text: string, options?: readonly string[]) => {
            setTipptGerade(true);
            const delay = Math.min(Math.max(text.length * 15, 600), 1800);
            botTimeoutRef.current = setTimeout(() => {
                setTipptGerade(false);
                addMessage({
                    id: getId(),
                    text,
                    sender: 'bot',
                    timestamp: new Date(),
                    type: options ? 'options' : 'text',
                    options: options ? [...options] : undefined
                });
                botTimeoutRef.current = null;
            }, delay);
        },
        [addMessage]
    );

    const handleOpenChat = useCallback(() => {
        setIstOffen(true);
        if (nachrichten.length === 0) {
            sendBotMessage(botFlow.welcome.text, botFlow.welcome.options);
            setSchritt(ChatStep.ChooseCategory);
        }
    }, [nachrichten.length, sendBotMessage]);

    // Globaler Event Listener um den Chatbot aus Menü / Footer zu öffnen
    useEffect(() => {
        const handler = () => {
            handleOpenChat();
        };
        window.addEventListener('open-chatbot', handler);
        return () => window.removeEventListener('open-chatbot', handler);
    }, [handleOpenChat]);

    const updateUserData = useCallback((updates: Partial<BotFlowUserData>) => {
        setBenutzerDaten(prev => ({ ...prev, ...updates }));
    }, []);

    const sendUserMessage = useCallback(
        (text: string) => {
            addMessage({
                id: getId(),
                text,
                sender: 'user',
                timestamp: new Date()
            });
        },
        [addMessage]
    );

    const handleCategoryChoice = useCallback(
        (chosenCategory: string) => {
            const categoryData = botFlow.categoryResponses[chosenCategory];
            if (categoryData) {
                updateUserData({ category: chosenCategory });
                sendBotMessage(categoryData.text, categoryData.options);
                setSchritt(ChatStep.ChooseCategoryDetail);
            } else {
                updateUserData({ category: chosenCategory });
                sendBotMessage(botFlow.askName);
                setSchritt(ChatStep.AskName);
            }
        },
        [sendBotMessage, updateUserData]
    );

    const handleCategoryDetailChoice = useCallback(
        (chosenDetail: string) => {
            if (chosenDetail === 'Zum 24/7 Schadensmelder') {
                window.location.href = '/schaden-melden';
                return;
            }
            updateUserData({ subCategory: chosenDetail });
            sendBotMessage(botFlow.askName);
            setSchritt(ChatStep.AskName);
        },
        [sendBotMessage, updateUserData]
    );

    const handleAskName = useCallback(
        (name: string) => {
            updateUserData({ name });
            sendBotMessage(botFlow.askEmail);
            setSchritt(ChatStep.AskEmail);
        },
        [sendBotMessage, updateUserData]
    );

    const handleAskEmail = useCallback(
        (email: string) => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                sendBotMessage(botFlow.invalidEmail);
                return;
            }
            updateUserData({ email });
            sendBotMessage(botFlow.askPhone);
            setSchritt(ChatStep.AskPhone);
        },
        [sendBotMessage, updateUserData]
    );

    const handleAskPhone = useCallback(
        (phone: string) => {
            updateUserData({ phone });
            sendBotMessage(botFlow.contactMethod.text, botFlow.contactMethod.options);
            setSchritt(ChatStep.ChooseContactMethod);
        },
        [sendBotMessage, updateUserData]
    );

    const handleContactMethodChoice = useCallback(
        (channel: string) => {
            updateUserData({ channel });
            const summary = botFlow.createSummary({ ...benutzerDaten, channel }, channel);
            sendBotMessage(summary, botFlow.confirmSendOptions);
            setSchritt(ChatStep.ConfirmSend);
        },
        [benutzerDaten, sendBotMessage, updateUserData]
    );

    const resetChat = useCallback(() => {
        setNachrichten([]);
        setBenutzerDaten(initialUserData);
        setSchritt(ChatStep.Idle);
        setIstOffen(false);
    }, []);

    const handleConfirmSendChoice = useCallback(
        async (answer: string) => {
            if (answer.toLowerCase().includes('senden') || answer.toLowerCase().includes('ja')) {
                setTipptGerade(true);
                try {
                    const antwort = await sendeFormular({
                        kategorie: 'Chatbot-Anfrage',
                        betreff: `💬 Neue Chatbot-Anfrage von ${benutzerDaten.name || 'Interessent'} [${benutzerDaten.category}]`,
                        name: benutzerDaten.name || 'Chatbot-Nutzer',
                        email: benutzerDaten.email || 'keine-email@simply-switch.de',
                        telefon: benutzerDaten.phone || undefined,
                        nachricht: `Bereich / Sparte: ${benutzerDaten.category}\nDetails: ${benutzerDaten.subCategory || 'Keine Angabe'}\nGewünschter Beratungsweg: ${benutzerDaten.channel || 'Nicht angegeben'}`
                    });

                    setTipptGerade(false);
                    if (antwort.erfolg) {
                        sendBotMessage(botFlow.requestSent);
                    } else {
                        sendBotMessage(botFlow.sendError);
                    }
                } catch {
                    setTipptGerade(false);
                    sendBotMessage(botFlow.sendError);
                }
                setSchritt(ChatStep.Completed);
            } else {
                sendBotMessage('Kein Problem! Lass uns deine Daten korrigieren.', ['Neu starten']);
                setSchritt(ChatStep.Completed);
            }
        },
        [benutzerDaten, sendBotMessage]
    );

    const handleOptionClick = useCallback(
        (optionText: string) => {
            sendUserMessage(optionText);

            switch (schritt) {
                case ChatStep.ChooseCategory:
                    handleCategoryChoice(optionText);
                    break;
                case ChatStep.ChooseCategoryDetail:
                    handleCategoryDetailChoice(optionText);
                    break;
                case ChatStep.ChooseContactMethod:
                    handleContactMethodChoice(optionText);
                    break;
                case ChatStep.ConfirmSend:
                    handleConfirmSendChoice(optionText);
                    break;
                case ChatStep.Completed:
                    resetChat();
                    break;
                default:
                    break;
            }
        },
        [
            schritt,
            sendUserMessage,
            handleCategoryChoice,
            handleCategoryDetailChoice,
            handleContactMethodChoice,
            handleConfirmSendChoice,
            resetChat
        ]
    );

    const handleCompletedText = useCallback(() => {
        sendBotMessage('Möchtest du das Gespräch neu starten?', ['Neu starten']);
    }, [sendBotMessage]);

    const handleUnexpectedText = useCallback(() => {
        sendBotMessage(botFlow.unexpectedText);
    }, [sendBotMessage]);

    const textHandlerMap = useMemo(
        () => ({
            [ChatStep.AskName]: handleAskName,
            [ChatStep.AskEmail]: handleAskEmail,
            [ChatStep.AskPhone]: handleAskPhone,
            [ChatStep.Completed]: () => handleCompletedText()
        }) as Partial<Record<ChatStep, (value: string) => void>>,
        [handleAskName, handleAskEmail, handleAskPhone, handleCompletedText]
    );

    const handleTextSubmit = useCallback(
        (event?: React.FormEvent) => {
            event?.preventDefault();
            const text = eingabeWert.trim();
            if (!text) return;

            sendUserMessage(text);
            setEingabeWert('');

            const handler = textHandlerMap[schritt] ?? handleUnexpectedText;
            handler(text);
        },
        [eingabeWert, handleUnexpectedText, sendUserMessage, schritt, textHandlerMap]
    );

    return (
        <AnimatePresence>
            {istOffen && (
                <>
                    {/* Backdrop auf Mobilgeräten */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIstOffen(false)}
                        className="fixed inset-0 bg-black/40 backdrop-blur-xs z-[9998] md:hidden"
                    />

                    {/* Chat Modal Dialog */}
                    <motion.div
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 30, scale: 0.95 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 w-[calc(100vw-32px)] sm:w-[380px] max-w-[400px] h-[580px] max-h-[85vh] bg-white rounded-3xl shadow-2xl border border-slate-200 z-[9999] flex flex-col overflow-hidden font-sans"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Digitaler Beratungsassistent"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-marke-sekundaer to-marke-akzent p-4 sm:p-5 flex items-center justify-between shadow-sm">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-marke-primaer flex items-center justify-center shadow-md">
                                    <Shield className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-sm">Digitaler Berater</h3>
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                        <span className="text-white/70 text-[10px] font-semibold uppercase tracking-wider">Simply Switch</span>
                                    </div>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setIstOffen(false)}
                                className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                                aria-label="Chat schließen"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Nachrichtenverlauf */}
                        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5 bg-slate-50/60" aria-live="polite">
                            {nachrichten.map((msg, idx) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={cn('flex flex-col', msg.sender === 'user' ? 'items-end' : 'items-start')}
                                >
                                    <div className={cn(
                                        'p-3.5 rounded-2xl text-[13px] leading-relaxed max-w-[88%] shadow-xs',
                                        msg.sender === 'user'
                                            ? 'bg-marke-primaer text-white rounded-br-none'
                                            : 'bg-white border border-slate-200/80 text-text-haupt rounded-bl-none'
                                    )}>
                                        {msg.text.split('\n').map((zeile, index, array) => (
                                            <React.Fragment key={index}>
                                                {zeile}
                                                {index < array.length - 1 && <br />}
                                            </React.Fragment>
                                        ))}
                                    </div>

                                    {msg.sender === 'bot' && msg.options && idx === nachrichten.length - 1 && (
                                        <div className="mt-3 flex flex-wrap gap-1.5">
                                            {msg.options.map(option => (
                                                <button
                                                    key={option}
                                                    type="button"
                                                    onClick={() => handleOptionClick(option)}
                                                    className="px-3.5 py-1.5 rounded-xl border border-marke-primaer/40 text-marke-primaer text-xs font-bold transition-all bg-white hover:bg-marke-primaer hover:text-white hover:border-marke-primaer shadow-xs active:scale-95 cursor-pointer"
                                                >
                                                    {option}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </motion.div>
                            ))}

                            {tipptGerade && (
                                <div className="flex gap-1 p-2.5 bg-white border border-slate-200/80 rounded-xl w-12 items-center justify-center">
                                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                                </div>
                            )}
                            <div ref={nachrichtenEndeRef} />
                        </div>

                        {/* Eingabeleiste */}
                        <form onSubmit={handleTextSubmit} className="p-3 bg-white border-t border-slate-100 flex gap-2">
                            <input
                                type="text"
                                value={eingabeWert}
                                onChange={event => setEingabeWert(event.target.value)}
                                placeholder={botFlow.inputPlaceholder}
                                autoComplete="off"
                                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:ring-1 focus:ring-marke-primaer focus:border-marke-primaer focus:outline-none"
                            />
                            <button
                                type="submit"
                                disabled={!eingabeWert.trim()}
                                className={cn(
                                    'w-9 h-9 rounded-xl flex items-center justify-center transition-all cursor-pointer',
                                    eingabeWert.trim() ? 'bg-marke-primaer text-white hover:bg-marke-primaer-hover shadow-xs' : 'bg-slate-100 text-slate-300'
                                )}
                                aria-label="Nachricht senden"
                            >
                                <ArrowUp className="w-4 h-4" />
                            </button>
                        </form>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default Chatbot;
