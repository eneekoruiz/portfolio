import type { Dictionary } from "./types";

const fr: Dictionary = {
  role: "Développeur Full Stack et DevSecOps",
  bio: "Je termine mes études d’ingénierie informatique à l’UPV/EHU en mars 2027. Entre-temps, je suis passé par une startup, j’ai créé des sites pour cinq clients et construit l’appli avec laquelle j’organise mes journées.",
  welcome: ["Bienvenue", "je suis"],
  nav: {
    hero: "Accueil",
    work: "Projets",
    experience: "Expérience",
    skills: "Stack",
    contact: "Contact",
  },
  titles: {
    work: "mes {projets}",
    github: "Activité récente",
    experience: "{Expérience}",
    skills: "{Technologies} que je maîtrise",
    contact: "Parlons-en",
  },
  cta: { work: "Voir projets", contact: "Contact", cv: "Voir le CV" },
  projects: {
    explore: "Découvrir le projet",
    details: "Détails",
    code: "Voir le code",
    demo: "Voir la démo",
    prev: "Projet précédent",
    next: "Projet suivant",
    problem: "Le problème",
    personal: "Projet personnel",
    university: "Projet universitaire, en équipe",
    client: "Projet client",
    loading: "Chargement…",
    waking: "Le serveur s’endort quand personne ne joue. Il peut mettre une minute à se réveiller.",
  },
  repos: {
    open: "Voir le dépôt",
    live: "Voir le site",
    empty: "Pas encore de description.",
    more: "Plus sur GitHub",
    error: "Impossible de charger l’activité. Tout est sur GitHub.",
  },
  experience: {
    role: "Développeur Full Stack · Stage",
    when: "mai – août 2026",
    text: "Une startup qui développe un logiciel de gestion pour studios de musique. L’équipe technique, c’était mon tuteur et moi : j’ai donc travaillé sur toutes les couches, le frontend en React, le backend sur Supabase et la base PostgreSQL, où j’ai conçu des tables et des requêtes pour de nouvelles fonctionnalités.",
    degree: {
      title: "Études d’ingénierie informatique",
      when: "jusqu’en mars 2027",
      text: "Université du Pays basque. Mention génie logiciel.",
    },
    clients: "Projets pour des clients",
    clientsWhen: "avril – août 2026",
  },
  strings: {
    title: "Essayez d’en jouer",
    text: "Passez le doigt ou la souris sur les cordes, ou choisissez un accord. Le son est réel.",
  },
  redesign: {
    title: "Le même coffre, refait de l’extérieur",
    text: "Contras a été l’un de mes premiers projets. En décembre 2026, j’ai refait toute l’interface comme un portefeuille : chaque compte est une carte dessinée à partir du logo de sa marque. À l’intérieur, rien ne change : mêmes données, même chiffrement et même mot de passe maître.",
    before: "Avant",
    now: "Maintenant",
  },
  cipher: {
    title: "Chiffrez quelque chose",
    text: "Écrivez ce que vous voulez. Tout est chiffré ici, dans votre navigateur, et ne quitte pas cette page.",
    label: "Votre secret",
  },
  checks: {
    title: "Chaque changement passe par là",
    steps: [
      "Tests de la logique",
      "Tests dans un vrai navigateur",
      "Analyse de sécurité du code",
      "Recherche de clés divulguées",
      "Dépendances aux failles connues",
    ],
    turn: "Retourner le sablier",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps et systèmes", "IA & Agents LLM"],
    hint: "Faites glisser pour explorer · ← →",
  },
  contact: {
    line: "Disponible pour un poste junior à partir de mars 2027 · Donostia ou à distance",
    spoken: ["Espagnol, langue maternelle", "Basque C1", "Anglais C1"],
    write: "M’écrire",
    copy: "Copier l’adresse e-mail",
    copied: "Adresse e-mail copiée.",
    copyFailed: "Copie impossible. Sélectionnez l’adresse pour la copier.",
  },
  ui: {
    skip: "Aller au contenu principal",
    skipIntro: "Passer",
    navigation: "Navigation principale",
    openMenu: "Ouvrir le menu",
    close: "Fermer",
    back: "Retour",
    newTab: "Ouvrir dans un nouvel onglet",
    siteCode: "Code de ce site",
    search: "Rechercher",
    noResults: "Aucun résultat",
    language: "Langue",
    theme: "Changer de thème",
    motionPause: "Mettre les animations en pause",
    motionResume: "Activer les animations",
  },
  lab: {
    title: "Jouer avec le sable",
    word: "Écrivez dans le sable",
    write: "Écrire",
    wind: "Vent",
    hint: "Glissez pour tracer un sillon, touchez pour faire des ondes",
  },
  cv: {
    unavailable: "Le CV n’a pas pu être affiché",
    fallback: "Utilisez le bouton ci-dessus pour ouvrir le CV dans un nouvel onglet.",
  },
  lost: { title: "Cette page s’est égarée.", home: "Retour à l’accueil" },
  names: {
    nutricion: "Site pour nutritionniste",
    disenadora: "Portfolio pour graphiste",
  },
  cases: {
    recordatorios: {
      line: "L’appli avec laquelle j’organise mes journées, avec ou sans connexion",
      problem:
        "Je voulais un seul endroit pour les courses, la salle de sport, le ménage et les objectifs de l’année : qui s’ouvre tout de suite et fonctionne aussi sans réseau.",
      how: {
        title: "D’abord sur le téléphone, ensuite dans le cloud",
        text: "Chaque changement est enregistré aussitôt sur l’appareil et attend dans une file. Dès qu’il y a du réseau, l’appli n’envoie que ce qui a changé et prévient les autres appareils en temps réel.",
      },
      detail: {
        title: "Vous le dites, elle le note",
        text: "Elle comprend des phrases comme « dentiste mardi à cinq heures » et dispose d’un serveur MCP : un assistant IA peut consulter et ranger les tâches à votre place. Les listes se partagent avec un lien.",
      },
      result: {
        title: "Je m’en sers",
        text: "C’est là que je note tout au quotidien. Elle s’installe sur le téléphone et l’ordinateur comme n’importe quelle appli.",
      },
    },
    passwordmanager: {
      line: "Un gestionnaire de mots de passe qui chiffre tout dans votre navigateur",
      problem:
        "Confier ses mots de passe à quelqu’un d’autre, c’est beaucoup demander. Ici, ils sont chiffrés dans votre navigateur avant d’être enregistrés, et vous seul pouvez lire ce qui arrive dans le cloud.",
      how: {
        title: "Le mot de passe maître n’est enregistré nulle part",
        text: "La clé en est dérivée avec PBKDF2 et 600 000 itérations, pour que le deviner par essais coûte très cher. Chaque entrée est chiffrée avec AES-256-GCM et son propre vecteur d’initialisation.",
      },
      detail: {
        title: "Il s’ouvre avec l’empreinte ou le visage",
        text: "Avec WebAuthn PRF, la passkey de l’appareil déverrouille le coffre sans saisir le mot de passe maître. Il génère aussi les codes de validation en deux étapes.",
      },
      result: {
        title: "Testé là où ça compte",
        text: "La partie cryptographique et le portefeuille ont leurs propres tests avec Vitest, et la connexion est testée de bout en bout avec Playwright.",
      },
    },
    helen: {
      line: "Mon assistante personnelle : je le dis, elle le fait",
      problem:
        "Prendre un rendez-vous, noter une dépense, répondre à un e-mail ou confier une tâche à une IA, ce sont quatre applis différentes. Je voulais le dire en une phrase, depuis le téléphone ou une enceinte, et que ce soit fait.",
      how: {
        title: "Rien ne part sans mon accord",
        text: "Un modèle de langage comprend la phrase et choisit les outils ; le serveur vérifie ce qu’il demande et les exécute. Si quelque chose doit partir vers une autre personne, cela reste une proposition signée jusqu’à ce que je dise oui à ce texte précis.",
      },
      detail: {
        title: "Elle ne dit « c’est fait » que si ça l’est",
        text: "Les modèles affirment parfois avoir fait ce qu’ils n’ont pas fait. Avant d’afficher la réponse, le serveur regarde si elle se vante d’une action qu’aucun outil n’a terminée. Dans ce cas, la phrase ne sort pas et le modèle doit le faire pour de bon.",
      },
      result: {
        title: "En production, avec le code ouvert à tous",
        text: "Elle contient ma vie de tous les jours, donc pas de démo ouverte ; le code, lui, est public. Elle a plus de 400 tests automatiques et un avatar 3D fait en WebGL, sans bibliothèque.",
      },
    },
    regla: {
      line: "Suivi du cycle menstruel, privé par défaut",
      problem:
        "Les données du cycle comptent parmi les plus intimes d’un téléphone. Ici, elles restent sur le vôtre : pas besoin de compte, et l’appli fonctionne hors ligne.",
      how: {
        title: "Elle prévoit aussi les cycles irréguliers",
        text: "Les cycles récents pèsent plus, les cycles atypiques moins. La prévision reste ainsi utile avec des cycles irréguliers ou un syndrome des ovaires polykystiques (SOPK).",
      },
      detail: {
        title: "Elle synchronise sans que le serveur lise quoi que ce soit",
        text: "Pour l’utiliser sur plusieurs appareils, les données sont chiffrées de bout en bout avant de partir : l’API ne contient que du texte chiffré. L’interface est en React, avec des projets iOS et Android préparés avec Capacitor.",
      },
      result: {
        title: "Un rapport pour la consultation",
        text: "Elle résume les cycles dans un PDF à apporter au rendez-vous médical.",
      },
    },
    "who-are-ya-backend": {
      line: "Le backend d’un jeu pour deviner des footballeurs",
      problem:
        "Derrière le jeu, il faut deux choses : une API avec les données de chaque footballeur et un moyen simple de les tenir à jour à chaque transfert.",
      how: {
        title: "Un panneau réservé aux administrateurs",
        text: "Depuis le panneau, on ajoute, corrige et supprime des joueurs sans toucher à la base de données. Il faut se connecter en tant qu’administrateur pour y entrer, et les mots de passe sont stockés avec bcrypt.",
      },
      detail: {
        title: "Chaque joueur, avec son club et son championnat",
        text: "Joueurs, clubs et championnats sont des collections MongoDB reliées avec Mongoose. L’API cherche par nom, club, poste, numéro ou nationalité, et chaque joueur arrive avec son club et son championnat dans la même réponse.",
      },
      result: {
        title: "Déployé sur Render",
        text: "L’API est écrite avec Express 5. Ses tests utilisent l’exécuteur natif de Node, et GitHub Actions les lance à chaque changement.",
      },
    },
    tabs: {
      line: "Jouer avec un groupe, chanter et s'accorder, même hors ligne",
      problem:
        "Je voulais travailler la guitare, la basse et la voix sans publicité et sans dépendre du réseau : ouvrir un morceau, le jouer avec un groupe qui suit les accords et m’accorder, même dans un local sans couverture.",
      how: {
        title: "Un groupe qui ne perd jamais le tempo",
        text: "Chaque note est programmée à l’avance sur l’horloge de Web Audio. Si le navigateur se bloque, celles qui arrivent en retard sont sautées au lieu de sonner toutes en même temps, et le retard des écouteurs Bluetooth est compensé.",
      },
      detail: {
        title: "Elle vous écoute au micro",
        text: "L’accordeur trouve la note par autocorrélation et le guide de chant vous dit si vous chantez juste. Elle ouvre aussi les fichiers Guitar Pro et MusicXML, et les accords de chaque chanson du catalogue sont vérifiés.",
      },
      result: {
        title: "Publié et testé",
        text: "Elle s’installe depuis le navigateur et fonctionne hors ligne ; il existe aussi une version de bureau, faite avec Tauri. Elle compte près de cent tests unitaires et plus de 400 dans le navigateur.",
      },
    },
    rides24ofiziala: {
      line: "Covoiturage en Java",
      problem:
        "Un conducteur publie son trajet et les passagers réservent une place. Le défi était de séparer la logique de l’interface, pour pouvoir changer l’une sans toucher à l’autre.",
      how: {
        title: "Une façade, deux modes",
        text: "L’interface Swing ne parle qu’à une façade métier. Ainsi, la même application fonctionne en local, avec ObjectDB, ou en client-serveur, avec la façade publiée comme service web SOAP (JAX-WS).",
      },
      detail: {
        title: "Transactions avec rollback",
        text: "Les opérations qui touchent aux réservations et aux soldes s’exécutent dans une transaction JPA : si quelque chose échoue en cours de route, tout est annulé et rien ne reste à moitié écrit.",
      },
      result: {
        title: "Testé",
        text: "Tests unitaires et d’intégration avec JUnit, tests avec des mocks Mockito, couverture JaCoCo et analyse SonarCloud. Interface en espagnol, basque et anglais.",
      },
    },
    salon: {
      line: "Réservation en ligne pour un salon de beauté",
      problem:
        "La gérante tenait son agenda à la main et au téléphone. Elle voulait que ses clientes réservent seules, sans doubles réservations, tout en continuant à tout voir dans son Google Agenda.",
      how: {
        title: "Des prestations avec temps de pose",
        text: "Une coloration a une phase active, un temps de pose pendant que le produit agit, puis une seconde phase active. J’ai modélisé chaque prestation en ces trois phases : le temps de pose reste libre pour une autre cliente et deux phases actives ne se chevauchent jamais.",
      },
      detail: {
        title: "Aucune double réservation, même simultanée",
        text: "Chaque réservation passe par une transaction Firestore qui verrouille la journée, relit les rendez-vous confirmés et vérifie le créneau. Si deux personnes réservent au même instant, une seule passe. Les rendez-vous se synchronisent dans les deux sens avec Google Agenda et la personne qui réserve reçoit une confirmation par e-mail (Resend).",
      },
      result: {
        title: "Livré",
        text: "Un panneau d’administration pour la gérante : rendez-vous, créneaux bloqués, congés, horaires spéciaux et stock. La logique des créneaux et le service de réservation sont couverts par des tests. Livré à la cliente, qui ne l’a pas encore mis en service.",
      },
    },
    nutricion: {
      line: "Avec un panneau pour le modifier elle-même et des paiements Stripe",
      problem:
        "Une nutritionniste voulait que son site lui amène des clients, vende ses programmes en ligne et lui permette de modifier textes, services et témoignages sans rien demander à personne.",
      how: {
        title: "Panneau d’administration",
        text: "Depuis un panneau protégé, elle modifie contenus, services et témoignages, et gère les contacts reçus par les formulaires. Le site est fait avec Next.js et Firebase, et les données sont validées avec Zod.",
      },
      detail: {
        title: "Paiements avec Stripe",
        text: "Les sessions de paiement sont créées côté serveur avec Stripe. Un webhook vérifie la signature de chaque événement et met à jour la commande payée ou l’état de l’abonnement dans Firestore. Stripe est encore en mode test.",
      },
      result: {
        title: "Prêt à encaisser",
        text: "Le parcours de paiement fonctionne de bout en bout en mode test. Pour encaisser réellement, il suffit des clés live de Stripe.",
      },
    },
    deportista: {
      line: "Coaching en ligne : un site que l’athlète modifie elle-même",
      problem:
        "Elle change souvent de programmes, de photos et de textes. Le but était qu’elle le fasse seule, directement sur le site, sans dépendre d’un développeur.",
      how: {
        title: "Édition sur la page",
        text: "Connectée en administratrice, le site passe en mode édition : chaque texte et chaque image se modifie sur place et s’enregistre dans Supabase quand le champ perd le focus, dans la langue affichée. Elle peut masquer ou afficher des blocs et réordonner des listes par glisser-déposer.",
      },
      detail: {
        title: "Supabase comme CMS",
        text: "Les textes vivent dans une table Supabase avec une colonne par langue et s’enregistrent par upsert sur une clé. Les images vont dans Supabase Storage. Elle gère aussi les témoignages, les demandes de contact et l’accès à ses cours.",
      },
      result: {
        title: "Elle publie sans aide",
        text: "Chaque changement de contenu se fait sur le site même, sans code ni redéploiement.",
      },
    },
    eventos: {
      line: "Le magazine numérique d’une marque d’événements, avec une scène 3D",
      problem:
        "Une marque d’événements voulait son propre magazine numérique : publier articles, numéros et galeries sans demander un déploiement à chaque fois, et une page d’accueil dont on se souvient.",
      how: {
        title: "Panneau éditorial dans Sanity",
        text: "L’équipe écrit et publie articles, numéros, événements et galeries depuis le site lui-même, avec des états brouillon, en relecture et publié. Les lecteurs peuvent aussi envoyer des contributions, qui attendent d’être relues.",
      },
      detail: {
        title: "Une scène 3D pilotée par le défilement",
        text: "La page d’accueil est une scène React Three Fiber : l’avion suit le défilement, amorti à chaque image pour que le mouvement reste fluide.",
      },
      result: {
        title: "L’équipe publie seule",
        text: "Le contenu se publie depuis Sanity, sans code ni redéploiement.",
      },
    },
    disenadora: {
      line: "Son travail d’abord, avec une section par discipline",
      problem:
        "Une graphiste avait besoin d’un portfolio où son travail passe en premier : identité visuelle, packaging, édition, photographie, merchandising et illustration.",
      how: {
        title: "Une section par discipline",
        text: "Chacune a ses propres styles en CSS Modules, sur React et Vite avec TypeScript.",
      },
      detail: {
        title: "Un mouvement au service du travail",
        text: "Défilement fluide avec Lenis, parallaxe par section et cartes qui s’inclinent vers le curseur avec des ressorts Framer Motion. Le mouvement accompagne les images au lieu de leur faire concurrence.",
      },
      result: { title: "Livré", text: "Portfolio livré à la cliente pour présenter son travail." },
    },
  },
};

export default fr;
