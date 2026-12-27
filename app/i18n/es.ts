import type { Dictionary } from "./types";

const es: Dictionary = {
  role: "Desarrollador Full Stack y DevSecOps",
  bio: "Termino Ingeniería Informática en la UPV/EHU en marzo de 2027. Mientras tanto he pasado por una startup, he hecho webs para cinco clientes y me he construido la app con la que organizo mi día.",
  welcome: ["Bienvenido", "soy"],
  nav: {
    hero: "Inicio",
    work: "Proyectos",
    experience: "Experiencia",
    skills: "Stack",
    contact: "Contacto",
  },
  titles: {
    work: "mis {proyectos}",
    github: "Actividad reciente",
    experience: "{Experiencia}",
    skills: "{Tecnologías} que domino",
    contact: "Hablemos",
  },
  cta: { work: "Ver proyectos", contact: "Contactar", cv: "Ver currículum" },
  projects: {
    explore: "Explorar proyecto",
    details: "Detalles",
    code: "Ver código",
    demo: "Ver la demo",
    prev: "Proyecto anterior",
    next: "Proyecto siguiente",
    problem: "El problema",
    personal: "Proyecto personal",
    university: "Proyecto de la carrera, en equipo",
    client: "Proyecto para cliente",
    loading: "Cargando…",
    waking: "El servidor se duerme cuando nadie juega. Puede tardar un minuto en despertar.",
  },
  repos: {
    open: "Ver repositorio",
    live: "Ver despliegue",
    empty: "Sin descripción todavía.",
    more: "Más en GitHub",
    error: "No se ha podido cargar la actividad. La tienes toda en GitHub.",
  },
  experience: {
    role: "Desarrollador Full Stack · Prácticas",
    when: "mayo–agosto de 2026",
    text: "Startup de software de gestión para estudios de música. El equipo técnico éramos mi tutor y yo, así que trabajé en todas las capas: frontend en React, backend en Supabase y base de datos PostgreSQL, donde diseñé tablas y consultas para nuevas funcionalidades.",
    degree: {
      title: "Grado en Ingeniería Informática",
      when: "hasta marzo de 2027",
      text: "Universidad del País Vasco. Mención en Ingeniería del Software.",
    },
    clients: "Proyectos para clientes",
    clientsWhen: "abril–agosto de 2026",
  },
  strings: {
    title: "Prueba a tocar",
    text: "Pasa el dedo o el ratón por las cuerdas, o elige un acorde. Suena.",
  },
  redesign: {
    title: "La misma bóveda, rehecha por fuera",
    text: "Contras fue uno de mis primeros proyectos. En diciembre de 2026 rehíce la interfaz entera como una cartera: cada cuenta es una tarjeta que se forma con el logotipo de su marca. Por dentro no cambia nada: mismos datos, mismo cifrado y misma contraseña maestra.",
    before: "Antes",
    now: "Ahora",
  },
  cipher: {
    title: "Cifra algo",
    text: "Escribe lo que quieras. Se cifra aquí, en tu navegador, y no sale de esta página.",
    label: "Tu secreto",
  },
  checks: {
    title: "Cada cambio pasa por aquí",
    steps: [
      "Pruebas de la lógica",
      "Pruebas en un navegador real",
      "Análisis de seguridad del código",
      "Búsqueda de claves filtradas",
      "Dependencias con fallos conocidos",
    ],
    turn: "Dar la vuelta al reloj de arena",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps y sistemas", "IA y Agentes LLM"],
    hint: "Arrastra para explorar · ← →",
  },
  contact: {
    line: "Disponible para un puesto junior desde marzo de 2027 · Donostia o remoto",
    spoken: ["Español nativo", "Euskera C1", "Inglés C1"],
    write: "Escríbeme",
    copy: "Copiar correo",
    copied: "Correo copiado.",
    copyFailed: "No se pudo copiar. Puedes seleccionar la dirección para copiarla.",
  },
  ui: {
    skip: "Saltar al contenido principal",
    skipIntro: "Saltar",
    navigation: "Navegación principal",
    openMenu: "Abrir menú",
    close: "Cerrar",
    back: "Volver",
    newTab: "Abrir en otra pestaña",
    siteCode: "Código de esta web",
    search: "Buscar",
    noResults: "Sin resultados",
    language: "Idioma",
    theme: "Cambiar tema",
    motionPause: "Pausar animaciones",
    motionResume: "Activar animaciones",
  },
  lab: {
    title: "Jugar con la arena",
    word: "Escribe en la arena",
    write: "Escribir",
    wind: "Viento",
    hint: "Arrastra para abrir un surco, toca para hacer ondas",
  },
  cv: {
    unavailable: "No se pudo mostrar el currículum",
    fallback: "Puedes abrir el currículum en una pestaña nueva con el botón de arriba.",
  },
  lost: { title: "Esta página se ha salido del mapa.", home: "Volver al inicio" },
  names: {
    nutricion: "Web para nutricionista",
    disenadora: "Portfolio para diseñadora gráfica",
  },
  cases: {
    recordatorios: {
      line: "La app con la que organizo mi día, con o sin conexión",
      problem:
        "Quería un solo sitio para la compra, el gimnasio, la limpieza y los propósitos del año, que abriera al instante y funcionara también sin cobertura.",
      how: {
        title: "Primero en el móvil, luego en la nube",
        text: "Cada cambio se guarda al momento en el dispositivo y espera en una cola. Cuando hay conexión, la app envía solo lo que ha cambiado y avisa a los demás dispositivos en tiempo real.",
      },
      detail: {
        title: "Se lo dices y lo apunta",
        text: "Entiende frases como «dentista el martes a las cinco» y tiene un servidor MCP, así que un asistente de IA puede consultar y ordenar las tareas por ti. Las listas se comparten con un enlace.",
      },
      result: {
        title: "La uso yo",
        text: "Es donde apunto todo lo del día a día. Se instala en el móvil y en el ordenador como una app más.",
      },
    },
    passwordmanager: {
      line: "Un gestor de contraseñas que lo cifra todo en tu navegador",
      problem:
        "Dejar tus contraseñas en manos de otro es pedir mucho. Aquí se cifran en tu navegador antes de guardarse, y lo que llega a la nube solo lo puedes leer tú.",
      how: {
        title: "La contraseña maestra no se guarda en ningún sitio",
        text: "De ella sale la clave, con PBKDF2 y 600.000 iteraciones para que adivinarla a fuerza de probar salga carísimo. Cada entrada se cifra con AES-256-GCM y su propio vector de inicialización.",
      },
      detail: {
        title: "Se abre con la huella o la cara",
        text: "Con WebAuthn PRF, la passkey del dispositivo desbloquea la bóveda sin escribir la contraseña maestra. También genera los códigos de verificación en dos pasos.",
      },
      result: {
        title: "Probado donde más importa",
        text: "La parte criptográfica y la cartera tienen sus propios tests con Vitest, y el acceso se prueba de punta a punta con Playwright.",
      },
    },
    helen: {
      line: "Mi asistente personal: se lo digo y lo hace",
      problem:
        "Pedir una cita, apuntar un gasto, contestar un correo o mandar un encargo a una IA son cuatro aplicaciones distintas. Quería decirlo en una frase, desde el móvil o desde un altavoz, y que quedara hecho.",
      how: {
        title: "Nada sale sin mi permiso",
        text: "Un modelo de lenguaje entiende la frase y elige las herramientas; el servidor comprueba lo que pide y las ejecuta. Si algo va a salir hacia otra persona, se queda en una propuesta firmada hasta que digo que sí a ese texto exacto.",
      },
      detail: {
        title: "No dice «hecho» si no lo está",
        text: "Los modelos a veces aseguran haber hecho algo que no han hecho. Antes de enseñar la respuesta, el servidor mira si presume de una acción que ninguna herramienta ha completado. Si es así, la frase no sale y el modelo tiene que hacerlo de verdad.",
      },
      result: {
        title: "En producción, con el código a la vista",
        text: "Dentro están mis cosas, así que no hay demo abierta; el código sí es público. Tiene más de 400 pruebas automáticas y un avatar en 3D hecho con WebGL, sin librerías.",
      },
    },
    regla: {
      line: "Seguimiento del ciclo menstrual, privado por defecto",
      problem:
        "Los datos del ciclo son de lo más íntimo que guarda un móvil. Aquí se quedan en el tuyo: no hace falta cuenta y funciona sin conexión.",
      how: {
        title: "Predice también cuando el ciclo es irregular",
        text: "Los ciclos recientes pesan más y los atípicos, menos. Así la predicción sigue sirviendo con ciclos irregulares o con síndrome de ovario poliquístico (SOP).",
      },
      detail: {
        title: "Sincroniza sin que el servidor lea nada",
        text: "Para usarla en varios dispositivos, los registros se cifran de extremo a extremo antes de salir: en la API solo hay texto cifrado. La interfaz es React, con proyectos iOS y Android preparados con Capacitor.",
      },
      result: {
        title: "Un informe para la consulta",
        text: "Resume los ciclos en un PDF para llevarlo a la cita médica.",
      },
    },
    "who-are-ya-backend": {
      line: "El backend de un juego para adivinar futbolistas",
      problem:
        "Detrás del juego hacen falta dos cosas: una API con los datos de cada futbolista y una forma cómoda de mantenerlos al día cuando hay fichajes.",
      how: {
        title: "Un panel solo para administradores",
        text: "Desde el panel se añaden, corrigen y borran jugadores sin tocar la base de datos. Para entrar hay que iniciar sesión como administrador, y las contraseñas se guardan con bcrypt.",
      },
      detail: {
        title: "Cada jugador, con su equipo y su liga",
        text: "Jugadores, equipos y ligas son colecciones de MongoDB enlazadas con Mongoose. La API busca por nombre, equipo, posición, dorsal o nacionalidad, y cada jugador llega con su equipo y su liga en la misma respuesta.",
      },
      result: {
        title: "Desplegado en Render",
        text: "La API está hecha con Express 5. Sus tests usan el runner nativo de Node y GitHub Actions los pasa en cada cambio.",
      },
    },
    tabs: {
      line: "Tocar con banda, cantar y afinar, también sin conexión",
      problem:
        "Quería ensayar con la guitarra, el bajo y la voz sin anuncios y sin depender de la red: abrir una canción, tocarla con una banda que sigue los acordes y afinar, también en un local sin cobertura.",
      how: {
        title: "Una banda que no pierde el compás",
        text: "Cada nota se programa por adelantado en el reloj de Web Audio. Si el navegador se atasca, las que llegan tarde se saltan en vez de sonar todas a la vez, y el retraso de los auriculares Bluetooth se compensa.",
      },
      detail: {
        title: "Te escucha por el micrófono",
        text: "El afinador saca la nota por autocorrelación y la guía de canto te va diciendo si entonas. También abre archivos de Guitar Pro y MusicXML, y los acordes de cada canción del catálogo pasan una comprobación.",
      },
      result: {
        title: "Publicado y con tests",
        text: "Se instala desde el navegador y funciona sin conexión; también hay versión de escritorio, hecha con Tauri. Tiene casi cien pruebas unitarias y más de 400 en navegador.",
      },
    },
    rides24ofiziala: {
      line: "Viajes compartidos en Java",
      problem:
        "Un conductor publica su viaje y los pasajeros reservan plaza. El reto estaba en separar la lógica de la interfaz, para poder cambiar una sin tocar la otra.",
      how: {
        title: "Una fachada, dos modos",
        text: "La interfaz Swing solo habla con una fachada de negocio. Gracias a eso, la misma aplicación funciona en local, con ObjectDB, o en cliente-servidor, con la fachada publicada como servicio web SOAP (JAX-WS).",
      },
      detail: {
        title: "Transacciones con rollback",
        text: "Las operaciones que tocan reservas y saldo se hacen dentro de una transacción JPA: si algo falla a mitad, se hace rollback y no queda un estado a medias.",
      },
      result: {
        title: "Probado",
        text: "Tests unitarios y de integración con JUnit, tests con mocks de Mockito, cobertura con JaCoCo y análisis en SonarCloud. Interfaz en castellano, euskera e inglés.",
      },
    },
    salon: {
      line: "Reservas online para un salón de belleza",
      problem:
        "La clienta llevaba la agenda a mano y por teléfono. Necesitaba que sus clientas reservaran solas, sin dobles reservas, y seguir viendo todo en su Google Calendar.",
      how: {
        title: "Servicios con tiempo de espera",
        text: "Un tinte tiene una fase activa, una espera mientras actúa el producto y otra fase activa. Modelé cada servicio en esas tres fases para que la espera quede libre y se pueda atender a otra clienta, sin que dos fases activas se pisen nunca.",
      },
      detail: {
        title: "Sin dobles reservas, aunque lleguen a la vez",
        text: "Cada reserva se guarda en una transacción de Firestore que bloquea el día, vuelve a leer las citas confirmadas y comprueba el hueco. Si dos personas reservan a la vez, solo entra una. Las citas se sincronizan con Google Calendar en los dos sentidos y quien reserva recibe la confirmación por email (Resend).",
      },
      result: {
        title: "Entregado",
        text: "Panel para la dueña con citas, bloqueos, vacaciones, horarios especiales e inventario. La lógica de huecos y la de reservas tienen tests. Entregado a la clienta, que aún no lo ha puesto en marcha.",
      },
    },
    nutricion: {
      line: "Con un panel para editarla ella misma y pagos con Stripe",
      problem:
        "Una nutricionista quería captar clientes desde su web, vender sus planes en línea y cambiar textos, servicios y testimonios sin pedírselo a nadie.",
      how: {
        title: "Panel de administración",
        text: "Desde un panel protegido edita contenidos, servicios y testimonios, y gestiona los contactos que llegan por los formularios. Está hecho con Next.js y Firebase, y los datos se validan con Zod.",
      },
      detail: {
        title: "Pagos con Stripe",
        text: "El checkout se crea en el servidor con Stripe. Un webhook verifica la firma de cada evento y actualiza en Firestore el pedido pagado o el estado de la suscripción. Stripe está todavía en modo de prueba.",
      },
      result: {
        title: "Lista para cobrar",
        text: "El flujo de pago funciona de punta a punta en modo de prueba. Para cobrar de verdad solo falta activar las claves de producción de Stripe.",
      },
    },
    deportista: {
      line: "Entrenamiento online: una web que la deportista edita sola",
      problem:
        "Ella cambia programas, fotos y textos a menudo. El objetivo era que pudiera hacerlo sola, sobre la propia web, sin depender de un desarrollador.",
      how: {
        title: "Editar sobre la página",
        text: "Con la sesión de administradora, la web entra en modo edición: cada texto e imagen se edita en su sitio y se guarda en Supabase al salir del campo, en el idioma que se está viendo. Puede ocultar o mostrar bloques y reordenar listas arrastrando.",
      },
      detail: {
        title: "Supabase como CMS",
        text: "Los textos viven en una tabla de Supabase con una columna por idioma y se guardan con upsert por clave. Las imágenes van a Supabase Storage. También gestiona testimonios, contactos y el acceso a sus cursos.",
      },
      result: {
        title: "Publica sin pedir ayuda",
        text: "Cualquier cambio de contenido se hace desde la propia web, sin tocar código ni redesplegar.",
      },
    },
    eventos: {
      line: "Revista digital de una marca de eventos, con escena 3D",
      problem:
        "Una marca de eventos quería una revista digital propia: publicar artículos, ediciones y galerías sin pedir un despliegue cada vez, y una portada que se recordara.",
      how: {
        title: "Panel editorial en Sanity",
        text: "El equipo escribe y publica artículos, ediciones, eventos y galerías desde la propia web, con estados de borrador, revisión y publicado. Los lectores también pueden enviar colaboraciones, que quedan pendientes de revisión.",
      },
      detail: {
        title: "Escena 3D ligada al scroll",
        text: "La portada es una escena con React Three Fiber: el avión avanza con el scroll, amortiguado en cada frame para que el movimiento sea suave.",
      },
      result: {
        title: "El equipo publica solo",
        text: "El contenido se publica desde Sanity, sin tocar código ni redesplegar la web.",
      },
    },
    disenadora: {
      line: "Su trabajo es lo primero que se ve, con una sección por disciplina",
      problem:
        "Una diseñadora gráfica necesitaba un portfolio donde su trabajo fuera lo primero: branding, packaging, editorial, fotografía, merchandising e ilustración.",
      how: {
        title: "Una sección para cada disciplina",
        text: "Cada una tiene sus propios estilos en CSS Modules, sobre React y Vite con TypeScript.",
      },
      detail: {
        title: "Movimiento al servicio de las piezas",
        text: "Scroll suave con Lenis, parallax por secciones y tarjetas que se inclinan hacia el cursor con muelles de Framer Motion. El movimiento acompaña a las imágenes, no compite con ellas.",
      },
      result: { title: "Entregado", text: "Portfolio entregado a la clienta para presentar su trabajo." },
    },
  },
};

export default es;
