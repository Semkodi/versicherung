import { usePageMetadata } from '@/hooks/usePageMetadata';
import {
  Heldenbereich,
  VertrauensLeiste,
  Zielgruppen,
  WarumSimplySwitch,
  Bewertungen,
  SoArbeiteIch,
  OrdnerCheck,
  AppVorteile,
  ServiceVersprechen,
  BlogWissen,
  FAQ,
  VergleichMaklerDirekt
} from '@/komponenten/home';

import { BedarfsRadar } from '@/komponenten/rechner';
import { KontaktBereich } from '@/komponenten/kontakt';
import { ScrollReveal, StructuredData } from '@/komponenten/layout';

const METADATA = {
    title: "Simply Switch • Sven Kegler | Freier Versicherungsmakler & Online-Beratung",
    description: "Dein freier Versicherungsmakler Simply Switch. 100% digitale & persönliche Online-Beratung deutschlandweit sowie vor Ort in Elbtal. Jetzt informieren!",
};

const SCHEMA_DATA = {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    "@id": "https://simply-switch.de/#insuranceagency",
    "name": "simply switch Versicherungsmakler Sven Kegler",
    "legalName": "simply switch Versicherungsmakler Sven Kegler",
    "alternateName": ["Simply Switch", "Sven Kegler Versicherungsmakler"],
    "brand": {
        "@type": "Brand",
        "name": "Simply Switch",
        "logo": "https://simply-switch.de/assets/logo_simply.png"
    },
    "founder": {
        "@type": "Person",
        "name": "Sven Kegler",
        "jobTitle": "Unabhängiger Versicherungsmakler"
    },
    "image": "https://simply-switch.de/assets/logo_simply.png",
    "url": "https://simply-switch.de/",
    "telephone": "+4964362869917",
    "email": "kegler@simply-switch.de",
    "priceRange": "kostenfrei für Kunden",
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "Kirchstraße 10",
        "addressLocality": "Elbtal",
        "postalCode": "65627",
        "addressRegion": "Hessen",
        "addressCountry": "DE"
    },
    "geo": {
        "@type": "GeoCoordinates",
        "latitude": 50.518,
        "longitude": 8.083
    },
    "openingHoursSpecification": [
        {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday"],
            "opens": "10:00",
            "closes": "17:00"
        },
        {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": "Friday",
            "opens": "10:00",
            "closes": "13:00"
        }
    ],
    "areaServed": [
        {
            "@type": "Country",
            "name": "DE",
            "description": "Deutschlandweite digitale Online-Videoberatung (z.B. Berlin, München, Hamburg, Frankfurt, Köln)"
        },
        {
            "@type": "AdministrativeArea",
            "name": "Hessen"
        },
        {
            "@type": "AdministrativeArea",
            "name": "Rheinland-Pfalz"
        },
        {
            "@type": "City",
            "name": "Berlin"
        },
        {
            "@type": "City",
            "name": "Frankfurt am Main"
        },
        {
            "@type": "City",
            "name": "Limburg an der Lahn"
        },
        {
            "@type": "City",
            "name": "Elbtal"
        }
    ],
    "sameAs": [
        "https://www.instagram.com/simply_switch_sven_kegler/",
        "https://www.facebook.com/SvenKegler86/",
        "https://www.linkedin.com/in/sven-kegler-5b3883272/"
    ],
    "potentialAction": {
        "@type": "ReserveAction",
        "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://simply-switch.de/termin-vereinbaren",
            "inLanguage": "de-DE",
            "actionPlatform": [
                "http://schema.org/DesktopWebPlatform",
                "http://schema.org/MobileWebPlatform"
            ]
        },
        "result": {
            "@type": "Reservation",
            "name": "Online-Beratungstermin buchen"
        }
    }
};

const Startseite = () => {
    usePageMetadata(METADATA);
    return (
        <main className="relative z-10 bg-white">
            <StructuredData data={SCHEMA_DATA as unknown as Record<string, unknown>} />
            <Heldenbereich />
            <VertrauensLeiste />

            <ScrollReveal direction="up" delay={0.1}>
                <Zielgruppen />
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.1}>
                <WarumSimplySwitch />
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.1}>
                <Bewertungen />
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.15}>
                <SoArbeiteIch />
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.1}>
                <BedarfsRadar />
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.1}>
                <BlogWissen />
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.15}>
                <OrdnerCheck />
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.1}>
                <AppVorteile />
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.1}>
                <VergleichMaklerDirekt />
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.1}>
                <FAQ />
            </ScrollReveal>


            <ScrollReveal direction="up" delay={0.15}>
                <ServiceVersprechen />
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.1}>
                <KontaktBereich />
            </ScrollReveal>
        </main>
    );
};

export default Startseite;
