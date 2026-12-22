import type { Dictionary } from "./types";

const it: Dictionary = {
  role: "Sviluppatore Full Stack e DevSecOps",
  welcome: ["Benvenuto", "sono"],
  nav: {
    hero: "Inizio",
    work: "Progetti",
    experience: "Esperienza",
    about: "Chi sono",
    skills: "Stack",
    contact: "Contatto",
  },
  titles: {
    work: "i miei {progetti}",
    github: "Attività recente",
    experience: "{Esperienza}",
    about: "Oltre il {codice}",
    skills: "{Tecnologie} che padroneggio",
    contact: "Parliamone",
  },
  cta: {
    work: "Vedi progetti",
    contact: "Contatto",
    cv: "Vedi curriculum",
  },
  projects: {
    explore: "Esplora il progetto",
    details: "Dettagli",
    code: "Visualizza codice",
    demo: "Guarda la demo",
    prev: "Progetto precedente",
    next: "Progetto successivo",
    all: "Tutti i progetti",
    problem: "Il problema",
    madeWith: "Realizzato con",
    personal: "Progetto personale",
    university: "Progetto universitario",
    client: "Progetto per cliente",
    loading: "Caricamento…",
    waking: "Il server si addormenta quando nessuno gioca. Può metterci un minuto a svegliarsi.",
  },
  repos: {
    open: "Vedi repository",
    live: "Vedi il sito",
    empty: "Nessuna descrizione per ora.",
    updated: "Aggiornato",
    more: "Altro su GitHub",
    error: "Non è stato possibile caricare l’attività. È tutta su GitHub.",
  },
  experience: {
    role: "Sviluppatore Full Stack · Tirocinio",
    text: "Una startup che sviluppa software gestionale per studi musicali. Il team tecnico eravamo il mio tutor e io, quindi ho lavorato su tutti i livelli: frontend in React, backend su Supabase e database PostgreSQL, dove ho progettato tabelle e query per nuove funzionalità.",
    clients: "Progetti per clienti",
  },
  about: {
    text: "Finisco Ingegneria Informatica alla UPV/EHU a marzo 2027. Nel frattempo ho lavorato in una startup, ho realizzato siti per cinque clienti e mi sono costruito l’app con cui organizzo le mie giornate.",
    ci: "Ogni modifica a Recordatorios passa da qui",
    steps: [
      "Test della logica",
      "Test in un browser reale",
      "Analisi di sicurezza del codice",
      "Ricerca di chiavi esposte",
      "Dipendenze con falle note",
    ],
    spoken: ["Basco C1", "Spagnolo madrelingua", "Inglese C1"],
    certificates: "Certificati su richiesta",
    sand: "La sabbia e le lettere della copertina sono una scena 3D che ho programmato da zero, senza motori 3D.",
    play: "Gioca con la sabbia",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps e sistemi", "Dati e Strumenti", "IA e Agenti LLM"],
    hint: "Trascina per esplorare · rotellina o frecce ← →",
  },
  contact: {
    line: "Disponibile per una posizione junior da marzo 2027 · Donostia o da remoto",
    write: "Scrivimi",
    connect: "Collegati",
    profile: "Visualizza profilo",
    copy: "Copia l’indirizzo e-mail",
    copied: "Indirizzo e-mail copiato.",
    copyFailed: "Impossibile copiare. Seleziona l’indirizzo per copiarlo.",
  },
  ui: {
    skip: "Vai al contenuto principale",
    navigation: "Navigazione principale",
    openMenu: "Apri il menu",
    close: "Chiudi",
    back: "Indietro",
    newTab: "Apri in una nuova scheda",
    siteCode: "Codice di questo sito",
    search: "Cerca",
    searchPlaceholder: "Cerca…",
    searchKeys: "Usa ↑ ↓ e Invio per navigare",
    searchTouch: "Seleziona un’opzione",
    options: "opzioni",
    noResults: "Nessun risultato",
    retry: "Prova un’altra ricerca o premi Esc per chiudere.",
    goTo: "NAVIGA",
    language: "Lingua",
    searchLanguage: "Cerca una lingua",
    noLanguages: "Nessuna lingua trovata",
    theme: "Cambia tema",
    motionPause: "Metti in pausa le animazioni",
    motionResume: "Attiva le animazioni",
    tiltEnable: "Attiva l’inclinazione",
    tiltEnabled: "Inclinazione attivata",
    tiltTouch: "Usa il gesto touch",
  },
  cv: {
    unavailable: "Impossibile visualizzare il curriculum",
    fallback: "Usa il pulsante qui sopra per aprire il curriculum in una nuova scheda.",
  },
  lost: {
    title: "Questa pagina è fuori mappa.",
    text: "Torniamo al portfolio per continuare a esplorare.",
    home: "Torna alla home",
  },
  cases: {
    recordatorios: {
      line: "L’app con cui organizzo le mie giornate, online o offline",
      problem:
        "Volevo un unico posto per la spesa, la palestra, le pulizie e gli obiettivi dell’anno, che si aprisse all’istante e funzionasse anche senza rete.",
      how: {
        title: "Prima sul telefono, poi nel cloud",
        text: "Ogni modifica si salva subito sul dispositivo e aspetta in coda. Quando c’è connessione, l’app invia solo ciò che è cambiato e avvisa gli altri dispositivi in tempo reale.",
      },
      detail: {
        title: "Glielo dici e lo segna",
        text: "Capisce frasi come «dentista martedì alle cinque» e ha un server MCP, quindi un assistente IA può consultare e ordinare le attività al posto tuo. Le liste si condividono con un link.",
      },
      result: {
        title: "La uso io",
        text: "Si installa come qualsiasi altra app. Ogni modifica passa dai test, dalle prove nel browser e da un’analisi di sicurezza con CodeQL e Gitleaks.",
      },
    },
    passwordmanager: {
      line: "Un gestore di password che cifra tutto nel tuo browser",
      problem:
        "Lasciare le proprie password in mano ad altri è chiedere molto. Qui vengono cifrate nel tuo browser prima di essere salvate, e ciò che arriva nel cloud puoi leggerlo solo tu.",
      how: {
        title: "La password principale non viene salvata da nessuna parte",
        text: "La chiave nasce da lì, con PBKDF2 e 600.000 iterazioni, così indovinarla per tentativi costa carissimo. Ogni voce è cifrata con AES-256-GCM e con il proprio vettore di inizializzazione.",
      },
      detail: {
        title: "Si apre con l’impronta o con il volto",
        text: "Con WebAuthn PRF, la passkey del dispositivo sblocca la cassaforte senza digitare la password principale. Genera anche i codici di verifica in due passaggi.",
      },
      result: {
        title: "Testato dove conta di più",
        text: "La parte crittografica ha i propri test con Vitest e i flussi principali sono testati da capo a fondo con Playwright.",
      },
    },
    regla: {
      line: "Monitoraggio del ciclo mestruale, privato per impostazione predefinita",
      problem:
        "I dati del ciclo sono tra le cose più intime che un telefono custodisce. Qui restano sul tuo: non serve un account e funziona offline.",
      how: {
        title: "Prevede anche i cicli irregolari",
        text: "I cicli recenti pesano di più e quelli atipici di meno. Così la previsione resta utile con cicli irregolari o con la sindrome dell’ovaio policistico (PCOS).",
      },
      detail: {
        title: "Sincronizza senza che il server legga nulla",
        text: "Per usarla su più dispositivi, i dati vengono cifrati end-to-end prima di partire: nell’API c’è solo testo cifrato. L’interfaccia è in React, con progetti iOS e Android pronti con Capacitor.",
      },
      result: {
        title: "Un referto per la visita",
        text: "Riassume i cicli in un PDF da portare all’appuntamento medico.",
      },
    },
    "who-are-ya-backend": {
      line: "Il backend di un gioco per indovinare i calciatori",
      problem:
        "Il backend di un gioco quotidiano in cui si indovina un calciatore: l’API che chiama il frontend, più un pannello per tenere aggiornati giocatori, squadre e campionati.",
      how: {
        title: "Un pannello di amministrazione protetto",
        text: "Pannello renderizzato lato server con EJS per correggere trasferimenti e ritiri e gestire gli amministratori. L’accesso è basato su sessioni (express-session) e le password sono salvate con bcrypt. Uno script di seed carica il dataset dei giocatori da JSON.",
      },
      detail: {
        title: "Modello dati e filtri",
        text: "Giocatori, squadre e campionati sono collezioni MongoDB collegate, modellate con Mongoose. L’API filtra per nome, squadra, ruolo, numero di maglia o nazionalità e restituisce ogni giocatore con squadra e campionato già risolti tramite populate.",
      },
      result: {
        title: "Pubblicato su Render",
        text: "API Express 5 pubblicata su Render, con test sul runner integrato di Node e CI su GitHub Actions a ogni push.",
      },
    },
    tabs: {
      line: "Suonare con una band, cantare e accordare, anche offline",
      problem:
        "Volevo uno strumento per le prove di chitarra, basso e voce, senza pubblicità e senza dipendere dalla rete: aprire una canzone, suonarla con una band che segue gli accordi, cantarla con una guida all'intonazione e accordare lo strumento, tutto nel browser, anche in una sala prove senza campo.",
      how: {
        title: "Una band che non va fuori tempo",
        text: "La modalità Play Along programma ogni colpo in anticipo sull'orologio di Web Audio. Se il browser rallenta i timer, salta i colpi arrivati in ritardo invece di suonarli tutti insieme; se iOS interrompe l'audio, va in pausa; e compensa la latenza delle cuffie Bluetooth. Un allenatore di tempo aumenta la velocità del 5% a ogni giro del loop.",
      },
      detail: {
        title: "Accordatore, guida al canto e accordi verificati",
        text: "L'accordatore ricava la frequenza del microfono per autocorrelazione e la guida al canto usa il metodo McLeod (Pitchy). AlphaTab riproduce file Guitar Pro e MusicXML. Ogni canzone del catalogo supera un controllo armonico che ne stima la tonalità, e gli spartiti con accordi si importano ed esportano in formato ChordPro.",
      },
      result: {
        title: "Pubblicato e testato",
        text: "Una PWA su Vercel che funziona offline grazie a un Service Worker, più un'app desktop con Tauri. Oltre 60 test unitari e più di 400 test Playwright, con verifiche di accessibilità tramite axe-core.",
      },
    },
    rides24ofiziala: {
      line: "Car pooling in Java",
      problem:
        "App desktop in cui i conducenti pubblicano viaggi e i passeggeri prenotano posti, con la logica di business separata dall’interfaccia.",
      how: {
        title: "Una facciata, due modalità",
        text: "L’interfaccia Swing parla solo con la facciata di business (BLFacade). La stessa app gira in locale con ObjectDB o in modalità client–server, con la facciata pubblicata come servizio web SOAP tramite JAX-WS.",
      },
      detail: {
        title: "Transazioni con rollback",
        text: "Le operazioni su prenotazioni e saldi girano dentro una transazione JPA: se qualcosa fallisce a metà, si annulla tutto e nulla resta scritto a metà.",
      },
      result: {
        title: "Testato",
        text: "Test unitari e di integrazione con JUnit, test con mock di Mockito, copertura con JaCoCo e analisi SonarCloud. Interfaccia in spagnolo, basco e inglese.",
      },
    },
    salon: {
      line: "Prenotazioni online per un salone di bellezza",
      problem:
        "La titolare gestiva l’agenda a mano e al telefono. Voleva che le clienti prenotassero da sole, senza doppie prenotazioni, continuando a vedere tutto nel suo Google Calendar.",
      how: {
        title: "Servizi con tempo di posa",
        text: "Una tinta ha una fase attiva, un’attesa mentre il prodotto agisce e una seconda fase attiva. Ho modellato ogni servizio in queste tre fasi: l’attesa resta libera per un’altra cliente e due fasi attive non si sovrappongono mai.",
      },
      detail: {
        title: "Nessuna doppia prenotazione, anche se arrivano insieme",
        text: "Ogni prenotazione passa da una transazione Firestore che blocca la giornata, rilegge gli appuntamenti confermati e verifica lo slot. Se due persone prenotano nello stesso istante, ne entra una sola. Gli appuntamenti si sincronizzano nei due sensi con Google Calendar e la cliente riceve la conferma via email (Resend).",
      },
      result: {
        title: "Consegnato",
        text: "Un pannello per la titolare: appuntamenti, fasce bloccate, ferie, orari speciali e magazzino. La logica degli slot e il servizio di prenotazione hanno i loro test. Consegnato alla cliente, che non l’ha ancora messo in funzione.",
      },
    },
    nutricion: {
      line: "Il sito di una nutrizionista, con pannello di amministrazione e pagamenti Stripe",
      problem:
        "Una nutrizionista voleva che il suo sito le portasse clienti, vendesse i suoi piani online e le permettesse di cambiare testi, servizi e testimonianze senza chiedere a nessuno.",
      how: {
        title: "Pannello di amministrazione",
        text: "Un pannello protetto per modificare contenuti, servizi e testimonianze e gestire i contatti che arrivano dai moduli. Next.js con route lato server, Firebase e validazione Zod.",
      },
      detail: {
        title: "Pagamenti con Stripe",
        text: "Le sessioni di checkout vengono create sul server con Stripe. Un webhook verifica la firma di ogni evento e aggiorna l’ordine pagato o lo stato dell’abbonamento in Firestore. Stripe è ancora in modalità test.",
      },
      result: {
        title: "Pronto per incassare",
        text: "Il flusso di pagamento funziona end to end in modalità test. Per incassare davvero bastano le chiavi live di Stripe.",
      },
    },
    deportista: {
      line: "Allenamento online: un sito che l’atleta modifica da sola",
      problem:
        "Cambia spesso programmi, foto e testi. L’obiettivo era che potesse farlo da sola, direttamente sul sito, senza dipendere da uno sviluppatore.",
      how: {
        title: "Modifica direttamente sulla pagina",
        text: "Con l’accesso da amministratrice, il sito passa in modalità modifica: ogni testo e immagine si modifica sul posto e si salva su Supabase quando il campo perde il focus, nella lingua visualizzata. Può nascondere o mostrare blocchi e riordinare elenchi trascinandoli.",
      },
      detail: {
        title: "Supabase come CMS",
        text: "I testi vivono in una tabella Supabase con una colonna per lingua e si salvano con un upsert per chiave. Le immagini vanno su Supabase Storage. Gestisce anche testimonianze, contatti e l’accesso ai suoi corsi.",
      },
      result: {
        title: "Pubblica senza aiuto",
        text: "Ogni modifica ai contenuti avviene sul sito stesso, senza codice e senza nuovo deploy.",
      },
    },
    eventos: {
      line: "La rivista digitale di un brand di eventi, con una scena 3D",
      problem:
        "Un brand di eventi voleva una propria rivista digitale: pubblicare articoli, numeri e gallerie senza chiedere un deploy ogni volta, e una home che resti in mente.",
      how: {
        title: "Pannello editoriale in Sanity",
        text: "Articoli, numeri, eventi e gallerie sono schemi Sanity con gli stati bozza, in revisione e pubblicato. Lo studio è integrato nel sito. I lettori possono inviare contributi, che arrivano in Sanity in attesa di revisione.",
      },
      detail: {
        title: "Una scena 3D guidata dallo scroll",
        text: "La home è una scena React Three Fiber: l’aereo si muove con lo scroll, smorzato a ogni frame perché il movimento resti fluido.",
      },
      result: {
        title: "Il team pubblica da solo",
        text: "I contenuti si pubblicano da Sanity, senza codice e senza nuovo deploy.",
      },
    },
    disenadora: {
      line: "Il portfolio visivo di una graphic designer",
      problem:
        "Una graphic designer aveva bisogno di un portfolio in cui il suo lavoro venisse prima di tutto: branding, packaging, editoria, fotografia, merchandising e illustrazione.",
      how: {
        title: "Una sezione per ogni disciplina",
        text: "Ognuna ha i propri stili in CSS Modules, su React e Vite con TypeScript.",
      },
      detail: {
        title: "Movimento al servizio del lavoro",
        text: "Scroll fluido con Lenis, parallasse per sezione e card che si inclinano verso il cursore con le molle di Framer Motion. Il movimento accompagna le immagini invece di competere con loro.",
      },
      result: {
        title: "Consegnato",
        text: "Portfolio consegnato alla cliente per presentare il suo lavoro.",
      },
    },
  },
};

export default it;
