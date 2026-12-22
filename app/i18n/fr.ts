import type { Dictionary } from "./types";

const fr: Dictionary = {
  role: "Développeur Full Stack et DevSecOps",
  welcome: ["Bienvenue", "je suis"],
  nav: {
    hero: "Accueil",
    work: "Projets",
    experience: "Expérience",
    about: "À propos",
    skills: "Stack",
    contact: "Contact",
  },
  titles: {
    work: "mes {projets}",
    github: "Activité récente",
    experience: "{Expérience}",
    about: "Au-delà du {code}",
    skills: "{Technologies} que je maîtrise",
    contact: "Parlons-en",
  },
  cta: {
    work: "Voir projets",
    contact: "Contact",
    cv: "Voir le CV",
  },
  projects: {
    explore: "Découvrir le projet",
    details: "Détails",
    code: "Voir le code",
    demo: "Voir la démo",
    prev: "Projet précédent",
    next: "Projet suivant",
    all: "Tous les projets",
    problem: "Le problème",
    madeWith: "Réalisé avec",
    personal: "Projet personnel",
    university: "Projet universitaire",
    client: "Projet client",
    loading: "Chargement…",
    waking: "Le serveur s’endort quand personne ne joue. Il peut mettre une minute à se réveiller.",
  },
  repos: {
    open: "Voir le dépôt",
    live: "Voir le site",
    empty: "Pas encore de description.",
    updated: "Mis à jour",
    more: "Plus sur GitHub",
    error: "Impossible de charger l’activité. Tout est sur GitHub.",
  },
  experience: {
    role: "Développeur Full Stack · Stage",
    text: "Une startup qui développe un logiciel de gestion pour studios de musique. L’équipe technique, c’était mon tuteur et moi : j’ai donc travaillé sur toutes les couches, le frontend en React, le backend sur Supabase et la base PostgreSQL, où j’ai conçu des tables et des requêtes pour de nouvelles fonctionnalités.",
    clients: "Projets pour des clients",
  },
  about: {
    text: "Je termine mes études d’ingénierie informatique à l’UPV/EHU en mars 2027. Entre-temps, je suis passé par une startup, j’ai créé des sites pour cinq clients et construit l’appli avec laquelle j’organise mes journées.",
    ci: "Chaque changement dans Recordatorios passe par là",
    steps: [
      "Tests de la logique",
      "Tests dans un vrai navigateur",
      "Analyse de sécurité du code",
      "Recherche de clés divulguées",
      "Dépendances aux failles connues",
    ],
    spoken: ["Basque C1", "Espagnol, langue maternelle", "Anglais C1"],
    certificates: "Certificats sur demande",
    sand: "Le sable et les lettres de l’accueil sont une scène 3D que j’ai programmée de zéro, sans moteur 3D.",
    play: "Jouer avec le sable",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps et systèmes", "Données & Outils", "IA & Agents LLM"],
    hint: "Faites glisser pour explorer · molette ou flèches ← →",
  },
  contact: {
    line: "Disponible pour un poste junior à partir de mars 2027 · Donostia ou à distance",
    write: "M’écrire",
    connect: "Se connecter",
    profile: "Voir le profil",
    copy: "Copier l’adresse e-mail",
    copied: "Adresse e-mail copiée.",
    copyFailed: "Copie impossible. Sélectionnez l’adresse pour la copier.",
  },
  ui: {
    skip: "Aller au contenu principal",
    navigation: "Navigation principale",
    openMenu: "Ouvrir le menu",
    close: "Fermer",
    back: "Retour",
    newTab: "Ouvrir dans un nouvel onglet",
    siteCode: "Code de ce site",
    search: "Rechercher",
    searchPlaceholder: "Rechercher…",
    searchKeys: "Utilisez ↑ ↓ et Entrée pour naviguer",
    searchTouch: "Sélectionnez une option",
    options: "options",
    noResults: "Aucun résultat",
    retry: "Essayez une autre recherche ou appuyez sur Échap pour fermer.",
    goTo: "NAVIGUER",
    language: "Langue",
    searchLanguage: "Rechercher une langue",
    noLanguages: "Aucune langue trouvée",
    theme: "Changer de thème",
    motionPause: "Mettre les animations en pause",
    motionResume: "Activer les animations",
    tiltEnable: "Activer l’inclinaison",
    tiltEnabled: "Inclinaison activée",
    tiltTouch: "Utilisez le geste tactile",
  },
  cv: {
    unavailable: "Le CV n’a pas pu être affiché",
    fallback: "Utilisez le bouton ci-dessus pour ouvrir le CV dans un nouvel onglet.",
  },
  lost: {
    title: "Cette page s’est égarée.",
    text: "Retournons au portfolio pour poursuivre la visite.",
    home: "Retour à l’accueil",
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
        text: "Elle s’installe comme n’importe quelle appli. Chaque changement passe par les tests, les tests en navigateur et une analyse de sécurité avec CodeQL et Gitleaks.",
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
        text: "La partie cryptographique a ses propres tests avec Vitest, et les parcours principaux sont testés de bout en bout avec Playwright.",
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
        "Le backend d’un jeu quotidien où l’on devine un footballeur : l’API qu’appelle le frontend, plus un panneau pour tenir à jour joueurs, équipes et championnats.",
      how: {
        title: "Un panneau d’administration protégé",
        text: "Panneau rendu côté serveur en EJS pour corriger transferts et retraites et gérer les administrateurs. L’accès repose sur des sessions (express-session) et les mots de passe sont stockés avec bcrypt. Un script de seed charge le jeu de données des joueurs depuis un JSON.",
      },
      detail: {
        title: "Modèle de données et filtres",
        text: "Joueurs, équipes et championnats sont des collections MongoDB liées, modélisées avec Mongoose. L’API filtre par nom, équipe, poste, numéro de maillot ou nationalité et renvoie chaque joueur avec son équipe et son championnat déjà résolus via populate.",
      },
      result: {
        title: "Déployé sur Render",
        text: "API Express 5 déployée sur Render, avec des tests sur le runner intégré de Node et une CI GitHub Actions à chaque push.",
      },
    },
    tabs: {
      line: "Jouer avec un groupe, chanter et s'accorder, même hors ligne",
      problem:
        "Je voulais un outil de répétition pour la guitare, la basse et la voix, sans publicité et sans dépendre du réseau : ouvrir une chanson, la jouer avec un groupe qui suit les accords, la chanter avec un guide de justesse et accorder l'instrument, le tout dans le navigateur, même dans un local de répétition sans couverture.",
      how: {
        title: "Un groupe qui ne se désynchronise pas",
        text: "Le mode Play Along programme chaque coup à l'avance sur l'horloge de Web Audio. Quand le navigateur ralentit les minuteurs, il saute les coups arrivés en retard au lieu de les jouer tous à la fois ; quand iOS interrompt l'audio, il se met en pause ; et il compense la latence des écouteurs Bluetooth. Un entraîneur de tempo augmente la vitesse de 5 % à chaque passage de la boucle.",
      },
      detail: {
        title: "Accordeur, guide de chant et accords vérifiés",
        text: "L'accordeur trouve la fréquence du micro par autocorrélation et le guide de chant utilise la méthode McLeod (Pitchy). AlphaTab lit les fichiers Guitar Pro et MusicXML. Chaque chanson du catalogue passe une vérification harmonique qui estime sa tonalité, et les grilles d'accords s'importent et s'exportent au format ChordPro.",
      },
      result: {
        title: "Publié et testé",
        text: "Une PWA sur Vercel qui fonctionne hors ligne grâce à un Service Worker, et une application de bureau avec Tauri. Plus de 60 tests unitaires et plus de 400 tests Playwright, avec des audits d'accessibilité via axe-core.",
      },
    },
    rides24ofiziala: {
      line: "Covoiturage en Java",
      problem:
        "Application de bureau où les conducteurs publient des trajets et les passagers réservent des places, avec la logique métier séparée de l’interface.",
      how: {
        title: "Une façade, deux modes",
        text: "L’interface Swing ne parle qu’à la façade métier (BLFacade). La même application tourne en local avec ObjectDB ou en client–serveur, la façade étant publiée comme service web SOAP via JAX-WS.",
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
        text: "Chaque réservation passe par une transaction Firestore qui verrouille la journée, relit les rendez-vous confirmés et vérifie le créneau. Si deux personnes réservent au même instant, une seule passe. Les rendez-vous se synchronisent dans les deux sens avec Google Agenda et la cliente reçoit une confirmation par e-mail (Resend).",
      },
      result: {
        title: "Livré",
        text: "Un panneau d’administration pour la gérante : rendez-vous, créneaux bloqués, congés, horaires spéciaux et stock. La logique des créneaux et le service de réservation sont couverts par des tests. Livré à la cliente, qui ne l’a pas encore mis en service.",
      },
    },
    nutricion: {
      line: "Le site d’une nutritionniste, avec panneau d’administration et paiements Stripe",
      problem:
        "Une nutritionniste voulait que son site lui amène des clients, vende ses programmes en ligne et lui permette de modifier textes, services et témoignages sans rien demander à personne.",
      how: {
        title: "Panneau d’administration",
        text: "Un panneau protégé pour modifier contenus, services et témoignages et traiter les demandes reçues par les formulaires. Next.js avec routes serveur, Firebase et validation Zod.",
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
        text: "Articles, numéros, événements et galeries sont des schémas Sanity avec les états brouillon, en relecture et publié. Le studio est intégré au site. Les lecteurs peuvent envoyer des contributions, qui arrivent dans Sanity en attente de relecture.",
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
      line: "Le portfolio visuel d’une graphiste",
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
      result: {
        title: "Livré",
        text: "Portfolio livré à la cliente pour présenter son travail.",
      },
    },
  },
};

export default fr;
