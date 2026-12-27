import type { Dictionary } from "./types";

const eu: Dictionary = {
  role: "Full Stack eta DevSecOps garatzailea",
  bio: "2027ko martxoan amaituko dut Informatika Ingeniaritzako Gradua UPV/EHUn. Bitartean, startup batean aritu naiz, bost bezerorentzako webguneak egin ditut eta nire eguna antolatzeko erabiltzen dudan aplikazioa sortu dut.",
  welcome: ["Ongi etorri", "ni"],
  nav: {
    hero: "Hasiera",
    work: "Proiektuak",
    experience: "Esperientzia",
    skills: "Stack",
    contact: "Kontaktua",
  },
  titles: {
    work: "nire {proiektuak}",
    github: "Azken jarduera",
    experience: "{Esperientzia}",
    skills: "Menperatzen ditudan {teknologiak}",
    contact: "Hitz egin dezagun",
  },
  cta: { work: "Lanak ikusi", contact: "Idatzi", cv: "Curriculuma ikusi" },
  projects: {
    explore: "Arakatu proiektua",
    details: "Xehetasunak",
    code: "Ikusi kodea",
    demo: "Ikusi demoa",
    prev: "Aurreko proiektua",
    next: "Hurrengo proiektua",
    problem: "Arazoa",
    personal: "Proiektu pertsonala",
    university: "Graduko proiektua, taldean egina",
    client: "Bezero batentzako proiektua",
    loading: "Kargatzen…",
    waking:
      "Zerbitzaria lokartu egiten da inork jokatzen ez duenean. Minutu bat behar izan dezake esnatzeko.",
  },
  repos: {
    open: "Ikusi biltegia",
    live: "Ikusi webgunea",
    empty: "Deskribapenik ez oraindik.",
    more: "Gehiago GitHuben",
    error: "Ezin izan da jarduera kargatu. Dena GitHub-en duzu.",
  },
  experience: {
    role: "Full Stack garatzailea · Praktikak",
    when: "2026ko maiatza–abuztua",
    text: "Musika-estudioentzako kudeaketa-softwarea egiten duen startup bat. Talde teknikoa nire tutorea eta biok ginen, beraz geruza guztietan lan egin nuen: frontend-a React-en, backend-a Supabase-n eta PostgreSQL datu-basea, non funtzionalitate berrietarako taulak eta kontsultak diseinatu nituen.",
    degree: {
      title: "Informatika Ingeniaritzako Gradua",
      when: "2027ko martxora arte",
      text: "Euskal Herriko Unibertsitatea. Software Ingeniaritzako aipamena.",
    },
    clients: "Bezeroentzako proiektuak",
    clientsWhen: "2026ko apirila–abuztua",
  },
  strings: {
    title: "Jo ezazu",
    text: "Pasatu hatza edo sagua sokei, edo aukeratu akorde bat. Soinua du.",
  },
  redesign: {
    title: "Kutxa bera, kanpotik berregina",
    text: "Contras nire lehen proiektuetako bat izan zen. 2026ko abenduan interfaze osoa berregin nuen, diru-zorro baten moduan: kontu bakoitza bere markaren logotipoarekin osatzen den txartel bat da. Barrutik ez da ezer aldatzen: datu berak, zifratze bera eta pasahitz nagusi bera.",
    before: "Lehen",
    now: "Orain",
  },
  cipher: {
    title: "Zifratu zerbait",
    text: "Idatzi nahi duzuna. Hemen zifratzen da, zure nabigatzailean, eta ez da orri honetatik ateratzen.",
    label: "Zure sekretua",
  },
  checks: {
    title: "Aldaketa bakoitza hemendik igarotzen da",
    steps: [
      "Logikaren probak",
      "Probak benetako nabigatzaile batean",
      "Kodearen segurtasun-analisia",
      "Iragazitako gakoen bilaketa",
      "Akats ezagunak dituzten dependentziak",
    ],
    turn: "Harea-erlojua irauli",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps eta sistemak", "AI eta Agente LLM"],
    hint: "Arrastatu arakatzeko · ← →",
  },
  contact: {
    line: "Junior lanpostu baterako prest 2027ko martxotik aurrera · Donostia edo urrutitik",
    spoken: ["Gaztelania, ama-hizkuntza", "Euskara C1", "Ingelesa C1"],
    write: "Idatzi niri",
    copy: "Kopiatu helbide elektronikoa",
    copied: "Helbide elektronikoa kopiatuta.",
    copyFailed: "Ezin izan da kopiatu. Hautatu helbidea kopiatzeko.",
  },
  ui: {
    skip: "Eduki nagusira joan",
    skipIntro: "Saltatu",
    navigation: "Nabigazio nagusia",
    openMenu: "Ireki menua",
    close: "Itxi",
    back: "Itzuli",
    newTab: "Ireki beste fitxa batean",
    siteCode: "Webgune honen kodea",
    search: "Bilatu",
    noResults: "Ez dago emaitzarik",
    language: "Hizkuntza",
    theme: "Aldatu gaia",
    motionPause: "Pausatu animazioak",
    motionResume: "Aktibatu animazioak",
  },
  lab: {
    title: "Jolastu harearekin",
    word: "Idatzi hondarrean",
    write: "Idatzi",
    wind: "Haizea",
    hint: "Arrastatu ildo bat irekitzeko, ukitu uhinak sortzeko",
  },
  cv: {
    unavailable: "Ezin izan da curriculuma erakutsi",
    fallback: "Erabili goiko botoia curriculuma fitxa berri batean irekitzeko.",
  },
  lost: { title: "Orrialde hau mapatik kanpo geratu da.", home: "Itzuli hasierara" },
  names: {
    nutricion: "Nutrizionistaren webgunea",
    disenadora: "Diseinatzaile grafikoaren portfolioa",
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
        text: "Hor apuntatzen ditut eguneroko gauza guztiak. Mugikorrean eta ordenagailuan instalatzen da, beste edozein aplikazio bezala.",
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
        text: "Atal kriptografikoak eta diru-zorroak beren testak dituzte Vitest-ekin, eta sarbidea muturretik muturrera probatzen da Playwright-ekin.",
      },
    },
    helen: {
      line: "Nire laguntzaile pertsonala: esan, eta egin egiten du",
      problem:
        "Hitzordua eskatzea, gastu bat apuntatzea, mezu bati erantzutea edo adimen artifizial bati lan bat agintzea lau aplikazio desberdin dira. Esaldi bakarrean esan nahi nuen, mugikorretik edo bozgorailu batetik, eta eginda geratzea.",
      how: {
        title: "Ezer ez da ateratzen nire baimenik gabe",
        text: "Hizkuntza-eredu batek esaldia ulertzen du eta tresnak aukeratzen ditu; zerbitzariak eskatutakoa egiaztatu eta exekutatu egiten du. Zerbait beste pertsona batengana badoa, sinatutako proposamen gisa geratzen da, testu zehatz horri baietz esan arte.",
      },
      detail: {
        title: "Ez du «eginda» esaten egin gabe badago",
        text: "Ereduek batzuetan egin ez duten zerbait egin dutela ziurtatzen dute. Erantzuna erakutsi aurretik, zerbitzariak begiratzen du ea inongo tresnak amaitu ez duen ekintza bat egintzat ematen duen. Hala bada, esaldia ez da ateratzen, eta ereduak benetan egin behar du.",
      },
      result: {
        title: "Martxan, eta kodea agerian",
        text: "Barruan nire gauzak daude, beraz ez dago demo irekirik; kodea, ordea, publikoa da. 400 proba automatiko baino gehiago ditu, eta 3Dko avatar bat, WebGLrekin egina, liburutegirik gabe.",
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
        "Jokoaren atzean bi gauza behar dira: futbolari bakoitzaren datuak dituen API bat eta, fitxaketak daudenean, datuak erraz eguneratzeko modu bat.",
      how: {
        title: "Administratzaileentzat bakarrik den panela",
        text: "Paneletik jokalariak gehitu, zuzendu eta ezabatzen dira, datu-basea ukitu gabe. Sartzeko administratzaile gisa hasi behar da saioa, eta pasahitzak bcryptekin gordetzen dira.",
      },
      detail: {
        title: "Jokalari bakoitza, bere talde eta ligarekin",
        text: "Jokalariak, taldeak eta ligak Mongoosekin lotutako MongoDB bildumak dira. APIak izen, talde, posizio, dortsal edo nazionalitatearen arabera bilatzen du, eta jokalari bakoitza bere talde eta ligarekin iristen da erantzun berean.",
      },
      result: {
        title: "Renderren zabalduta",
        text: "APIa Express 5ekin egina dago. Testek Noderen exekutatzaile natiboa erabiltzen dute, eta GitHub Actionsek aldaketa bakoitzean pasatzen ditu.",
      },
    },
    tabs: {
      line: "Taldearekin jo, abestu eta afinatu, baita konexiorik gabe ere",
      problem:
        "Gitarra, baxua eta ahotsa iragarkirik gabe eta sarearen mende egon gabe entseatu nahi nituen: abesti bat ireki, akordeei jarraitzen dien talde batekin jo eta afinatu, baita estaldurarik gabeko lokal batean ere.",
      how: {
        title: "Erritmoa galtzen ez duen taldea",
        text: "Nota bakoitza aldez aurretik programatzen da Web Audioren erlojuan. Nabigatzailea trabatzen bada, berandu iristen direnak saltatu egiten dira, guztiak batera jo beharrean, eta Bluetooth entzungailuen atzerapena konpentsatu egiten da.",
      },
      detail: {
        title: "Mikrofonotik entzuten zaitu",
        text: "Afinagailuak autokorrelazioz ateratzen du nota, eta kantu-gidak afinatuta zauden esaten dizu. Guitar Pro eta MusicXML fitxategiak ere irekitzen ditu, eta katalogoko abesti bakoitzaren akordeak egiaztatu egiten dira.",
      },
      result: {
        title: "Argitaratuta eta testekin",
        text: "Nabigatzailetik instalatzen da eta konexiorik gabe dabil; mahaigaineko bertsioa ere badu, Taurirekin egina. Ia ehun proba unitario eta nabigatzailean 400 baino gehiago ditu.",
      },
    },
    rides24ofiziala: {
      line: "Bidaia partekatuak Javan",
      problem:
        "Gidari batek bidaia argitaratzen du eta bidaiariek plaza erreserbatzen dute. Erronka logika interfazetik bereiztea zen, bata aldatu ahal izateko bestea ukitu gabe.",
      how: {
        title: "Fatxada bat, bi modu",
        text: "Swing interfazeak negozio-fatxada batekin bakarrik hitz egiten du. Horri esker, aplikazio berak lokalean funtzionatzen du, ObjectDBrekin, edo bezero-zerbitzari moduan, fatxada SOAP web zerbitzu gisa argitaratuta (JAX-WS).",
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
        text: "Erreserba bakoitza Firestoreko transakzio batean gordetzen da: eguna blokeatu, hitzordu baieztatuak berriro irakurri eta tartea egiaztatzen du. Bi lagunek aldi berean erreserbatzen badute, bakarra sartzen da. Hitzorduak bi noranzkoetan sinkronizatzen dira Google Calendarrekin, eta erreserbatzen duenak baieztapena jasotzen du emailez (Resend).",
      },
      result: {
        title: "Entregatuta",
        text: "Jabearentzako panela: hitzorduak, blokeoak, oporrak, ordutegi bereziak eta inbentarioa. Tarteen logikak eta erreserba-zerbitzuak testak dituzte. Bezeroari entregatuta; oraindik ez du martxan jarri.",
      },
    },
    nutricion: {
      line: "Berak editatzeko panela eta Stripe ordainketak",
      problem:
        "Nutrizionista batek bere webgunetik bezeroak erakarri, bere planak online saldu eta testuak, zerbitzuak eta testigantzak inori eskatu gabe aldatu nahi zituen.",
      how: {
        title: "Administrazio-panela",
        text: "Panel babestu batetik edukiak, zerbitzuak eta testigantzak editatzen ditu, eta formularioetatik iristen diren kontaktuak kudeatzen ditu. Next.js eta Firebaserekin egina dago, eta datuak Zodekin balioztatzen dira.",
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
        text: "Taldeak webetik bertatik idatzi eta argitaratzen ditu artikuluak, edizioak, ekitaldiak eta galeriak, zirriborro, berrikuspen eta argitaratuta egoerekin. Irakurleek ere bidal ditzakete kolaborazioak, eta berrikusteko zain geratzen dira.",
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
      line: "Bere lana da ikusten den lehena, diziplina bakoitzeko atal batekin",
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
      result: { title: "Entregatuta", text: "Portfolioa bezeroari entregatuta, bere lana aurkezteko." },
    },
  },
};

export default eu;
