import type { Dictionary } from "./types";

const ca: Dictionary = {
  role: "Desenvolupador Full Stack i DevSecOps",
  bio: "Acabo Enginyeria Informàtica a la UPV/EHU el març de 2027. Mentrestant he passat per una startup, he fet webs per a cinc clients i m’he construït l’app amb què organitzo el dia.",
  welcome: ["Benvingut", "soc"],
  nav: {
    hero: "Inici",
    work: "Projectes",
    experience: "Experiència",
    skills: "Stack",
    contact: "Contacte",
  },
  titles: {
    work: "els meus {projectes}",
    github: "Activitat recent",
    experience: "{Experiència}",
    skills: "{Tecnologies} que domino",
    contact: "Parlem-ne",
  },
  cta: { work: "Projectes", contact: "Contacte", cv: "Veure el currículum" },
  projects: {
    explore: "Explora el projecte",
    details: "Detalls",
    code: "Veure el codi",
    demo: "Veure la demo",
    prev: "Projecte anterior",
    next: "Projecte següent",
    problem: "El problema",
    personal: "Projecte personal",
    university: "Projecte de la carrera, en equip",
    client: "Projecte per a client",
    loading: "Carregant…",
    waking: "El servidor s’adorm quan ningú juga. Pot trigar un minut a despertar-se.",
  },
  repos: {
    open: "Veure el repositori",
    live: "Veure el web",
    empty: "Encara sense descripció.",
    more: "Més a GitHub",
    error: "No s’ha pogut carregar l’activitat. La tens tota a GitHub.",
  },
  experience: {
    role: "Desenvolupador Full Stack · Pràctiques",
    when: "maig–agost del 2026",
    text: "Una startup de programari de gestió per a estudis de música. L’equip tècnic érem el meu tutor i jo, així que vaig treballar en totes les capes: frontend en React, backend a Supabase i base de dades PostgreSQL, on vaig dissenyar taules i consultes per a noves funcionalitats.",
    degree: {
      title: "Grau en Enginyeria Informàtica",
      when: "fins al març de 2027",
      text: "Universitat del País Basc. Menció en Enginyeria del Programari.",
    },
    clients: "Projectes per a clients",
    clientsWhen: "abril–agost del 2026",
  },
  strings: {
    title: "Prova de tocar",
    text: "Passa el dit o el ratolí per les cordes, o tria un acord. Sona.",
  },
  redesign: {
    title: "La mateixa caixa forta, refeta per fora",
    text: "Contras va ser un dels meus primers projectes. El desembre de 2026 en vaig refer tota la interfície com una cartera: cada compte és una targeta que es forma amb el logotip de la seva marca. Per dins no canvia res: les mateixes dades, el mateix xifratge i la mateixa contrasenya mestra.",
    before: "Abans",
    now: "Ara",
  },
  cipher: {
    title: "Xifra alguna cosa",
    text: "Escriu el que vulguis. Es xifra aquí, al teu navegador, i no surt d’aquesta pàgina.",
    label: "El teu secret",
  },
  checks: {
    title: "Cada canvi passa per aquí",
    steps: [
      "Proves de la lògica",
      "Proves en un navegador real",
      "Anàlisi de seguretat del codi",
      "Cerca de claus filtrades",
      "Dependències amb errors coneguts",
    ],
    turn: "Girar el rellotge de sorra",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps i sistemes", "IA i models de llenguatge"],
    hint: "Arrossega per explorar · ← →",
  },
  contact: {
    line: "Disponible per a una posició júnior des de març de 2027 · Donostia o en remot",
    spoken: ["Castellà natiu", "Basc C1", "Anglès C1"],
    write: "Escriu-me",
    copy: "Copia el correu",
    copied: "Correu copiat.",
    copyFailed: "No s’ha pogut copiar. Selecciona l’adreça per copiar-la.",
  },
  ui: {
    skip: "Salta al contingut principal",
    skipIntro: "Omet",
    navigation: "Navegació principal",
    openMenu: "Obre el menú",
    close: "Tanca",
    back: "Tornar",
    newTab: "Obre en una pestanya nova",
    siteCode: "Codi d’aquest web",
    search: "Cerca",
    noResults: "Cap resultat",
    language: "Idioma",
    theme: "Canvia el tema",
    motionPause: "Pausa les animacions",
    motionResume: "Activa les animacions",
  },
  lab: {
    title: "Juga amb la sorra",
    word: "Escriu a la sorra",
    write: "Escriure",
    wind: "Vent",
    hint: "Arrossega per obrir un solc, toca per fer ones",
  },
  cv: {
    unavailable: "No s’ha pogut mostrar el currículum",
    fallback: "Fes servir el botó de dalt per obrir el currículum en una pestanya nova.",
  },
  lost: { title: "Aquesta pàgina ha sortit del mapa.", home: "Torna a l’inici" },
  names: {
    nutricion: "Web per a nutricionista",
    disenadora: "Portfoli per a dissenyadora gràfica",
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
        text: "És on apunto tot el del dia a dia. S’instal·la al mòbil i a l’ordinador com qualsevol altra app.",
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
        text: "La part criptogràfica i la cartera tenen els seus propis tests amb Vitest, i l’accés es prova de cap a cap amb Playwright.",
      },
    },
    helen: {
      line: "La meva assistent personal: l’hi dic i ho fa",
      problem:
        "Demanar cita, apuntar una despesa, contestar un correu o encarregar una feina a una IA són quatre aplicacions diferents. Volia dir-ho en una frase, des del mòbil o des d’un altaveu, i que quedés fet.",
      how: {
        title: "Res no surt sense el meu permís",
        text: "Un model de llenguatge entén la frase i tria les eines; el servidor comprova el que demana i les executa. Si alguna cosa ha de sortir cap a una altra persona, es queda en una proposta signada fins que dic que sí a aquell text exacte.",
      },
      detail: {
        title: "No diu «fet» si no ho està",
        text: "Els models de vegades asseguren haver fet una cosa que no han fet. Abans d’ensenyar la resposta, el servidor mira si presumeix d’una acció que cap eina no ha completat. Si és així, la frase no surt i el model ho ha de fer de debò.",
      },
      result: {
        title: "En producció, amb el codi a la vista",
        text: "A dins hi ha les meves coses, així que no hi ha cap demo oberta; el codi sí que és públic. Té més de 400 proves automàtiques i un avatar en 3D fet amb WebGL, sense biblioteques.",
      },
    },
    regla: {
      line: "Seguiment del cicle menstrual, privat per defecte",
      problem:
        "Les dades del cicle són del més íntim que guarda un mòbil. Aquí es queden al teu: no cal compte i funciona sense connexió.",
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
        "Darrere del joc calen dues coses: una API amb les dades de cada futbolista i una manera còmoda de mantenir-les al dia quan hi ha fitxatges.",
      how: {
        title: "Un tauler només per a administradors",
        text: "Des del tauler s’afegeixen, es corregeixen i s’esborren jugadors sense tocar la base de dades. Per entrar-hi cal iniciar sessió com a administrador, i les contrasenyes es desen amb bcrypt.",
      },
      detail: {
        title: "Cada jugador, amb el seu equip i la seva lliga",
        text: "Jugadors, equips i lligues són col·leccions de MongoDB enllaçades amb Mongoose. L’API cerca per nom, equip, posició, dorsal o nacionalitat, i cada jugador arriba amb el seu equip i la seva lliga en la mateixa resposta.",
      },
      result: {
        title: "Desplegat a Render",
        text: "L’API està feta amb Express 5. Els tests fan servir l’executor natiu de Node i GitHub Actions els passa a cada canvi.",
      },
    },
    tabs: {
      line: "Tocar amb banda, cantar i afinar, també sense connexió",
      problem:
        "Volia assajar guitarra, baix i veu sense anuncis i sense dependre de la xarxa: obrir una cançó, tocar-la amb una banda que segueix els acords i afinar, també en un local sense cobertura.",
      how: {
        title: "Una banda que no perd el compàs",
        text: "Cada nota es programa per endavant al rellotge de Web Audio. Si el navegador s’encalla, les que arriben tard se salten en comptes de sonar totes alhora, i el retard dels auriculars Bluetooth es compensa.",
      },
      detail: {
        title: "T’escolta pel micròfon",
        text: "L’afinador treu la nota per autocorrelació i la guia de cant et va dient si afines. També obre fitxers de Guitar Pro i MusicXML, i els acords de cada cançó del catàleg passen una comprovació.",
      },
      result: {
        title: "Publicat i amb tests",
        text: "S’instal·la des del navegador i funciona sense connexió; també hi ha una versió d’escriptori, feta amb Tauri. Té gairebé cent proves unitàries i més de 400 al navegador.",
      },
    },
    rides24ofiziala: {
      line: "Viatges compartits en Java",
      problem:
        "Un conductor publica el viatge i els passatgers reserven plaça. El repte era separar la lògica de la interfície, per poder canviar l’una sense tocar l’altra.",
      how: {
        title: "Una façana, dos modes",
        text: "La interfície Swing només parla amb una façana de negoci. Gràcies a això, la mateixa aplicació funciona en local, amb ObjectDB, o en client-servidor, amb la façana publicada com a servei web SOAP (JAX-WS).",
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
        text: "Cada reserva es desa en una transacció de Firestore que bloqueja el dia, torna a llegir les cites confirmades i comprova la franja. Si dues persones reserven alhora, només n’entra una. Les cites se sincronitzen en els dos sentits amb Google Calendar i qui reserva rep la confirmació per correu (Resend).",
      },
      result: {
        title: "Lliurat",
        text: "Tauler per a la propietària amb cites, bloquejos, vacances, horaris especials i inventari. La lògica de franges i la de reserves tenen tests. Lliurat a la clienta, que encara no l’ha posat en marxa.",
      },
    },
    nutricion: {
      line: "Amb un tauler per editar-la ella mateixa i pagaments amb Stripe",
      problem:
        "Una nutricionista volia que el seu web li portés clients, vengués els seus plans en línia i li permetés canviar textos, serveis i testimonis sense demanar-ho a ningú.",
      how: {
        title: "Tauler d’administració",
        text: "Des d’un tauler protegit edita continguts, serveis i testimonis, i gestiona els contactes que arriben pels formularis. Està fet amb Next.js i Firebase, i les dades es validen amb Zod.",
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
        text: "L’equip escriu i publica articles, edicions, esdeveniments i galeries des del mateix web, amb estats d’esborrany, revisió i publicat. Els lectors també poden enviar col·laboracions, que queden pendents de revisió.",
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
      line: "La seva feina és el primer que es veu, amb una secció per disciplina",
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
      result: { title: "Lliurat", text: "Portfoli lliurat a la clienta per presentar la seva feina." },
    },
  },
};

export default ca;
