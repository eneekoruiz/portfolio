import type { Dictionary } from "./types";

const gl: Dictionary = {
  role: "Desenvolvedor Full Stack e DevSecOps",
  bio: "Remato Enxeñaría Informática na UPV/EHU en marzo de 2027. Mentres tanto pasei por unha startup, fixen webs para cinco clientes e construín a app coa que organizo o meu día.",
  welcome: ["Benvido", "son"],
  nav: {
    hero: "Inicio",
    work: "Proxectos",
    experience: "Experiencia",
    skills: "Stack",
    contact: "Contacto",
  },
  titles: {
    work: "os meus {proxectos}",
    github: "Actividade recente",
    experience: "{Experiencia}",
    skills: "{Tecnoloxías} que domino",
    contact: "Falemos",
  },
  cta: { work: "Proxectos", contact: "Contacto", cv: "Ver currículo" },
  projects: {
    explore: "Explorar proxecto",
    details: "Detalles",
    code: "Ver código",
    demo: "Ver a demo",
    prev: "Proxecto anterior",
    next: "Seguinte proxecto",
    problem: "O problema",
    personal: "Proxecto persoal",
    university: "Proxecto da carreira, en equipo",
    client: "Proxecto para cliente",
    loading: "Cargando…",
    waking: "O servidor dorme cando ninguén xoga. Pode tardar un minuto en espertar.",
  },
  repos: {
    open: "Ver repositorio",
    live: "Ver a web",
    empty: "Aínda sen descrición.",
    more: "Máis en GitHub",
    error: "Non se puido cargar a actividade. Tela toda en GitHub.",
  },
  experience: {
    role: "Desenvolvedor Full Stack · Prácticas",
    when: "maio–agosto de 2026",
    text: "Unha startup de software de xestión para estudos de música. O equipo técnico eramos o meu titor e mais eu, así que traballei en todas as capas: frontend en React, backend en Supabase e base de datos PostgreSQL, onde deseñei táboas e consultas para novas funcionalidades.",
    degree: {
      title: "Grao en Enxeñaría Informática",
      when: "ata marzo de 2027",
      text: "Universidade do País Vasco. Mención en Enxeñaría do Software.",
    },
    clients: "Proxectos para clientes",
    clientsWhen: "abril–agosto de 2026",
  },
  strings: {
    title: "Proba a tocar",
    text: "Pasa o dedo ou o rato polas cordas, ou escolle un acorde. Soa.",
  },
  redesign: {
    title: "A mesma caixa forte, refeita por fóra",
    text: "Contras foi un dos meus primeiros proxectos. En decembro de 2026 refixen a interface enteira como unha carteira: cada conta é unha tarxeta que se forma co logotipo da súa marca. Por dentro non cambia nada: os mesmos datos, o mesmo cifrado e o mesmo contrasinal mestre.",
    before: "Antes",
    now: "Agora",
  },
  cipher: {
    title: "Cifra algo",
    text: "Escribe o que queiras. Cífrase aquí, no teu navegador, e non sae desta páxina.",
    label: "O teu segredo",
  },
  checks: {
    title: "Cada cambio pasa por aquí",
    steps: [
      "Probas da lóxica",
      "Probas nun navegador real",
      "Análise de seguridade do código",
      "Busca de claves filtradas",
      "Dependencias con fallos coñecidos",
    ],
    turn: "Darlle a volta ao reloxo de area",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps e sistemas", "IA e modelos de linguaxe"],
    hint: "Arrastra para explorar · ← →",
  },
  contact: {
    line: "Dispoñible para unha posición junior desde marzo de 2027 · Donostia ou en remoto",
    spoken: ["Castelán nativo", "Éuscaro C1", "Inglés C1"],
    write: "Escríbeme",
    copy: "Copiar correo",
    copied: "Correo copiado.",
    copyFailed: "Non se puido copiar. Selecciona o enderezo para copialo.",
  },
  ui: {
    skip: "Saltar ao contido principal",
    skipIntro: "Omitir",
    navigation: "Navegación principal",
    openMenu: "Abrir menú",
    close: "Pechar",
    back: "Voltar",
    newTab: "Abrir nunha nova lapela",
    siteCode: "Código desta web",
    search: "Buscar",
    noResults: "Sen resultados",
    language: "Idioma",
    theme: "Cambiar tema",
    motionPause: "Pausar animacións",
    motionResume: "Activar animacións",
  },
  lab: {
    title: "Xogar coa area",
    word: "Escribe na area",
    write: "Escribir",
    wind: "Vento",
    hint: "Arrastra para abrir un suco, toca para facer ondas",
  },
  cv: {
    unavailable: "Non se puido mostrar o currículo",
    fallback: "Usa o botón de arriba para abrir o currículo nunha lapela nova.",
  },
  lost: { title: "Esta páxina saíu do mapa.", home: "Volver ao inicio" },
  names: {
    nutricion: "Web para nutricionista",
    disenadora: "Portfolio para deseñadora gráfica",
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
        text: "É onde apunto todo o do día a día. Instálase no móbil e no ordenador coma calquera outra app.",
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
        text: "A parte criptográfica e a carteira teñen as súas propias probas con Vitest, e o acceso próbase de punta a punta con Playwright.",
      },
    },
    helen: {
      line: "A miña asistente persoal: dígollo e faino",
      problem:
        "Pedir unha cita, apuntar un gasto, contestar un correo ou mandarlle un encargo a unha IA son catro aplicacións distintas. Quería dicilo nunha frase, dende o móbil ou dende un altofalante, e que quedase feito.",
      how: {
        title: "Nada sae sen o meu permiso",
        text: "Un modelo de linguaxe entende a frase e escolle as ferramentas; o servidor comproba o que pide e execútaas. Se algo vai saír cara a outra persoa, queda nunha proposta asinada ata que digo que si a ese texto exacto.",
      },
      detail: {
        title: "Non di «feito» se non o está",
        text: "Os modelos ás veces aseguran ter feito algo que non fixeron. Antes de ensinar a resposta, o servidor mira se presume dunha acción que ningunha ferramenta completou. Se é así, a frase non sae e o modelo ten que facelo de verdade.",
      },
      result: {
        title: "En produción, co código á vista",
        text: "Dentro están as miñas cousas, así que non hai demo aberta; o código si que é público. Ten máis de 400 probas automáticas e un avatar en 3D feito con WebGL, sen bibliotecas.",
      },
    },
    regla: {
      line: "Seguimento do ciclo menstrual, privado por defecto",
      problem:
        "Os datos do ciclo son do máis íntimo que garda un móbil. Aquí quedan no teu: non fai falta conta e funciona sen conexión.",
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
        "Detrás do xogo fan falta dúas cousas: unha API cos datos de cada futbolista e unha forma cómoda de telos ao día cando hai fichaxes.",
      how: {
        title: "Un panel só para administradores",
        text: "Desde o panel engádense, corríxense e bórranse xogadores sen tocar a base de datos. Para entrar hai que iniciar sesión como administrador, e os contrasinais gárdanse con bcrypt.",
      },
      detail: {
        title: "Cada xogador, co seu equipo e a súa liga",
        text: "Xogadores, equipos e ligas son coleccións de MongoDB enlazadas con Mongoose. A API busca por nome, equipo, posición, dorsal ou nacionalidade, e cada xogador chega co seu equipo e a súa liga na mesma resposta.",
      },
      result: {
        title: "Despregado en Render",
        text: "A API está feita con Express 5. Os seus tests usan o executor nativo de Node e GitHub Actions pásaos en cada cambio.",
      },
    },
    tabs: {
      line: "Tocar con banda, cantar e afinar, tamén sen conexión",
      problem:
        "Quería ensaiar guitarra, baixo e voz sen anuncios e sen depender da rede: abrir unha canción, tocala cunha banda que segue os acordes e afinar, tamén nun local sen cobertura.",
      how: {
        title: "Unha banda que non perde o compás",
        text: "Cada nota prográmase por adiantado no reloxo de Web Audio. Se o navegador se atasca, as que chegan tarde sáltanse en vez de soar todas á vez, e o atraso dos auriculares Bluetooth compénsase.",
      },
      detail: {
        title: "Escóitate polo micrófono",
        text: "O afinador saca a nota por autocorrelación e a guía de canto vaiche dicindo se entoas ben. Tamén abre ficheiros de Guitar Pro e MusicXML, e os acordes de cada canción do catálogo pasan unha comprobación.",
      },
      result: {
        title: "Publicado e con tests",
        text: "Instálase desde o navegador e funciona sen conexión; tamén hai versión de escritorio, feita con Tauri. Ten case cen probas unitarias e máis de 400 no navegador.",
      },
    },
    rides24ofiziala: {
      line: "Viaxes compartidas en Java",
      problem:
        "Un condutor publica a súa viaxe e os pasaxeiros reservan praza. O reto estaba en separar a lóxica da interface, para poder cambiar unha sen tocar a outra.",
      how: {
        title: "Unha fachada, dous modos",
        text: "A interface Swing só fala cunha fachada de negocio. Grazas a iso, a mesma aplicación funciona en local, con ObjectDB, ou en cliente-servidor, coa fachada publicada como servizo web SOAP (JAX-WS).",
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
        text: "Cada reserva gárdase nunha transacción de Firestore que bloquea o día, volve ler as citas confirmadas e comproba o oco. Se dúas persoas reservan á vez, só entra unha. As citas sincronízanse nos dous sentidos con Google Calendar e quen reserva recibe a confirmación por correo (Resend).",
      },
      result: {
        title: "Entregado",
        text: "Panel para a dona con citas, bloqueos, vacacións, horarios especiais e inventario. A lóxica de ocos e a de reservas teñen tests. Entregado á clienta, que aínda non o puxo en marcha.",
      },
    },
    nutricion: {
      line: "Cun panel para editala ela mesma e pagamentos con Stripe",
      problem:
        "Unha nutricionista quería que a súa web lle trouxese clientes, vendese os seus plans en liña e lle permitise cambiar textos, servizos e testemuños sen pedirllo a ninguén.",
      how: {
        title: "Panel de administración",
        text: "Desde un panel protexido edita contidos, servizos e testemuños, e xestiona os contactos que chegan polos formularios. Está feito con Next.js e Firebase, e os datos valídanse con Zod.",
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
      problem:
        "Cambia a miúdo programas, fotos e textos. O obxectivo era que o fixese soa, na propia web, sen depender dun desenvolvedor.",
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
        text: "O equipo escribe e publica artigos, edicións, eventos e galerías desde a propia web, con estados de borrador, revisión e publicado. Os lectores tamén poden enviar colaboracións, que quedan pendentes de revisión.",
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
      line: "O seu traballo é o primeiro que se ve, cunha sección por disciplina",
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
      result: { title: "Entregado", text: "Portfolio entregado á clienta para presentar o seu traballo." },
    },
  },
};

export default gl;
