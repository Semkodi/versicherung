type ChatStepValue =
    | 'idle'
    | 'chooseCategory'
    | 'chooseCategoryDetail'
    | 'askName'
    | 'askEmail'
    | 'askPhone'
    | 'chooseContactMethod'
    | 'confirmSend'
    | 'completed';

export type BotFlowUserData = {
    category: string;
    subCategory: string;
    name: string;
    email: string;
    phone: string;
    channel: string;
};

const askEmailText = 'Wie lautet deine E-Mail-Adresse für die Auswertung und Unterlagen?';

export const botFlow = {
    welcome: {
        text: 'Hallo! Ich bin dein digitaler Simply Switch Assistent. 👋 Wie kann ich dir heute weiterhelfen?',
        options: ['Beamtenversicherung', 'Private Vorsorge & Schutz', 'Schaden online melden', 'Allgemeine Frage'] as const
    },
    categoryResponses: {
        Beamtenversicherung: {
            text: 'Hervorragend! In welchem Beamtenstatus befindest du dich aktuell?',
            options: ['Anwärter / Referendar', 'Beamter auf Probe / Lebenszeit', 'Beihilfe & Heilfürsorge'] as const,
            nextStep: 'chooseCategoryDetail' as ChatStepValue
        },
        'Private Vorsorge & Schutz': {
            text: 'Sehr gerne! Welcher Bereich steht bei dir im Fokus?',
            options: ['Private Krankenversicherung (PKV)', 'Berufsunfähigkeit (BU)', 'Haftpflicht & Hausrat'] as const,
            nextStep: 'chooseCategoryDetail' as ChatStepValue
        },
        'Schaden online melden': {
            text: 'Einen Schaden kannst du bei uns rund um die Uhr direkt online inklusive Fotoupload einreichen. Möchtest du direkt zum Online-Schadensmelder oder eine Nachricht hinterlassen?',
            options: ['Zum 24/7 Schadensmelder', 'Nachricht an Sven Kegler'] as const,
            nextStep: 'chooseCategoryDetail' as ChatStepValue
        },
        'Allgemeine Frage': {
            text: 'Kein Problem! Worum geht es bei deiner Frage?',
            options: ['Tarif- & Beitragsvergleich', 'Digitale Vertragsmappe (simplr)', 'Termin vereinbaren'] as const,
            nextStep: 'chooseCategoryDetail' as ChatStepValue
        }
    } as Record<string, { text: string; options: readonly string[]; nextStep: ChatStepValue }> ,
    askName: 'Verstanden. Wie dürfen wir dich nennen? (Vor- und Nachname)',
    askEmail: askEmailText,
    askPhone: 'Wie lautet deine Telefonnummer? (optional)',
    contactMethod: {
        text: 'Wie möchtest du am liebsten beraten werden?',
        options: ['Online-Video (Teams/Zoom)', 'E-Mail', 'Telefonisch (optional)'] as const
    },
    confirmSendOptions: ['Ja, Anfrage senden', 'Daten korrigieren'] as const,
    askNameAfterDetails: 'Perfekt. Um dein Anliegen optimal vorzubereiten: Wie dürfen wir dich nennen? (Vor- und Nachname)',
    invalidSelection: 'Ich habe die Auswahl nicht verstanden. Bitte wähle eine Option aus.',
    invalidEmail: 'Das sieht nicht wie eine gültige E-Mail aus. Magst du sie nochmal kurz prüfen?',
    completed: 'Vielen Dank! Deine Nachricht wurde sicher übertragen. Sven Kegler meldet sich persönlich bei dir.',
    unexpectedText: 'Ich bin ein digitaler Assistent und folge einem festen Ablauf. Bitte wähle eine der Optionen oder beantworte die Fragen oben.',
    requestSent: '✅ Deine Anfrage wurde erfolgreich empfangen! Sven Kegler wird sich zeitnah persönlich per E-Mail bei dir melden. Vielen Dank für dein Vertrauen!',
    sendError: 'Leider gab es ein technisches Problem beim Senden deiner Anfrage. Bitte versuche es später noch einmal oder schreibe uns direkt per E-Mail an info@simply-switch.de!',
    restartPrompt: {
        text: 'Kein Problem. Starten wir noch einmal kurz von vorn. Was ist dein Anliegen?',
        options: ['Beamtenversicherung', 'Private Vorsorge & Schutz', 'Schaden online melden', 'Allgemeine Frage'] as const
    },
    categoryAreaPrompt: 'In welchem Bereich bist du tätig?',
    categoryAreaOptions: ['Lehramt / Schule', 'Polizei / Zoll / Justiz', 'Verwaltung', 'Sonstiges'] as const,
    inputPlaceholder: 'Nachricht schreiben...',
    createAskEmail: (firstName: string) => `Freut mich, ${firstName}! ${askEmailText}`,
    createSummary: (data: BotFlowUserData, channel: string) =>
        `Danke! Hier ist eine Zusammenfassung deiner Anfrage:\n\n📍 Bereich: ${data.category}\n📎 Details: ${data.subCategory || 'Keine Angabe'}\n👤 Name: ${data.name}\n📧 E-Mail: ${data.email}\n📱 Tel: ${data.phone}\n💬 Kanal: ${channel}\n\nSoll ich diese Anfrage so an Sven Kegler senden?`
};
