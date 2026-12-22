import type { Dictionary } from "./types";

const de: Dictionary = {
  role: "Full-Stack- und DevSecOps-Entwickler",
  welcome: ["Willkommen", "ich bin"],
  nav: {
    hero: "Start",
    work: "Projekte",
    experience: "Erfahrung",
    about: "Über mich",
    skills: "Stack",
    contact: "Kontakt",
  },
  titles: {
    work: "meine {Projekte}",
    github: "Neueste Aktivität",
    experience: "{Erfahrung}",
    about: "Mehr als {Code}",
    skills: "{Technologien}, die ich beherrsche",
    contact: "Reden wir",
  },
  cta: {
    work: "Projekte",
    contact: "Kontakt",
    cv: "Lebenslauf ansehen",
  },
  projects: {
    explore: "Projekt erkunden",
    details: "Details",
    code: "Quellcode ansehen",
    demo: "Demo ansehen",
    prev: "Vorheriges Projekt",
    next: "Nächstes Projekt",
    all: "Alle Projekte",
    problem: "Das Problem",
    madeWith: "Gebaut mit",
    personal: "Eigenes Projekt",
    university: "Uniprojekt",
    client: "Kundenprojekt",
    loading: "Wird geladen…",
    waking: "Der Server schläft ein, wenn niemand spielt. Das Aufwachen kann eine Minute dauern.",
  },
  repos: {
    open: "Repository ansehen",
    live: "Live-Seite ansehen",
    empty: "Noch keine Beschreibung.",
    updated: "Aktualisiert",
    more: "Mehr auf GitHub",
    error: "Die Aktivität konnte nicht geladen werden. Auf GitHub ist alles zu sehen.",
  },
  experience: {
    role: "Full-Stack-Entwickler · Praktikum",
    text: "Ein Startup, das Verwaltungssoftware für Musikstudios entwickelt. Das Tech-Team bestand aus meinem Betreuer und mir, also habe ich auf allen Ebenen gearbeitet: Frontend mit React, Backend mit Supabase und eine PostgreSQL-Datenbank, für die ich Tabellen und Abfragen für neue Funktionen entworfen habe.",
    clients: "Kundenprojekte",
  },
  about: {
    text: "Im März 2027 schließe ich mein Informatikstudium an der UPV/EHU ab. Bis dahin habe ich in einem Startup gearbeitet, Websites für fünf Kunden gebaut und die App entwickelt, mit der ich meinen Tag organisiere.",
    ci: "Jede Änderung an Recordatorios läuft hier durch",
    steps: [
      "Tests der Logik",
      "Tests im echten Browser",
      "Sicherheitsanalyse des Codes",
      "Suche nach geleakten Schlüsseln",
      "Abhängigkeiten mit bekannten Lücken",
    ],
    spoken: ["Baskisch C1", "Spanisch, Muttersprache", "Englisch C1"],
    certificates: "Zertifikate auf Anfrage",
    sand: "Der Sand und die Buchstaben der Startseite sind eine 3D-Szene, die ich von Grund auf programmiert habe, ohne 3D-Engine.",
    play: "Mit dem Sand spielen",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps & Systeme", "Daten & Tools", "KI & LLM Agenten"],
    hint: "Zum Erkunden ziehen · Mausrad oder Pfeiltasten ← →",
  },
  contact: {
    line: "Ab März 2027 für eine Junior-Stelle verfügbar · Donostia oder remote",
    write: "E-Mail schreiben",
    connect: "Vernetzen",
    profile: "Profil ansehen",
    copy: "E-Mail-Adresse kopieren",
    copied: "E-Mail-Adresse kopiert.",
    copyFailed: "Kopieren fehlgeschlagen. Markieren Sie die Adresse, um sie zu kopieren.",
  },
  ui: {
    skip: "Zum Hauptinhalt springen",
    navigation: "Hauptnavigation",
    openMenu: "Menü öffnen",
    close: "Schließen",
    back: "Zurück",
    newTab: "In neuem Tab öffnen",
    siteCode: "Code dieser Website",
    search: "Suchen",
    searchPlaceholder: "Suchen…",
    searchKeys: "Mit ↑ ↓ und Enter navigieren",
    searchTouch: "Wähle eine Option",
    options: "Optionen",
    noResults: "Keine Ergebnisse",
    retry: "Versuche eine andere Suche oder drücke Esc zum Schließen.",
    goTo: "NAVIGIEREN",
    language: "Sprache",
    searchLanguage: "Sprache suchen",
    noLanguages: "Keine Sprachen gefunden",
    theme: "Design wechseln",
    motionPause: "Animationen pausieren",
    motionResume: "Animationen aktivieren",
    tiltEnable: "Neigungssteuerung aktivieren",
    tiltEnabled: "Neigungssteuerung aktiviert",
    tiltTouch: "Touch-Geste verwenden",
  },
  cv: {
    unavailable: "Der Lebenslauf konnte nicht angezeigt werden",
    fallback: "Öffnen Sie den Lebenslauf über die Schaltfläche oben in einem neuen Tab.",
  },
  lost: {
    title: "Diese Seite ist vom Weg abgekommen.",
    text: "Zurück zum Portfolio, um weiterzuschauen.",
    home: "Zur Startseite",
  },
  cases: {
    recordatorios: {
      line: "Die App, mit der ich meinen Tag organisiere, online wie offline",
      problem:
        "Ich wollte einen Ort für Einkauf, Training, Putzen und die Vorsätze des Jahres, der sofort aufgeht und auch ohne Netz funktioniert.",
      how: {
        title: "Erst auf dem Handy, dann in der Cloud",
        text: "Jede Änderung wird sofort auf dem Gerät gespeichert und wartet in einer Schlange. Sobald es Netz gibt, schickt die App nur das Geänderte und sagt den anderen Geräten in Echtzeit Bescheid.",
      },
      detail: {
        title: "Man sagt es, sie notiert es",
        text: "Sie versteht Sätze wie „Zahnarzt am Dienstag um fünf“ und hat einen MCP-Server, über den ein KI-Assistent die Aufgaben nachschlagen und ordnen kann. Listen teilt man per Link.",
      },
      result: {
        title: "Ich nutze sie selbst",
        text: "Sie lässt sich wie jede andere App installieren. Jede Änderung läuft durch die Tests, die Browsertests und einen Sicherheitsscan mit CodeQL und Gitleaks.",
      },
    },
    passwordmanager: {
      line: "Ein Passwortmanager, der alles in deinem Browser verschlüsselt",
      problem:
        "Seine Passwörter jemand anderem zu überlassen ist viel verlangt. Hier werden sie im Browser verschlüsselt, bevor sie gespeichert werden, und was in der Cloud landet, kannst nur du lesen.",
      how: {
        title: "Das Master-Passwort wird nirgends gespeichert",
        text: "Aus ihm entsteht der Schlüssel, mit PBKDF2 und 600.000 Iterationen, damit Ausprobieren sehr teuer wird. Jeder Eintrag wird mit AES-256-GCM und eigenem Initialisierungsvektor verschlüsselt.",
      },
      detail: {
        title: "Er öffnet sich per Fingerabdruck oder Gesicht",
        text: "Mit WebAuthn PRF entsperrt der Passkey des Geräts den Tresor, ohne dass man das Master-Passwort eintippt. Er erzeugt auch die Codes für die Zwei-Faktor-Anmeldung.",
      },
      result: {
        title: "Getestet, wo es darauf ankommt",
        text: "Der kryptografische Teil hat eigene Tests mit Vitest, und die wichtigsten Abläufe werden mit Playwright von Anfang bis Ende getestet.",
      },
    },
    regla: {
      line: "Zyklus-Tracking, standardmäßig privat",
      problem: "Zyklusdaten gehören zum Intimsten, was ein Handy speichert. Hier bleiben sie auf deinem: ohne Konto und auch offline.",
      how: {
        title: "Sagt auch unregelmäßige Zyklen voraus",
        text: "Neuere Zyklen zählen mehr, untypische weniger. So bleibt die Vorhersage auch bei unregelmäßigen Zyklen oder PCO-Syndrom (PCOS) brauchbar.",
      },
      detail: {
        title: "Synchronisiert, ohne dass der Server mitliest",
        text: "Für mehrere Geräte werden die Einträge Ende-zu-Ende verschlüsselt, bevor sie das Gerät verlassen: In der API liegt nur Chiffretext. Die Oberfläche ist React, iOS- und Android-Projekte sind mit Capacitor vorbereitet.",
      },
      result: {
        title: "Ein Bericht für den Arzttermin",
        text: "Fasst die Zyklen in einem PDF zusammen, das man zum Termin mitnehmen kann.",
      },
    },
    "who-are-ya-backend": {
      line: "Das Backend eines Fußballer-Ratespiels",
      problem:
        "Backend für ein tägliches Ratespiel um Fußballspieler: die API, die das Frontend aufruft, plus ein Bereich, um Spieler, Vereine und Ligen aktuell zu halten.",
      how: {
        title: "Ein geschützter Admin-Bereich",
        text: "Serverseitig gerenderter EJS-Bereich, um Transfers und Karriereenden zu korrigieren und Admins zu verwalten. Der Zugang läuft über Sessions (express-session), Passwörter werden mit bcrypt gespeichert. Ein Seed-Skript lädt den Spielerdatensatz aus JSON.",
      },
      detail: {
        title: "Datenmodell und Filter",
        text: "Spieler, Vereine und Ligen sind verknüpfte MongoDB-Collections, modelliert mit Mongoose. Die API filtert nach Name, Verein, Position, Trikotnummer oder Nationalität und liefert jeden Spieler mit bereits per populate aufgelöstem Verein und Liga.",
      },
      result: {
        title: "Auf Render veröffentlicht",
        text: "Express-5-API auf Render, mit Tests auf dem integrierten Test-Runner von Node und CI über GitHub Actions bei jedem Push.",
      },
    },
    tabs: {
      line: "Mit Band spielen, singen und stimmen, auch offline",
      problem:
        "Ich wollte ein Übungswerkzeug für Gitarre, Bass und Gesang, ohne Werbung und ohne Abhängigkeit vom Netz: einen Song öffnen, ihn mit einer Band spielen, die den Akkorden folgt, ihn mit einer Intonationshilfe singen und das Instrument stimmen, alles im Browser, auch in einem Proberaum ohne Empfang.",
      how: {
        title: "Eine Band, die im Takt bleibt",
        text: "Der Play-Along-Modus plant jeden Anschlag im Voraus auf der Uhr von Web Audio. Bremst der Browser die Timer aus, überspringt er verspätete Anschläge, statt sie alle auf einmal zu spielen; unterbricht iOS das Audio, pausiert er; und er gleicht die Latenz von Bluetooth-Kopfhörern aus. Ein Tempotrainer erhöht die Geschwindigkeit bei jedem Schleifendurchlauf um 5 %.",
      },
      detail: {
        title: "Stimmgerät, Gesangshilfe und geprüfte Akkorde",
        text: "Das Stimmgerät bestimmt die Frequenz des Mikrofons per Autokorrelation, die Gesangshilfe nutzt die McLeod-Methode (Pitchy). AlphaTab spielt Guitar-Pro- und MusicXML-Dateien ab. Jeder Song im Katalog besteht eine Harmonieprüfung, die seine Tonart schätzt, und Akkordblätter lassen sich als ChordPro importieren und exportieren.",
      },
      result: {
        title: "Veröffentlicht und getestet",
        text: "Eine PWA auf Vercel, die dank eines Service Workers offline funktioniert, dazu eine Desktop-App mit Tauri. Über 60 Unit-Tests und mehr als 400 Playwright-Tests, mit Barrierefreiheitsprüfungen über axe-core.",
      },
    },
    rides24ofiziala: {
      line: "Mitfahrgelegenheiten in Java",
      problem:
        "Desktop-App, in der Fahrer Fahrten anbieten und Mitfahrer Plätze buchen, mit der Geschäftslogik getrennt von der Oberfläche.",
      how: {
        title: "Eine Fassade, zwei Modi",
        text: "Die Swing-Oberfläche spricht nur mit der Geschäftsfassade (BLFacade). Dieselbe App läuft lokal mit ObjectDB oder als Client–Server, wobei die Fassade über JAX-WS als SOAP-Webservice veröffentlicht wird.",
      },
      detail: {
        title: "Transaktionen mit Rollback",
        text: "Vorgänge, die Buchungen und Guthaben betreffen, laufen in einer JPA-Transaktion: Schlägt unterwegs etwas fehl, wird alles zurückgerollt und nichts bleibt halb geschrieben.",
      },
      result: {
        title: "Getestet",
        text: "Unit- und Integrationstests mit JUnit, Tests mit Mockito-Mocks, Abdeckung mit JaCoCo und Analyse mit SonarCloud. Oberfläche auf Spanisch, Baskisch und Englisch.",
      },
    },
    salon: {
      line: "Online-Buchung für einen Kosmetiksalon",
      problem:
        "Die Inhaberin führte ihren Kalender von Hand und am Telefon. Ihre Kundinnen sollten selbst buchen können, ohne Doppelbuchungen, und sie wollte weiterhin alles in ihrem Google Kalender sehen.",
      how: {
        title: "Behandlungen mit Einwirkzeit",
        text: "Eine Haarfarbe hat eine aktive Phase, eine Einwirkzeit und eine zweite aktive Phase. Ich habe jede Behandlung in diese drei Phasen zerlegt: Die Einwirkzeit bleibt für eine andere Kundin frei, und zwei aktive Phasen überschneiden sich nie.",
      },
      detail: {
        title: "Keine Doppelbuchungen, auch wenn zwei gleichzeitig buchen",
        text: "Jede Buchung läuft in einer Firestore-Transaktion, die den Tag sperrt, die bestätigten Termine neu liest und den Slot prüft. Buchen zwei Personen im selben Moment, kommt nur eine durch. Termine werden in beide Richtungen mit Google Kalender synchronisiert, und die Kundin bekommt eine Bestätigung per E-Mail (Resend).",
      },
      result: {
        title: "Ausgeliefert",
        text: "Ein Verwaltungsbereich für die Inhaberin: Termine, gesperrte Zeiten, Urlaub, Sonderöffnungszeiten und Lager. Die Slot-Logik und der Buchungsdienst sind getestet. An die Kundin übergeben, die es noch nicht in Betrieb genommen hat.",
      },
    },
    nutricion: {
      line: "Die Website einer Ernährungsberaterin, mit Admin-Bereich und Stripe-Zahlungen",
      problem:
        "Eine Ernährungsberaterin wollte, dass ihre Website Kundschaft bringt, ihre Pläne online verkauft und sie Texte, Leistungen und Kundenstimmen ändern kann, ohne jemanden zu fragen.",
      how: {
        title: "Admin-Bereich",
        text: "Ein geschützter Bereich, um Inhalte, Leistungen und Kundenstimmen zu bearbeiten und die Anfragen aus den Formularen zu bearbeiten. Next.js mit Server-Routen, Firebase und Zod-Validierung.",
      },
      detail: {
        title: "Zahlungen mit Stripe",
        text: "Checkout-Sessions werden auf dem Server mit Stripe erstellt. Ein Webhook prüft die Signatur jedes Ereignisses und aktualisiert die bezahlte Bestellung oder den Abo-Status in Firestore. Stripe läuft noch im Testmodus.",
      },
      result: {
        title: "Bereit für Zahlungen",
        text: "Der Zahlungsablauf funktioniert im Testmodus von Anfang bis Ende. Für echte Zahlungen fehlen nur die Live-Schlüssel von Stripe.",
      },
    },
    deportista: {
      line: "Online-Training: eine Website, die die Sportlerin selbst pflegt",
      problem:
        "Sie ändert oft Programme, Fotos und Texte. Ziel war, dass sie das allein und direkt auf der Seite erledigt, ohne von einem Entwickler abhängig zu sein.",
      how: {
        title: "Bearbeiten direkt auf der Seite",
        text: "Als Admin angemeldet, wechselt die Seite in den Bearbeitungsmodus: Jeder Text und jedes Bild wird an Ort und Stelle bearbeitet und in Supabase gespeichert, sobald das Feld den Fokus verliert, in der gerade angezeigten Sprache. Blöcke lassen sich aus- und einblenden und Listen per Drag-and-drop sortieren.",
      },
      detail: {
        title: "Supabase als CMS",
        text: "Die Texte liegen in einer Supabase-Tabelle mit einer Spalte pro Sprache und werden per Upsert nach Schlüssel gespeichert. Bilder landen in Supabase Storage. Sie verwaltet außerdem Kundenstimmen, Anfragen und den Zugang zu ihren Kursen.",
      },
      result: {
        title: "Sie veröffentlicht ohne Hilfe",
        text: "Jede Inhaltsänderung passiert direkt auf der Seite, ohne Code und ohne neues Deployment.",
      },
    },
    eventos: {
      line: "Das digitale Magazin einer Eventmarke, mit 3D-Szene",
      problem:
        "Eine Eventmarke wollte ihr eigenes digitales Magazin: Artikel, Ausgaben und Galerien veröffentlichen, ohne jedes Mal ein Deployment anzufragen, und eine Startseite, die im Gedächtnis bleibt.",
      how: {
        title: "Redaktionsbereich in Sanity",
        text: "Artikel, Ausgaben, Events und Galerien sind Sanity-Schemas mit den Zuständen Entwurf, in Prüfung und veröffentlicht. Das Studio ist in die Website integriert. Leser können Beiträge einreichen, die zur Prüfung in Sanity landen.",
      },
      detail: {
        title: "Eine 3D-Szene, gesteuert vom Scrollen",
        text: "Die Startseite ist eine React-Three-Fiber-Szene: Das Flugzeug bewegt sich mit dem Scrollen, in jedem Frame gedämpft, damit die Bewegung flüssig bleibt.",
      },
      result: {
        title: "Das Team veröffentlicht selbst",
        text: "Inhalte werden aus Sanity veröffentlicht, ohne Code und ohne neues Deployment.",
      },
    },
    disenadora: {
      line: "Das visuelle Portfolio einer Grafikdesignerin",
      problem:
        "Eine Grafikdesignerin brauchte ein Portfolio, in dem ihre Arbeit an erster Stelle steht: Branding, Verpackung, Editorial, Fotografie, Merchandise und Illustration.",
      how: {
        title: "Ein Bereich pro Disziplin",
        text: "Jeder hat eigene Stile in CSS Modules, auf Basis von React, Vite und TypeScript.",
      },
      detail: {
        title: "Bewegung im Dienst der Arbeit",
        text: "Weiches Scrollen mit Lenis, Parallaxe pro Bereich und Karten, die sich mit Framer-Motion-Federn zum Cursor neigen. Die Bewegung unterstützt die Bilder, statt mit ihnen zu konkurrieren.",
      },
      result: {
        title: "Ausgeliefert",
        text: "Portfolio an die Kundin übergeben, um ihre Arbeit zu präsentieren.",
      },
    },
  },
};

export default de;
