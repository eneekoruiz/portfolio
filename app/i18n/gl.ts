import type { Dictionary } from "./types";

const gl: Dictionary = {
  role: "Desenvolvedor Full Stack e DevSecOps",
  welcome: ["Benvido", "son"],
  nav: {
    hero: "Inicio",
    work: "Proxectos",
    experience: "Experiencia",
    about: "Sobre min",
    skills: "Stack",
    contact: "Contacto",
  },
  titles: {
    work: "os meus {proxectos}",
    github: "Actividade recente",
    experience: "{Experiencia}",
    about: "Máis alá do {código}",
    skills: "{Tecnoloxías} que domino",
    contact: "Falemos",
  },
  cta: {
    work: "Proxectos",
    contact: "Contacto",
    cv: "Ver currículo",
  },
  projects: {
    explore: "Explorar proxecto",
    details: "Detalles",
    code: "Ver código",
    demo: "Ver a demo",
    prev: "Proxecto anterior",
    next: "Seguinte proxecto",
    all: "Todos os proxectos",
    problem: "O problema",
    madeWith: "Feito con",
    personal: "Proxecto persoal",
    university: "Proxecto da carreira",
    client: "Proxecto para cliente",
    loading: "Cargando…",
    waking: "O servidor dorme cando ninguén xoga. Pode tardar un minuto en espertar.",
  },
  repos: {
    open: "Ver repositorio",
    live: "Ver a web",
    empty: "Aínda sen descrición.",
    updated: "Actualizado",
    more: "Máis en GitHub",
    error: "Non se puido cargar a actividade. Tela toda en GitHub.",
  },
  experience: {
    role: "Desenvolvedor Full Stack · Prácticas",
    text: "Unha startup de software de xestión para estudos de música. O equipo técnico eramos o meu titor e mais eu, así que traballei en todas as capas: frontend en React, backend en Supabase e base de datos PostgreSQL, onde deseñei táboas e consultas para novas funcionalidades.",
    clients: "Proxectos para clientes",
  },
  about: {
    text: "Remato Enxeñaría Informática na UPV/EHU en marzo de 2027. Mentres tanto pasei por unha startup, fixen webs para cinco clientes e construín a app coa que organizo o meu día.",
    ci: "Cada cambio en Recordatorios pasa por aquí",
    steps: [
      "Probas da lóxica",
      "Probas nun navegador real",
      "Análise de seguridade do código",
      "Busca de claves filtradas",
      "Dependencias con fallos coñecidos",
    ],
    spoken: ["Éuscaro C1", "Castelán nativo", "Inglés C1"],
    certificates: "Certificados baixo petición",
    sand: "A area e as letras da portada son unha escena 3D que programei desde cero, sen ningún motor 3D.",
    play: "Xogar coa area",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps e sistemas", "Bases de datos", "IA e modelos de linguaxe"],
    hint: "Arrastra para explorar · roda ou frechas ← →",
  },
  contact: {
    line: "Dispoñible para unha posición junior desde marzo de 2027 · Donostia ou en remoto",
    write: "Escríbeme",
    connect: "Conectar",
    profile: "Ver perfil",
    copy: "Copiar correo",
    copied: "Correo copiado.",
    copyFailed: "Non se puido copiar. Selecciona o enderezo para copialo.",
  },
  ui: {
    skip: "Saltar ao contido principal",
    navigation: "Navegación principal",
    openMenu: "Abrir menú",
    close: "Pechar",
    back: "Voltar",
    newTab: "Abrir nunha nova lapela",
    siteCode: "Código desta web",
    search: "Buscar",
    searchPlaceholder: "Buscar…",
    searchKeys: "Usa ↑ ↓ e Intro para navegar",
    searchTouch: "Selecciona unha opción",
    options: "opcións",
    noResults: "Sen resultados",
    retry: "Proba outra busca ou preme Esc para pechar.",
    goTo: "NAVEGAR",
    language: "Idioma",
    searchLanguage: "Buscar idioma",
    noLanguages: "Non se atoparon idiomas",
    theme: "Cambiar tema",
    motionPause: "Pausar animacións",
    motionResume: "Activar animacións",
    tiltEnable: "Activar inclinación",
    tiltEnabled: "Inclinación activada",
    tiltTouch: "Usa o xesto táctil",
  },
  cv: {
    unavailable: "Non se puido mostrar o currículo",
    fallback: "Usa o botón de arriba para abrir o currículo nunha lapela nova.",
  },
  lost: {
    title: "Esta páxina saíu do mapa.",
    text: "Volvamos ao portfolio para seguir explorando.",
    home: "Volver ao inicio",
  },
  cases: {
    recordatorios: {
      line: "A app coa que organizo o meu día, con ou sen conexión",
      problem:
        "Quería un só sitio para a compra, o ximnasio, a limpeza e os propósitos do ano, que abrise ao momento e funcionase tamén sen cobertura.",
      how: {
        title: "Primeiro no móbil, logo na nube",
        text: "Cada cambio gárdase ao momento no dispositivo e agarda nunha cola. Cando hai conexión, a app envía só o que cambiou e avisa os demais dispositivos en tempo real.",
      },
      detail: {
        title: "Dillo e apúntao",
        text: "Entende frases como «dentista o martes ás cinco» e ten un servidor MCP, así que un asistente de IA pode consultar e ordenar as tarefas por ti. As listas compártense cunha ligazón.",
      },
      result: {
        title: "Úsoa eu",
        text: "Instálase coma calquera outra app. Cada cambio pasa polas probas, polas probas no navegador e por unha análise de seguridade con CodeQL e Gitleaks.",
      },
    },
    passwordmanager: {
      line: "Un xestor de contrasinais que o cifra todo no teu navegador",
      problem:
        "Deixar os contrasinais en mans doutro é pedir moito. Aquí cífranse no teu navegador antes de gardarse, e o que chega á nube só o podes ler ti.",
      how: {
        title: "O contrasinal mestre non se garda en ningures",
        text: "Del sae a clave, con PBKDF2 e 600.000 iteracións para que adiviñalo a base de probar saia carísimo. Cada entrada cífrase con AES-256-GCM e o seu propio vector de inicialización.",
      },
      detail: {
        title: "Ábrese coa pegada ou coa cara",
        text: "Con WebAuthn PRF, a passkey do dispositivo desbloquea a caixa forte sen escribir o contrasinal mestre. Tamén xera os códigos de verificación en dous pasos.",
      },
      result: {
        title: "Probado onde máis importa",
        text: "A parte criptográfica ten as súas propias probas con Vitest, e os fluxos principais próbanse de punta a punta con Playwright.",
      },
    },
    regla: {
      line: "Seguimento do ciclo menstrual, privado por defecto",
      problem: "Os datos do ciclo son do máis íntimo que garda un móbil. Aquí quedan no teu: non fai falta conta e funciona sen conexión.",
      how: {
        title: "Predí tamén cando o ciclo é irregular",
        text: "Os ciclos recentes pesan máis e os atípicos, menos. Así a predición segue servindo con ciclos irregulares ou coa síndrome de ovario poliquístico (SOP).",
      },
      detail: {
        title: "Sincroniza sen que o servidor lea nada",
        text: "Para usala en varios dispositivos, os rexistros cífranse de extremo a extremo antes de saír: na API só hai texto cifrado. A interface é React, con proxectos iOS e Android preparados con Capacitor.",
      },
      result: {
        title: "Un informe para a consulta",
        text: "Resume os ciclos nun PDF para levalo á cita médica.",
      },
    },
    "who-are-ya-backend": {
      line: "O backend dun xogo para adiviñar futbolistas",
      problem:
        "Backend dun xogo diario de adiviñar o futbolista: a API á que chama o frontend, máis un panel para manter ao día xogadores, equipos e ligas.",
      how: {
        title: "Un panel de administración protexido",
        text: "Panel renderizado no servidor con EJS para corrixir traspasos e retiradas e xestionar administradores. O acceso é por sesión (express-session) e os contrasinais gárdanse con bcrypt. Un script de seed carga o conxunto de xogadores desde un JSON.",
      },
      detail: {
        title: "Modelo de datos e filtros",
        text: "Xogadores, equipos e ligas son coleccións de MongoDB relacionadas, modeladas con Mongoose. A API filtra por nome, equipo, posición, dorsal ou nacionalidade e devolve cada xogador co equipo e a liga xa resoltos mediante populate.",
      },
      result: {
        title: "Despregado en Render",
        text: "API en Express 5 despregada en Render, con tests no runner integrado de Node e CI en GitHub Actions en cada push.",
      },
    },
    tabs: {
      line: "Tocar con banda, cantar e afinar, tamén sen conexión",
      problem:
        "Quería unha ferramenta de ensaio para guitarra, baixo e voz, sen anuncios nin dependencia da rede: abrir unha canción, tocala cunha banda que segue os acordes, cantala cunha guía de entoación e afinar o instrumento, todo no navegador e tamén nun local sen cobertura.",
      how: {
        title: "Unha banda que non se desincroniza",
        text: "O modo Play Along programa cada golpe por adiantado sobre o reloxo de Web Audio. Se o navegador frea os temporizadores, salta os golpes que chegan tarde en vez de tocalos todos á vez; se iOS interrompe o audio, ponse en pausa; e compensa a latencia dos auriculares Bluetooth. Un adestrador de tempo sobe a velocidade un 5 % en cada volta do bucle.",
      },
      detail: {
        title: "Afinador, guía de canto e acordes verificados",
        text: "O afinador saca a frecuencia do micrófono por autocorrelación e a guía de canto usa o método McLeod (Pitchy). AlphaTab reproduce ficheiros Guitar Pro e MusicXML. Cada canción do catálogo pasa unha comprobación de harmonía que estima a súa tonalidade, e as follas de acordes impórtanse e expórtanse en ChordPro.",
      },
      result: {
        title: "Publicado e con tests",
        text: "PWA en Vercel que funciona sen conexión grazas a un Service Worker, e app de escritorio con Tauri. Ten máis de 60 probas unitarias e máis de 400 de Playwright, con auditorías de accesibilidade con axe-core.",
      },
    },
    rides24ofiziala: {
      line: "Viaxes compartidas en Java",
      problem:
        "App de escritorio onde os condutores publican viaxes e os pasaxeiros reservan prazas, coa lóxica de negocio separada da interface.",
      how: {
        title: "Unha fachada, dous modos",
        text: "A interface Swing só fala coa fachada de negocio (BLFacade). A mesma app funciona en local con ObjectDB ou en cliente–servidor, coa fachada publicada como servizo web SOAP mediante JAX-WS.",
      },
      detail: {
        title: "Transaccións con rollback",
        text: "As operacións que tocan reservas e saldos execútanse dentro dunha transacción JPA: se algo falla a medio camiño, desfaise todo e nada queda a medio escribir.",
      },
      result: {
        title: "Probado",
        text: "Tests unitarios e de integración con JUnit, tests con mocks de Mockito, cobertura con JaCoCo e análise con SonarCloud. Interface en castelán, éuscaro e inglés.",
      },
    },
    salon: {
      line: "Reservas en liña para un salón de beleza",
      problem:
        "A dona levaba a axenda a man e por teléfono. Necesitaba que as súas clientas reservasen soas, sen reservas dobres, e seguir véndoo todo no seu Google Calendar.",
      how: {
        title: "Servizos con tempo de espera",
        text: "Un tinte ten unha fase activa, unha espera mentres actúa o produto e outra fase activa. Modelei cada servizo nesas tres fases: a espera queda libre para outra clienta e dúas fases activas nunca se pisan.",
      },
      detail: {
        title: "Sen reservas dobres, aínda que cheguen á vez",
        text: "Cada reserva gárdase nunha transacción de Firestore que bloquea o día, volve ler as citas confirmadas e comproba o oco. Se dúas persoas reservan á vez, só entra unha. As citas sincronízanse nos dous sentidos con Google Calendar e a clienta recibe a confirmación por correo (Resend).",
      },
      result: {
        title: "Entregado",
        text: "Panel para a dona con citas, bloqueos, vacacións, horarios especiais e inventario. A lóxica de ocos e a de reservas teñen tests. Entregado á clienta, que aínda non o puxo en marcha.",
      },
    },
    nutricion: {
      line: "A web dunha nutricionista, con panel de administración e pagamentos con Stripe",
      problem:
        "Unha nutricionista quería que a súa web lle trouxese clientes, vendese os seus plans en liña e lle permitise cambiar textos, servizos e testemuños sen pedirllo a ninguén.",
      how: {
        title: "Panel de administración",
        text: "Un panel protexido para editar contidos, servizos e testemuños e xestionar os contactos que chegan polos formularios. Next.js con rutas de servidor, Firebase e validación con Zod.",
      },
      detail: {
        title: "Pagamentos con Stripe",
        text: "As sesións de pagamento créanse no servidor con Stripe. Un webhook verifica a sinatura de cada evento e actualiza o pedido pagado ou o estado da subscrición en Firestore. Stripe aínda está en modo de proba.",
      },
      result: {
        title: "Lista para cobrar",
        text: "O fluxo de pagamento funciona de punta a punta en modo de proba. Para cobrar de verdade só fan falta as claves live de Stripe.",
      },
    },
    deportista: {
      line: "Adestramento en liña: unha web que a deportista edita ela mesma",
      problem: "Cambia a miúdo programas, fotos e textos. O obxectivo era que o fixese soa, na propia web, sen depender dun desenvolvedor.",
      how: {
        title: "Edición na propia páxina",
        text: "Coa sesión de administradora, a web pasa a modo edición: cada texto e imaxe edítase no seu sitio e gárdase en Supabase cando o campo perde o foco, no idioma que se está vendo. Pode agochar ou amosar bloques e reordenar listas arrastrándoas.",
      },
      detail: {
        title: "Supabase como CMS",
        text: "Os textos viven nunha táboa de Supabase cunha columna por idioma e gárdanse cun upsert por clave. As imaxes van a Supabase Storage. Tamén xestiona testemuños, contactos e o acceso aos seus cursos.",
      },
      result: {
        title: "Publica sen axuda",
        text: "Cada cambio de contido faise na propia web, sen código e sen volver despregar.",
      },
    },
    eventos: {
      line: "A revista dixital dunha marca de eventos, cunha escena 3D",
      problem:
        "Unha marca de eventos quería a súa propia revista dixital: publicar artigos, números e galerías sen pedir un despregamento cada vez, e unha portada que se lembre.",
      how: {
        title: "Panel editorial en Sanity",
        text: "Artigos, números, eventos e galerías son esquemas de Sanity cos estados borrador, en revisión e publicado. O estudio está integrado na web. Os lectores poden enviar colaboracións, que chegan a Sanity á espera de revisión.",
      },
      detail: {
        title: "Unha escena 3D guiada polo scroll",
        text: "A portada é unha escena de React Three Fiber: o avión móvese co scroll, amortecido en cada fotograma para que o movemento sexa suave.",
      },
      result: {
        title: "O equipo publica só",
        text: "O contido publícase desde Sanity, sen código e sen volver despregar.",
      },
    },
    disenadora: {
      line: "O portfolio visual dunha deseñadora gráfica",
      problem:
        "Unha deseñadora gráfica necesitaba un portfolio onde o seu traballo fose primeiro: branding, packaging, editorial, fotografía, merchandising e ilustración.",
      how: {
        title: "Unha sección para cada disciplina",
        text: "Cada unha ten os seus propios estilos en CSS Modules, sobre React e Vite con TypeScript.",
      },
      detail: {
        title: "Movemento ao servizo do traballo",
        text: "Scroll suave con Lenis, parallax por sección e tarxetas que se inclinan cara ao cursor con resortes de Framer Motion. O movemento acompaña as imaxes en vez de competir con elas.",
      },
      result: {
        title: "Entregado",
        text: "Portfolio entregado á clienta para presentar o seu traballo.",
      },
    },
  },
};

export default gl;
