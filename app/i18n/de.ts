import type { Dictionary } from "./types";

const de: Dictionary = {
  role: "Full-Stack- und DevSecOps-Entwickler",
  bio: "Im März 2027 schließe ich mein Informatikstudium an der UPV/EHU ab. Bis dahin habe ich in einem Startup gearbeitet, Websites für fünf Kunden gebaut und die App entwickelt, mit der ich meinen Tag organisiere.",
  welcome: ["Willkommen", "ich bin"],
  nav: {
    hero: "Start",
    work: "Projekte",
    experience: "Erfahrung",
    skills: "Stack",
    contact: "Kontakt",
  },
  titles: {
    work: "meine {Projekte}",
    github: "Neueste Aktivität",
    experience: "{Erfahrung}",
    skills: "{Technologien}, die ich beherrsche",
    contact: "Reden wir",
  },
  cta: { work: "Projekte", contact: "Kontakt", cv: "Lebenslauf ansehen" },
  projects: {
    explore: "Projekt erkunden",
    details: "Details",
    code: "Quellcode ansehen",
    demo: "Demo ansehen",
    prev: "Vorheriges Projekt",
    next: "Nächstes Projekt",
    problem: "Das Problem",
    personal: "Eigenes Projekt",
    university: "Uniprojekt, im Team entwickelt",
    client: "Kundenprojekt",
    loading: "Wird geladen…",
    waking: "Der Server schläft ein, wenn niemand spielt. Das Aufwachen kann eine Minute dauern.",
  },
  repos: {
    open: "Repository ansehen",
    live: "Live-Seite ansehen",
    empty: "Noch keine Beschreibung.",
    more: "Mehr auf GitHub",
    error: "Die Aktivität konnte nicht geladen werden. Auf GitHub ist alles zu sehen.",
  },
  experience: {
    role: "Full-Stack-Entwickler · Praktikum",
    when: "Mai–August 2026",
    text: "Ein Startup, das Verwaltungssoftware für Musikstudios entwickelt. Das Tech-Team bestand aus meinem Betreuer und mir, also habe ich auf allen Ebenen gearbeitet: Frontend mit React, Backend mit Supabase und eine PostgreSQL-Datenbank, für die ich Tabellen und Abfragen für neue Funktionen entworfen habe.",
    degree: {
      title: "Informatikstudium",
      when: "bis März 2027",
      text: "Universität des Baskenlandes. Schwerpunkt Softwaretechnik.",
    },
    clients: "Kundenprojekte",
    clientsWhen: "April–August 2026",
  },
  strings: {
    title: "Spiel mal",
    text: "Streich mit dem Finger oder der Maus über die Saiten oder wähle einen Akkord. Man hört es.",
  },
  redesign: {
    title: "Derselbe Tresor, außen neu gebaut",
    text: "Contras war eines meiner ersten Projekte. Im Dezember 2026 habe ich die gesamte Oberfläche als Brieftasche neu gebaut: Jedes Konto ist eine Karte, die aus dem Logo der Marke entsteht. Innen ändert sich nichts: dieselben Daten, dieselbe Verschlüsselung und dasselbe Master-Passwort.",
    before: "Vorher",
    now: "Jetzt",
  },
  cipher: {
    title: "Verschlüssle etwas",
    text: "Schreib, was du willst. Es wird hier in deinem Browser verschlüsselt und verlässt diese Seite nicht.",
    label: "Dein Geheimnis",
  },
  checks: {
    title: "Jede Änderung läuft hier durch",
    steps: [
      "Tests der Logik",
      "Tests im echten Browser",
      "Sicherheitsanalyse des Codes",
      "Suche nach geleakten Schlüsseln",
      "Abhängigkeiten mit bekannten Lücken",
    ],
    turn: "Sanduhr umdrehen",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps & Systeme", "KI & LLM Agenten"],
    hint: "Zum Erkunden ziehen · ← →",
  },
  contact: {
    line: "Ab März 2027 für eine Junior-Stelle verfügbar · Donostia oder remote",
    spoken: ["Spanisch, Muttersprache", "Baskisch C1", "Englisch C1"],
    write: "E-Mail schreiben",
    copy: "E-Mail-Adresse kopieren",
    copied: "E-Mail-Adresse kopiert.",
    copyFailed: "Kopieren fehlgeschlagen. Markieren Sie die Adresse, um sie zu kopieren.",
  },
  ui: {
    skip: "Zum Hauptinhalt springen",
    skipIntro: "Überspringen",
    navigation: "Hauptnavigation",
    openMenu: "Menü öffnen",
    close: "Schließen",
    back: "Zurück",
    newTab: "In neuem Tab öffnen",
    siteCode: "Code dieser Website",
    search: "Suchen",
    noResults: "Keine Ergebnisse",
    language: "Sprache",
    theme: "Design wechseln",
    motionPause: "Animationen pausieren",
    motionResume: "Animationen aktivieren",
  },
  lab: {
    title: "Mit dem Sand spielen",
    word: "In den Sand schreiben",
    write: "Schreiben",
    wind: "Wind",
    hint: "Ziehen zieht eine Furche, Tippen macht Wellen",
  },
  cv: {
    unavailable: "Der Lebenslauf konnte nicht angezeigt werden",
    fallback: "Öffnen Sie den Lebenslauf über die Schaltfläche oben in einem neuen Tab.",
  },
  lost: { title: "Diese Seite ist vom Weg abgekommen.", home: "Zur Startseite" },
  names: {
    nutricion: "Website für Ernährungsberaterin",
    disenadora: "Portfolio für Grafikdesignerin",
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
        text: "Hier halte ich alles fest, was im Alltag anfällt. Sie lässt sich auf Handy und Computer wie jede andere App installieren.",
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
        text: "Der kryptografische Teil und die Brieftasche haben eigene Tests mit Vitest, und die Anmeldung wird mit Playwright von Anfang bis Ende getestet.",
      },
    },
    helen: {
      line: "Meine persönliche Assistentin: Ich sage es, sie macht es",
      problem:
        "Einen Termin ausmachen, eine Ausgabe notieren, eine E-Mail beantworten oder einer KI eine Aufgabe geben: Das sind vier verschiedene Apps. Ich wollte es in einem Satz sagen, am Handy oder über einen Lautsprecher, und dann ist es erledigt.",
      how: {
        title: "Nichts geht ohne mein Ja hinaus",
        text: "Ein Sprachmodell versteht den Satz und wählt die Werkzeuge; der Server prüft, was es verlangt, und führt sie aus. Soll etwas an eine andere Person gehen, wartet es als signierter Vorschlag, bis ich genau diesem Text zustimme.",
      },
      detail: {
        title: "Sie sagt erst „erledigt“, wenn es stimmt",
        text: "Modelle behaupten manchmal, etwas getan zu haben, was sie nicht getan haben. Bevor die Antwort erscheint, prüft der Server, ob sie mit einer Aktion prahlt, die kein Werkzeug abgeschlossen hat. Dann bleibt der Satz zurück, und das Modell muss es wirklich tun.",
      },
      result: {
        title: "In Betrieb, mit offenem Code",
        text: "Darin steckt mein Alltag, deshalb gibt es keine offene Demo; der Code ist aber öffentlich. Sie hat über 400 automatische Tests und einen 3D-Avatar in WebGL, ganz ohne Bibliotheken.",
      },
    },
    regla: {
      line: "Zyklus-Tracking, standardmäßig privat",
      problem:
        "Zyklusdaten gehören zum Intimsten, was ein Handy speichert. Hier bleiben sie auf deinem: ohne Konto und auch offline.",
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
        "Hinter dem Spiel braucht es zweierlei: eine API mit den Daten jedes Fußballspielers und einen bequemen Weg, sie bei Transfers aktuell zu halten.",
      how: {
        title: "Ein Bereich nur für Admins",
        text: "Dort lassen sich Spieler hinzufügen, korrigieren und löschen, ohne die Datenbank anzufassen. Hinein kommt nur, wer sich als Admin anmeldet, und Passwörter werden mit bcrypt gespeichert.",
      },
      detail: {
        title: "Jeder Spieler mit Verein und Liga",
        text: "Spieler, Vereine und Ligen sind MongoDB-Collections, verknüpft mit Mongoose. Die API sucht nach Name, Verein, Position, Trikotnummer oder Nationalität, und jeder Spieler kommt mit Verein und Liga in derselben Antwort.",
      },
      result: {
        title: "Auf Render veröffentlicht",
        text: "Die API ist mit Express 5 gebaut. Ihre Tests laufen mit dem eingebauten Test-Runner von Node, und GitHub Actions führt sie bei jeder Änderung aus.",
      },
    },
    tabs: {
      line: "Mit Band spielen, singen und stimmen, auch offline",
      problem:
        "Ich wollte Gitarre, Bass und Gesang üben, ohne Werbung und ohne Netz: einen Song öffnen, ihn mit einer Band spielen, die den Akkorden folgt, und stimmen, auch im Proberaum ohne Empfang.",
      how: {
        title: "Eine Band, die nie aus dem Takt kommt",
        text: "Jede Note wird im Voraus auf der Uhr von Web Audio eingeplant. Hakt der Browser, werden verspätete Noten übersprungen, statt alle auf einmal zu erklingen, und die Verzögerung von Bluetooth-Kopfhörern wird ausgeglichen.",
      },
      detail: {
        title: "Sie hört über das Mikrofon zu",
        text: "Das Stimmgerät findet den Ton per Autokorrelation, und die Gesangshilfe zeigt, ob man ihn trifft. Auch Guitar-Pro- und MusicXML-Dateien lassen sich öffnen, und die Akkorde jedes Songs im Katalog werden geprüft.",
      },
      result: {
        title: "Veröffentlicht und getestet",
        text: "Sie lässt sich aus dem Browser installieren und läuft offline; dazu gibt es eine Desktop-Version mit Tauri. Dahinter stehen fast hundert Unit-Tests und mehr als 400 Tests im Browser.",
      },
    },
    rides24ofiziala: {
      line: "Mitfahrgelegenheiten in Java",
      problem:
        "Fahrer veröffentlichen eine Fahrt, Mitfahrer buchen einen Platz. Die Herausforderung war, die Logik von der Oberfläche zu trennen, damit sich das eine ändern lässt, ohne das andere anzufassen.",
      how: {
        title: "Eine Fassade, zwei Modi",
        text: "Die Swing-Oberfläche spricht nur mit einer Business-Fassade. So läuft dieselbe App lokal mit ObjectDB oder als Client und Server, mit der Fassade als SOAP-Webservice (JAX-WS).",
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
        text: "Jede Buchung läuft in einer Firestore-Transaktion, die den Tag sperrt, die bestätigten Termine neu liest und den Slot prüft. Buchen zwei Personen im selben Moment, kommt nur eine durch. Termine werden in beide Richtungen mit Google Kalender synchronisiert, und wer bucht, bekommt eine Bestätigung per E-Mail (Resend).",
      },
      result: {
        title: "Ausgeliefert",
        text: "Ein Verwaltungsbereich für die Inhaberin: Termine, gesperrte Zeiten, Urlaub, Sonderöffnungszeiten und Lager. Die Slot-Logik und der Buchungsdienst sind getestet. An die Kundin übergeben, die es noch nicht in Betrieb genommen hat.",
      },
    },
    nutricion: {
      line: "Mit einem Admin-Bereich, den sie selbst pflegt, und Stripe-Zahlungen",
      problem:
        "Eine Ernährungsberaterin wollte, dass ihre Website Kundschaft bringt, ihre Pläne online verkauft und sie Texte, Leistungen und Kundenstimmen ändern kann, ohne jemanden zu fragen.",
      how: {
        title: "Admin-Bereich",
        text: "In einem geschützten Bereich bearbeitet sie Inhalte, Leistungen und Erfahrungsberichte und verwaltet die Kontakte aus den Formularen. Gebaut mit Next.js und Firebase, die Daten werden mit Zod validiert.",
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
        text: "Das Team schreibt und veröffentlicht Artikel, Ausgaben, Events und Galerien direkt auf der Website, mit den Status Entwurf, in Prüfung und veröffentlicht. Auch Leser können Beiträge einreichen, die dann auf eine Prüfung warten.",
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
      line: "Ihre Arbeit steht vorn, mit einem Bereich pro Disziplin",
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
