import type { Dictionary } from "./types";

const sv: Dictionary = {
  role: "Fullstack- och DevSecOps-utvecklare",
  bio: "I mars 2027 avslutar jag min utbildning i datateknik vid UPV/EHU. Under tiden har jag jobbat på en startup, byggt webbplatser åt fem kunder och gjort appen som jag planerar min dag med.",
  welcome: ["Välkommen", "jag är"],
  nav: {
    hero: "Hem",
    work: "Projekt",
    experience: "Erfarenhet",
    skills: "Stack",
    contact: "Kontakt",
  },
  titles: {
    work: "mina {projekt}",
    github: "Senaste aktivitet",
    experience: "{Erfarenhet}",
    skills: "{Tekniker} jag behärskar",
    contact: "Låt oss prata",
  },
  cta: { work: "Visa arbeten", contact: "Kontakt", cv: "Visa CV" },
  projects: {
    explore: "Utforska projektet",
    details: "Detaljer",
    code: "Visa källkod",
    demo: "Se demon",
    prev: "Föregående projekt",
    next: "Nästa projekt",
    problem: "Problemet",
    personal: "Eget projekt",
    university: "Universitetsprojekt, i team",
    client: "Kundprojekt",
    loading: "Laddar…",
    waking: "Servern somnar när ingen spelar. Det kan ta en minut för den att vakna.",
  },
  repos: {
    open: "Visa repository",
    live: "Visa sajten",
    empty: "Ingen beskrivning än.",
    more: "Mer på GitHub",
    error: "Aktiviteten kunde inte laddas. Allt finns på GitHub.",
  },
  experience: {
    role: "Fullstack-utvecklare · Praktik",
    when: "maj–augusti 2026",
    text: "En startup som bygger administrationsprogram för musikstudior. Tekniska teamet var min handledare och jag, så jag jobbade i alla lager: frontend i React, backend på Supabase och en PostgreSQL-databas där jag designade tabeller och frågor för nya funktioner.",
    degree: {
      title: "Examen i datateknik",
      when: "till mars 2027",
      text: "Universitetet i Baskien. Inriktning mot programvaruteknik.",
    },
    clients: "Kundprojekt",
    clientsWhen: "april–augusti 2026",
  },
  strings: {
    title: "Prova att spela",
    text: "Dra fingret eller musen över strängarna, eller välj ett ackord. Det låter.",
  },
  redesign: {
    title: "Samma valv, ombyggt på utsidan",
    text: "Contras var ett av mina första projekt. I december 2026 gjorde jag om hela gränssnittet till en plånbok: varje konto är ett kort som formas av varumärkets logotyp. Inuti ändras ingenting: samma data, samma kryptering och samma huvudlösenord.",
    before: "Förr",
    now: "Nu",
  },
  cipher: {
    title: "Kryptera något",
    text: "Skriv vad du vill. Det krypteras här i din webbläsare och lämnar aldrig sidan.",
    label: "Din hemlighet",
  },
  checks: {
    title: "Varje ändring går igenom det här",
    steps: [
      "Tester av logiken",
      "Tester i en riktig webbläsare",
      "Säkerhetsanalys av koden",
      "Sökning efter läckta nycklar",
      "Beroenden med kända brister",
    ],
    turn: "Vänd på timglaset",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps & system", "AI & LLM-agenter"],
    hint: "Dra för att utforska · ← →",
  },
  contact: {
    line: "Tillgänglig för en juniortjänst från mars 2027 · Donostia eller på distans",
    spoken: ["Spanska, modersmål", "Baskiska C1", "Engelska C1"],
    write: "Mejla mig",
    copy: "Kopiera e-postadress",
    copied: "E-postadressen har kopierats.",
    copyFailed: "Det gick inte att kopiera. Markera adressen för att kopiera den.",
  },
  ui: {
    skip: "Hoppa till huvudinnehållet",
    skipIntro: "Hoppa över",
    navigation: "Huvudnavigering",
    openMenu: "Öppna menyn",
    close: "Stäng",
    back: "Tillbaka",
    newTab: "Öppna i ny flik",
    siteCode: "Koden till sajten",
    search: "Sök",
    noResults: "Inga resultat",
    language: "Språk",
    theme: "Byt tema",
    motionPause: "Pausa animationer",
    motionResume: "Aktivera animationer",
  },
  lab: {
    title: "Lek med sanden",
    word: "Skriv i sanden",
    write: "Skriv",
    wind: "Vind",
    hint: "Dra för att plöja en fåra, tryck för att göra ringar",
  },
  cv: {
    unavailable: "Det gick inte att visa CV:t",
    fallback: "Använd knappen ovan för att öppna CV:t i en ny flik.",
  },
  lost: { title: "Den här sidan har gått vilse.", home: "Till startsidan" },
  names: {
    nutricion: "Webbplats för dietist",
    disenadora: "Portfolio för grafisk formgivare",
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
        text: "Här skriver jag upp allt i vardagen. Den installeras på mobilen och datorn som vilken app som helst.",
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
        text: "Krypteringsdelen och plånboken har egna tester med Vitest, och inloggningen testas från början till slut med Playwright.",
      },
    },
    helen: {
      line: "Min personliga assistent: jag säger det, hon gör det",
      problem:
        "Att boka en tid, anteckna en utgift, svara på ett mejl eller ge en AI en uppgift är fyra olika appar. Jag ville säga det i en mening, till mobilen eller en högtalare, och få det gjort.",
      how: {
        title: "Inget skickas utan mitt ja",
        text: "En språkmodell förstår meningen och väljer verktygen; servern kontrollerar vad den ber om och kör dem. Ska något gå till en annan person väntar det som ett signerat förslag tills jag säger ja till exakt den texten.",
      },
      detail: {
        title: "Hon säger inte ”klart” förrän det är klart",
        text: "Modeller påstår ibland att de har gjort något som de inte har gjort. Innan svaret visas kollar servern om det skryter med något som inget verktyg har slutfört. I så fall hålls meningen tillbaka och modellen måste göra det på riktigt.",
      },
      result: {
        title: "I drift, med koden öppen",
        text: "Där finns mitt eget liv, så det finns ingen öppen demo, men koden är offentlig. Den har över 400 automatiska tester och en 3D-avatar gjord i WebGL, utan bibliotek.",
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
        "Bakom spelet behövs två saker: ett API med uppgifter om varje fotbollsspelare och ett smidigt sätt att hålla dem aktuella när spelare byter klubb.",
      how: {
        title: "En panel bara för administratörer",
        text: "I panelen lägger man till, rättar och tar bort spelare utan att röra databasen. För att komma in måste man logga in som administratör, och lösenorden sparas med bcrypt.",
      },
      detail: {
        title: "Varje spelare, med lag och liga",
        text: "Spelare, lag och ligor är MongoDB-samlingar som kopplas ihop med Mongoose. API:et söker på namn, lag, position, tröjnummer eller nationalitet, och varje spelare kommer med sitt lag och sin liga i samma svar.",
      },
      result: {
        title: "Driftsatt på Render",
        text: "API:et är byggt med Express 5. Testerna använder Nodes inbyggda testkörare, och GitHub Actions kör dem vid varje ändring.",
      },
    },
    tabs: {
      line: "Spela med ett band, sjung och stäm, även offline",
      problem:
        "Jag ville öva gitarr, bas och sång utan reklam och utan att vara beroende av nätet: öppna en låt, spela den med ett band som följer ackorden och stämma, även i en replokal utan täckning.",
      how: {
        title: "Ett band som aldrig tappar takten",
        text: "Varje ton schemaläggs i förväg på Web Audios klocka. Om webbläsaren hackar hoppas sena toner över i stället för att alla låter på en gång, och fördröjningen i Bluetooth-hörlurar kompenseras.",
      },
      detail: {
        title: "Den lyssnar via mikrofonen",
        text: "Stämapparaten hittar tonen med autokorrelation, och sångguiden visar om du sjunger rent. Den öppnar också Guitar Pro- och MusicXML-filer, och ackorden i varje låt i katalogen kontrolleras.",
      },
      result: {
        title: "Publicerad och testad",
        text: "Den installeras från webbläsaren och fungerar offline; det finns också en skrivbordsversion, gjord med Tauri. Den har nästan hundra enhetstester och fler än 400 i webbläsaren.",
      },
    },
    rides24ofiziala: {
      line: "Samåkning i Java",
      problem:
        "En förare lägger ut sin resa och passagerarna bokar plats. Utmaningen var att skilja logiken från gränssnittet, så att det ena kan ändras utan att det andra rörs.",
      how: {
        title: "En fasad, två lägen",
        text: "Swing-gränssnittet pratar bara med en affärsfasad. Därför kan samma app köras lokalt mot ObjectDB eller som klient och server, med fasaden publicerad som en SOAP-webbtjänst (JAX-WS).",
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
        text: "Varje bokning körs i en Firestore-transaktion som låser dagen, läser om de bekräftade tiderna och kontrollerar luckan. Bokar två personer i samma ögonblick kommer bara en in. Tiderna synkas åt båda hållen med Google Kalender och den som bokar får en bekräftelse via e-post (Resend).",
      },
      result: {
        title: "Levererad",
        text: "En adminpanel för ägaren: bokningar, blockerade tider, semester, särskilda öppettider och lager. Luckornas logik och bokningstjänsten har tester. Levererad till kunden, som ännu inte har tagit den i bruk.",
      },
    },
    nutricion: {
      line: "Med en adminpanel som hon sköter själv och betalningar via Stripe",
      problem:
        "En dietist ville att webbplatsen skulle ge henne kunder, sälja hennes upplägg online och låta henne ändra texter, tjänster och omdömen utan att fråga någon.",
      how: {
        title: "Adminpanel",
        text: "Från en skyddad panel redigerar hon innehåll, tjänster och omdömen och hanterar kontakterna som kommer in via formulären. Byggd med Next.js och Firebase, och data valideras med Zod.",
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
        text: "Teamet skriver och publicerar artiklar, nummer, evenemang och gallerier direkt på webbplatsen, med lägena utkast, under granskning och publicerat. Läsare kan också skicka in bidrag, som väntar på granskning.",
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
      line: "Hennes arbete kommer först, med en sektion per disciplin",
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
