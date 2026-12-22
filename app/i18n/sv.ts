import type { Dictionary } from "./types";

const sv: Dictionary = {
  role: "Fullstack- och DevSecOps-utvecklare",
  welcome: ["Välkommen", "jag är"],
  nav: {
    hero: "Hem",
    work: "Projekt",
    experience: "Erfarenhet",
    about: "Om mig",
    skills: "Stack",
    contact: "Kontakt",
  },
  titles: {
    work: "mina {projekt}",
    github: "Senaste aktivitet",
    experience: "{Erfarenhet}",
    about: "Bortom {koden}",
    skills: "{Tekniker} jag behärskar",
    contact: "Låt oss prata",
  },
  cta: {
    work: "Visa arbeten",
    contact: "Kontakt",
    cv: "Visa CV",
  },
  projects: {
    explore: "Utforska projektet",
    details: "Detaljer",
    code: "Visa källkod",
    demo: "Se demon",
    prev: "Föregående projekt",
    next: "Nästa projekt",
    all: "Alla projekt",
    problem: "Problemet",
    madeWith: "Byggt med",
    personal: "Eget projekt",
    university: "Universitetsprojekt",
    client: "Kundprojekt",
    loading: "Laddar…",
    waking: "Servern somnar när ingen spelar. Det kan ta en minut för den att vakna.",
  },
  repos: {
    open: "Visa repository",
    live: "Visa sajten",
    empty: "Ingen beskrivning än.",
    updated: "Uppdaterad",
    more: "Mer på GitHub",
    error: "Aktiviteten kunde inte laddas. Allt finns på GitHub.",
  },
  experience: {
    role: "Fullstack-utvecklare · Praktik",
    text: "En startup som bygger administrationsprogram för musikstudior. Tekniska teamet var min handledare och jag, så jag jobbade i alla lager: frontend i React, backend på Supabase och en PostgreSQL-databas där jag designade tabeller och frågor för nya funktioner.",
    clients: "Kundprojekt",
  },
  about: {
    text: "I mars 2027 avslutar jag min utbildning i datateknik vid UPV/EHU. Under tiden har jag jobbat på en startup, byggt webbplatser åt fem kunder och gjort appen som jag planerar min dag med.",
    ci: "Varje ändring i Recordatorios går igenom det här",
    steps: [
      "Tester av logiken",
      "Tester i en riktig webbläsare",
      "Säkerhetsanalys av koden",
      "Sökning efter läckta nycklar",
      "Beroenden med kända brister",
    ],
    spoken: ["Baskiska C1", "Spanska, modersmål", "Engelska C1"],
    certificates: "Certifikat på begäran",
    sand: "Sanden och bokstäverna på omslaget är en 3D-scen som jag har programmerat från grunden, utan 3D-motor.",
    play: "Lek med sanden",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps & system", "Data & Verktyg", "AI & LLM-agenter"],
    hint: "Dra för att utforska · mushjul eller piltangenter ← →",
  },
  contact: {
    line: "Tillgänglig för en juniortjänst från mars 2027 · Donostia eller på distans",
    write: "Mejla mig",
    connect: "Skapa kontakt",
    profile: "Visa profil",
    copy: "Kopiera e-postadress",
    copied: "E-postadressen har kopierats.",
    copyFailed: "Det gick inte att kopiera. Markera adressen för att kopiera den.",
  },
  ui: {
    skip: "Hoppa till huvudinnehållet",
    navigation: "Huvudnavigering",
    openMenu: "Öppna menyn",
    close: "Stäng",
    back: "Tillbaka",
    newTab: "Öppna i ny flik",
    siteCode: "Koden till sajten",
    search: "Sök",
    searchPlaceholder: "Sök avsnitt...",
    searchKeys: "Navigera med ↑ ↓ och Enter",
    searchTouch: "Välj ett alternativ",
    options: "alternativ",
    noResults: "Inga resultat",
    retry: "Prova en annan sökning eller tryck på Esc för att stänga.",
    goTo: "NAVIGERA",
    language: "Språk",
    searchLanguage: "Sök språk",
    noLanguages: "Inga språk hittades",
    theme: "Byt tema",
    motionPause: "Pausa animationer",
    motionResume: "Aktivera animationer",
    tiltEnable: "Aktivera lutningsstyrning",
    tiltEnabled: "Lutningsstyrning aktiverad",
    tiltTouch: "Använd pekgester",
  },
  cv: {
    unavailable: "Det gick inte att visa CV:t",
    fallback: "Använd knappen ovan för att öppna CV:t i en ny flik.",
  },
  lost: {
    title: "Den här sidan har gått vilse.",
    text: "Vi återvänder till portfolion och fortsätter utforska.",
    home: "Till startsidan",
  },
  cases: {
    recordatorios: {
      line: "Appen som jag planerar min dag med, online eller offline",
      problem:
        "Jag ville ha ett enda ställe för inköp, gymmet, städningen och årets mål, som öppnas direkt och fungerar även utan täckning.",
      how: {
        title: "Först i mobilen, sedan i molnet",
        text: "Varje ändring sparas genast på enheten och väntar i en kö. När det finns uppkoppling skickar appen bara det som ändrats och meddelar de andra enheterna i realtid.",
      },
      detail: {
        title: "Du säger det, appen skriver ner det",
        text: "Den förstår meningar som ”tandläkaren på tisdag klockan fem” och har en MCP-server, så att en AI-assistent kan leta upp och ordna uppgifterna åt dig. Listor delas med en länk.",
      },
      result: {
        title: "Jag använder den själv",
        text: "Den installeras som vilken app som helst. Varje ändring går igenom testerna, webbläsartester och en säkerhetsskanning med CodeQL och Gitleaks.",
      },
    },
    passwordmanager: {
      line: "En lösenordshanterare som krypterar allt i din webbläsare",
      problem:
        "Att lämna sina lösenord i någon annans händer är mycket begärt. Här krypteras de i din webbläsare innan de sparas, och det som når molnet kan bara du läsa.",
      how: {
        title: "Huvudlösenordet sparas ingenstans",
        text: "Nyckeln skapas ur det med PBKDF2 och 600 000 iterationer, så att det blir mycket dyrt att gissa sig fram. Varje post krypteras med AES-256-GCM och en egen initieringsvektor.",
      },
      detail: {
        title: "Den öppnas med fingret eller ansiktet",
        text: "Med WebAuthn PRF låser enhetens passkey upp valvet utan att du skriver huvudlösenordet. Den skapar också koder för tvåstegsverifiering.",
      },
      result: {
        title: "Testad där det betyder mest",
        text: "Krypteringsdelen har egna tester med Vitest, och de viktigaste flödena testas från början till slut med Playwright.",
      },
    },
    regla: {
      line: "Följ menscykeln, privat från början",
      problem:
        "Uppgifter om cykeln hör till det mest privata en mobil innehåller. Här stannar de på din: inget konto behövs och appen fungerar offline.",
      how: {
        title: "Förutsäger även oregelbundna cykler",
        text: "De senaste cyklerna väger tyngre och de ovanliga mindre. Därför är prognosen användbar även vid oregelbundna cykler eller polycystiskt ovariesyndrom (PCOS).",
      },
      detail: {
        title: "Synkar utan att servern läser något",
        text: "För att använda den på flera enheter krypteras uppgifterna från ände till ände innan de skickas: i API:et finns bara krypterad text. Gränssnittet är byggt i React, med iOS- och Android-projekt förberedda med Capacitor.",
      },
      result: {
        title: "En rapport till läkarbesöket",
        text: "Sammanfattar cyklerna i en PDF att ta med till läkaren.",
      },
    },
    "who-are-ya-backend": {
      line: "Backend till ett spel där man gissar fotbollsspelare",
      problem:
        "Backend för ett dagligt spel där man gissar fotbollsspelaren: API:t som frontenden anropar, plus en panel för att hålla spelare, lag och ligor uppdaterade.",
      how: {
        title: "En skyddad adminpanel",
        text: "Serverrenderad EJS-panel för att rätta övergångar och avslutade karriärer och hantera administratörer. Åtkomsten bygger på sessioner (express-session) och lösenord sparas med bcrypt. Ett seed-skript laddar spelardatan från JSON.",
      },
      detail: {
        title: "Datamodell och filter",
        text: "Spelare, lag och ligor är relaterade MongoDB-samlingar modellerade med Mongoose. API:t filtrerar på namn, lag, position, tröjnummer eller nationalitet och returnerar varje spelare med lag och liga redan hämtade via populate.",
      },
      result: {
        title: "Driftsatt på Render",
        text: "Express 5-API på Render, med tester på Nodes inbyggda testkörare och CI i GitHub Actions vid varje push.",
      },
    },
    tabs: {
      line: "Spela med ett band, sjung och stäm, även offline",
      problem:
        "Jag ville ha ett övningsverktyg för gitarr, bas och sång utan annonser och utan beroende av nätet: öppna en låt, spela den med ett band som följer ackorden, sjunga den med en tonhöjdsguide och stämma instrumentet, allt i webbläsaren, även i en replokal utan täckning.",
      how: {
        title: "Ett band som håller takten",
        text: "Play Along-läget schemalägger varje anslag i förväg på Web Audios klocka. Om webbläsaren stryper timrarna hoppar det över anslag som kommer för sent i stället för att spela alla på en gång; om iOS avbryter ljudet pausar det; och det kompenserar fördröjningen i Bluetooth-hörlurar. En tempotränare höjer hastigheten med 5 % för varje varv i loopen.",
      },
      detail: {
        title: "Stämapparat, sångguide och kontrollerade ackord",
        text: "Stämapparaten tar fram mikrofonens frekvens med autokorrelation och sångguiden använder McLeod-metoden (Pitchy). AlphaTab spelar upp Guitar Pro- och MusicXML-filer. Varje låt i katalogen klarar en harmonikontroll som uppskattar tonarten, och ackordblad kan importeras och exporteras som ChordPro.",
      },
      result: {
        title: "Publicerad och testad",
        text: "En PWA på Vercel som fungerar offline tack vare en Service Worker, plus en skrivbordsapp med Tauri. Över 60 enhetstester och mer än 400 Playwright-tester, med tillgänglighetsgranskning via axe-core.",
      },
    },
    rides24ofiziala: {
      line: "Samåkning i Java",
      problem: "Skrivbordsapp där förare lägger upp resor och passagerare bokar platser, med affärslogiken skild från gränssnittet.",
      how: {
        title: "En fasad, två lägen",
        text: "Swing-gränssnittet pratar bara med affärsfasaden (BLFacade). Samma app körs lokalt mot ObjectDB eller som klient–server, med fasaden publicerad som SOAP-webbtjänst via JAX-WS.",
      },
      detail: {
        title: "Transaktioner med rollback",
        text: "Åtgärder som rör bokningar och saldon körs i en JPA-transaktion: om något går fel halvvägs rullas allt tillbaka och inget blir halvskrivet.",
      },
      result: {
        title: "Testad",
        text: "Enhets- och integrationstester med JUnit, tester med mockar i Mockito, täckning med JaCoCo och analys i SonarCloud. Gränssnitt på spanska, baskiska och engelska.",
      },
    },
    salon: {
      line: "Onlinebokning för en skönhetssalong",
      problem:
        "Ägaren skötte sin kalender för hand och per telefon. Hon ville att kunderna skulle kunna boka själva, utan dubbelbokningar, och fortfarande se allt i sin Google Kalender.",
      how: {
        title: "Behandlingar med väntetid",
        text: "En hårfärgning har en aktiv fas, en väntan medan produkten verkar och en andra aktiv fas. Jag modellerade varje behandling i de tre faserna: väntetiden är ledig för en annan kund och två aktiva faser krockar aldrig.",
      },
      detail: {
        title: "Inga dubbelbokningar, inte ens när två bokar samtidigt",
        text: "Varje bokning körs i en Firestore-transaktion som låser dagen, läser om de bekräftade tiderna och kontrollerar luckan. Bokar två personer i samma ögonblick kommer bara en in. Tiderna synkas åt båda hållen med Google Kalender och kunden får en bekräftelse via e-post (Resend).",
      },
      result: {
        title: "Levererad",
        text: "En adminpanel för ägaren: bokningar, blockerade tider, semester, särskilda öppettider och lager. Luckornas logik och bokningstjänsten har tester. Levererad till kunden, som ännu inte har tagit den i bruk.",
      },
    },
    nutricion: {
      line: "En dietists webbplats, med adminpanel och betalningar via Stripe",
      problem:
        "En dietist ville att webbplatsen skulle ge henne kunder, sälja hennes upplägg online och låta henne ändra texter, tjänster och omdömen utan att fråga någon.",
      how: {
        title: "Adminpanel",
        text: "En skyddad panel för att redigera innehåll, tjänster och omdömen och hantera förfrågningarna från formulären. Next.js med serverrutter, Firebase och validering med Zod.",
      },
      detail: {
        title: "Betalningar med Stripe",
        text: "Checkout-sessioner skapas på servern med Stripe. En webhook verifierar signaturen på varje händelse och uppdaterar den betalda ordern eller prenumerationsstatusen i Firestore. Stripe är fortfarande i testläge.",
      },
      result: {
        title: "Redo att ta betalt",
        text: "Betalflödet fungerar hela vägen i testläge. För riktiga betalningar behövs bara Stripes live-nycklar.",
      },
    },
    deportista: {
      line: "Onlineträning: en webbplats som idrottaren redigerar själv",
      problem:
        "Hon ändrar ofta program, bilder och texter. Målet var att hon skulle kunna göra det själv, direkt på sidan, utan att vara beroende av en utvecklare.",
      how: {
        title: "Redigering direkt på sidan",
        text: "Inloggad som admin växlar sidan till redigeringsläge: varje text och bild redigeras på plats och sparas i Supabase när fältet tappar fokus, på det språk som visas. Hon kan dölja eller visa block och ändra ordning i listor genom att dra.",
      },
      detail: {
        title: "Supabase som CMS",
        text: "Texterna ligger i en Supabase-tabell med en kolumn per språk och sparas med en upsert per nyckel. Bilderna hamnar i Supabase Storage. Hon hanterar också omdömen, förfrågningar och tillgång till sina kurser.",
      },
      result: {
        title: "Hon publicerar utan hjälp",
        text: "Varje innehållsändring görs på sidan själv, utan kod och utan ny driftsättning.",
      },
    },
    eventos: {
      line: "Ett eventvarumärkes digitala magasin, med en 3D-scen",
      problem:
        "Ett eventvarumärke ville ha ett eget digitalt magasin: publicera artiklar, nummer och gallerier utan att be om en driftsättning varje gång, och en förstasida som fastnar.",
      how: {
        title: "Redaktionspanel i Sanity",
        text: "Artiklar, nummer, evenemang och gallerier är Sanity-scheman med statusarna utkast, under granskning och publicerad. Studion är inbyggd i webbplatsen. Läsare kan skicka in bidrag, som hamnar i Sanity i väntan på granskning.",
      },
      detail: {
        title: "En 3D-scen som styrs av scrollningen",
        text: "Förstasidan är en React Three Fiber-scen: planet rör sig med scrollningen, dämpat i varje bildruta så att rörelsen blir mjuk.",
      },
      result: {
        title: "Teamet publicerar själv",
        text: "Innehåll publiceras från Sanity, utan kod och utan ny driftsättning.",
      },
    },
    disenadora: {
      line: "En grafisk formgivares visuella portfolio",
      problem:
        "En grafisk formgivare behövde en portfolio där hennes arbete kommer först: varumärken, förpackningar, redaktionellt, foto, merch och illustration.",
      how: {
        title: "En sektion per disciplin",
        text: "Varje sektion har egna stilar i CSS Modules, på React och Vite med TypeScript.",
      },
      detail: {
        title: "Rörelse som tjänar arbetet",
        text: "Mjuk scrollning med Lenis, parallax per sektion och kort som lutar sig mot markören med fjädrar från Framer Motion. Rörelsen stöttar bilderna i stället för att konkurrera med dem.",
      },
      result: {
        title: "Levererad",
        text: "Portfolio levererad till kunden för att presentera hennes arbete.",
      },
    },
  },
};

export default sv;
