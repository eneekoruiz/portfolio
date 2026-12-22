import type { Dictionary } from "./types";

const ca: Dictionary = {
  role: "Desenvolupador Full Stack i DevSecOps",
  welcome: ["Benvingut", "soc"],
  nav: {
    hero: "Inici",
    work: "Projectes",
    experience: "Experiència",
    about: "Sobre mi",
    skills: "Stack",
    contact: "Contacte",
  },
  titles: {
    work: "els meus {projectes}",
    github: "Activitat recent",
    experience: "{Experiència}",
    about: "Més enllà del {codi}",
    skills: "{Tecnologies} que domino",
    contact: "Parlem-ne",
  },
  cta: {
    work: "Projectes",
    contact: "Contacte",
    cv: "Veure el currículum",
  },
  projects: {
    explore: "Explora el projecte",
    details: "Detalls",
    code: "Veure el codi",
    demo: "Veure la demo",
    prev: "Projecte anterior",
    next: "Projecte següent",
    all: "Tots els projectes",
    problem: "El problema",
    madeWith: "Fet amb",
    personal: "Projecte personal",
    university: "Projecte de la carrera",
    client: "Projecte per a client",
    loading: "Carregant…",
    waking: "El servidor s’adorm quan ningú juga. Pot trigar un minut a despertar-se.",
  },
  repos: {
    open: "Veure el repositori",
    live: "Veure el web",
    empty: "Encara sense descripció.",
    updated: "Actualitzat",
    more: "Més a GitHub",
    error: "No s’ha pogut carregar l’activitat. La tens tota a GitHub.",
  },
  experience: {
    role: "Desenvolupador Full Stack · Pràctiques",
    text: "Una startup de programari de gestió per a estudis de música. L’equip tècnic érem el meu tutor i jo, així que vaig treballar en totes les capes: frontend en React, backend a Supabase i base de dades PostgreSQL, on vaig dissenyar taules i consultes per a noves funcionalitats.",
    clients: "Projectes per a clients",
  },
  about: {
    text: "Acabo Enginyeria Informàtica a la UPV/EHU el març de 2027. Mentrestant he passat per una startup, he fet webs per a cinc clients i m’he construït l’app amb què organitzo el dia.",
    ci: "Cada canvi a Recordatorios passa per aquí",
    steps: [
      "Proves de la lògica",
      "Proves en un navegador real",
      "Anàlisi de seguretat del codi",
      "Cerca de claus filtrades",
      "Dependències amb errors coneguts",
    ],
    spoken: ["Basc C1", "Castellà natiu", "Anglès C1"],
    certificates: "Certificats a petició",
    sand: "La sorra i les lletres de la portada són una escena 3D que he programat des de zero, sense cap motor 3D.",
    play: "Juga amb la sorra",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps i sistemes", "Bases de dades", "IA i models de llenguatge"],
    hint: "Arrossega per explorar · roda o fletxes ← →",
  },
  contact: {
    line: "Disponible per a una posició júnior des de març de 2027 · Donostia o en remot",
    write: "Escriu-me",
    connect: "Connectar",
    profile: "Veure el perfil",
    copy: "Copia el correu",
    copied: "Correu copiat.",
    copyFailed: "No s’ha pogut copiar. Selecciona l’adreça per copiar-la.",
  },
  ui: {
    skip: "Salta al contingut principal",
    navigation: "Navegació principal",
    openMenu: "Obre el menú",
    close: "Tanca",
    back: "Tornar",
    newTab: "Obre en una pestanya nova",
    siteCode: "Codi d’aquest web",
    search: "Cerca",
    searchPlaceholder: "Cercar…",
    searchKeys: "Fes servir ↑ ↓ i Retorn per navegar",
    searchTouch: "Selecciona una opció",
    options: "opcions",
    noResults: "Cap resultat",
    retry: "Prova una altra cerca o prem Esc per tancar.",
    goTo: "NAVEGAR",
    language: "Idioma",
    searchLanguage: "Cerca un idioma",
    noLanguages: "No s’ha trobat cap idioma",
    theme: "Canvia el tema",
    motionPause: "Pausa les animacions",
    motionResume: "Activa les animacions",
    tiltEnable: "Activa la inclinació",
    tiltEnabled: "Inclinació activada",
    tiltTouch: "Fes servir el gest tàctil",
  },
  cv: {
    unavailable: "No s’ha pogut mostrar el currículum",
    fallback: "Fes servir el botó de dalt per obrir el currículum en una pestanya nova.",
  },
  lost: {
    title: "Aquesta pàgina ha sortit del mapa.",
    text: "Tornem al portfoli per continuar explorant.",
    home: "Torna a l’inici",
  },
  cases: {
    recordatorios: {
      line: "L’app amb què organitzo el dia, amb connexió o sense",
      problem:
        "Volia un sol lloc per a la compra, el gimnàs, la neteja i els propòsits de l’any, que s’obrís a l’instant i funcionés també sense cobertura.",
      how: {
        title: "Primer al mòbil, després al núvol",
        text: "Cada canvi es desa de seguida al dispositiu i espera en una cua. Quan hi ha connexió, l’app envia només el que ha canviat i avisa la resta de dispositius en temps real.",
      },
      detail: {
        title: "L’hi dius i ho apunta",
        text: "Entén frases com «dentista dimarts a les cinc» i té un servidor MCP, de manera que un assistent d’IA pot consultar i endreçar les tasques per tu. Les llistes es comparteixen amb un enllaç.",
      },
      result: {
        title: "La faig servir jo",
        text: "S’instal·la com qualsevol altra app. Cada canvi passa pels tests, per les proves al navegador i per una anàlisi de seguretat amb CodeQL i Gitleaks.",
      },
    },
    passwordmanager: {
      line: "Un gestor de contrasenyes que ho xifra tot al teu navegador",
      problem:
        "Deixar les contrasenyes en mans d’un altre és demanar molt. Aquí es xifren al teu navegador abans de desar-se, i el que arriba al núvol només ho pots llegir tu.",
      how: {
        title: "La contrasenya mestra no es desa enlloc",
        text: "D’ella surt la clau, amb PBKDF2 i 600.000 iteracions perquè endevinar-la a base de provar surti caríssim. Cada entrada es xifra amb AES-256-GCM i el seu propi vector d’inicialització.",
      },
      detail: {
        title: "S’obre amb l’empremta o la cara",
        text: "Amb WebAuthn PRF, la passkey del dispositiu desbloqueja la caixa forta sense escriure la contrasenya mestra. També genera els codis de verificació en dos passos.",
      },
      result: {
        title: "Provat on més importa",
        text: "La part criptogràfica té els seus propis tests amb Vitest, i els fluxos principals es proven de cap a cap amb Playwright.",
      },
    },
    regla: {
      line: "Seguiment del cicle menstrual, privat per defecte",
      problem: "Les dades del cicle són del més íntim que guarda un mòbil. Aquí es queden al teu: no cal compte i funciona sense connexió.",
      how: {
        title: "Prediu també quan el cicle és irregular",
        text: "Els cicles recents pesen més i els atípics, menys. Així la predicció continua servint amb cicles irregulars o amb síndrome d’ovari poliquístic (SOP).",
      },
      detail: {
        title: "Sincronitza sense que el servidor llegeixi res",
        text: "Per fer-la servir en diversos dispositius, els registres es xifren d’extrem a extrem abans de sortir: a l’API només hi ha text xifrat. La interfície és React, amb projectes iOS i Android preparats amb Capacitor.",
      },
      result: {
        title: "Un informe per a la consulta",
        text: "Resumeix els cicles en un PDF per portar-lo a la visita mèdica.",
      },
    },
    "who-are-ya-backend": {
      line: "El backend d’un joc per endevinar futbolistes",
      problem:
        "Backend d’un joc diari d’endevinar el futbolista: l’API que crida el frontend, més un tauler per mantenir al dia jugadors, equips i lligues.",
      how: {
        title: "Un tauler d’administració protegit",
        text: "Tauler renderitzat al servidor amb EJS per corregir traspassos i retirades i gestionar administradors. L’accés és per sessió (express-session) i les contrasenyes es desen amb bcrypt. Un script de seed carrega el conjunt de jugadors des d’un JSON.",
      },
      detail: {
        title: "Model de dades i filtres",
        text: "Jugadors, equips i lligues són col·leccions MongoDB relacionades, modelades amb Mongoose. L’API filtra per nom, equip, posició, dorsal o nacionalitat i retorna cada jugador amb l’equip i la lliga ja resolts amb populate.",
      },
      result: {
        title: "Desplegat a Render",
        text: "API en Express 5 desplegada a Render, amb tests sobre el runner integrat de Node i CI a GitHub Actions a cada push.",
      },
    },
    tabs: {
      line: "Tocar amb banda, cantar i afinar, també sense connexió",
      problem:
        "Volia una eina d'assaig per a guitarra, baix i veu, sense anuncis ni dependència de la xarxa: obrir una cançó, tocar-la amb una banda que segueix els acords, cantar-la amb una guia d'entonació i afinar l'instrument, tot al navegador i també en un local sense cobertura.",
      how: {
        title: "Una banda que no es desincronitza",
        text: "El mode Play Along programa cada cop per endavant sobre el rellotge de Web Audio. Si el navegador frena els temporitzadors, salta els cops que arriben tard en lloc de tocar-los tots alhora; si iOS interromp l'àudio, es posa en pausa; i compensa la latència dels auriculars Bluetooth. Un entrenador de tempo apuja la velocitat un 5 % a cada volta del bucle.",
      },
      detail: {
        title: "Afinador, guia de cant i acords verificats",
        text: "L'afinador treu la freqüència del micròfon per autocorrelació i la guia de cant fa servir el mètode McLeod (Pitchy). AlphaTab reprodueix fitxers Guitar Pro i MusicXML. Cada cançó del catàleg passa una comprovació d'harmonia que n'estima la tonalitat, i els fulls d'acords s'importen i s'exporten en ChordPro.",
      },
      result: {
        title: "Publicat i amb tests",
        text: "PWA a Vercel que funciona sense connexió gràcies a un Service Worker, i app d'escriptori amb Tauri. Té més de 60 proves unitàries i més de 400 de Playwright, amb auditories d'accessibilitat amb axe-core.",
      },
    },
    rides24ofiziala: {
      line: "Viatges compartits en Java",
      problem:
        "App d’escriptori on els conductors publiquen viatges i els passatgers reserven places, amb la lògica de negoci separada de la interfície.",
      how: {
        title: "Una façana, dos modes",
        text: "La interfície Swing només parla amb la façana de negoci (BLFacade). La mateixa app funciona en local amb ObjectDB o en client–servidor, amb la façana publicada com a servei web SOAP mitjançant JAX-WS.",
      },
      detail: {
        title: "Transaccions amb rollback",
        text: "Les operacions que toquen reserves i saldos s’executen dins d’una transacció JPA: si alguna cosa falla a mig camí, es desfà tot i res no queda a mig escriure.",
      },
      result: {
        title: "Provat",
        text: "Tests unitaris i d’integració amb JUnit, tests amb mocks de Mockito, cobertura amb JaCoCo i anàlisi amb SonarCloud. Interfície en castellà, basc i anglès.",
      },
    },
    salon: {
      line: "Reserves en línia per a un saló de bellesa",
      problem:
        "La propietària portava l’agenda a mà i per telèfon. Necessitava que les clientes reservessin soles, sense reserves dobles, i continuar veient-ho tot al seu Google Calendar.",
      how: {
        title: "Serveis amb temps d’espera",
        text: "Un tint té una fase activa, una espera mentre actua el producte i una altra fase activa. Vaig modelar cada servei en aquestes tres fases: l’espera queda lliure per a una altra clienta i dues fases actives no es trepitgen mai.",
      },
      detail: {
        title: "Sense reserves dobles, encara que arribin alhora",
        text: "Cada reserva es desa en una transacció de Firestore que bloqueja el dia, torna a llegir les cites confirmades i comprova la franja. Si dues persones reserven alhora, només n’entra una. Les cites se sincronitzen en els dos sentits amb Google Calendar i la clienta rep la confirmació per correu (Resend).",
      },
      result: {
        title: "Lliurat",
        text: "Tauler per a la propietària amb cites, bloquejos, vacances, horaris especials i inventari. La lògica de franges i la de reserves tenen tests. Lliurat a la clienta, que encara no l’ha posat en marxa.",
      },
    },
    nutricion: {
      line: "El web d’una nutricionista, amb tauler d’administració i pagaments amb Stripe",
      problem:
        "Una nutricionista volia que el seu web li portés clients, vengués els seus plans en línia i li permetés canviar textos, serveis i testimonis sense demanar-ho a ningú.",
      how: {
        title: "Tauler d’administració",
        text: "Un tauler protegit per editar continguts, serveis i testimonis i gestionar els contactes que arriben pels formularis. Next.js amb rutes de servidor, Firebase i validació amb Zod.",
      },
      detail: {
        title: "Pagaments amb Stripe",
        text: "Les sessions de pagament es creen al servidor amb Stripe. Un webhook verifica la signatura de cada esdeveniment i actualitza la comanda pagada o l’estat de la subscripció a Firestore. Stripe encara és en mode de prova.",
      },
      result: {
        title: "A punt per cobrar",
        text: "El flux de pagament funciona de cap a cap en mode de prova. Per cobrar de veritat només calen les claus live de Stripe.",
      },
    },
    deportista: {
      line: "Entrenament en línia: un web que l’esportista edita ella mateixa",
      problem:
        "Canvia sovint programes, fotos i textos. L’objectiu era que ho fes sola, al mateix web, sense dependre d’un desenvolupador.",
      how: {
        title: "Edició a la mateixa pàgina",
        text: "Amb la sessió d’administradora, el web passa a mode edició: cada text i imatge s’edita al seu lloc i es desa a Supabase quan el camp perd el focus, en l’idioma que s’està veient. Pot amagar o mostrar blocs i reordenar llistes arrossegant-les.",
      },
      detail: {
        title: "Supabase com a CMS",
        text: "Els textos viuen en una taula de Supabase amb una columna per idioma i es desen amb un upsert per clau. Les imatges van a Supabase Storage. També gestiona testimonis, contactes i l’accés als seus cursos.",
      },
      result: {
        title: "Publica sense ajuda",
        text: "Cada canvi de contingut es fa al mateix web, sense codi i sense tornar a desplegar.",
      },
    },
    eventos: {
      line: "La revista digital d’una marca d’esdeveniments, amb una escena 3D",
      problem:
        "Una marca d’esdeveniments volia la seva pròpia revista digital: publicar articles, números i galeries sense demanar un desplegament cada vegada, i una portada que es recordi.",
      how: {
        title: "Tauler editorial a Sanity",
        text: "Articles, números, esdeveniments i galeries són esquemes de Sanity amb els estats esborrany, en revisió i publicat. L’estudi està integrat al web. Els lectors poden enviar col·laboracions, que arriben a Sanity pendents de revisió.",
      },
      detail: {
        title: "Una escena 3D que segueix l’scroll",
        text: "La portada és una escena de React Three Fiber: l’avió es mou amb l’scroll, esmorteït a cada fotograma perquè el moviment sigui suau.",
      },
      result: {
        title: "L’equip publica sol",
        text: "El contingut es publica des de Sanity, sense codi i sense tornar a desplegar.",
      },
    },
    disenadora: {
      line: "El portfoli visual d’una dissenyadora gràfica",
      problem:
        "Una dissenyadora gràfica necessitava un portfoli on la seva feina anés primer: branding, packaging, editorial, fotografia, marxandatge i il·lustració.",
      how: {
        title: "Una secció per a cada disciplina",
        text: "Cadascuna té els seus estils en CSS Modules, sobre React i Vite amb TypeScript.",
      },
      detail: {
        title: "Moviment al servei de la feina",
        text: "Scroll suau amb Lenis, parallax per secció i targetes que s’inclinen cap al cursor amb molles de Framer Motion. El moviment acompanya les imatges en lloc de competir-hi.",
      },
      result: {
        title: "Lliurat",
        text: "Portfoli lliurat a la clienta per presentar la seva feina.",
      },
    },
  },
};

export default ca;
