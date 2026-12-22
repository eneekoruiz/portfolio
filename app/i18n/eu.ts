import type { Dictionary } from "./types";

const eu: Dictionary = {
  role: "Full Stack eta DevSecOps garatzailea",
  welcome: ["Ongi etorri", "ni"],
  nav: {
    hero: "Hasiera",
    work: "Proiektuak",
    experience: "Esperientzia",
    about: "Niri buruz",
    skills: "Stack",
    contact: "Kontaktua",
  },
  titles: {
    work: "nire {proiektuak}",
    github: "Azken jarduera",
    experience: "{Esperientzia}",
    about: "{Kodetik} harago",
    skills: "Menperatzen ditudan {teknologiak}",
    contact: "Hitz egin dezagun",
  },
  cta: {
    work: "Lanak ikusi",
    contact: "Idatzi",
    cv: "Curriculuma ikusi",
  },
  projects: {
    explore: "Arakatu proiektua",
    details: "Xehetasunak",
    code: "Ikusi kodea",
    demo: "Ikusi demoa",
    prev: "Aurreko proiektua",
    next: "Hurrengo proiektua",
    all: "Proiektu guztiak",
    problem: "Arazoa",
    madeWith: "Honekin egina",
    personal: "Proiektu pertsonala",
    university: "Graduko proiektua",
    client: "Bezero batentzako proiektua",
    loading: "Kargatzen…",
    waking: "Zerbitzaria lokartu egiten da inork jokatzen ez duenean. Minutu bat behar izan dezake esnatzeko.",
  },
  repos: {
    open: "Ikusi biltegia",
    live: "Ikusi webgunea",
    empty: "Deskribapenik ez oraindik.",
    updated: "Eguneratua",
    more: "Gehiago GitHuben",
    error: "Ezin izan da jarduera kargatu. Dena GitHub-en duzu.",
  },
  experience: {
    role: "Full Stack garatzailea · Praktikak",
    text: "Musika-estudioentzako kudeaketa-softwarea egiten duen startup bat. Talde teknikoa nire tutorea eta biok ginen, beraz geruza guztietan lan egin nuen: frontend-a React-en, backend-a Supabase-n eta PostgreSQL datu-basea, non funtzionalitate berrietarako taulak eta kontsultak diseinatu nituen.",
    clients: "Bezeroentzako proiektuak",
  },
  about: {
    text: "2027ko martxoan amaituko dut Informatika Ingeniaritzako Gradua UPV/EHUn. Bitartean, startup batean aritu naiz, bost bezerorentzako webguneak egin ditut eta nire eguna antolatzeko erabiltzen dudan aplikazioa sortu dut.",
    ci: "Recordatorios-en aldaketa bakoitza hemendik igarotzen da",
    steps: [
      "Logikaren probak",
      "Probak benetako nabigatzaile batean",
      "Kodearen segurtasun-analisia",
      "Iragazitako gakoen bilaketa",
      "Akats ezagunak dituzten dependentziak",
    ],
    spoken: ["Euskara C1", "Gaztelania, ama-hizkuntza", "Ingelesa C1"],
    certificates: "Ziurtagiriak, eskatuz gero",
    sand: "Azaleko harea eta hizkiak hutsetik programatu dudan 3D eszena bat dira, 3D motorrik gabe.",
    play: "Jolastu harearekin",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps eta sistemak", "Datuak eta Tresnak", "AI eta Agente LLM"],
    hint: "Arrastatu arakatzeko · gurpila edo geziak ← →",
  },
  contact: {
    line: "Junior lanpostu baterako prest 2027ko martxotik aurrera · Donostia edo urrutitik",
    write: "Idatzi niri",
    connect: "Konektatu",
    profile: "Ikusi profila",
    copy: "Kopiatu helbide elektronikoa",
    copied: "Helbide elektronikoa kopiatuta.",
    copyFailed: "Ezin izan da kopiatu. Hautatu helbidea kopiatzeko.",
  },
  ui: {
    skip: "Eduki nagusira joan",
    navigation: "Nabigazio nagusia",
    openMenu: "Ireki menua",
    close: "Itxi",
    back: "Itzuli",
    newTab: "Ireki beste fitxa batean",
    siteCode: "Webgune honen kodea",
    search: "Bilatu",
    searchPlaceholder: "Bilatu…",
    searchKeys: "Erabili ↑ ↓ eta Enter nabigatzeko",
    searchTouch: "Aukeratu aukera bat",
    options: "aukera",
    noResults: "Ez dago emaitzarik",
    retry: "Saiatu beste bilaketa batekin edo sakatu Esc ixteko.",
    goTo: "NABIGATU",
    language: "Hizkuntza",
    searchLanguage: "Bilatu hizkuntza",
    noLanguages: "Ez da hizkuntzarik aurkitu",
    theme: "Aldatu gaia",
    motionPause: "Pausatu animazioak",
    motionResume: "Aktibatu animazioak",
    tiltEnable: "Aktibatu inklinazioa",
    tiltEnabled: "Inklinazioa aktibatuta",
    tiltTouch: "Erabili ukipen-keinua",
  },
  cv: {
    unavailable: "Ezin izan da curriculuma erakutsi",
    fallback: "Erabili goiko botoia curriculuma fitxa berri batean irekitzeko.",
  },
  lost: {
    title: "Orrialde hau mapatik kanpo geratu da.",
    text: "Itzul gaitezen portfoliora arakatzen jarraitzeko.",
    home: "Itzuli hasierara",
  },
  cases: {
    recordatorios: {
      line: "Nire eguna antolatzeko erabiltzen dudan aplikazioa, konexioarekin zein gabe",
      problem:
        "Leku bakarra nahi nuen erosketetarako, gimnasiorako, garbiketarako eta urteko helburuetarako: berehala irekitzen dena eta estaldurarik gabe ere badabilena.",
      how: {
        title: "Lehenengo mugikorrean, gero hodeian",
        text: "Aldaketa bakoitza unean bertan gordetzen da gailuan, eta ilaran geratzen da. Konexioa dagoenean, aplikazioak aldatu dena bakarrik bidaltzen du, eta gainerako gailuei denbora errealean jakinarazten die.",
      },
      detail: {
        title: "Esan, eta apuntatuko du",
        text: "«Dentista asteartean bostetan» bezalako esaldiak ulertzen ditu, eta MCP zerbitzari bat du: adimen artifizialeko laguntzaile batek zure zereginak kontsultatu eta antola ditzake. Zerrendak esteka batekin partekatzen dira.",
      },
      result: {
        title: "Nik neuk erabiltzen dut",
        text: "Beste edozein aplikazio bezala instalatzen da. Aldaketa bakoitza testetatik, nabigatzaileko probetatik eta CodeQL eta Gitleaks bidezko segurtasun-azterketatik igarotzen da.",
      },
    },
    passwordmanager: {
      line: "Dena zure nabigatzailean zifratzen duen pasahitz-kudeatzailea",
      problem:
        "Zure pasahitzak beste norbaiten esku uztea asko eskatzea da. Hemen, gorde aurretik zifratzen dira zure nabigatzailean, eta hodeira iristen dena zuk bakarrik irakur dezakezu.",
      how: {
        title: "Pasahitz nagusia ez da inon gordetzen",
        text: "Hortik ateratzen da gakoa, PBKDF2 eta 600.000 iterazio erabilita, probaka asmatzea oso garestia izan dadin. Sarrera bakoitza AES-256-GCM bidez zifratzen da, bere hasieratze-bektorearekin.",
      },
      detail: {
        title: "Hatz-markarekin edo aurpegiarekin irekitzen da",
        text: "WebAuthn PRFri esker, gailuaren passkey-ak kutxa irekitzen du pasahitz nagusia idatzi gabe. Bi urratseko egiaztapen-kodeak ere sortzen ditu.",
      },
      result: {
        title: "Gehien axola duen lekuan probatuta",
        text: "Atal kriptografikoak bere testak ditu Vitest-ekin, eta fluxu nagusiak muturretik muturrera probatzen dira Playwright-ekin.",
      },
    },
    regla: {
      line: "Hilekoaren zikloaren jarraipena, berez pribatua",
      problem:
        "Zikloaren datuak mugikor batek gordetzen duen gauzarik intimoenetakoak dira. Hemen zurean geratzen dira: ez da konturik behar eta konexiorik gabe ere badabil.",
      how: {
        title: "Ziklo irregularrak ere aurreikusten ditu",
        text: "Azken zikloek pisu handiagoa dute, eta ezohikoek txikiagoa. Horrela, aurreikuspenak balio du ziklo irregularrekin edo obulutegi polikistikoen sindromearekin (SOP) ere.",
      },
      detail: {
        title: "Zerbitzariak ezer irakurri gabe sinkronizatzen da",
        text: "Hainbat gailutan erabiltzeko, erregistroak muturretik muturrera zifratzen dira irten aurretik: APIan testu zifratua besterik ez dago. Interfazea React da, eta iOS eta Android proiektuak prest daude Capacitor-ekin.",
      },
      result: {
        title: "Medikuarentzako txosten bat",
        text: "Zikloak PDF batean laburbiltzen ditu, hitzordura eramateko.",
      },
    },
    "who-are-ya-backend": {
      line: "Futbolariak asmatzeko joko baten backenda",
      problem:
        "Futbolariak asmatzeko eguneroko jokoaren backenda: frontendak kontsultatzen duen APIa eta jokalariak, taldeak eta ligak eguneratuta edukitzeko panela.",
      how: {
        title: "Administrazio-panel babestua",
        text: "Zerbitzarian EJSrekin errendatutako panela, fitxaketak eta erretiroak zuzentzeko eta administratzaileak kudeatzeko. Sarbidea saio bidezkoa da (express-session) eta pasahitzak bcryptekin gordetzen dira. Seed script batek jokalarien datu-multzoa JSONetik kargatzen du.",
      },
      detail: {
        title: "Datu-eredua eta iragazkiak",
        text: "Jokalariak, taldeak eta ligak Mongoosekin erlazionatutako MongoDB bildumak dira. APIak izen, talde, posizio, dortsal edo nazionalitatearen arabera iragazten du, eta jokalari bakoitza bere talde eta ligarekin itzultzen du, populate bidez ebatzita.",
      },
      result: {
        title: "Renderren zabalduta",
        text: "Express 5eko APIa Renderren zabalduta, Noderen test-exekutatzaile natiboarekin egindako testekin eta push bakoitzean GitHub Actionseko CIarekin.",
      },
    },
    tabs: {
      line: "Taldearekin jo, abestu eta afinatu, baita konexiorik gabe ere",
      problem:
        "Gitarra, baxu eta ahotserako entsegu-tresna bat nahi nuen, iragarkirik gabe eta sarearen menpe egon gabe: abesti bat ireki, akordeei jarraitzen dien talde batekin jo, afinazio-gida batekin abestu eta instrumentua afinatu, dena nabigatzailean, baita estaldurarik gabeko lokal batean ere.",
      how: {
        title: "Desinkronizatzen ez den taldea",
        text: "Play Along moduak kolpe bakoitza aldez aurretik programatzen du Web Audioren erlojuaren gainean. Nabigatzaileak tenporizadoreak moteltzen dituenean, berandu iristen diren kolpeak saltatzen ditu guztiak batera jo beharrean; iOSek audioa eteten duenean, pausatu egiten da; eta Bluetooth entzungailuen latentzia konpentsatzen du. Tempo-entrenatzaile batek abiadura % 5 igotzen du begiztaren itzuli bakoitzean.",
      },
      detail: {
        title: "Afinagailua, kantu-gida eta egiaztatutako akordeak",
        text: "Afinagailuak mikrofonoaren maiztasuna autokorrelazioz ateratzen du eta kantu-gidak McLeod metodoa (Pitchy) erabiltzen du. AlphaTab-ek Guitar Pro eta MusicXML fitxategiak jotzen ditu. Katalogoko abesti bakoitzak harmonia-egiaztapen bat gainditzen du tonalitatea kalkulatuz, eta orriak ChordPro formatuan inportatu eta esportatzen dira.",
      },
      result: {
        title: "Argitaratuta eta testekin",
        text: "Vercelen argitaratutako PWA, Service Worker bati esker konexiorik gabe dabilena, eta Tauri-rekin egindako mahaigaineko aplikazioa. 60 unitate-test baino gehiago eta Playwright-en 400 baino gehiago ditu, axe-core bidezko irisgarritasun-auditoriekin.",
      },
    },
    rides24ofiziala: {
      line: "Bidaia partekatuak Javan",
      problem:
        "Mahaigaineko aplikazioa, gidariek bidaiak argitaratu eta bidaiariek eserlekuak erreserbatzeko, negozio-logika interfazetik bereizita.",
      how: {
        title: "Fatxada bat, bi modu",
        text: "Swing interfazeak negozio-fatxadarekin (BLFacade) bakarrik hitz egiten du. Aplikazio berak lokalean funtziona dezake ObjectDBren aurka, edo bezero-zerbitzari moduan, fatxada JAX-WSrekin SOAP web-zerbitzu gisa argitaratuta.",
      },
      detail: {
        title: "Rollbackdun transakzioak",
        text: "Erreserbak eta saldoa ukitzen dituzten eragiketak JPA transakzio baten barruan egiten dira: zerbait erdibidean huts egiten badu, rollback egiten da eta ez da egoera erdizkatu bat geratzen.",
      },
      result: {
        title: "Probatuta",
        text: "Unitate- eta integrazio-testak JUnitekin, Mockitoko mock-ekin egindako testak, JaCoCo estaldura eta SonarCloud analisia. Interfazea gaztelaniaz, euskaraz eta ingelesez.",
      },
    },
    salon: {
      line: "Online erreserbak edertasun-areto batentzat",
      problem:
        "Jabeak agenda eskuz eta telefonoz eramaten zuen. Bezeroek beraiek erreserbatzea behar zuen, erreserba bikoitzik gabe, eta dena bere Google Calendarren ikusten jarraitzea.",
      how: {
        title: "Itxaronaldia duten zerbitzuak",
        text: "Tindaketa batek fase aktibo bat du, produktuak eragiten duen bitarteko itxaronaldia eta beste fase aktibo bat. Zerbitzu bakoitza hiru fase horietan modelatu nuen: itxaronaldian beste bezero bat har daiteke, eta bi fase aktibo ez dira inoiz gainjartzen.",
      },
      detail: {
        title: "Erreserba bikoitzik ez, aldi berean iritsi arren",
        text: "Erreserba bakoitza Firestoreko transakzio batean gordetzen da: eguna blokeatu, hitzordu baieztatuak berriro irakurri eta tartea egiaztatzen du. Bi lagunek aldi berean erreserbatzen badute, bakarra sartzen da. Hitzorduak bi noranzkoetan sinkronizatzen dira Google Calendarrekin, eta bezeroak baieztapena jasotzen du emailez (Resend).",
      },
      result: {
        title: "Entregatuta",
        text: "Jabearentzako panela: hitzorduak, blokeoak, oporrak, ordutegi bereziak eta inbentarioa. Tarteen logikak eta erreserba-zerbitzuak testak dituzte. Bezeroari entregatuta; oraindik ez du martxan jarri.",
      },
    },
    nutricion: {
      line: "Nutrizionista baten webgunea, panela eta Stripe ordainketak",
      problem:
        "Nutrizionista batek bere webgunetik bezeroak erakarri, bere planak online saldu eta testuak, zerbitzuak eta testigantzak inori eskatu gabe aldatu nahi zituen.",
      how: {
        title: "Administrazio-panela",
        text: "Panel babestua edukiak, zerbitzuak eta testigantzak editatzeko eta formularioetatik iristen diren kontaktuak kudeatzeko. Next.js zerbitzari-bideekin, Firebase eta Zod bidezko balidazioa.",
      },
      detail: {
        title: "Ordainketak Stripekin",
        text: "Checkouta zerbitzarian sortzen da Stripekin. Webhook batek gertaera bakoitzaren sinadura egiaztatzen du eta ordaindutako eskaera edo harpidetzaren egoera eguneratzen du Firestoren. Stripe oraindik proba moduan dago.",
      },
      result: {
        title: "Kobratzeko prest",
        text: "Ordainketa-fluxuak hasieratik bukaerara funtzionatzen du proba moduan. Benetan kobratzeko Stripeko produkzio-gakoak aktibatzea besterik ez da falta.",
      },
    },
    deportista: {
      line: "Online entrenamendua: kirolariak berak editatzen duen webgunea",
      problem:
        "Programak, argazkiak eta testuak sarri aldatzen ditu. Helburua berak bakarrik egin ahal izatea zen, webgunean bertan, garatzaile baten menpe egon gabe.",
      how: {
        title: "Orrian bertan editatu",
        text: "Administratzaile gisa saioa hasita, webgunea edizio-moduan jartzen da: testu eta irudi bakoitza bere lekuan editatzen da eta Supabasen gordetzen da eremutik ateratzean, ikusten ari den hizkuntzan. Blokeak ezkutatu edo erakutsi eta zerrendak arrastatuz berrordena ditzake.",
      },
      detail: {
        title: "Supabase CMS gisa",
        text: "Testuak Supabaseko taula batean daude, hizkuntza bakoitzeko zutabe batekin, eta gakoaren araberako upsert batekin gordetzen dira. Irudiak Supabase Storagera doaz. Testigantzak, kontaktuak eta bere ikastaroetarako sarbidea ere kudeatzen ditu.",
      },
      result: {
        title: "Laguntzarik gabe argitaratzen du",
        text: "Edukiaren aldaketa oro webgunean bertan egiten da, koderik ukitu gabe eta berriro zabaldu gabe.",
      },
    },
    eventos: {
      line: "Ekitaldi-marka baten aldizkari digitala, 3D eszenarekin",
      problem:
        "Ekitaldi-marka batek bere aldizkari digitala nahi zuen: artikuluak, aleak eta galeriak argitaratu, aldi bakoitzean zabaltzerik eskatu gabe, eta gogoratzeko moduko azala.",
      how: {
        title: "Argitalpen-panela Sanityn",
        text: "Artikuluak, aleak, ekitaldiak eta galeriak Sanityko eskemak dira, zirriborro, berrikuspen eta argitaratuta egoerekin. Estudioa webgunean bertan integratuta dago. Irakurleek kolaborazioak bidal ditzakete, eta berrikusteko zain sartzen dira Sanityn.",
      },
      detail: {
        title: "Scrollari lotutako 3D eszena",
        text: "Azala React Three Fiberrekin egindako eszena bat da: hegazkina scrollarekin aurrera doa, frame bakoitzean leunduta, mugimendua leuna izan dadin.",
      },
      result: {
        title: "Taldeak bakarrik argitaratzen du",
        text: "Edukia Sanitytik argitaratzen da, koderik ukitu gabe eta webgunea berriro zabaldu gabe.",
      },
    },
    disenadora: {
      line: "Diseinatzaile grafiko baten portfolio bisuala",
      problem:
        "Diseinatzaile grafiko batek bere lana lehenik ageri zen portfolio bat behar zuen: branding-a, packaging-a, editoriala, argazkigintza, merchandisinga eta ilustrazioa.",
      how: {
        title: "Diziplina bakoitzak bere atala",
        text: "Bakoitzak bere estiloak ditu CSS Modules-ekin, React, Vite eta TypeScript gainean.",
      },
      detail: {
        title: "Piezen zerbitzura dagoen mugimendua",
        text: "Scroll leuna Lenisekin, atalen araberako parallaxa eta kurtsorera makurtzen diren txartelak Framer Motionen malgukiekin. Mugimenduak irudiei laguntzen die, ez die lehiarik egiten.",
      },
      result: {
        title: "Entregatuta",
        text: "Portfolioa bezeroari entregatuta, bere lana aurkezteko.",
      },
    },
  },
};

export default eu;
