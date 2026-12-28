import type { Dictionary } from "./types";

const it: Dictionary = {
  role: "Sviluppatore Full Stack e DevSecOps",
  bio: "Finisco Ingegneria Informatica alla UPV/EHU a marzo 2027. Nel frattempo ho lavorato in una startup, ho realizzato siti per cinque clienti e mi sono costruito l’app con cui organizzo le mie giornate.",
  welcome: ["Benvenuto", "sono"],
  nav: {
    hero: "Inizio",
    work: "Progetti",
    experience: "Esperienza",
    skills: "Stack",
    contact: "Contatto",
  },
  titles: {
    work: "i miei {progetti}",
    github: "Attività recente",
    experience: "{Esperienza}",
    skills: "{Tecnologie} che padroneggio",
    contact: "Parliamone",
  },
  cta: { work: "Vedi progetti", contact: "Contatto", cv: "Vedi curriculum" },
  projects: {
    explore: "Esplora il progetto",
    details: "Dettagli",
    code: "Visualizza codice",
    demo: "Guarda la demo",
    prev: "Progetto precedente",
    next: "Progetto successivo",
    problem: "Il problema",
    personal: "Progetto personale",
    university: "Progetto universitario, in team",
    client: "Progetto per cliente",
    loading: "Caricamento…",
    waking: "Il server si addormenta quando nessuno gioca. Può metterci un minuto a svegliarsi.",
  },
  repos: {
    open: "Vedi repository",
    live: "Vedi il sito",
    empty: "Nessuna descrizione per ora.",
    more: "Altro su GitHub",
    error: "Non è stato possibile caricare l’attività. È tutta su GitHub.",
  },
  experience: {
    role: "Sviluppatore Full Stack · Tirocinio",
    when: "maggio–agosto 2026",
    text: "Una startup che sviluppa software gestionale per studi musicali. Il team tecnico eravamo il mio tutor e io, quindi ho lavorato su tutti i livelli: frontend in React, backend su Supabase e database PostgreSQL, dove ho progettato tabelle e query per nuove funzionalità.",
    degree: {
      title: "Laurea in Ingegneria Informatica",
      when: "fino a marzo 2027",
      text: "Università dei Paesi Baschi. Indirizzo in Ingegneria del Software.",
    },
    clients: "Progetti per clienti",
    clientsWhen: "aprile–agosto 2026",
  },
  strings: {
    title: "Prova a suonare",
    text: "Passa il dito o il mouse sulle corde, oppure scegli un accordo. Suona davvero.",
  },
  redesign: {
    title: "La stessa cassaforte, rifatta fuori",
    text: "Contras è stato uno dei miei primi progetti. A dicembre 2026 ho rifatto tutta l’interfaccia come un portafoglio: ogni account è una carta che prende forma dal logo del suo marchio. Dentro non cambia nulla: stessi dati, stessa cifratura e stessa password principale.",
    before: "Prima",
    now: "Adesso",
  },
  cipher: {
    title: "Cifra qualcosa",
    text: "Scrivi quello che vuoi. Viene cifrato qui, nel tuo browser, e non esce da questa pagina.",
    label: "Il tuo segreto",
  },
  checks: {
    title: "Ogni modifica passa da qui",
    steps: [
      "Test della logica",
      "Test in un browser reale",
      "Analisi di sicurezza del codice",
      "Ricerca di chiavi esposte",
      "Dipendenze con falle note",
    ],
    turn: "Capovolgi la clessidra",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps e sistemi", "IA e Agenti LLM"],
    hint: "Trascina per esplorare · ← →",
  },
  contact: {
    line: "Disponibile per una posizione junior da marzo 2027 · Donostia o da remoto",
    spoken: ["Spagnolo madrelingua", "Basco C1", "Inglese C1"],
    write: "Scrivimi",
    copy: "Copia l’indirizzo e-mail",
    copied: "Indirizzo e-mail copiato.",
    copyFailed: "Impossibile copiare. Seleziona l’indirizzo per copiarlo.",
  },
  ui: {
    skip: "Vai al contenuto principale",
    skipIntro: "Salta",
    navigation: "Navigazione principale",
    openMenu: "Apri il menu",
    close: "Chiudi",
    back: "Indietro",
    newTab: "Apri in una nuova scheda",
    siteCode: "Codice di questo sito",
    search: "Cerca",
    noResults: "Nessun risultato",
    language: "Lingua",
    theme: "Cambia tema",
    motionPause: "Metti in pausa le animazioni",
    motionResume: "Attiva le animazioni",
  },
  lab: {
    title: "Gioca con la sabbia",
    word: "Scrivi nella sabbia",
    write: "Scrivi",
    wind: "Vento",
    hint: "Trascina per aprire un solco, tocca per fare onde",
  },
  cv: {
    unavailable: "Impossibile visualizzare il curriculum",
    fallback: "Usa il pulsante qui sopra per aprire il curriculum in una nuova scheda.",
  },
  lost: { title: "Questa pagina è fuori mappa.", home: "Torna alla home" },
  names: {
    nutricion: "Sito per nutrizionista",
    disenadora: "Portfolio per graphic designer",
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
        text: "È dove segno tutto, ogni giorno. Si installa sul telefono e sul computer come qualsiasi altra app.",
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
        text: "La parte crittografica e il portafoglio hanno i propri test con Vitest, e l’accesso è testato da capo a fondo con Playwright.",
      },
    },
    helen: {
      line: "La mia assistente personale: glielo dico e lo fa",
      problem:
        "Prendere un appuntamento, segnare una spesa, rispondere a un’email o affidare un lavoro a un’IA sono quattro app diverse. Volevo dirlo in una frase, dal telefono o da un altoparlante, e trovarlo fatto.",
      how: {
        title: "Niente parte senza il mio permesso",
        text: "Un modello linguistico capisce la frase e sceglie gli strumenti; il server controlla ciò che chiede e li esegue. Se qualcosa deve arrivare a un’altra persona, resta una proposta firmata finché non dico sì a quel testo esatto.",
      },
      detail: {
        title: "Non dice «fatto» se non lo è",
        text: "A volte i modelli assicurano di aver fatto qualcosa che non hanno fatto. Prima di mostrare la risposta, il server guarda se vanta un’azione che nessuno strumento ha completato. In quel caso la frase non esce e il modello deve farlo davvero.",
      },
      result: {
        title: "In produzione, con il codice in vista",
        text: "Dentro ci sono le mie cose, quindi non c’è una demo aperta; il codice però è pubblico. Ha più di 400 test automatici e un avatar 3D fatto con WebGL, senza librerie.",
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
        "Dietro al gioco servono due cose: un’API con i dati di ogni calciatore e un modo comodo di tenerli aggiornati quando c’è il calciomercato.",
      how: {
        title: "Un pannello solo per gli amministratori",
        text: "Dal pannello si aggiungono, si correggono e si eliminano giocatori senza toccare il database. Per entrare bisogna accedere come amministratore, e le password sono salvate con bcrypt.",
      },
      detail: {
        title: "Ogni giocatore, con la sua squadra e il suo campionato",
        text: "Giocatori, squadre e campionati sono collezioni MongoDB collegate con Mongoose. L’API cerca per nome, squadra, ruolo, numero di maglia o nazionalità, e ogni giocatore arriva con squadra e campionato nella stessa risposta.",
      },
      result: {
        title: "Pubblicato su Render",
        text: "L’API è fatta con Express 5. I test usano il runner nativo di Node e GitHub Actions li esegue a ogni modifica.",
      },
    },
    tabs: {
      line: "Suonare con una band, cantare e accordare, anche offline",
      problem:
        "Volevo provare chitarra, basso e voce senza pubblicità e senza dipendere dalla rete: aprire una canzone, suonarla con una band che segue gli accordi e accordare lo strumento, anche in una sala prove senza campo.",
      how: {
        title: "Una band che non perde mai il tempo",
        text: "Ogni nota è programmata in anticipo sull’orologio di Web Audio. Se il browser si inceppa, quelle in ritardo vengono saltate invece di suonare tutte insieme, e il ritardo delle cuffie Bluetooth viene compensato.",
      },
      detail: {
        title: "Ti ascolta dal microfono",
        text: "L’accordatore trova la nota per autocorrelazione e la guida al canto ti dice se sei intonato. Apre anche file Guitar Pro e MusicXML, e gli accordi di ogni canzone del catalogo vengono controllati.",
      },
      result: {
        title: "Pubblicato e testato",
        text: "Si installa dal browser e funziona offline; c’è anche una versione desktop, fatta con Tauri. Ha quasi cento test unitari e più di 400 nel browser.",
      },
    },
    rides24ofiziala: {
      line: "Car pooling in Java",
      problem:
        "Un conducente pubblica il viaggio e i passeggeri prenotano un posto. La sfida era separare la logica dall’interfaccia, per poter cambiare l’una senza toccare l’altra.",
      how: {
        title: "Una facciata, due modalità",
        text: "L’interfaccia Swing parla solo con una facciata di business. Così la stessa applicazione funziona in locale, con ObjectDB, o in client-server, con la facciata pubblicata come servizio web SOAP (JAX-WS).",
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
        text: "Ogni prenotazione passa da una transazione Firestore che blocca la giornata, rilegge gli appuntamenti confermati e verifica lo slot. Se due persone prenotano nello stesso istante, ne entra una sola. Gli appuntamenti si sincronizzano nei due sensi con Google Calendar e chi prenota riceve la conferma via email (Resend).",
      },
      result: {
        title: "Consegnato",
        text: "Un pannello per la titolare: appuntamenti, fasce bloccate, ferie, orari speciali e magazzino. La logica degli slot e il servizio di prenotazione hanno i loro test. Consegnato alla cliente, che non l’ha ancora messo in funzione.",
      },
    },
    nutricion: {
      line: "Con un pannello per modificarlo da sola e pagamenti con Stripe",
      problem:
        "Una nutrizionista voleva che il suo sito le portasse clienti, vendesse i suoi piani online e le permettesse di cambiare testi, servizi e testimonianze senza chiedere a nessuno.",
      how: {
        title: "Pannello di amministrazione",
        text: "Da un pannello protetto modifica contenuti, servizi e testimonianze, e gestisce i contatti che arrivano dai moduli. È fatto con Next.js e Firebase, e i dati sono validati con Zod.",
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
        text: "Il team scrive e pubblica articoli, numeri, eventi e gallerie direttamente dal sito, con gli stati bozza, in revisione e pubblicato. Anche i lettori possono inviare contributi, che restano in attesa di revisione.",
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
      line: "Il suo lavoro prima di tutto, con una sezione per disciplina",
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
