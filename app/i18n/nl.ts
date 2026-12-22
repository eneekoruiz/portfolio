import type { Dictionary } from "./types";

const nl: Dictionary = {
  role: "Full-stack- en DevSecOps-developer",
  welcome: ["Welkom", "ik ben"],
  nav: {
    hero: "Home",
    work: "Projecten",
    experience: "Ervaring",
    about: "Over mij",
    skills: "Stack",
    contact: "Contact",
  },
  titles: {
    work: "mijn {projecten}",
    github: "Recente activiteit",
    experience: "{Ervaring}",
    about: "Meer dan {code}",
    skills: "{Technologieën} die ik beheers",
    contact: "Laten we praten",
  },
  cta: {
    work: "Bekijk werk",
    contact: "Contact",
    cv: "Bekijk cv",
  },
  projects: {
    explore: "Project verkennen",
    details: "Details",
    code: "Broncode bekijken",
    demo: "Demo bekijken",
    prev: "Vorig project",
    next: "Volgend project",
    all: "Alle Projecten",
    problem: "Het probleem",
    madeWith: "Gemaakt met",
    personal: "Eigen project",
    university: "Studieproject",
    client: "Klantproject",
    loading: "Laden…",
    waking: "De server valt in slaap als niemand speelt. Wakker worden kan een minuut duren.",
  },
  repos: {
    open: "Repository bekijken",
    live: "Live site bekijken",
    empty: "Nog geen beschrijving.",
    updated: "Bijgewerkt",
    more: "Meer op GitHub",
    error: "De activiteit kon niet worden geladen. Alles staat op GitHub.",
  },
  experience: {
    role: "Full Stack Ontwikkelaar · Stage",
    text: "Een startup die beheersoftware voor muziekstudio’s bouwt. Het techteam bestond uit mijn begeleider en mij, dus werkte ik aan elke laag: frontend in React, backend op Supabase en een PostgreSQL-database, waarvoor ik tabellen en queries voor nieuwe functies ontwierp.",
    clients: "Klantprojecten",
  },
  about: {
    text: "In maart 2027 rond ik mijn studie Informatica aan de UPV/EHU af. Intussen heb ik bij een startup gewerkt, websites voor vijf klanten gebouwd en de app gemaakt waarmee ik mijn dag plan.",
    ci: "Elke wijziging in Recordatorios gaat hierlangs",
    steps: [
      "Tests van de logica",
      "Tests in een echte browser",
      "Beveiligingsanalyse van de code",
      "Zoeken naar gelekte sleutels",
      "Afhankelijkheden met bekende lekken",
    ],
    spoken: ["Baskisch C1", "Spaans, moedertaal", "Engels C1"],
    certificates: "Certificaten op aanvraag",
    sand: "Het zand en de letters op de cover zijn een 3D-scène die ik van nul af heb geprogrammeerd, zonder 3D-engine.",
    play: "Speel met het zand",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps & systemen", "Data & Tools", "AI & LLM Agenten"],
    hint: "Sleep om te verkennen · muiswiel of pijltjestoetsen ← →",
  },
  contact: {
    line: "Beschikbaar voor een juniorfunctie vanaf maart 2027 · Donostia of op afstand",
    write: "Mail mij",
    connect: "Verbinden",
    profile: "Profiel bekijken",
    copy: "E-mailadres kopiëren",
    copied: "E-mailadres gekopieerd.",
    copyFailed: "Kopiëren mislukt. Selecteer het adres om het te kopiëren.",
  },
  ui: {
    skip: "Naar de hoofdinhoud",
    navigation: "Hoofdnavigatie",
    openMenu: "Menu openen",
    close: "Sluiten",
    back: "Terug",
    newTab: "Openen in nieuw tabblad",
    siteCode: "Code van deze site",
    search: "Zoeken",
    searchPlaceholder: "Zoek secties...",
    searchKeys: "Navigeer met ↑ ↓ en Enter",
    searchTouch: "Kies een optie",
    options: "opties",
    noResults: "Geen resultaten",
    retry: "Probeer een andere zoekterm of druk op Esc om te sluiten.",
    goTo: "NAVIGEER",
    language: "Taal",
    searchLanguage: "Taal zoeken",
    noLanguages: "Geen talen gevonden",
    theme: "Thema wijzigen",
    motionPause: "Animaties pauzeren",
    motionResume: "Animaties inschakelen",
    tiltEnable: "Kantelbediening inschakelen",
    tiltEnabled: "Kantelbediening ingeschakeld",
    tiltTouch: "Gebruik een aanraakgebaar",
  },
  cv: {
    unavailable: "Het cv kon niet worden weergegeven",
    fallback: "Gebruik de knop hierboven om het cv in een nieuw tabblad te openen.",
  },
  lost: {
    title: "Deze pagina is verdwaald.",
    text: "Terug naar het portfolio om verder te kijken.",
    home: "Terug naar de startpagina",
  },
  cases: {
    recordatorios: {
      line: "De app waarmee ik mijn dag plan, online en offline",
      problem:
        "Ik wilde één plek voor boodschappen, de sportschool, het schoonmaken en de doelen van het jaar, die meteen opent en ook zonder bereik werkt.",
      how: {
        title: "Eerst op je telefoon, dan in de cloud",
        text: "Elke wijziging wordt meteen op het apparaat bewaard en wacht in een rij. Zodra er verbinding is, stuurt de app alleen wat er veranderd is en laat hij het de andere apparaten direct weten.",
      },
      detail: {
        title: "Jij zegt het, de app noteert het",
        text: "Hij begrijpt zinnen als “dinsdag om vijf uur tandarts” en heeft een MCP-server, zodat een AI-assistent je taken kan opzoeken en ordenen. Lijsten deel je met een link.",
      },
      result: {
        title: "Ik gebruik hem zelf",
        text: "Je installeert hem als elke andere app. Elke wijziging gaat door de tests, browsertests en een beveiligingsscan met CodeQL en Gitleaks.",
      },
    },
    passwordmanager: {
      line: "Een wachtwoordmanager die alles in je browser versleutelt",
      problem:
        "Je wachtwoorden aan een ander toevertrouwen is veel gevraagd. Hier worden ze in je browser versleuteld voordat ze worden bewaard, en wat in de cloud terechtkomt kun alleen jij lezen.",
      how: {
        title: "Het hoofdwachtwoord wordt nergens bewaard",
        text: "De sleutel komt eruit voort, met PBKDF2 en 600.000 iteraties, zodat raden door te proberen heel duur wordt. Elk item wordt versleuteld met AES-256-GCM en een eigen initialisatievector.",
      },
      detail: {
        title: "Hij opent met je vinger of gezicht",
        text: "Met WebAuthn PRF ontgrendelt de passkey van het apparaat de kluis zonder dat je het hoofdwachtwoord typt. Hij maakt ook de codes voor tweestapsverificatie.",
      },
      result: {
        title: "Getest waar het telt",
        text: "Het cryptografische deel heeft eigen tests met Vitest, en de belangrijkste stappen worden van begin tot eind getest met Playwright.",
      },
    },
    regla: {
      line: "Je menstruatiecyclus bijhouden, standaard privé",
      problem:
        "Cyclusgegevens horen bij het meest persoonlijke dat een telefoon bewaart. Hier blijven ze op die van jou: geen account nodig, en het werkt offline.",
      how: {
        title: "Voorspelt ook onregelmatige cycli",
        text: "Recente cycli wegen zwaarder en afwijkende minder. Zo blijft de voorspelling bruikbaar bij een onregelmatige cyclus of het polycysteus-ovariumsyndroom (PCOS).",
      },
      detail: {
        title: "Synchroniseert zonder dat de server iets leest",
        text: "Voor gebruik op meerdere apparaten worden de gegevens end-to-end versleuteld voordat ze vertrekken: in de API staat alleen versleutelde tekst. De interface is React, met iOS- en Android-projecten klaar via Capacitor.",
      },
      result: {
        title: "Een rapport voor de afspraak",
        text: "Vat de cycli samen in een pdf om mee te nemen naar de dokter.",
      },
    },
    "who-are-ya-backend": {
      line: "De backend van een spel om voetballers te raden",
      problem:
        "Backend voor een dagelijks spel waarin je een voetballer raadt: de API die de frontend aanroept, plus een paneel om spelers, clubs en competities actueel te houden.",
      how: {
        title: "Een beveiligd beheerpaneel",
        text: "Server-side gerenderd EJS-paneel om transfers en afscheid te corrigeren en beheerders te beheren. Toegang loopt via sessies (express-session) en wachtwoorden worden opgeslagen met bcrypt. Een seed-script laadt de spelersdataset uit JSON.",
      },
      detail: {
        title: "Datamodel en filters",
        text: "Spelers, clubs en competities zijn gekoppelde MongoDB-collecties, gemodelleerd met Mongoose. De API filtert op naam, club, positie, rugnummer of nationaliteit en geeft elke speler terug met club en competitie al opgehaald via populate.",
      },
      result: {
        title: "Online op Render",
        text: "Express 5-API op Render, met tests op de ingebouwde testrunner van Node en CI op GitHub Actions bij elke push.",
      },
    },
    tabs: {
      line: "Spelen met een band, zingen en stemmen, ook offline",
      problem:
        "Ik wilde een oefentool voor gitaar, bas en zang zonder advertenties en zonder afhankelijk te zijn van het netwerk: een nummer openen, het spelen met een band die de akkoorden volgt, het zingen met een toonhoogtegids en het instrument stemmen, alles in de browser, ook in een oefenruimte zonder bereik.",
      how: {
        title: "Een band die in de maat blijft",
        text: "De Play Along-modus plant elke aanslag vooruit op de klok van Web Audio. Als de browser timers afremt, slaat hij aanslagen die te laat komen over in plaats van ze allemaal tegelijk te spelen; als iOS het geluid onderbreekt, pauzeert hij; en hij compenseert de vertraging van bluetooth-oordopjes. Een tempotrainer verhoogt de snelheid met 5% bij elke ronde van de lus.",
      },
      detail: {
        title: "Stemapparaat, zanggids en gecontroleerde akkoorden",
        text: "Het stemapparaat bepaalt de frequentie van de microfoon met autocorrelatie en de zanggids gebruikt de McLeod-methode (Pitchy). AlphaTab speelt Guitar Pro- en MusicXML-bestanden af. Elk nummer in de catalogus doorstaat een harmoniecontrole die de toonsoort schat, en akkoordenbladen zijn te importeren en exporteren als ChordPro.",
      },
      result: {
        title: "Gepubliceerd en getest",
        text: "Een PWA op Vercel die dankzij een Service Worker offline werkt, plus een desktop-app met Tauri. Meer dan 60 unittests en meer dan 400 Playwright-tests, met toegankelijkheidsaudits via axe-core.",
      },
    },
    rides24ofiziala: {
      line: "Ritten delen in Java",
      problem: "Desktopapp waarin chauffeurs ritten plaatsen en passagiers stoelen boeken, met de bedrijfslogica los van de interface.",
      how: {
        title: "Eén façade, twee modi",
        text: "De Swing-interface praat alleen met de bedrijfsfaçade (BLFacade). Dezelfde app draait lokaal met ObjectDB of als client–server, met de façade gepubliceerd als SOAP-webservice via JAX-WS.",
      },
      detail: {
        title: "Transacties met rollback",
        text: "Bewerkingen op boekingen en saldi draaien binnen een JPA-transactie: gaat er halverwege iets mis, dan wordt alles teruggedraaid en blijft er niets half geschreven.",
      },
      result: {
        title: "Getest",
        text: "Unit- en integratietests met JUnit, tests met mocks van Mockito, dekking met JaCoCo en analyse met SonarCloud. Interface in het Spaans, Baskisch en Engels.",
      },
    },
    salon: {
      line: "Online afspraken voor een schoonheidssalon",
      problem:
        "De eigenaar hield haar agenda met de hand en via de telefoon bij. Ze wilde dat klanten zelf konden boeken, zonder dubbele boekingen, en alles in haar Google Agenda blijven zien.",
      how: {
        title: "Behandelingen met inwerktijd",
        text: "Een kleuring heeft een actieve fase, een wachttijd terwijl het product inwerkt en een tweede actieve fase. Ik heb elke behandeling in die drie fasen gemodelleerd: de wachttijd blijft vrij voor een andere klant en twee actieve fasen overlappen nooit.",
      },
      detail: {
        title: "Geen dubbele boekingen, ook niet als ze tegelijk binnenkomen",
        text: "Elke boeking loopt in een Firestore-transactie die de dag vergrendelt, de bevestigde afspraken opnieuw leest en het tijdslot controleert. Boeken twee mensen op hetzelfde moment, dan komt er maar één door. Afspraken synchroniseren in beide richtingen met Google Agenda en de klant krijgt een bevestiging per e-mail (Resend).",
      },
      result: {
        title: "Opgeleverd",
        text: "Een beheerpaneel voor de eigenaar: afspraken, geblokkeerde tijden, vakanties, speciale openingstijden en voorraad. De slotlogica en de boekingsservice zijn getest. Opgeleverd aan de klant, die het nog niet in gebruik heeft genomen.",
      },
    },
    nutricion: {
      line: "De website van een diëtist, met beheerpaneel en Stripe-betalingen",
      problem:
        "Een diëtist wilde dat haar website klanten opleverde, haar plannen online verkocht en dat ze teksten, diensten en reviews kon aanpassen zonder iemand te vragen.",
      how: {
        title: "Beheerpaneel",
        text: "Een beveiligd paneel om inhoud, diensten en reviews te bewerken en de aanvragen uit de formulieren af te handelen. Next.js met serverroutes, Firebase en validatie met Zod.",
      },
      detail: {
        title: "Betalingen met Stripe",
        text: "Checkout-sessies worden op de server aangemaakt met Stripe. Een webhook controleert de handtekening van elk event en werkt de betaalde bestelling of de abonnementsstatus bij in Firestore. Stripe staat nog in testmodus.",
      },
      result: {
        title: "Klaar om te betalen",
        text: "De betaalflow werkt van begin tot eind in testmodus. Voor echte betalingen zijn alleen de live-sleutels van Stripe nodig.",
      },
    },
    deportista: {
      line: "Online training: een website die de sporter zelf bewerkt",
      problem:
        "Ze past vaak programma’s, foto’s en teksten aan. Het doel was dat ze dat zelf kon doen, op de site zelf, zonder afhankelijk te zijn van een ontwikkelaar.",
      how: {
        title: "Bewerken op de pagina",
        text: "Ingelogd als beheerder schakelt de site naar bewerkmodus: elke tekst en afbeelding wordt ter plekke bewerkt en in Supabase opgeslagen zodra het veld de focus verliest, in de taal die op dat moment getoond wordt. Ze kan blokken verbergen of tonen en lijsten herschikken door te slepen.",
      },
      detail: {
        title: "Supabase als CMS",
        text: "Teksten staan in een Supabase-tabel met één kolom per taal en worden opgeslagen met een upsert op sleutel. Afbeeldingen gaan naar Supabase Storage. Ze beheert ook reviews, aanvragen en de toegang tot haar cursussen.",
      },
      result: {
        title: "Ze publiceert zonder hulp",
        text: "Elke inhoudswijziging gebeurt op de site zelf, zonder code en zonder nieuwe deploy.",
      },
    },
    eventos: {
      line: "Het digitale magazine van een evenementenmerk, met een 3D-scène",
      problem:
        "Een evenementenmerk wilde een eigen digitaal magazine: artikelen, edities en galerijen publiceren zonder telkens om een deploy te vragen, en een voorpagina die bijblijft.",
      how: {
        title: "Redactiepaneel in Sanity",
        text: "Artikelen, edities, evenementen en galerijen zijn Sanity-schema’s met de statussen concept, in review en gepubliceerd. De studio zit in de site zelf. Lezers kunnen bijdragen insturen, die in Sanity op review wachten.",
      },
      detail: {
        title: "Een 3D-scène die meebeweegt met het scrollen",
        text: "De voorpagina is een React Three Fiber-scène: het vliegtuig beweegt mee met het scrollen, elk frame gedempt zodat de beweging vloeiend blijft.",
      },
      result: {
        title: "Het team publiceert zelf",
        text: "Inhoud wordt vanuit Sanity gepubliceerd, zonder code en zonder nieuwe deploy.",
      },
    },
    disenadora: {
      line: "Het visuele portfolio van een grafisch ontwerper",
      problem:
        "Een grafisch ontwerper had een portfolio nodig waarin haar werk voorop staat: branding, verpakking, editorial, fotografie, merchandise en illustratie.",
      how: {
        title: "Eén sectie per discipline",
        text: "Elke sectie heeft eigen stijlen in CSS Modules, op React en Vite met TypeScript.",
      },
      detail: {
        title: "Beweging die het werk dient",
        text: "Vloeiend scrollen met Lenis, parallax per sectie en kaarten die met Framer Motion-veren naar de cursor kantelen. De beweging ondersteunt de beelden in plaats van ermee te concurreren.",
      },
      result: {
        title: "Opgeleverd",
        text: "Portfolio opgeleverd aan de klant om haar werk te presenteren.",
      },
    },
  },
};

export default nl;
