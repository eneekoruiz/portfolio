import type { Dictionary } from "./types";

const nl: Dictionary = {
  role: "Full-stack- en DevSecOps-developer",
  bio: "In maart 2027 rond ik mijn studie Informatica aan de UPV/EHU af. Intussen heb ik bij een startup gewerkt, websites voor vijf klanten gebouwd en de app gemaakt waarmee ik mijn dag plan.",
  welcome: ["Welkom", "ik ben"],
  nav: {
    hero: "Home",
    work: "Projecten",
    experience: "Ervaring",
    skills: "Stack",
    contact: "Contact",
  },
  titles: {
    work: "mijn {projecten}",
    github: "Recente activiteit",
    experience: "{Ervaring}",
    skills: "{Technologieën} die ik beheers",
    contact: "Laten we praten",
  },
  cta: { work: "Bekijk werk", contact: "Contact", cv: "Bekijk cv" },
  projects: {
    explore: "Project verkennen",
    details: "Details",
    code: "Broncode bekijken",
    demo: "Demo bekijken",
    prev: "Vorig project",
    next: "Volgend project",
    problem: "Het probleem",
    personal: "Eigen project",
    university: "Studieproject, in teamverband",
    client: "Klantproject",
    loading: "Laden…",
    waking: "De server valt in slaap als niemand speelt. Wakker worden kan een minuut duren.",
  },
  repos: {
    open: "Repository bekijken",
    live: "Live site bekijken",
    empty: "Nog geen beschrijving.",
    more: "Meer op GitHub",
    error: "De activiteit kon niet worden geladen. Alles staat op GitHub.",
  },
  experience: {
    role: "Full Stack Ontwikkelaar · Stage",
    when: "mei–augustus 2026",
    text: "Een startup die beheersoftware voor muziekstudio’s bouwt. Het techteam bestond uit mijn begeleider en mij, dus werkte ik aan elke laag: frontend in React, backend op Supabase en een PostgreSQL-database, waarvoor ik tabellen en queries voor nieuwe functies ontwierp.",
    degree: {
      title: "Bachelor Informatica",
      when: "tot maart 2027",
      text: "Universiteit van Baskenland. Specialisatie Software Engineering.",
    },
    clients: "Klantprojecten",
    clientsWhen: "april–augustus 2026",
  },
  strings: {
    title: "Speel maar",
    text: "Ga met je vinger of muis over de snaren, of kies een akkoord. Je hoort het echt.",
  },
  redesign: {
    title: "Dezelfde kluis, vanbuiten vernieuwd",
    text: "Contras was een van mijn eerste projecten. In december 2026 heb ik de hele interface opnieuw gemaakt als een portemonnee: elk account is een kaart die wordt gevormd door het logo van het merk. Vanbinnen verandert er niets: dezelfde gegevens, dezelfde versleuteling en hetzelfde hoofdwachtwoord.",
    before: "Eerst",
    now: "Nu",
  },
  cipher: {
    title: "Versleutel iets",
    text: "Typ wat je wilt. Het wordt hier in je browser versleuteld en verlaat deze pagina niet.",
    label: "Je geheim",
  },
  checks: {
    title: "Elke wijziging gaat hierlangs",
    steps: [
      "Tests van de logica",
      "Tests in een echte browser",
      "Beveiligingsanalyse van de code",
      "Zoeken naar gelekte sleutels",
      "Afhankelijkheden met bekende lekken",
    ],
    turn: "Zandloper omdraaien",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps & systemen", "AI & LLM Agenten"],
    hint: "Sleep om te verkennen · ← →",
  },
  contact: {
    line: "Beschikbaar voor een juniorfunctie vanaf maart 2027 · Donostia of op afstand",
    spoken: ["Spaans, moedertaal", "Baskisch C1", "Engels C1"],
    write: "Mail mij",
    copy: "E-mailadres kopiëren",
    copied: "E-mailadres gekopieerd.",
    copyFailed: "Kopiëren mislukt. Selecteer het adres om het te kopiëren.",
  },
  ui: {
    skip: "Naar de hoofdinhoud",
    skipIntro: "Overslaan",
    navigation: "Hoofdnavigatie",
    openMenu: "Menu openen",
    close: "Sluiten",
    back: "Terug",
    newTab: "Openen in nieuw tabblad",
    siteCode: "Code van deze site",
    search: "Zoeken",
    noResults: "Geen resultaten",
    language: "Taal",
    theme: "Thema wijzigen",
    motionPause: "Animaties pauzeren",
    motionResume: "Animaties inschakelen",
  },
  lab: {
    title: "Speel met het zand",
    word: "Schrijf in het zand",
    write: "Schrijven",
    wind: "Wind",
    hint: "Sleep voor een voor, tik voor rimpels",
  },
  cv: {
    unavailable: "Het cv kon niet worden weergegeven",
    fallback: "Gebruik de knop hierboven om het cv in een nieuw tabblad te openen.",
  },
  lost: { title: "Deze pagina is verdwaald.", home: "Terug naar de startpagina" },
  names: {
    nutricion: "Website voor diëtist",
    disenadora: "Portfolio voor grafisch ontwerper",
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
        text: "Hier houd ik alles van de dag bij. Je installeert hem op telefoon en computer als elke andere app.",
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
        text: "Het cryptografische deel en de portemonnee hebben eigen tests met Vitest, en het inloggen wordt van begin tot eind getest met Playwright.",
      },
    },
    helen: {
      line: "Mijn persoonlijke assistente: ik zeg het, zij doet het",
      problem:
        "Een afspraak maken, een uitgave noteren, een mail beantwoorden of een AI aan het werk zetten: dat zijn vier verschillende apps. Ik wilde het in één zin zeggen, tegen mijn telefoon of een speaker, en dan is het gebeurd.",
      how: {
        title: "Niets gaat weg zonder mijn toestemming",
        text: "Een taalmodel begrijpt de zin en kiest de tools; de server controleert wat het vraagt en voert ze uit. Moet er iets naar iemand anders, dan wacht het als ondertekend voorstel tot ik ja zeg tegen precies die tekst.",
      },
      detail: {
        title: "Ze zegt pas “klaar” als het klaar is",
        text: "Modellen beweren soms dat ze iets gedaan hebben terwijl dat niet zo is. Voordat het antwoord verschijnt, kijkt de server of het pronkt met een actie die geen enkele tool heeft afgerond. Dan blijft de zin achter en moet het model het echt doen.",
      },
      result: {
        title: "In productie, met de code open",
        text: "Mijn eigen leven zit erin, dus er is geen open demo; de code is wel openbaar. Ze heeft meer dan 400 automatische tests en een 3D-avatar in WebGL, zonder bibliotheken.",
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
        "Achter het spel zijn twee dingen nodig: een API met de gegevens van elke voetballer en een handige manier om die bij transfers bij te werken.",
      how: {
        title: "Een paneel alleen voor beheerders",
        text: "In het paneel voeg je spelers toe, verbeter je ze en verwijder je ze zonder de database aan te raken. Je komt er alleen in als beheerder, en wachtwoorden worden met bcrypt opgeslagen.",
      },
      detail: {
        title: "Elke speler, met club en competitie",
        text: "Spelers, clubs en competities zijn MongoDB-collecties die met Mongoose gekoppeld zijn. De API zoekt op naam, club, positie, rugnummer of nationaliteit, en elke speler komt met club en competitie in hetzelfde antwoord.",
      },
      result: {
        title: "Online op Render",
        text: "De API is gebouwd met Express 5. De tests gebruiken de ingebouwde testrunner van Node, en GitHub Actions draait ze bij elke wijziging.",
      },
    },
    tabs: {
      line: "Spelen met een band, zingen en stemmen, ook offline",
      problem:
        "Ik wilde gitaar, bas en zang oefenen zonder reclame en zonder netwerk: een nummer openen, het spelen met een band die de akkoorden volgt en stemmen, ook in een oefenruimte zonder bereik.",
      how: {
        title: "Een band die nooit uit de maat raakt",
        text: "Elke noot wordt vooraf ingepland op de klok van Web Audio. Hapert de browser, dan worden late noten overgeslagen in plaats van allemaal tegelijk te klinken, en de vertraging van bluetoothoortjes wordt gecompenseerd.",
      },
      detail: {
        title: "Hij luistert via de microfoon",
        text: "De stemmer vindt de noot met autocorrelatie en de zanghulp laat zien of je zuiver zingt. Ook Guitar Pro- en MusicXML-bestanden gaan open, en de akkoorden van elk nummer in de catalogus worden gecontroleerd.",
      },
      result: {
        title: "Gepubliceerd en getest",
        text: "Je installeert hem vanuit de browser en hij werkt offline; er is ook een desktopversie, gemaakt met Tauri. Er zijn bijna honderd unittests en meer dan 400 tests in de browser.",
      },
    },
    rides24ofiziala: {
      line: "Ritten delen in Java",
      problem:
        "Een bestuurder plaatst een rit en passagiers reserveren een plek. De uitdaging was de logica los te houden van de interface, zodat je het ene kunt wijzigen zonder het andere aan te raken.",
      how: {
        title: "Eén façade, twee modi",
        text: "De Swing-interface praat alleen met een business-façade. Zo draait dezelfde app lokaal met ObjectDB of als client en server, met de façade als SOAP-webservice (JAX-WS).",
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
        text: "Elke boeking loopt in een Firestore-transactie die de dag vergrendelt, de bevestigde afspraken opnieuw leest en het tijdslot controleert. Boeken twee mensen op hetzelfde moment, dan komt er maar één door. Afspraken synchroniseren in beide richtingen met Google Agenda en wie boekt krijgt een bevestiging per e-mail (Resend).",
      },
      result: {
        title: "Opgeleverd",
        text: "Een beheerpaneel voor de eigenaar: afspraken, geblokkeerde tijden, vakanties, speciale openingstijden en voorraad. De slotlogica en de boekingsservice zijn getest. Opgeleverd aan de klant, die het nog niet in gebruik heeft genomen.",
      },
    },
    nutricion: {
      line: "Met een beheerpaneel dat ze zelf gebruikt en Stripe-betalingen",
      problem:
        "Een diëtist wilde dat haar website klanten opleverde, haar plannen online verkocht en dat ze teksten, diensten en reviews kon aanpassen zonder iemand te vragen.",
      how: {
        title: "Beheerpaneel",
        text: "Vanuit een beveiligd paneel past ze teksten, diensten en ervaringen aan en beheert ze de contacten die via de formulieren binnenkomen. Gemaakt met Next.js en Firebase; de gegevens worden met Zod gevalideerd.",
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
        text: "Het team schrijft en publiceert artikelen, edities, evenementen en galerijen vanaf de site zelf, met de statussen concept, in review en gepubliceerd. Ook lezers kunnen bijdragen insturen; die wachten op beoordeling.",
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
      line: "Haar werk staat voorop, met een sectie per discipline",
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
      result: { title: "Opgeleverd", text: "Portfolio opgeleverd aan de klant om haar werk te presenteren." },
    },
  },
};

export default nl;
