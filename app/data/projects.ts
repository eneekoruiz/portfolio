// app/lib/projects-data.ts
import type { Lang } from "../types";
import { PROJECT_TRANSLATIONS } from "./project-translations";

export interface ProjectContent {
  title: string;
  subtitle: string;
  role: string;
  objective: string;
  algorithmH: string;
  algorithmP: string;
  supabaseH: string;
  supabaseP: string;
  outcomeH: string;
  outcomeP: string;
  codeSpotlight: string;
  techBadges: string[];
}

export const PROJECTS_CONTENT: Record<
  string,
  Partial<Record<Lang, ProjectContent>>
> = {
  salon: {
    es: {
      title: "AGL Beauty Salon",
      subtitle: "Reservas online para un salón de belleza",
      role: "Desarrollador full stack · proyecto para clienta",
      objective: "La clienta llevaba la agenda a mano y por teléfono. Necesitaba que sus clientas reservaran solas, sin dobles reservas, y seguir viendo todo en su Google Calendar.",
      algorithmH: "Servicios con tiempo de espera",
      algorithmP: "Un tinte tiene una fase activa, una espera mientras actúa el producto y otra fase activa. Modelé cada servicio en esas tres fases para que la espera quede libre y se pueda atender a otra clienta, sin que dos fases activas se pisen nunca.",
      supabaseH: "Sin dobles reservas, aunque lleguen a la vez",
      supabaseP: "Cada reserva se guarda en una transacción de Firestore que bloquea el día, vuelve a leer las citas confirmadas y comprueba el hueco. Si dos personas reservan a la vez, solo entra una. Las citas se sincronizan con Google Calendar en los dos sentidos y la clienta recibe la confirmación por email (Resend).",
      outcomeH: "Entregado",
      outcomeP: "Panel para la dueña con citas, bloqueos, vacaciones, horarios especiales e inventario. La lógica de huecos y la de reservas tienen tests. Entregado a la clienta, que aún no lo ha puesto en marcha.",
      codeSpotlight: "packages/scheduler/src/index.ts",
      techBadges: ["React", "TypeScript", "Next.js", "Firebase", "Google Calendar API", "Resend"],
    },
    en: {
      title: "AGL Beauty Salon",
      subtitle: "Online booking for a beauty salon",
      role: "Full stack developer · client project",
      objective: "The owner ran her diary by hand and over the phone. She needed clients to book on their own, with no double bookings, while still seeing everything in her Google Calendar.",
      algorithmH: "Services with waiting time",
      algorithmP: "A hair colour has an active phase, a wait while the product works and a second active phase. I modelled every service as those three phases, so the wait stays free for another client and two active phases never overlap.",
      supabaseH: "No double bookings, even when two arrive at once",
      supabaseP: "Each booking runs in a Firestore transaction that locks the day, re-reads the confirmed appointments and checks the slot. If two people book at the same moment, only one gets in. Appointments sync both ways with Google Calendar and the client gets an email confirmation (Resend).",
      outcomeH: "Delivered",
      outcomeP: "An admin panel for the owner: appointments, blocked slots, holidays, special hours and stock. The slot logic and the booking service are covered by tests. Delivered to the client, who has not launched it yet.",
      codeSpotlight: "packages/scheduler/src/index.ts",
      techBadges: ["React", "TypeScript", "Next.js", "Firebase", "Google Calendar API", "Resend"],
    },
    eu: {
      title: "AGL Beauty Salon",
      subtitle: "Online erreserbak edertasun-areto batentzat",
      role: "Full stack garatzailea · bezero-proiektua",
      objective: "Jabeak agenda eskuz eta telefonoz eramaten zuen. Bezeroek beraiek erreserbatzea behar zuen, erreserba bikoitzik gabe, eta dena bere Google Calendarren ikusten jarraitzea.",
      algorithmH: "Itxaronaldia duten zerbitzuak",
      algorithmP: "Tindaketa batek fase aktibo bat du, produktuak eragiten duen bitarteko itxaronaldia eta beste fase aktibo bat. Zerbitzu bakoitza hiru fase horietan modelatu nuen: itxaronaldian beste bezero bat har daiteke, eta bi fase aktibo ez dira inoiz gainjartzen.",
      supabaseH: "Erreserba bikoitzik ez, aldi berean iritsi arren",
      supabaseP: "Erreserba bakoitza Firestoreko transakzio batean gordetzen da: eguna blokeatu, hitzordu baieztatuak berriro irakurri eta tartea egiaztatzen du. Bi lagunek aldi berean erreserbatzen badute, bakarra sartzen da. Hitzorduak bi noranzkoetan sinkronizatzen dira Google Calendarrekin, eta bezeroak baieztapena jasotzen du emailez (Resend).",
      outcomeH: "Entregatuta",
      outcomeP: "Jabearentzako panela: hitzorduak, blokeoak, oporrak, ordutegi bereziak eta inbentarioa. Tarteen logikak eta erreserba-zerbitzuak testak dituzte. Bezeroari entregatuta; oraindik ez du martxan jarri.",
      codeSpotlight: "packages/scheduler/src/index.ts",
      techBadges: ["React", "TypeScript", "Next.js", "Firebase", "Google Calendar API", "Resend"],
    },
  },
  recordatorios: {
    es: {
      title: "Recordatorios Élite",
      subtitle: "PWA offline-first con sincronización incremental",
      role: "Desarrollador Full Stack",
      objective:
        "Gestor de tareas y recordatorios que funciona sin conexión. Los datos viven en IndexedDB y se sincronizan de forma incremental con una API propia en Express, Prisma y PostgreSQL, con cambios en tiempo real entre dispositivos y un servidor MCP para que un asistente de IA consulte y gestione las tareas.",
      algorithmH: "Cola local y sincronización incremental",
      algorithmP:
        "Cada cambio se guarda al instante en IndexedDB y queda en cola. Al recuperar la conexión, el cliente envía solo lo que ha cambiado y recibe las novedades del servidor; los demás dispositivos se enteran por Server-Sent Events.",
      supabaseH: "React + IndexedDB + Express + Prisma + PostgreSQL",
      supabaseP:
        "Frontend en React con Zustand, API REST en Express con Prisma sobre PostgreSQL, login con JWT y listas que se comparten con un enlace.",
      outcomeH: "Funciona sin conexión",
      outcomeP:
        "Se instala como PWA, se puede usar sin red y sincroniza al volver; las listas compartidas se actualizan en tiempo real.",
      codeSpotlight: "syncManager.ts — sincronización incremental",
      techBadges: [
        "PWA",
        "IndexedDB",
        "Express",
        "Prisma",
        "PostgreSQL",
        "Server-Sent Events",
        "JWT",
        "MCP",
      ],
    },
    en: {
      title: "Recordatorios Élite",
      subtitle: "Offline-first PWA with incremental sync",
      role: "Full Stack Developer",
      objective:
        "Task and reminder manager that works offline. Data lives in IndexedDB and syncs incrementally with a custom Express, Prisma and PostgreSQL API, with real-time updates across devices, plus an MCP server so an AI assistant can query and manage tasks.",
      algorithmH: "Local queue and incremental sync",
      algorithmP:
        "Every change is stored in IndexedDB instantly and queued. Once back online, the client sends only what changed and pulls the server's updates; other devices are notified through Server-Sent Events.",
      supabaseH: "React + IndexedDB + Express + Prisma + PostgreSQL",
      supabaseP:
        "React frontend with Zustand, Express REST API with Prisma on PostgreSQL, JWT login and lists shareable by link.",
      outcomeH: "Works offline",
      outcomeP:
        "Installs as a PWA, can be used without a network and syncs on reconnect; shared lists update in real time.",
      codeSpotlight: "syncManager.ts — incremental sync",
      techBadges: [
        "PWA",
        "IndexedDB",
        "Express",
        "Prisma",
        "PostgreSQL",
        "Server-Sent Events",
        "JWT",
        "MCP",
      ],
    },
    eu: {
      title: "Recordatorios Élite",
      subtitle: "Offline-first PWA, sinkronizazio inkrementalarekin",
      role: "Full Stack Garatzailea",
      objective:
        "Konexiorik gabe dabilen ataza eta oroigarri kudeatzailea. Datuak IndexedDB-n gordetzen dira eta Express, Prisma eta PostgreSQL bidezko API propio batekin sinkronizatzen dira modu inkrementalean, gailuen artean denbora errealean, eta MCP zerbitzari bat IA laguntzaile batek atazak kontsultatu eta kudeatzeko.",
      algorithmH: "Tokiko ilara eta sinkronizazio inkrementala",
      algorithmP:
        "Aldaketa bakoitza berehala gordetzen da IndexedDB-n eta ilaran geratzen da. Konexioa itzultzean, bezeroak aldatutakoa bakarrik bidaltzen du eta zerbitzariaren berritasunak jasotzen ditu; beste gailuek Server-Sent Events bidez jakiten dute.",
      supabaseH: "React + IndexedDB + Express + Prisma + PostgreSQL",
      supabaseP:
        "React eta Zustand frontenda, Express eta Prisma REST APIa PostgreSQL gainean, JWT bidezko saioa eta estekaz partekatzen diren zerrendak.",
      outcomeH: "Konexiorik gabe dabil",
      outcomeP:
        "PWA gisa instalatzen da, sarerik gabe erabil daiteke eta konexioa itzultzean sinkronizatzen du; partekatutako zerrendak denbora errealean eguneratzen dira.",
      codeSpotlight: "syncManager.ts — sinkronizazio inkrementala",
      techBadges: [
        "PWA",
        "IndexedDB",
        "Express",
        "Prisma",
        "PostgreSQL",
        "Server-Sent Events",
        "JWT",
        "MCP",
      ],
    },
  },
  passwordmanager: {
    es: {
      title: "Contras",
      subtitle: "Cifrado en el cliente y desbloqueo con passkey",
      role: "Desarrollador Full Stack",
      objective:
        "Gestor de contraseñas que cifra cada entrada en el navegador antes de guardarla. Se desbloquea con la contraseña maestra o con una passkey o biometría mediante WebAuthn PRF.",
      algorithmH: "AES-256-GCM con clave derivada por PBKDF2 (600.000 iteraciones)",
      algorithmP:
        "La contraseña maestra no se guarda: de ella se deriva la clave con PBKDF2 y 600.000 iteraciones, y cada entrada se cifra con AES-256-GCM y su propio vector de inicialización.",
      supabaseH: "Web Crypto API + WebAuthn PRF",
      supabaseP:
        "Usa la Web Crypto API del navegador. Con WebAuthn PRF, la passkey o la biometría del dispositivo desbloquea la bóveda sin escribir la contraseña maestra.",
      outcomeH: "Probado de punta a punta",
      outcomeP:
        "La capa criptográfica tiene tests unitarios con Vitest y los flujos principales tests end-to-end con Playwright.",
      codeSpotlight: "CryptoVault.ts — AES-GCM + PBKDF2",
      techBadges: [
        "Web Crypto API",
        "AES-256-GCM",
        "PBKDF2",
        "WebAuthn PRF",
        "Vitest",
        "Playwright",
      ],
    },
    en: {
      title: "Contras",
      subtitle: "Client-side encryption and passkey unlock",
      role: "Full Stack Developer",
      objective:
        "Password manager that encrypts every entry in the browser before storing it. Unlocks with the master password or with a passkey or biometrics through WebAuthn PRF.",
      algorithmH: "AES-256-GCM with a PBKDF2-derived key (600,000 iterations)",
      algorithmP:
        "The master password is never stored: the key is derived from it with PBKDF2 at 600,000 iterations, and each entry is encrypted with AES-256-GCM and its own initialization vector.",
      supabaseH: "Web Crypto API + WebAuthn PRF",
      supabaseP:
        "Built on the browser's Web Crypto API. With WebAuthn PRF, the device's passkey or biometrics unlock the vault without typing the master password.",
      outcomeH: "Tested end to end",
      outcomeP:
        "The crypto layer has unit tests with Vitest and the main flows have end-to-end tests with Playwright.",
      codeSpotlight: "CryptoVault.ts — AES-GCM + PBKDF2",
      techBadges: [
        "Web Crypto API",
        "AES-256-GCM",
        "PBKDF2",
        "WebAuthn PRF",
        "Vitest",
        "Playwright",
      ],
    },
    eu: {
      title: "Contras",
      subtitle: "Bezeroan zifratzea eta passkey bidez desblokeatzea",
      role: "Full Stack Garatzailea",
      objective:
        "Sarrera bakoitza nabigatzailean zifratzen duen pasahitz kudeatzailea, gorde aurretik. Pasahitz nagusiarekin edo passkey edo biometria bidez desblokeatzen da, WebAuthn PRF erabiliz.",
      algorithmH: "AES-256-GCM, PBKDF2 bidez eratorritako gakoarekin (600.000 iterazio)",
      algorithmP:
        "Pasahitz nagusia ez da gordetzen: gakoa PBKDF2 bidez eratortzen da 600.000 iteraziorekin, eta sarrera bakoitza AES-256-GCM bidez zifratzen da, bere hasieratze-bektorearekin.",
      supabaseH: "Web Crypto API + WebAuthn PRF",
      supabaseP:
        "Nabigatzailearen Web Crypto APIa erabiltzen du. WebAuthn PRF-ri esker, gailuaren passkey-ak edo biometriak kutxa desblokeatzen du pasahitz nagusia idatzi gabe.",
      outcomeH: "Muturretik muturrera probatua",
      outcomeP:
        "Kriptografia geruzak Vitest bidezko unitate-testak ditu, eta fluxu nagusiek Playwright bidezko end-to-end testak.",
      codeSpotlight: "CryptoVault.ts — AES-GCM + PBKDF2",
      techBadges: [
        "Web Crypto API",
        "AES-256-GCM",
        "PBKDF2",
        "WebAuthn PRF",
        "Vitest",
        "Playwright",
      ],
    },
  },
  regla: {
    es: {
      title: "Ayudándonos",
      subtitle: "Seguimiento del ciclo menstrual",
      role: "Desarrollador Full Stack",
      objective:
        "App de seguimiento del ciclo menstrual, privada por defecto: los datos se quedan en el dispositivo y funciona sin conexión. La sincronización con la API es opcional y hay proyectos iOS y Android preparados con Capacitor.",
      algorithmH: "Predicción adaptada a ciclos irregulares y SOP",
      algorithmP:
        "La predicción da más peso a los ciclos recientes y resta peso a los atípicos, de modo que sigue siendo útil con ciclos irregulares o síndrome de ovario poliquístico (SOP).",
      supabaseH: "React + Capacitor + Express + PostgreSQL",
      supabaseP:
        "Interfaz en React y Tailwind con proyectos iOS y Android preparados con Capacitor. La sincronización opcional usa una API en Node.js y Express con JWT y PostgreSQL.",
      outcomeH: "Privacidad e informes",
      outcomeP:
        "Sin cuenta, todo queda en el dispositivo. Permite exportar informes en PDF para llevar a la consulta médica.",
      codeSpotlight: "predictiveEngine.ts — predicción del ciclo",
      techBadges: [
        "React",
        "Capacitor",
        "Tailwind CSS",
        "Express",
        "PostgreSQL",
        "JWT",
      ],
    },
    en: {
      title: "Ayudándonos",
      subtitle: "Menstrual cycle tracking",
      role: "Full Stack Developer",
      objective:
        "Menstrual cycle tracking app, private by default: data stays on the device and it works offline. Syncing with the API is optional, and iOS and Android projects are prepared with Capacitor.",
      algorithmH: "Prediction adapted to irregular cycles and PCOS",
      algorithmP:
        "The prediction weighs recent cycles more and down-weights atypical ones, so it stays useful with irregular cycles or polycystic ovary syndrome (PCOS).",
      supabaseH: "React + Capacitor + Express + PostgreSQL",
      supabaseP:
        "React and Tailwind interface with iOS and Android projects prepared with Capacitor. Optional sync uses a Node.js and Express API with JWT and PostgreSQL.",
      outcomeH: "Privacy and reports",
      outcomeP:
        "Without an account, everything stays on the device. Reports can be exported as PDF to take to a medical appointment.",
      codeSpotlight: "predictiveEngine.ts — cycle prediction",
      techBadges: [
        "React",
        "Capacitor",
        "Tailwind CSS",
        "Express",
        "PostgreSQL",
        "JWT",
      ],
    },
    eu: {
      title: "Ayudándonos",
      subtitle: "Hilerokoaren zikloaren jarraipena",
      role: "Full Stack Garatzailea",
      objective:
        "Hilerokoaren zikloa jarraitzeko aplikazioa, berez pribatua: datuak gailuan geratzen dira eta konexiorik gabe dabil. APIarekin sinkronizatzea aukerakoa da, eta iOS eta Android proiektuak Capacitor bidez prestatuta daude.",
      algorithmH: "Ziklo irregularretara eta OPSra egokitutako iragarpena",
      algorithmP:
        "Iragarpenak pisu handiagoa ematen die azken zikloei eta txikiagoa ohiz kanpokoei, ziklo irregularrekin edo obulutegi polikistikoaren sindromearekin (OPS) ere baliagarria izan dadin.",
      supabaseH: "React + Capacitor + Express + PostgreSQL",
      supabaseP:
        "React eta Tailwind interfazea, Capacitor bidez prestatutako iOS eta Android proiektuekin. Aukerako sinkronizazioak Node.js eta Express APIa erabiltzen du, JWT eta PostgreSQL-ekin.",
      outcomeH: "Pribatutasuna eta txostenak",
      outcomeP:
        "Konturik gabe, dena gailuan geratzen da. Txostenak PDFra esporta daitezke medikuarenera eramateko.",
      codeSpotlight: "predictiveEngine.ts — zikloaren iragarpena",
      techBadges: [
        "React",
        "Capacitor",
        "Tailwind CSS",
        "Express",
        "PostgreSQL",
        "JWT",
      ],
    },
  },
  "who-are-ya-backend": {
    es: {
      title: "Who Are Ya?",
      subtitle: "API y panel para un juego de fútbol",
      role: "Desarrollador backend",
      objective: "Backend del juego diario de adivinar futbolistas: la API que consulta el frontend y un panel para mantener al día jugadores, equipos y ligas.",
      algorithmH: "Panel de administración protegido",
      algorithmP: "Panel renderizado en servidor con EJS para corregir fichajes y retirados y gestionar administradores. El acceso va por sesión (express-session) y las contraseñas se guardan con bcrypt. Un script de seed carga el dataset de jugadores desde JSON.",
      supabaseH: "Modelo de datos y filtros",
      supabaseP: "Jugadores, equipos y ligas son colecciones de MongoDB relacionadas con Mongoose. La API filtra por nombre, equipo, posición, dorsal o nacionalidad y devuelve cada jugador con su equipo y su liga ya resueltos con populate.",
      outcomeH: "Desplegado en Render",
      outcomeP: "API en Express 5 desplegada en Render, con tests en el runner nativo de Node y CI en GitHub Actions en cada push.",
      codeSpotlight: "src/controllers/players.controller.js",
      techBadges: ["Node.js", "Express", "MongoDB", "Mongoose", "EJS", "GitHub Actions"],
    },
    en: {
      title: "Who Are Ya?",
      subtitle: "API and admin panel for a football game",
      role: "Backend developer",
      objective: "Backend for a daily guess-the-footballer game: the API the frontend calls, plus a panel to keep players, teams and leagues up to date.",
      algorithmH: "A protected admin panel",
      algorithmP: "Server-rendered EJS panel to fix transfers and retirements and to manage admins. Access is session-based (express-session) and passwords are stored with bcrypt. A seed script loads the player dataset from JSON.",
      supabaseH: "Data model and filters",
      supabaseP: "Players, teams and leagues are related MongoDB collections modelled with Mongoose. The API filters by name, team, position, shirt number or nationality and returns each player with their team and league already resolved through populate.",
      outcomeH: "Deployed on Render",
      outcomeP: "Express 5 API deployed on Render, with tests on Node’s built-in runner and CI on GitHub Actions for every push.",
      codeSpotlight: "src/controllers/players.controller.js",
      techBadges: ["Node.js", "Express", "MongoDB", "Mongoose", "EJS", "GitHub Actions"],
    },
    eu: {
      title: "Who Are Ya?",
      subtitle: "Futbol-joko baterako APIa eta panela",
      role: "Backend garatzailea",
      objective: "Futbolariak asmatzeko eguneroko jokoaren backenda: frontendak kontsultatzen duen APIa eta jokalariak, taldeak eta ligak eguneratuta edukitzeko panela.",
      algorithmH: "Administrazio-panel babestua",
      algorithmP: "Zerbitzarian EJSrekin errendatutako panela, fitxaketak eta erretiroak zuzentzeko eta administratzaileak kudeatzeko. Sarbidea saio bidezkoa da (express-session) eta pasahitzak bcryptekin gordetzen dira. Seed script batek jokalarien datu-multzoa JSONetik kargatzen du.",
      supabaseH: "Datu-eredua eta iragazkiak",
      supabaseP: "Jokalariak, taldeak eta ligak Mongoosekin erlazionatutako MongoDB bildumak dira. APIak izen, talde, posizio, dortsal edo nazionalitatearen arabera iragazten du, eta jokalari bakoitza bere talde eta ligarekin itzultzen du, populate bidez ebatzita.",
      outcomeH: "Renderren zabalduta",
      outcomeP: "Express 5eko APIa Renderren zabalduta, Noderen test-exekutatzaile natiboarekin egindako testekin eta push bakoitzean GitHub Actionseko CIarekin.",
      codeSpotlight: "src/controllers/players.controller.js",
      techBadges: ["Node.js", "Express", "MongoDB", "Mongoose", "EJS", "GitHub Actions"],
    },
  },
  rides24ofiziala: {
    es: {
      title: "Rides24",
      subtitle: "Viajes compartidos en Java",
      role: "Proyecto de la carrera · Ingeniería del Software",
      objective: "Aplicación de escritorio para publicar y reservar viajes compartidos entre conductores y pasajeros, con la lógica de negocio separada de la interfaz.",
      algorithmH: "Una fachada, dos modos",
      algorithmP: "La interfaz Swing solo habla con la fachada de negocio (BLFacade). La misma aplicación funciona en local contra ObjectDB o en cliente-servidor, con la fachada publicada como servicio web SOAP con JAX-WS.",
      supabaseH: "Transacciones con rollback",
      supabaseP: "Las operaciones que tocan reservas y saldo se hacen dentro de una transacción JPA: si algo falla a mitad, se hace rollback y no queda un estado a medias.",
      outcomeH: "Probado",
      outcomeP: "Tests unitarios y de integración con JUnit, tests con mocks de Mockito, cobertura con JaCoCo y análisis en SonarCloud. Interfaz en castellano, euskera e inglés.",
      codeSpotlight: "dataAccess/DataAccess.java",
      techBadges: ["Java", "Swing", "JAX-WS", "ObjectDB", "JUnit", "Mockito"],
    },
    en: {
      title: "Rides24",
      subtitle: "Ride sharing in Java",
      role: "University project · Software Engineering",
      objective: "Desktop app where drivers publish rides and passengers book seats, with the business logic kept apart from the interface.",
      algorithmH: "One facade, two modes",
      algorithmP: "The Swing interface only talks to the business facade (BLFacade). The same app runs locally against ObjectDB or as client–server, with the facade published as a SOAP web service through JAX-WS.",
      supabaseH: "Transactions with rollback",
      supabaseP: "Operations that touch bookings and balances run inside a JPA transaction: if anything fails halfway, it rolls back and nothing is left half-written.",
      outcomeH: "Tested",
      outcomeP: "Unit and integration tests with JUnit, mock-based tests with Mockito, JaCoCo coverage and SonarCloud analysis. Interface in Spanish, Basque and English.",
      codeSpotlight: "dataAccess/DataAccess.java",
      techBadges: ["Java", "Swing", "JAX-WS", "ObjectDB", "JUnit", "Mockito"],
    },
    eu: {
      title: "Rides24",
      subtitle: "Bidaia partekatuak Javan",
      role: "Karrerako proiektua · Software Ingeniaritza",
      objective: "Mahaigaineko aplikazioa, gidariek bidaiak argitaratu eta bidaiariek eserlekuak erreserbatzeko, negozio-logika interfazetik bereizita.",
      algorithmH: "Fatxada bat, bi modu",
      algorithmP: "Swing interfazeak negozio-fatxadarekin (BLFacade) bakarrik hitz egiten du. Aplikazio berak lokalean funtziona dezake ObjectDBren aurka, edo bezero-zerbitzari moduan, fatxada JAX-WSrekin SOAP web-zerbitzu gisa argitaratuta.",
      supabaseH: "Rollbackdun transakzioak",
      supabaseP: "Erreserbak eta saldoa ukitzen dituzten eragiketak JPA transakzio baten barruan egiten dira: zerbait erdibidean huts egiten badu, rollback egiten da eta ez da egoera erdizkatu bat geratzen.",
      outcomeH: "Probatuta",
      outcomeP: "Unitate- eta integrazio-testak JUnitekin, Mockitoko mock-ekin egindako testak, JaCoCo estaldura eta SonarCloud analisia. Interfazea gaztelaniaz, euskaraz eta ingelesez.",
      codeSpotlight: "dataAccess/DataAccess.java",
      techBadges: ["Java", "Swing", "JAX-WS", "ObjectDB", "JUnit", "Mockito"],
    },
  },
  nutricion: {
    es: {
      title: "Alba Rogado",
      subtitle: "Web de una nutricionista, con panel y pagos con Stripe",
      role: "Desarrollador full stack · proyecto para clienta",
      objective: "Una nutricionista quería captar clientes desde su web, vender sus planes en línea y cambiar textos, servicios y testimonios sin pedírselo a nadie.",
      algorithmH: "Panel de administración",
      algorithmP: "Panel protegido para editar contenidos, servicios y testimonios y para gestionar los contactos que llegan desde los formularios. Next.js con rutas de servidor, Firebase y validación con Zod.",
      supabaseH: "Pagos con Stripe",
      supabaseP: "El checkout se crea en el servidor con Stripe. Un webhook verifica la firma de cada evento y actualiza en Firestore el pedido pagado o el estado de la suscripción. Stripe está todavía en modo de prueba.",
      outcomeH: "Lista para cobrar",
      outcomeP: "El flujo de pago funciona de punta a punta en modo de prueba. Para cobrar de verdad solo falta activar las claves de producción de Stripe.",
      codeSpotlight: "app/api/webhooks/stripe/route.ts",
      techBadges: ["Next.js", "TypeScript", "Firebase", "Stripe", "Zod", "Tailwind"],
    },
    en: {
      title: "Alba Rogado",
      subtitle: "A nutritionist’s website, with admin panel and Stripe payments",
      role: "Full stack developer · client project",
      objective: "A nutritionist wanted her website to bring in clients, sell her plans online and let her change copy, services and testimonials without asking anyone.",
      algorithmH: "Admin panel",
      algorithmP: "A protected panel to edit content, services and testimonials and to handle the leads coming from the forms. Next.js with server routes, Firebase and Zod validation.",
      supabaseH: "Payments with Stripe",
      supabaseP: "Checkout sessions are created on the server with Stripe. A webhook verifies the signature of every event and updates the paid order or the subscription status in Firestore. Stripe is still in test mode.",
      outcomeH: "Ready to take payments",
      outcomeP: "The payment flow works end to end in test mode. Taking real payments only needs Stripe’s live keys.",
      codeSpotlight: "app/api/webhooks/stripe/route.ts",
      techBadges: ["Next.js", "TypeScript", "Firebase", "Stripe", "Zod", "Tailwind"],
    },
    eu: {
      title: "Alba Rogado",
      subtitle: "Nutrizionista baten webgunea, panela eta Stripe ordainketak",
      role: "Full stack garatzailea · bezero-proiektua",
      objective: "Nutrizionista batek bere webgunetik bezeroak erakarri, bere planak online saldu eta testuak, zerbitzuak eta testigantzak inori eskatu gabe aldatu nahi zituen.",
      algorithmH: "Administrazio-panela",
      algorithmP: "Panel babestua edukiak, zerbitzuak eta testigantzak editatzeko eta formularioetatik iristen diren kontaktuak kudeatzeko. Next.js zerbitzari-bideekin, Firebase eta Zod bidezko balidazioa.",
      supabaseH: "Ordainketak Stripekin",
      supabaseP: "Checkouta zerbitzarian sortzen da Stripekin. Webhook batek gertaera bakoitzaren sinadura egiaztatzen du eta ordaindutako eskaera edo harpidetzaren egoera eguneratzen du Firestoren. Stripe oraindik proba moduan dago.",
      outcomeH: "Kobratzeko prest",
      outcomeP: "Ordainketa-fluxuak hasieratik bukaerara funtzionatzen du proba moduan. Benetan kobratzeko Stripeko produkzio-gakoak aktibatzea besterik ez da falta.",
      codeSpotlight: "app/api/webhooks/stripe/route.ts",
      techBadges: ["Next.js", "TypeScript", "Firebase", "Stripe", "Zod", "Tailwind"],
    },
  },
  deportista: {
    es: {
      title: "Mugituzfit",
      subtitle: "Entrenamiento online: una web que la deportista edita sola",
      role: "Desarrollador full stack · proyecto para clienta",
      objective: "Ella cambia programas, fotos y textos a menudo. El objetivo era que pudiera hacerlo sola, sobre la propia web, sin depender de un desarrollador.",
      algorithmH: "Editar sobre la página",
      algorithmP: "Con la sesión de administradora, la web entra en modo edición: cada texto e imagen se edita en su sitio y se guarda en Supabase al salir del campo, en el idioma que se está viendo. Puede ocultar o mostrar bloques y reordenar listas arrastrando.",
      supabaseH: "Supabase como CMS",
      supabaseP: "Los textos viven en una tabla de Supabase con una columna por idioma y se guardan con upsert por clave. Las imágenes van a Supabase Storage. También gestiona testimonios, contactos y el acceso a sus cursos.",
      outcomeH: "Publica sin pedir ayuda",
      outcomeP: "Cualquier cambio de contenido se hace desde la propia web, sin tocar código ni redesplegar.",
      codeSpotlight: "src/components/admin/EditableField.tsx",
      techBadges: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind", "Framer Motion"],
    },
    en: {
      title: "Mugituzfit",
      subtitle: "Online training: a website the athlete edits herself",
      role: "Full stack developer · client project",
      objective: "She changes programmes, photos and copy often. The goal was for her to do it alone, on the site itself, without depending on a developer.",
      algorithmH: "Editing on the page",
      algorithmP: "Signed in as admin, the site switches to edit mode: every text and image is edited in place and saved to Supabase when the field loses focus, in the language being viewed. She can hide or show blocks and reorder lists by dragging.",
      supabaseH: "Supabase as the CMS",
      supabaseP: "Copy lives in a Supabase table with one column per language and is saved with an upsert by key. Images go to Supabase Storage. She also manages testimonials, leads and access to her courses.",
      outcomeH: "She publishes without help",
      outcomeP: "Every content change happens on the site itself, with no code and no redeploy.",
      codeSpotlight: "src/components/admin/EditableField.tsx",
      techBadges: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind", "Framer Motion"],
    },
    eu: {
      title: "Mugituzfit",
      subtitle: "Online entrenamendua: kirolariak berak editatzen duen webgunea",
      role: "Full stack garatzailea · bezero-proiektua",
      objective: "Programak, argazkiak eta testuak sarri aldatzen ditu. Helburua berak bakarrik egin ahal izatea zen, webgunean bertan, garatzaile baten menpe egon gabe.",
      algorithmH: "Orrian bertan editatu",
      algorithmP: "Administratzaile gisa saioa hasita, webgunea edizio-moduan jartzen da: testu eta irudi bakoitza bere lekuan editatzen da eta Supabasen gordetzen da eremutik ateratzean, ikusten ari den hizkuntzan. Blokeak ezkutatu edo erakutsi eta zerrendak arrastatuz berrordena ditzake.",
      supabaseH: "Supabase CMS gisa",
      supabaseP: "Testuak Supabaseko taula batean daude, hizkuntza bakoitzeko zutabe batekin, eta gakoaren araberako upsert batekin gordetzen dira. Irudiak Supabase Storagera doaz. Testigantzak, kontaktuak eta bere ikastaroetarako sarbidea ere kudeatzen ditu.",
      outcomeH: "Laguntzarik gabe argitaratzen du",
      outcomeP: "Edukiaren aldaketa oro webgunean bertan egiten da, koderik ukitu gabe eta berriro zabaldu gabe.",
      codeSpotlight: "src/components/admin/EditableField.tsx",
      techBadges: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind", "Framer Motion"],
    },
  },
  eventos: {
    es: {
      title: "RAK$ CLUB",
      subtitle: "Revista digital de una marca de eventos, con escena 3D",
      role: "Desarrollador full stack · proyecto para cliente",
      objective: "Una marca de eventos quería una revista digital propia: publicar artículos, ediciones y galerías sin pedir un despliegue cada vez, y una portada que se recordara.",
      algorithmH: "Panel editorial en Sanity",
      algorithmP: "Artículos, ediciones, eventos y galerías son esquemas de Sanity, con estados de borrador, revisión y publicado. El estudio está integrado en la propia web. Los lectores pueden enviar colaboraciones, que entran en Sanity como pendientes de revisión.",
      supabaseH: "Escena 3D ligada al scroll",
      supabaseP: "La portada es una escena con React Three Fiber: el avión avanza con el scroll, amortiguado en cada frame para que el movimiento sea suave.",
      outcomeH: "El equipo publica solo",
      outcomeP: "El contenido se publica desde Sanity, sin tocar código ni redesplegar la web.",
      codeSpotlight: "src/components/AirplaneExperience.tsx",
      techBadges: ["Next.js", "TypeScript", "Sanity", "Three.js", "React Three Fiber", "GSAP"],
    },
    en: {
      title: "RAK$ CLUB",
      subtitle: "An events brand’s digital magazine, with a 3D scene",
      role: "Full stack developer · client project",
      objective: "An events brand wanted its own digital magazine: publish articles, issues and galleries without asking for a deploy each time, and a front page people remember.",
      algorithmH: "Editorial panel in Sanity",
      algorithmP: "Articles, issues, events and galleries are Sanity schemas with draft, in-review and published states. The studio is built into the site. Readers can submit contributions, which land in Sanity awaiting review.",
      supabaseH: "A 3D scene driven by scroll",
      supabaseP: "The front page is a React Three Fiber scene: the plane moves with the scroll, damped every frame so the motion stays smooth.",
      outcomeH: "The team publishes on its own",
      outcomeP: "Content is published from Sanity, with no code and no redeploy.",
      codeSpotlight: "src/components/AirplaneExperience.tsx",
      techBadges: ["Next.js", "TypeScript", "Sanity", "Three.js", "React Three Fiber", "GSAP"],
    },
    eu: {
      title: "RAK$ CLUB",
      subtitle: "Ekitaldi-marka baten aldizkari digitala, 3D eszenarekin",
      role: "Full stack garatzailea · bezero-proiektua",
      objective: "Ekitaldi-marka batek bere aldizkari digitala nahi zuen: artikuluak, aleak eta galeriak argitaratu, aldi bakoitzean zabaltzerik eskatu gabe, eta gogoratzeko moduko azala.",
      algorithmH: "Argitalpen-panela Sanityn",
      algorithmP: "Artikuluak, aleak, ekitaldiak eta galeriak Sanityko eskemak dira, zirriborro, berrikuspen eta argitaratuta egoerekin. Estudioa webgunean bertan integratuta dago. Irakurleek kolaborazioak bidal ditzakete, eta berrikusteko zain sartzen dira Sanityn.",
      supabaseH: "Scrollari lotutako 3D eszena",
      supabaseP: "Azala React Three Fiberrekin egindako eszena bat da: hegazkina scrollarekin aurrera doa, frame bakoitzean leunduta, mugimendua leuna izan dadin.",
      outcomeH: "Taldeak bakarrik argitaratzen du",
      outcomeP: "Edukia Sanitytik argitaratzen da, koderik ukitu gabe eta webgunea berriro zabaldu gabe.",
      codeSpotlight: "src/components/AirplaneExperience.tsx",
      techBadges: ["Next.js", "TypeScript", "Sanity", "Three.js", "React Three Fiber", "GSAP"],
    },
  },
  disenadora: {
    es: {
      title: "Nayla Aguado",
      subtitle: "Portfolio visual de una diseñadora gráfica",
      role: "Desarrollador frontend · proyecto para clienta",
      objective: "Una diseñadora gráfica necesitaba un portfolio donde su trabajo fuera lo primero: branding, packaging, editorial, fotografía, merchandising e ilustración.",
      algorithmH: "React, Vite y CSS Modules",
      algorithmP: "Una sección por disciplina, cada una con sus estilos en CSS Modules, sobre React y Vite con TypeScript.",
      supabaseH: "Movimiento al servicio de las piezas",
      supabaseP: "Scroll suave con Lenis, parallax por secciones y tarjetas que se inclinan hacia el cursor con muelles de Framer Motion. El movimiento acompaña a las imágenes, no compite con ellas.",
      outcomeH: "Entregado",
      outcomeP: "Portfolio entregado a la clienta para presentar su trabajo.",
      codeSpotlight: "src/components/TiltCard.tsx",
      techBadges: ["React", "TypeScript", "Vite", "Framer Motion", "Lenis", "CSS Modules"],
    },
    en: {
      title: "Nayla Aguado",
      subtitle: "A graphic designer’s visual portfolio",
      role: "Frontend developer · client project",
      objective: "A graphic designer needed a portfolio where her work comes first: branding, packaging, editorial, photography, merchandise and illustration.",
      algorithmH: "React, Vite and CSS Modules",
      algorithmP: "One section per discipline, each styled with CSS Modules, on React and Vite with TypeScript.",
      supabaseH: "Motion that serves the work",
      supabaseP: "Smooth scrolling with Lenis, parallax per section and cards that tilt towards the cursor with Framer Motion springs. The motion supports the images instead of competing with them.",
      outcomeH: "Delivered",
      outcomeP: "Portfolio delivered to the client to present her work.",
      codeSpotlight: "src/components/TiltCard.tsx",
      techBadges: ["React", "TypeScript", "Vite", "Framer Motion", "Lenis", "CSS Modules"],
    },
    eu: {
      title: "Nayla Aguado",
      subtitle: "Diseinatzaile grafiko baten portfolio bisuala",
      role: "Frontend garatzailea · bezero-proiektua",
      objective: "Diseinatzaile grafiko batek bere lana lehenik ageri zen portfolio bat behar zuen: branding-a, packaging-a, editoriala, argazkigintza, merchandisinga eta ilustrazioa.",
      algorithmH: "React, Vite eta CSS Modules",
      algorithmP: "Diziplina bakoitzeko atal bat, bakoitza bere estiloekin CSS Modulesen, React eta Viten gainean TypeScriptekin.",
      supabaseH: "Piezen zerbitzura dagoen mugimendua",
      supabaseP: "Scroll leuna Lenisekin, atalen araberako parallaxa eta kurtsorera makurtzen diren txartelak Framer Motionen malgukiekin. Mugimenduak irudiei laguntzen die, ez die lehiarik egiten.",
      outcomeH: "Entregatuta",
      outcomeP: "Portfolioa bezeroari entregatuta, bere lana aurkezteko.",
      codeSpotlight: "src/components/TiltCard.tsx",
      techBadges: ["React", "TypeScript", "Vite", "Framer Motion", "Lenis", "CSS Modules"],
    },
  },
  tabs: {
    es: {
      title: "Tabs & Chords",
      subtitle: "Tocar con banda, cantar y afinar, también sin conexión",
      role: "Desarrollador Full Stack · proyecto personal",
      objective: "Quería una herramienta de ensayo para guitarra, bajo y voz sin anuncios ni dependencia de la red: abrir una canción, tocarla con una banda que sigue los acordes, cantarla con una guía de entonación y afinar el instrumento, todo en el navegador y también en un local sin cobertura.",
      algorithmH: "Una banda que no se desincroniza",
      algorithmP: "El modo Play Along programa cada golpe por adelantado sobre el reloj de Web Audio. Si el navegador frena los temporizadores, salta los golpes que llegan tarde en vez de tocarlos todos a la vez; si iOS interrumpe el audio, se pausa; y compensa la latencia de los auriculares Bluetooth. Un entrenador de tempo sube la velocidad un 5 % en cada vuelta del bucle.",
      supabaseH: "Afinador, guía de canto y acordes verificados",
      supabaseP: "El afinador saca la frecuencia del micrófono por autocorrelación y la guía de canto usa el método McLeod (Pitchy). AlphaTab reproduce archivos Guitar Pro y MusicXML. Cada canción del catálogo pasa una comprobación de armonía que estima la tonalidad, y las hojas se importan y exportan en ChordPro.",
      outcomeH: "Publicado y con tests",
      outcomeP: "PWA en Vercel que funciona sin conexión gracias a un Service Worker, y app de escritorio con Tauri. Tiene más de 60 pruebas unitarias y más de 400 de Playwright, con auditorías de accesibilidad con axe-core.",
      codeSpotlight: "src/playalong/PlayAlongEngine.js",
      techBadges: ["JavaScript", "Web Audio API", "AlphaTab", "PWA", "Service Worker", "Tauri", "Playwright", "axe-core"],
    },
    en: {
      title: "Tabs & Chords",
      subtitle: "Play with a band, sing and tune up, even offline",
      role: "Full Stack Developer · personal project",
      objective: "I wanted a practice tool for guitar, bass and voice with no ads and no reliance on the network: open a song, play it with a band that follows the chords, sing it with a pitch guide and tune the instrument, all in the browser and even in a rehearsal room with no signal.",
      algorithmH: "A band that stays in time",
      algorithmP: "Play Along schedules every strum ahead of time on the Web Audio clock. When the browser throttles timers it skips the strums that arrive late instead of firing them all at once; when iOS interrupts the audio it pauses; and it compensates for the latency of Bluetooth headphones. A tempo trainer raises the speed by 5% on every pass of the loop.",
      supabaseH: "Tuner, singing guide and verified chords",
      supabaseP: "The tuner finds the microphone's frequency by autocorrelation and the singing guide uses the McLeod method (Pitchy). AlphaTab plays Guitar Pro and MusicXML files. Every song in the catalogue passes a harmony check that estimates its key, and sheets can be imported and exported as ChordPro.",
      outcomeH: "Published and tested",
      outcomeP: "A PWA on Vercel that works offline thanks to a Service Worker, plus a desktop app built with Tauri. It has more than 60 unit tests and more than 400 Playwright tests, with accessibility audits using axe-core.",
      codeSpotlight: "src/playalong/PlayAlongEngine.js",
      techBadges: ["JavaScript", "Web Audio API", "AlphaTab", "PWA", "Service Worker", "Tauri", "Playwright", "axe-core"],
    },
    eu: {
      title: "Tabs & Chords",
      subtitle: "Taldearekin jo, abestu eta afinatu, baita konexiorik gabe ere",
      role: "Full Stack Garatzailea · proiektu pertsonala",
      objective: "Gitarra, baxu eta ahotserako entsegu-tresna bat nahi nuen, iragarkirik gabe eta sarearen menpe egon gabe: abesti bat ireki, akordeei jarraitzen dien talde batekin jo, afinazio-gida batekin abestu eta instrumentua afinatu, dena nabigatzailean, baita estaldurarik gabeko lokal batean ere.",
      algorithmH: "Desinkronizatzen ez den taldea",
      algorithmP: "Play Along moduak kolpe bakoitza aldez aurretik programatzen du Web Audioren erlojuaren gainean. Nabigatzaileak tenporizadoreak moteltzen dituenean, berandu iristen diren kolpeak saltatzen ditu guztiak batera jo beharrean; iOSek audioa eteten duenean, pausatu egiten da; eta Bluetooth entzungailuen latentzia konpentsatzen du. Tempo-entrenatzaile batek abiadura % 5 igotzen du begiztaren itzuli bakoitzean.",
      supabaseH: "Afinagailua, kantu-gida eta egiaztatutako akordeak",
      supabaseP: "Afinagailuak mikrofonoaren maiztasuna autokorrelazioz ateratzen du eta kantu-gidak McLeod metodoa (Pitchy) erabiltzen du. AlphaTab-ek Guitar Pro eta MusicXML fitxategiak jotzen ditu. Katalogoko abesti bakoitzak harmonia-egiaztapen bat gainditzen du tonalitatea kalkulatuz, eta orriak ChordPro formatuan inportatu eta esportatzen dira.",
      outcomeH: "Argitaratuta eta testekin",
      outcomeP: "Vercelen argitaratutako PWA, Service Worker bati esker konexiorik gabe dabilena, eta Tauri-rekin egindako mahaigaineko aplikazioa. 60 unitate-test baino gehiago eta Playwright-en 400 baino gehiago ditu, axe-core bidezko irisgarritasun-auditoriekin.",
      codeSpotlight: "src/playalong/PlayAlongEngine.js",
      techBadges: ["JavaScript", "Web Audio API", "AlphaTab", "PWA", "Service Worker", "Tauri", "Playwright", "axe-core"],
    },
  },
};

