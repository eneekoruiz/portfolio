import type { Dictionary } from "./types";

const es: Dictionary = {
  role: "Desarrollador Full Stack y DevSecOps",
  welcome: ["Bienvenido", "soy"],
  nav: {
    hero: "Inicio",
    work: "Proyectos",
    experience: "Experiencia",
    about: "Sobre mí",
    skills: "Stack",
    contact: "Contacto",
  },
  titles: {
    work: "mis {proyectos}",
    github: "Actividad reciente",
    experience: "{Experiencia}",
    about: "Más allá del {código}",
    skills: "{Tecnologías} que domino",
    contact: "Hablemos",
  },
  cta: {
    work: "Ver proyectos",
    contact: "Contactar",
    cv: "Ver currículum",
  },
  projects: {
    explore: "Explorar proyecto",
    details: "Detalles",
    code: "Ver código",
    demo: "Ver la demo",
    prev: "Proyecto anterior",
    next: "Proyecto siguiente",
    all: "Todos los proyectos",
    problem: "El problema",
    madeWith: "Hecho con",
    personal: "Proyecto personal",
    university: "Proyecto de la carrera",
    client: "Proyecto para cliente",
    loading: "Cargando…",
    waking: "El servidor se duerme cuando nadie juega. Puede tardar un minuto en despertar.",
  },
  repos: {
    open: "Ver repositorio",
    live: "Ver despliegue",
    empty: "Sin descripción todavía.",
    updated: "Actualizado",
    more: "Más en GitHub",
    error: "No se ha podido cargar la actividad. La tienes toda en GitHub.",
  },
  experience: {
    role: "Desarrollador Full Stack · Prácticas",
    text: "Startup de software de gestión para estudios de música. El equipo técnico éramos mi tutor y yo, así que trabajé en todas las capas: frontend en React, backend en Supabase y base de datos PostgreSQL, donde diseñé tablas y consultas para nuevas funcionalidades.",
    clients: "Proyectos para clientes",
  },
  about: {
    text: "Termino Ingeniería Informática en la UPV/EHU en marzo de 2027. Mientras tanto he pasado por una startup, he hecho webs para cinco clientes y me he construido la app con la que organizo mi día.",
    ci: "Cada cambio en Recordatorios pasa por aquí",
    steps: [
      "Pruebas de la lógica",
      "Pruebas en un navegador real",
      "Análisis de seguridad del código",
      "Búsqueda de claves filtradas",
      "Dependencias con fallos conocidos",
    ],
    spoken: ["Euskera C1", "Español nativo", "Inglés C1"],
    certificates: "Certificados a petición",
    sand: "La arena y las letras de la portada son una escena 3D que programé desde cero, sin ningún motor 3D.",
    play: "Jugar con la arena",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps y sistemas", "Datos y Herramientas", "IA y Agentes LLM"],
    hint: "Arrastra para explorar · rueda o flechas ← →",
  },
  contact: {
    line: "Disponible para un puesto junior desde marzo de 2027 · Donostia o remoto",
    write: "Escríbeme",
    connect: "Conectar",
    profile: "Ver perfil",
    copy: "Copiar correo",
    copied: "Correo copiado.",
    copyFailed: "No se pudo copiar. Puedes seleccionar la dirección para copiarla.",
  },
  ui: {
    skip: "Saltar al contenido principal",
    navigation: "Navegación principal",
    openMenu: "Abrir menú",
    close: "Cerrar",
    back: "Volver",
    newTab: "Abrir en otra pestaña",
    siteCode: "Código de esta web",
    search: "Buscar",
    searchPlaceholder: "Buscar secciones…",
    searchKeys: "Usa ↑ ↓ y Enter para navegar",
    searchTouch: "Selecciona una opción",
    options: "opciones",
    noResults: "Sin resultados",
    retry: "Prueba otra búsqueda o pulsa Esc para cerrar.",
    goTo: "NAVEGAR",
    language: "Idioma",
    searchLanguage: "Buscar idioma",
    noLanguages: "No se han encontrado idiomas",
    theme: "Cambiar tema",
    motionPause: "Pausar animaciones",
    motionResume: "Activar animaciones",
    tiltEnable: "Activar inclinación",
    tiltEnabled: "Inclinación activada",
    tiltTouch: "Usa el gesto táctil",
  },
  cv: {
    unavailable: "No se pudo mostrar el currículum",
    fallback: "Puedes abrir el currículum en una pestaña nueva con el botón de arriba.",
  },
  lost: {
    title: "Esta página se ha salido del mapa.",
    text: "Volvamos al portfolio para seguir explorando.",
    home: "Volver al inicio",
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
        text: "Se instala como una app más. Cada cambio pasa por los tests, las pruebas en navegador y un escaneo de seguridad con CodeQL y Gitleaks.",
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
        text: "La parte criptográfica tiene sus propios tests con Vitest, y los flujos principales se prueban de punta a punta con Playwright.",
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
        "Backend del juego diario de adivinar futbolistas: la API que consulta el frontend y un panel para mantener al día jugadores, equipos y ligas.",
      how: {
        title: "Panel de administración protegido",
        text: "Panel renderizado en servidor con EJS para corregir fichajes y retirados y gestionar administradores. El acceso va por sesión (express-session) y las contraseñas se guardan con bcrypt. Un script de seed carga el dataset de jugadores desde JSON.",
      },
      detail: {
        title: "Modelo de datos y filtros",
        text: "Jugadores, equipos y ligas son colecciones de MongoDB relacionadas con Mongoose. La API filtra por nombre, equipo, posición, dorsal o nacionalidad y devuelve cada jugador con su equipo y su liga ya resueltos con populate.",
      },
      result: {
        title: "Desplegado en Render",
        text: "API en Express 5 desplegada en Render, con tests en el runner nativo de Node y CI en GitHub Actions en cada push.",
      },
    },
    tabs: {
      line: "Tocar con banda, cantar y afinar, también sin conexión",
      problem:
        "Quería una herramienta de ensayo para guitarra, bajo y voz sin anuncios ni dependencia de la red: abrir una canción, tocarla con una banda que sigue los acordes, cantarla con una guía de entonación y afinar el instrumento, todo en el navegador y también en un local sin cobertura.",
      how: {
        title: "Una banda que no se desincroniza",
        text: "El modo Play Along programa cada golpe por adelantado sobre el reloj de Web Audio. Si el navegador frena los temporizadores, salta los golpes que llegan tarde en vez de tocarlos todos a la vez; si iOS interrumpe el audio, se pausa; y compensa la latencia de los auriculares Bluetooth. Un entrenador de tempo sube la velocidad un 5 % en cada vuelta del bucle.",
      },
      detail: {
        title: "Afinador, guía de canto y acordes verificados",
        text: "El afinador saca la frecuencia del micrófono por autocorrelación y la guía de canto usa el método McLeod (Pitchy). AlphaTab reproduce archivos Guitar Pro y MusicXML. Cada canción del catálogo pasa una comprobación de armonía que estima la tonalidad, y las hojas se importan y exportan en ChordPro.",
      },
      result: {
        title: "Publicado y con tests",
        text: "PWA en Vercel que funciona sin conexión gracias a un Service Worker, y app de escritorio con Tauri. Tiene más de 60 pruebas unitarias y más de 400 de Playwright, con auditorías de accesibilidad con axe-core.",
      },
    },
    rides24ofiziala: {
      line: "Viajes compartidos en Java",
      problem:
        "Aplicación de escritorio para publicar y reservar viajes compartidos entre conductores y pasajeros, con la lógica de negocio separada de la interfaz.",
      how: {
        title: "Una fachada, dos modos",
        text: "La interfaz Swing solo habla con la fachada de negocio (BLFacade). La misma aplicación funciona en local contra ObjectDB o en cliente-servidor, con la fachada publicada como servicio web SOAP con JAX-WS.",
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
        text: "Cada reserva se guarda en una transacción de Firestore que bloquea el día, vuelve a leer las citas confirmadas y comprueba el hueco. Si dos personas reservan a la vez, solo entra una. Las citas se sincronizan con Google Calendar en los dos sentidos y la clienta recibe la confirmación por email (Resend).",
      },
      result: {
        title: "Entregado",
        text: "Panel para la dueña con citas, bloqueos, vacaciones, horarios especiales e inventario. La lógica de huecos y la de reservas tienen tests. Entregado a la clienta, que aún no lo ha puesto en marcha.",
      },
    },
    nutricion: {
      line: "Web de una nutricionista, con panel y pagos con Stripe",
      problem:
        "Una nutricionista quería captar clientes desde su web, vender sus planes en línea y cambiar textos, servicios y testimonios sin pedírselo a nadie.",
      how: {
        title: "Panel de administración",
        text: "Panel protegido para editar contenidos, servicios y testimonios y para gestionar los contactos que llegan desde los formularios. Next.js con rutas de servidor, Firebase y validación con Zod.",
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
        text: "Artículos, ediciones, eventos y galerías son esquemas de Sanity, con estados de borrador, revisión y publicado. El estudio está integrado en la propia web. Los lectores pueden enviar colaboraciones, que entran en Sanity como pendientes de revisión.",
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
      line: "Portfolio visual de una diseñadora gráfica",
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
      result: {
        title: "Entregado",
        text: "Portfolio entregado a la clienta para presentar su trabajo.",
      },
    },
  },
};

export default es;
