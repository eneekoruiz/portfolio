import type { Dictionary } from "./types";

const en: Dictionary = {
  role: "Full Stack & DevSecOps Developer",
  welcome: ["Welcome", "I’m"],
  nav: {
    hero: "Home",
    work: "Projects",
    experience: "Experience",
    about: "About",
    skills: "Stack",
    contact: "Contact",
  },
  titles: {
    work: "my {projects}",
    github: "Recent activity",
    experience: "{Experience}",
    about: "Beyond the {code}",
    skills: "{Technologies} I know well",
    contact: "Let’s talk",
  },
  cta: {
    work: "See work",
    contact: "Contact",
    cv: "View CV",
  },
  projects: {
    explore: "Explore project",
    details: "Details",
    code: "View source",
    demo: "See the demo",
    prev: "Previous project",
    next: "Next project",
    all: "All Projects",
    problem: "The problem",
    madeWith: "Built with",
    personal: "Personal project",
    university: "University project",
    client: "Client project",
    loading: "Loading…",
    waking: "The server falls asleep when nobody is playing. It can take a minute to wake up.",
  },
  repos: {
    open: "View repository",
    live: "View live site",
    empty: "No description yet.",
    updated: "Updated",
    more: "More on GitHub",
    error: "The activity couldn’t be loaded. It’s all on GitHub.",
  },
  experience: {
    role: "Full Stack Developer · Internship",
    text: "A startup building management software for music studios. The tech team was my tutor and me, so I worked across every layer: React on the frontend, Supabase on the backend and a PostgreSQL database, where I designed tables and queries for new features.",
    clients: "Client projects",
  },
  about: {
    text: "I finish my Computer Engineering degree at the UPV/EHU in March 2027. Meanwhile I’ve worked at a startup, built websites for five clients and made the app I run my own day with.",
    ci: "Every change to Recordatorios goes through this",
    steps: [
      "Logic tests",
      "Tests in a real browser",
      "Security analysis of the code",
      "Search for leaked keys",
      "Dependencies with known flaws",
    ],
    spoken: ["Basque C1", "Native Spanish", "English C1"],
    certificates: "Certificates on request",
    sand: "The sand and the letters on the cover are a 3D scene I programmed from scratch, with no 3D engine.",
    play: "Play with the sand",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps & systems", "Data & Tools", "AI & LLM Agents"],
    hint: "Drag to explore · wheel or arrow keys ← →",
  },
  contact: {
    line: "Available for a junior role from March 2027 · Donostia or remote",
    write: "Email me",
    connect: "Connect",
    profile: "View profile",
    copy: "Copy email",
    copied: "Email copied.",
    copyFailed: "Could not copy. Select the address to copy it.",
  },
  ui: {
    skip: "Skip to main content",
    navigation: "Main navigation",
    openMenu: "Open menu",
    close: "Close",
    back: "Back",
    newTab: "Open in a new tab",
    siteCode: "Code of this site",
    search: "Search",
    searchPlaceholder: "Search sections…",
    searchKeys: "Use ↑ ↓ and Enter to navigate",
    searchTouch: "Select an option",
    options: "options",
    noResults: "No results",
    retry: "Try another search or press Esc to close.",
    goTo: "NAVIGATE",
    language: "Language",
    searchLanguage: "Search languages",
    noLanguages: "No languages found",
    theme: "Change theme",
    motionPause: "Pause animations",
    motionResume: "Enable animations",
    tiltEnable: "Enable tilt",
    tiltEnabled: "Tilt enabled",
    tiltTouch: "Use touch instead",
  },
  cv: {
    unavailable: "The résumé could not be displayed",
    fallback: "Use the button above to open the résumé in a new tab.",
  },
  lost: {
    title: "This page has wandered off the map.",
    text: "Let’s return to the portfolio and keep exploring.",
    home: "Back to home",
  },
  cases: {
    recordatorios: {
      line: "The app I run my day with, online or off",
      problem:
        "I wanted one place for groceries, the gym, the cleaning and the year’s goals: something that opens instantly and also works with no signal.",
      how: {
        title: "The phone first, then the cloud",
        text: "Every change is saved on the device right away and waits in a queue. Once there’s a connection, the app sends only what changed and lets the other devices know in real time.",
      },
      detail: {
        title: "You say it, it writes it down",
        text: "It understands sentences like “dentist on Tuesday at five” and has an MCP server, so an AI assistant can look up and sort your tasks for you. Lists are shared with a link.",
      },
      result: {
        title: "I use it myself",
        text: "It installs like any other app. Every change goes through the tests, browser tests and a security scan with CodeQL and Gitleaks.",
      },
    },
    passwordmanager: {
      line: "A password manager that encrypts everything in your browser",
      problem:
        "Leaving your passwords in someone else’s hands is a lot to ask. Here they’re encrypted in your browser before being saved, and what reaches the cloud can only be read by you.",
      how: {
        title: "The master password isn’t stored anywhere",
        text: "The key comes from it, through PBKDF2 with 600,000 iterations, so guessing it by trial and error gets very expensive. Every entry is encrypted with AES-256-GCM and its own initialization vector.",
      },
      detail: {
        title: "It opens with your fingerprint or face",
        text: "With WebAuthn PRF, the device’s passkey unlocks the vault without typing the master password. It also generates two-step verification codes.",
      },
      result: {
        title: "Tested where it matters most",
        text: "The crypto layer has its own Vitest tests, and the main flows are tested end to end with Playwright.",
      },
    },
    regla: {
      line: "Menstrual cycle tracking, private by default",
      problem:
        "Cycle data is among the most intimate things a phone holds. Here it stays on yours: no account needed, and it works offline.",
      how: {
        title: "It predicts irregular cycles too",
        text: "Recent cycles weigh more and unusual ones less, so the prediction stays useful with irregular cycles or polycystic ovary syndrome (PCOS).",
      },
      detail: {
        title: "It syncs without the server reading a thing",
        text: "To use it on several devices, entries are end-to-end encrypted before they leave: the API only holds ciphertext. The interface is React, with iOS and Android projects prepared with Capacitor.",
      },
      result: {
        title: "A report for the doctor",
        text: "It sums up the cycles in a PDF to take to the appointment.",
      },
    },
    "who-are-ya-backend": {
      line: "The backend of a guess-the-footballer game",
      problem:
        "Backend for a daily guess-the-footballer game: the API the frontend calls, plus a panel to keep players, teams and leagues up to date.",
      how: {
        title: "A protected admin panel",
        text: "Server-rendered EJS panel to fix transfers and retirements and to manage admins. Access is session-based (express-session) and passwords are stored with bcrypt. A seed script loads the player dataset from JSON.",
      },
      detail: {
        title: "Data model and filters",
        text: "Players, teams and leagues are related MongoDB collections modelled with Mongoose. The API filters by name, team, position, shirt number or nationality and returns each player with their team and league already resolved through populate.",
      },
      result: {
        title: "Deployed on Render",
        text: "Express 5 API deployed on Render, with tests on Node’s built-in runner and CI on GitHub Actions for every push.",
      },
    },
    tabs: {
      line: "Play with a band, sing and tune up, even offline",
      problem:
        "I wanted a practice tool for guitar, bass and voice with no ads and no reliance on the network: open a song, play it with a band that follows the chords, sing it with a pitch guide and tune the instrument, all in the browser and even in a rehearsal room with no signal.",
      how: {
        title: "A band that stays in time",
        text: "Play Along schedules every strum ahead of time on the Web Audio clock. When the browser throttles timers it skips the strums that arrive late instead of firing them all at once; when iOS interrupts the audio it pauses; and it compensates for the latency of Bluetooth headphones. A tempo trainer raises the speed by 5% on every pass of the loop.",
      },
      detail: {
        title: "Tuner, singing guide and verified chords",
        text: "The tuner finds the microphone's frequency by autocorrelation and the singing guide uses the McLeod method (Pitchy). AlphaTab plays Guitar Pro and MusicXML files. Every song in the catalogue passes a harmony check that estimates its key, and sheets can be imported and exported as ChordPro.",
      },
      result: {
        title: "Published and tested",
        text: "A PWA on Vercel that works offline thanks to a Service Worker, plus a desktop app built with Tauri. It has more than 60 unit tests and more than 400 Playwright tests, with accessibility audits using axe-core.",
      },
    },
    rides24ofiziala: {
      line: "Ride sharing in Java",
      problem: "Desktop app where drivers publish rides and passengers book seats, with the business logic kept apart from the interface.",
      how: {
        title: "One facade, two modes",
        text: "The Swing interface only talks to the business facade (BLFacade). The same app runs locally against ObjectDB or as client–server, with the facade published as a SOAP web service through JAX-WS.",
      },
      detail: {
        title: "Transactions with rollback",
        text: "Operations that touch bookings and balances run inside a JPA transaction: if anything fails halfway, it rolls back and nothing is left half-written.",
      },
      result: {
        title: "Tested",
        text: "Unit and integration tests with JUnit, mock-based tests with Mockito, JaCoCo coverage and SonarCloud analysis. Interface in Spanish, Basque and English.",
      },
    },
    salon: {
      line: "Online booking for a beauty salon",
      problem:
        "The owner ran her diary by hand and over the phone. She needed clients to book on their own, with no double bookings, while still seeing everything in her Google Calendar.",
      how: {
        title: "Services with waiting time",
        text: "A hair colour has an active phase, a wait while the product works and a second active phase. I modelled every service as those three phases, so the wait stays free for another client and two active phases never overlap.",
      },
      detail: {
        title: "No double bookings, even when two arrive at once",
        text: "Each booking runs in a Firestore transaction that locks the day, re-reads the confirmed appointments and checks the slot. If two people book at the same moment, only one gets in. Appointments sync both ways with Google Calendar and the client gets an email confirmation (Resend).",
      },
      result: {
        title: "Delivered",
        text: "An admin panel for the owner: appointments, blocked slots, holidays, special hours and stock. The slot logic and the booking service are covered by tests. Delivered to the client, who has not launched it yet.",
      },
    },
    nutricion: {
      line: "A nutritionist’s website, with admin panel and Stripe payments",
      problem:
        "A nutritionist wanted her website to bring in clients, sell her plans online and let her change copy, services and testimonials without asking anyone.",
      how: {
        title: "Admin panel",
        text: "A protected panel to edit content, services and testimonials and to handle the leads coming from the forms. Next.js with server routes, Firebase and Zod validation.",
      },
      detail: {
        title: "Payments with Stripe",
        text: "Checkout sessions are created on the server with Stripe. A webhook verifies the signature of every event and updates the paid order or the subscription status in Firestore. Stripe is still in test mode.",
      },
      result: {
        title: "Ready to take payments",
        text: "The payment flow works end to end in test mode. Taking real payments only needs Stripe’s live keys.",
      },
    },
    deportista: {
      line: "Online training: a website the athlete edits herself",
      problem:
        "She changes programmes, photos and copy often. The goal was for her to do it alone, on the site itself, without depending on a developer.",
      how: {
        title: "Editing on the page",
        text: "Signed in as admin, the site switches to edit mode: every text and image is edited in place and saved to Supabase when the field loses focus, in the language being viewed. She can hide or show blocks and reorder lists by dragging.",
      },
      detail: {
        title: "Supabase as the CMS",
        text: "Copy lives in a Supabase table with one column per language and is saved with an upsert by key. Images go to Supabase Storage. She also manages testimonials, leads and access to her courses.",
      },
      result: {
        title: "She publishes without help",
        text: "Every content change happens on the site itself, with no code and no redeploy.",
      },
    },
    eventos: {
      line: "An events brand’s digital magazine, with a 3D scene",
      problem:
        "An events brand wanted its own digital magazine: publish articles, issues and galleries without asking for a deploy each time, and a front page people remember.",
      how: {
        title: "Editorial panel in Sanity",
        text: "Articles, issues, events and galleries are Sanity schemas with draft, in-review and published states. The studio is built into the site. Readers can submit contributions, which land in Sanity awaiting review.",
      },
      detail: {
        title: "A 3D scene driven by scroll",
        text: "The front page is a React Three Fiber scene: the plane moves with the scroll, damped every frame so the motion stays smooth.",
      },
      result: {
        title: "The team publishes on its own",
        text: "Content is published from Sanity, with no code and no redeploy.",
      },
    },
    disenadora: {
      line: "A graphic designer’s visual portfolio",
      problem:
        "A graphic designer needed a portfolio where her work comes first: branding, packaging, editorial, photography, merchandise and illustration.",
      how: {
        title: "One section per discipline",
        text: "Each has its own styles in CSS Modules, on React and Vite with TypeScript.",
      },
      detail: {
        title: "Motion that serves the work",
        text: "Smooth scrolling with Lenis, parallax per section and cards that tilt towards the cursor with Framer Motion springs. The motion supports the images instead of competing with them.",
      },
      result: {
        title: "Delivered",
        text: "Portfolio delivered to the client to present her work.",
      },
    },
  },
};

export default en;