/**
 * Every other language comes from ./project-translations: the text is
 * translated there and the tech badges, which are names, are shared with
 * the Spanish version.
 */
for (const [lang, projects] of Object.entries(PROJECT_TRANSLATIONS)) {
  for (const [id, text] of Object.entries(projects)) {
    const base = PROJECTS_CONTENT[id]?.es;
    if (base)
      PROJECTS_CONTENT[id][lang as Lang] = { ...text, techBadges: base.techBadges };
  }
}

export const CODE_SNIPPETS: Record<string, string> = {
  tabs: `// src/playalong/PlayAlongEngine.js — planificador de la banda (extracto)
_schedule() {
  const { ctx, model } = this;
  const cpb = model.meter.cellsPerBar;
  while (this._nextTime < ctx.currentTime + LOOKAHEAD) {
    if (this.loop && this._nextCell >= this.loop.endBar * cpb) {
      this._nextCell = this.loop.startBar * cpb;
      // Entrenador de tempo: cada vuelta del bucle, un poco más rápido
      if (this.trainer && this.speed < this.trainer.target) {
        this.speed = Math.min(this.trainer.target, this.speed + this.trainer.step);
        this.onSpeedChange(this.speed);
      }
    }
    // Un temporizador frenado despierta tarde: los golpes pasados se
    // saltan en silencio, la banda nunca toca una ráfaga para alcanzar
    if (this._nextTime >= ctx.currentTime - LATE_TOLERANCE) {
      this._playCell(this._nextCell, this._nextTime);
    }
    this._marks.push({ time: this._nextTime, cell: this._nextCell, dur: this.cellDuration });
    this._nextCell += 1;
    this._nextTime += this.cellDuration;
  }
}`,
  salon: `// packages/scheduler/src/index.ts — ¿cabe la cita? (extracto)
export const isOverlap = (a: Interval, b: Interval, buffer: number = 0): boolean => {
  return a.start < (b.end + buffer) && (a.end + buffer) > b.start;
};

export const isSlotAvailable = (req: RequestPhases, occupied: any[], buffer: number = 0): boolean => {
  return !occupied.some(occ => {
    // Si la reserva está cancelada, la ignoramos
    if (occ.status === "cancelled") return false;
    // … inicio y fin del hueco ocupado, en minutos (Firebase, Google Calendar o Date)
    const isTotalBlock = occ.isTotalBlock || occ.type === "block" || occ.isManual;
    if (isTotalBlock) {
      const occInterval = { start: occStart, end: occEnd };
      if (isOverlap(req.p1, occInterval, buffer)) return true;
      if (req.p3 && isOverlap(req.p3, occInterval, buffer)) return true;
      if (req.p2 && isOverlap(req.p2, occInterval, buffer)) return true;
    }
    // … las citas se comparan fase a fase
  });
};`,

  recordatorios: `// syncManager.ts — sincronización incremental (extracto)
private async pull(token: string, context: SessionContext, forceFullPull = false) {
  const state = useAppStore.getState();
  const tokenKey = \`sync_token_\${state.userId || token.slice(-16)}\`;
  const isLocalEmpty = Object.keys(state.tasks).length === 0 || state.lists.length === 0;
  const lastToken = forceFullPull || isLocalEmpty ? '0' : safeLocalStorageGet(tokenKey) || '0';

  const url = new URL(apiUrl('/api/sync/pull'), window.location.origin);
  url.searchParams.set('lastToken', lastToken);
  const response = await fetch(url.toString(), { headers: { Authorization: \`Bearer \${token}\` } });
  if (!response.ok) throw new Error(\`Pull failed (\${response.status})\`);
  const data = await response.json();
  validatePullPayload(data, lastToken === '0');
  // …guardia contra pérdidas súbitas antes de tocar el store
}`,

  passwordmanager: `// CryptoVault.ts — clave derivada con PBKDF2 (extracto)
static async deriveKey(masterPassword: string, salt: Uint8Array): Promise<CryptoKey> {
  const keyMaterial = await crypto.subtle.importKey(
    'raw', bytesToArrayBuffer(stringToBytes(masterPassword)),
    { name: 'PBKDF2' }, false, ['deriveKey'],
  )
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: bytesToArrayBuffer(salt), iterations: PBKDF2_ITERATIONS, hash: PBKDF2_HASH },
    keyMaterial,
    { name: AES_ALGORITHM, length: AES_KEY_LENGTH_BITS },
    false, // extractable = false (seguridad contra exfiltración por JS de terceros)
    ['encrypt', 'decrypt'],
  )
}
// constants.ts: export const PBKDF2_ITERATIONS = 600_000`,

  regla: `// predictiveEngine.ts — predicción del ciclo (extracto)
// Los ciclos atípicos aislados pesan menos sin borrar el historial.
if (cycles.length >= 3 && !isIrregular) {
  const typical = cycles.filter(c => Math.abs(c.lengthDays - medianLength) <= 7);
  if (typical.length >= 2) calculationCycles = typical;
}
calculationCycles.forEach((c, idx) => {
  const weight = Math.pow(1.35, idx - calculationCycles.length + 1); // más peso a lo reciente
  weightedSum += c.lengthDays * weight;
  weightTotal += weight;
});
const ewmaCycle = weightTotal > 0 ? weightedSum / weightTotal : defaultCycle;
const blendWeight = Math.min(1.0, calculationCycles.length * 0.25);
const estimatedCycleLength = Math.round(((1 - blendWeight) * defaultCycle + blendWeight * ewmaCycle) * 10) / 10;`,

  "who-are-ya-backend": `// src/controllers/players.controller.js — filtros de búsqueda (extracto)
export const getPlayers = async (req, res) => {
  try {
    const { name, team, position, number, nationality } = req.query;
    const filter = {};
    if (name) filter.name = { $regex: name, $options: 'i' };
    if (nationality) filter.nationality = { $regex: nationality, $options: 'i' };
    if (team) {
      const teamDoc = await Team.findOne({ name: { $regex: team, $options: 'i' } });
      if (teamDoc) filter.teamId = teamDoc._id;
      else return res.json([]);
    }
    if (position) filter.position = position;
    if (number) filter.number = Number(number);

    const players = await Player.find(filter)
      .populate('teamId', 'name')
      .populate('leagueId', 'name');
    res.json(players);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching players' });
  }
};`,

  rides24ofiziala: `// dataAccess/DataAccess.java — solicitud de plaza en una transacción (extracto)
public Eskaera createEskaera(User user, Ride ride, int nPlaces) throws RequestAlreadyExistException {
  db.getTransaction().begin();
  User userDB = db.find(User.class, user.getEmail());
  Ride rideDB = db.find(Ride.class, ride.getRideNumber());
  Bidaiari bidaiariDB = ((Bidaiari) userDB);
  Eskaera eskBerr = new Eskaera(Eskaera.EskaeraEgoera.PENDING, nPlaces, rideDB, bidaiariDB);
  ArrayList<Eskaera> eskaeraListDB = bidaiariDB.getEskaerak();
  boolean exisDa = false;
  for (Eskaera eskDB : eskaeraListDB) {
    if (eskDB.getRide().equals(rideDB)) { exisDa = true; break; }
  }
  if (exisDa == false) {
    eskaeraListDB.add(eskBerr);
  } else {
    db.getTransaction().rollback();
    throw new RequestAlreadyExistException();
  }
  rideDB.getEskaerenList().add(eskBerr);
  Alerta alert = new Alerta(rideDB.getDriver(), AlertMota.ESKAERA_EGIN);
  addAlert(alert);
  db.persist(alert);
  db.getTransaction().commit();
  return eskBerr;
}`,

  nutricion: `// app/api/webhooks/stripe/route.ts — webhook de Stripe (extracto)
export async function POST(request: Request) {
  const signature = (await headers()).get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing stripe-signature" }, { status: 400 });
  }
  const rawBody = await request.text();
  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(rawBody, signature, requireStripeWebhookSecret());
  } catch (error) {
    return NextResponse.json({ error: "Invalid Stripe signature" }, { status: 400 });
  }
  switch (event.type) {
    case "customer.subscription.created":
    case "customer.subscription.updated":
    case "customer.subscription.deleted":
      await upsertSubscription(event.data.object);
      break;
    case "checkout.session.completed": {
      const orderId = event.data.object.metadata?.orderId;
      if (orderId) await getAdminDb().collection("orders").doc(orderId)
        .set({ status: "paid", paidAt: new Date().toISOString() }, { merge: true });
      break;
    }
  }
  // …
}`,

  deportista: `// src/components/admin/EditableField.tsx — guardar al salir del campo (extracto)
const handleSave = async () => {
  setIsEditing(false);
  if (value === resolvedValue) return;

  const payload = { key: contentKey, status: "published" } as TablesInsert<'site_content'>;
  if (locale === 'es') payload.value_es = value;
  else if (locale === 'en') payload.value_en = value;
  else if (locale === 'eu') payload.value_eu = value;
  // …resto de idiomas

  const { error } = await supabase.from("site_content").upsert(payload, { onConflict: "key" });
  if (error) {
    toast({ title: "Error al guardar", variant: "destructive" });
    setValue(resolvedValue); // vuelve al valor anterior
  }
};`,

  eventos: `// src/components/AirplaneExperience.tsx — el avión sigue al scroll (extracto)
useFrame((_, delta) => {
  if (!groupRef.current) return;

  const dt = Math.min(delta, 0.045);
  scrollState.current = THREE.MathUtils.damp(
    scrollState.current,
    scrollState.target,
    profile.smoothing,
    dt
  );

  const t = THREE.MathUtils.clamp(scrollState.current, 0, 1);
  const cruise = THREE.MathUtils.smoothstep(t, 0, 0.64);
  const exit = THREE.MathUtils.smoothstep(t, 0.65, 1);
  // …posición y giro del avión a partir de cruise y exit
});`,

  disenadora: `// src/components/TiltCard.tsx — tarjeta que se inclina hacia el cursor (extracto)
const x = useMotionValue(0);
const y = useMotionValue(0);

const springConfig = { damping: 30, stiffness: 300, mass: 0.8 };
const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [intensity, -intensity]), springConfig);
const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-intensity, intensity]), springConfig);

const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
  if (!ref.current) return;
  const rect = ref.current.getBoundingClientRect();
  x.set((e.clientX - rect.left) / rect.width - 0.5);
  y.set((e.clientY - rect.top) / rect.height - 0.5);
};`,
};
