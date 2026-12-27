import type { Dictionary } from "./types";

const en: Dictionary = {
  role: "Full Stack & DevSecOps Developer",
  bio: "I finish my Computer Engineering degree at the UPV/EHU in March 2027. Meanwhile I’ve worked at a startup, built websites for five clients and made the app I run my own day with.",
  welcome: ["Welcome", "I’m"],
  nav: {
    hero: "Home",
    work: "Projects",
    experience: "Experience",
    skills: "Stack",
    contact: "Contact",
  },
  titles: {
    work: "my {projects}",
    github: "Recent activity",
    experience: "{Experience}",
    skills: "{Technologies} I know well",
    contact: "Let’s talk",
  },
  cta: { work: "See work", contact: "Contact", cv: "View CV" },
  projects: {
    explore: "Explore project",
    details: "Details",
    code: "View source",
    demo: "See the demo",
    prev: "Previous project",
    next: "Next project",
    problem: "The problem",
    personal: "Personal project",
    university: "University project, built as a team",
    client: "Client project",
    loading: "Loading…",
    waking: "The server falls asleep when nobody is playing. It can take a minute to wake up.",
  },
  repos: {
    open: "View repository",
    live: "View live site",
    empty: "No description yet.",
    more: "More on GitHub",
    error: "The activity couldn’t be loaded. It’s all on GitHub.",
  },
  experience: {
    role: "Full Stack Developer · Internship",
    when: "May–August 2026",
    text: "A startup building management software for music studios. The tech team was my tutor and me, so I worked across every layer: React on the frontend, Supabase on the backend and a PostgreSQL database, where I designed tables and queries for new features.",
    degree: {
      title: "Degree in Computer Engineering",
      when: "until March 2027",
      text: "University of the Basque Country. Specialised in Software Engineering.",
    },
    clients: "Client projects",
    clientsWhen: "April–August 2026",
  },
  strings: {
    title: "Go on, play",
    text: "Run your finger or the mouse across the strings, or pick a chord. It makes sound.",
  },
  redesign: {
    title: "The same vault, rebuilt on the outside",
    text: "Contras was one of my first projects. In December 2026 I redid the whole interface as a wallet: every account is a card shaped by its brand’s logo. Nothing changes inside: same data, same encryption and same master password.",
    before: "Before",
    now: "Now",
  },
  cipher: {
    title: "Encrypt something",
    text: "Type anything. It is encrypted right here in your browser and never leaves this page.",
    label: "Your secret",
  },
  checks: {
    title: "Every change goes through this",
    steps: [
      "Logic tests",
      "Tests in a real browser",
      "Security analysis of the code",
      "Search for leaked keys",
      "Dependencies with known flaws",
    ],
    turn: "Turn the hourglass over",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps & systems", "AI & LLM Agents"],
    hint: "Drag to explore · ← →",
  },
  contact: {
    line: "Available for a junior role from March 2027 · Donostia or remote",
    spoken: ["Native Spanish", "Basque C1", "English C1"],
    write: "Email me",
    copy: "Copy email",
    copied: "Email copied.",
    copyFailed: "Could not copy. Select the address to copy it.",
  },
  ui: {
    skip: "Skip to main content",
    skipIntro: "Skip",
    navigation: "Main navigation",
    openMenu: "Open menu",
    close: "Close",
    back: "Back",
    newTab: "Open in a new tab",
    siteCode: "Code of this site",
    search: "Search",
    noResults: "No results",
    language: "Language",
    theme: "Change theme",
    motionPause: "Pause animations",
    motionResume: "Enable animations",
  },
  lab: {
    title: "Play with the sand",
    word: "Write in the sand",
    write: "Write",
    wind: "Wind",
    hint: "Drag to plough a furrow, tap to make ripples",
  },
  cv: {
    unavailable: "The résumé could not be displayed",
    fallback: "Use the button above to open the résumé in a new tab.",
  },
  lost: { title: "This page has wandered off the map.", home: "Back to home" },
  names: {
    nutricion: "Nutritionist website",
    disenadora: "Graphic designer portfolio",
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
        text: "It’s where I keep everything day to day. It installs on the phone and the computer like any other app.",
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
        text: "The crypto layer and the wallet have their own Vitest tests, and signing in is tested end to end with Playwright.",
      },
    },
    helen: {
      line: "My personal assistant: I say it, she does it",
      problem:
        "Booking an appointment, noting an expense, answering an email or giving an AI a job: that’s four different apps. I wanted to say it in one sentence, to my phone or a speaker, and have it done.",
      how: {
        title: "Nothing goes out without my say-so",
        text: "A language model understands the sentence and picks the tools; the server checks what it asks for and runs them. If something is about to reach another person, it waits as a signed proposal until I say yes to that exact text.",
      },
      detail: {
        title: "She doesn’t say “done” until it is",
        text: "Models sometimes claim they’ve done something they haven’t. Before the reply is shown, the server checks whether it boasts of an action no tool has completed. If so, the sentence is held back and the model has to actually do it.",
      },
      result: {
        title: "In production, with the code in the open",
        text: "It holds my own life, so there’s no open demo, but the code is public. It has more than 400 automated tests and a 3D avatar made with WebGL, no libraries.",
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
        "Behind the game there are two needs: an API with every footballer’s details, and an easy way to keep them up to date when players change clubs.",
      how: {
        title: "A panel for admins only",
        text: "Admins add, fix and remove players from the panel without touching the database. You have to log in as an admin to get in, and passwords are stored with bcrypt.",
      },
      detail: {
        title: "Every player, with their team and league",
        text: "Players, teams and leagues are MongoDB collections linked with Mongoose. The API searches by name, team, position, shirt number or nationality, and each player comes with their team and league in the same response.",
      },
      result: {
        title: "Deployed on Render",
        text: "The API is built with Express 5. Its tests use Node’s built-in runner, and GitHub Actions runs them on every change.",
      },
    },
    tabs: {
      line: "Play with a band, sing and tune up, even offline",
      problem:
        "I wanted to practise guitar, bass and voice with no ads and no need for a connection: open a song, play it with a band that follows the chords and tune up, even in a rehearsal room with no signal.",
      how: {
        title: "A band that never loses the beat",
        text: "Every note is scheduled ahead of time on the Web Audio clock. If the browser stalls, the late ones are skipped instead of all sounding at once, and the delay of Bluetooth headphones is made up for.",
      },
      detail: {
        title: "It listens through the microphone",
        text: "The tuner finds the note by autocorrelation, and the singing guide tells you whether you are in tune. It also opens Guitar Pro and MusicXML files, and the chords of every song in the catalogue are checked.",
      },
      result: {
        title: "Published and tested",
        text: "It installs from the browser and works offline; there is also a desktop version, built with Tauri. It has almost a hundred unit tests and more than 400 in the browser.",
      },
    },
    rides24ofiziala: {
      line: "Ride sharing in Java",
      problem:
        "A driver publishes a ride and passengers book a seat. The challenge was keeping the logic apart from the interface, so that one can change without touching the other.",
      how: {
        title: "One facade, two modes",
        text: "The Swing interface only talks to a business facade. That lets the same app run locally with ObjectDB or as client and server, with the facade published as a SOAP web service (JAX-WS).",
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
        text: "Each booking runs in a Firestore transaction that locks the day, re-reads the confirmed appointments and checks the slot. If two people book at the same moment, only one gets in. Appointments sync both ways with Google Calendar and whoever booked gets an email confirmation (Resend).",
      },
      result: {
        title: "Delivered",
        text: "An admin panel for the owner: appointments, blocked slots, holidays, special hours and stock. The slot logic and the booking service are covered by tests. Delivered to the client, who has not launched it yet.",
      },
    },
    nutricion: {
      line: "With an admin panel she runs herself and Stripe payments",
      problem:
        "A nutritionist wanted her website to bring in clients, sell her plans online and let her change copy, services and testimonials without asking anyone.",
      how: {
        title: "Admin panel",
        text: "From a protected panel she edits content, services and testimonials, and handles the contacts that come in through the forms. It is built with Next.js and Firebase, and the data is validated with Zod.",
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
        text: "The team writes and publishes articles, issues, events and galleries from the site itself, with draft, in-review and published states. Readers can send in contributions too, which wait for review.",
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
      line: "Her work comes first, with a section for each discipline",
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
      result: { title: "Delivered", text: "Portfolio delivered to the client to present her work." },
    },
  },
};

export default en;
