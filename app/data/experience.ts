import type { Lang } from "../types";

/**
 * Work experience, as in the CV (eneko-ruiz-curriculum.vercel.app). Only what
 * happened: the internship and the client projects, with no client names and
 * no claims of use or revenue (the salon booking system was delivered but is
 * not live yet; Stripe runs in test mode).
 */

export interface ClientProject {
  key: string;
  /** The project's own name, as its site shows it (same in every language). */
  brand: string;
  stack: readonly string[];
  /** Case study (/work/<id>) the card opens, when the project has one. */
  caseStudy?: string;
}

export const INTERNSHIP = {
  company: "SST PRO DYNAMICS SLL",
  dates: "05/2026 – 08/2026",
  stack: ["React", "Supabase", "PostgreSQL"] as const,
};

export const CLIENTS_DATES = "04/2026 – 08/2026";

/** Stacks as in the CV. */
export const CLIENT_PROJECTS: readonly ClientProject[] = [
  { key: "salon", brand: "AGL Beauty Salon", stack: ["React", "TypeScript", "Firebase", "Resend"], caseStudy: "salon" },
  { key: "nutrition", brand: "Alba Rogado", stack: ["Next.js", "Firebase", "Stripe"], caseStudy: "nutricion" },
  { key: "athlete", brand: "Mugituzfit", stack: ["React", "Supabase"], caseStudy: "deportista" },
  { key: "events", brand: "RAK$ CLUB", stack: ["Next.js", "Three.js", "Sanity"], caseStudy: "eventos" },
  { key: "designer", brand: "Nayla Aguado", stack: ["React", "Framer Motion"], caseStudy: "disenadora" },
];

export interface ExperienceCopy {
  nav: string;
  label: string;
  title: string;
  internRole: string;
  internDesc: string;
  clientsTitle: string;
  clients: Record<string, { name: string; desc: string }>;
}

export const EXPERIENCE: Record<Lang, ExperienceCopy> = {
  es: {
    nav: "Experiencia",
    label: "Experiencia",
    title: "Dónde he {trabajado}",
    internRole: "Desarrollador Full Stack · Prácticas",
    internDesc:
      "Startup de software de gestión para estudios de música. El equipo técnico éramos mi tutor y yo, así que trabajé en todas las capas: frontend en React, backend en Supabase y base de datos PostgreSQL, donde diseñé tablas y consultas para nuevas funcionalidades.",
    clientsTitle: "Proyectos para clientes",
    clients: {
      salon: { name: "Salón de belleza", desc: "Sistema de reservas que evita solapamientos, sincroniza las citas con Google Calendar y envía confirmaciones por email." },
      nutrition: { name: "Nutricionista", desc: "Web con panel de administración e integración de pagos con Stripe." },
      athlete: { name: "Deportista y creadora de contenido", desc: "Web con un editor de contenidos propio para publicar sin depender de un desarrollador." },
      events: { name: "Marca de eventos", desc: "Revista digital con panel editorial en Sanity y una escena 3D." },
      designer: { name: "Diseñadora gráfica", desc: "Portfolio con una sección por disciplina (branding, packaging, editorial, fotografía e ilustración), scroll suave y tarjetas que reaccionan al cursor." },
    },
  },
  en: {
    nav: "Experience",
    label: "Experience",
    title: "Where I’ve worked.",
    internRole: "Full Stack Developer · Internship",
    internDesc:
      "A startup building management software for music studios. The tech team was my tutor and me, so I worked across every layer: React on the frontend, Supabase on the backend and a PostgreSQL database, where I designed tables and queries for new features.",
    clientsTitle: "Client projects",
    clients: {
      salon: { name: "Beauty salon", desc: "Booking system that prevents overlaps, syncs appointments with Google Calendar and sends email confirmations." },
      nutrition: { name: "Nutritionist", desc: "Website with an admin panel and Stripe payment integration." },
      athlete: { name: "Athlete and content creator", desc: "Website with its own content editor, so she can publish without a developer." },
      events: { name: "Events brand", desc: "Digital magazine with a Sanity editorial panel and a 3D scene." },
      designer: { name: "Graphic designer", desc: "Portfolio with one section per discipline (branding, packaging, editorial, photography and illustration), smooth scrolling and cards that react to the cursor." },
    },
  },
  eu: {
    nav: "Esperientzia",
    label: "Esperientzia",
    title: "Non lan egin dudan.",
    internRole: "Full Stack garatzailea · Praktikak",
    internDesc:
      "Musika-estudioentzako kudeaketa-softwarea egiten duen startup bat. Talde teknikoa nire tutorea eta biok ginen, beraz geruza guztietan lan egin nuen: frontend-a React-en, backend-a Supabase-n eta PostgreSQL datu-basea, non funtzionalitate berrietarako taulak eta kontsultak diseinatu nituen.",
    clientsTitle: "Bezeroentzako proiektuak",
    clients: {
      salon: { name: "Edertasun-aretoa", desc: "Gainjartzeak saihesten dituen erreserba-sistema, hitzorduak Google Calendar-ekin sinkronizatzen ditu eta berrespenak posta elektronikoz bidaltzen ditu." },
      nutrition: { name: "Nutrizionista", desc: "Administrazio-panela eta Stripe bidezko ordainketak dituen webgunea." },
      athlete: { name: "Kirolaria eta eduki-sortzailea", desc: "Eduki-editore propioa duen webgunea, garatzaile baten menpe egon gabe argitaratzeko." },
      events: { name: "Ekitaldi-marka", desc: "Aldizkari digitala, Sanity-ko argitalpen-panelarekin eta 3D eszena batekin." },
      designer: { name: "Diseinatzaile grafikoa", desc: "Diziplina bakoitzeko atal bat duen portfolioa (branding-a, packaging-a, editoriala, argazkigintza eta ilustrazioa), scroll leuna eta kurtsoreari erantzuten dioten txartelak." },
    },
  },
  fr: {
    nav: "Expérience",
    label: "Expérience",
    title: "Là où j’ai travaillé.",
    internRole: "Développeur Full Stack · Stage",
    internDesc:
      "Une startup qui développe un logiciel de gestion pour studios de musique. L’équipe technique, c’était mon tuteur et moi : j’ai donc travaillé sur toutes les couches, le frontend en React, le backend sur Supabase et la base PostgreSQL, où j’ai conçu des tables et des requêtes pour de nouvelles fonctionnalités.",
    clientsTitle: "Projets pour des clients",
    clients: {
      salon: { name: "Salon de beauté", desc: "Système de réservation sans chevauchements, synchronisé avec Google Calendar, avec confirmations par e-mail." },
      nutrition: { name: "Nutritionniste", desc: "Site avec panneau d’administration et intégration des paiements Stripe." },
      athlete: { name: "Sportive et créatrice de contenu", desc: "Site avec son propre éditeur de contenu, pour publier sans dépendre d’un développeur." },
      events: { name: "Marque d’événements", desc: "Magazine numérique avec panneau éditorial Sanity et une scène 3D." },
      designer: { name: "Graphiste", desc: "Portfolio avec une section par discipline (identité visuelle, packaging, édition, photographie et illustration), défilement fluide et cartes qui réagissent au curseur." },
    },
  },
  it: {
    nav: "Esperienza",
    label: "Esperienza",
    title: "Dove ho lavorato.",
    internRole: "Sviluppatore Full Stack · Tirocinio",
    internDesc:
      "Una startup che sviluppa software gestionale per studi musicali. Il team tecnico eravamo il mio tutor e io, quindi ho lavorato su tutti i livelli: frontend in React, backend su Supabase e database PostgreSQL, dove ho progettato tabelle e query per nuove funzionalità.",
    clientsTitle: "Progetti per clienti",
    clients: {
      salon: { name: "Salone di bellezza", desc: "Sistema di prenotazione senza sovrapposizioni, sincronizzato con Google Calendar e con conferme via email." },
      nutrition: { name: "Nutrizionista", desc: "Sito con pannello di amministrazione e integrazione dei pagamenti Stripe." },
      athlete: { name: "Atleta e creatrice di contenuti", desc: "Sito con un editor di contenuti proprio, per pubblicare senza dipendere da uno sviluppatore." },
      events: { name: "Brand di eventi", desc: "Rivista digitale con pannello editoriale in Sanity e una scena 3D." },
      designer: { name: "Graphic designer", desc: "Portfolio con una sezione per disciplina (branding, packaging, editoria, fotografia e illustrazione), scroll fluido e card che reagiscono al cursore." },
    },
  },
  de: {
    nav: "Erfahrung",
    label: "Erfahrung",
    title: "Wo ich gearbeitet habe.",
    internRole: "Full-Stack-Entwickler · Praktikum",
    internDesc:
      "Ein Startup, das Verwaltungssoftware für Musikstudios entwickelt. Das Tech-Team bestand aus meinem Betreuer und mir, also habe ich auf allen Ebenen gearbeitet: Frontend mit React, Backend mit Supabase und eine PostgreSQL-Datenbank, für die ich Tabellen und Abfragen für neue Funktionen entworfen habe.",
    clientsTitle: "Kundenprojekte",
    clients: {
      salon: { name: "Kosmetiksalon", desc: "Buchungssystem ohne Überschneidungen, mit Google-Calendar-Synchronisierung und Bestätigungen per E-Mail." },
      nutrition: { name: "Ernährungsberaterin", desc: "Website mit Admin-Bereich und Stripe-Zahlungsintegration." },
      athlete: { name: "Sportlerin und Content-Creatorin", desc: "Website mit eigenem Content-Editor, um ohne Entwickler zu veröffentlichen." },
      events: { name: "Event-Marke", desc: "Digitales Magazin mit Sanity-Redaktionsbereich und einer 3D-Szene." },
      designer: { name: "Grafikdesignerin", desc: "Portfolio mit einem Bereich pro Disziplin (Branding, Verpackung, Editorial, Fotografie und Illustration), weichem Scrollen und Karten, die auf den Cursor reagieren." },
    },
  },
  pt: {
    nav: "Experiência",
    label: "Experiência",
    title: "Onde trabalhei.",
    internRole: "Desenvolvedor Full Stack · Estágio",
    internDesc:
      "Uma startup de software de gestão para estúdios de música. A equipa técnica éramos o meu orientador e eu, por isso trabalhei em todas as camadas: frontend em React, backend em Supabase e base de dados PostgreSQL, onde desenhei tabelas e consultas para novas funcionalidades.",
    clientsTitle: "Projetos para clientes",
    clients: {
      salon: { name: "Salão de beleza", desc: "Sistema de reservas sem sobreposições, sincronizado com o Google Calendar e com confirmações por email." },
      nutrition: { name: "Nutricionista", desc: "Site com painel de administração e integração de pagamentos Stripe." },
      athlete: { name: "Atleta e criadora de conteúdo", desc: "Site com editor de conteúdos próprio, para publicar sem depender de um programador." },
      events: { name: "Marca de eventos", desc: "Revista digital com painel editorial em Sanity e uma cena 3D." },
      designer: { name: "Designer gráfica", desc: "Portfólio com uma secção por disciplina (branding, packaging, editorial, fotografia e ilustração), scroll suave e cartões que reagem ao cursor." },
    },
  },
  ca: {
    nav: "Experiència",
    label: "Experiència",
    title: "On he treballat.",
    internRole: "Desenvolupador Full Stack · Pràctiques",
    internDesc:
      "Una startup de programari de gestió per a estudis de música. L’equip tècnic érem el meu tutor i jo, així que vaig treballar en totes les capes: frontend en React, backend a Supabase i base de dades PostgreSQL, on vaig dissenyar taules i consultes per a noves funcionalitats.",
    clientsTitle: "Projectes per a clients",
    clients: {
      salon: { name: "Saló de bellesa", desc: "Sistema de reserves sense solapaments, sincronitzat amb Google Calendar i amb confirmacions per correu." },
      nutrition: { name: "Nutricionista", desc: "Web amb panell d’administració i integració de pagaments amb Stripe." },
      athlete: { name: "Esportista i creadora de contingut", desc: "Web amb un editor de continguts propi per publicar sense dependre d’un desenvolupador." },
      events: { name: "Marca d’esdeveniments", desc: "Revista digital amb panell editorial a Sanity i una escena 3D." },
      designer: { name: "Dissenyadora gràfica", desc: "Portfoli amb una secció per disciplina (branding, packaging, editorial, fotografia i il·lustració), scroll suau i targetes que reaccionen al cursor." },
    },
  },
  gl: {
    nav: "Experiencia",
    label: "Experiencia",
    title: "Onde traballei.",
    internRole: "Desenvolvedor Full Stack · Prácticas",
    internDesc:
      "Unha startup de software de xestión para estudos de música. O equipo técnico eramos o meu titor e mais eu, así que traballei en todas as capas: frontend en React, backend en Supabase e base de datos PostgreSQL, onde deseñei táboas e consultas para novas funcionalidades.",
    clientsTitle: "Proxectos para clientes",
    clients: {
      salon: { name: "Salón de beleza", desc: "Sistema de reservas sen solapamentos, sincronizado con Google Calendar e con confirmacións por correo." },
      nutrition: { name: "Nutricionista", desc: "Web con panel de administración e integración de pagamentos con Stripe." },
      athlete: { name: "Deportista e creadora de contido", desc: "Web cun editor de contidos propio para publicar sen depender dun desenvolvedor." },
      events: { name: "Marca de eventos", desc: "Revista dixital con panel editorial en Sanity e unha escena 3D." },
      designer: { name: "Deseñadora gráfica", desc: "Portfolio cunha sección por disciplina (branding, packaging, editorial, fotografía e ilustración), scroll suave e tarxetas que reaccionan ao cursor." },
    },
  },
  ja: {
    nav: "経験",
    label: "経験",
    title: "これまでの仕事。",
    internRole: "フルスタック開発者 · インターンシップ",
    internDesc:
      "音楽スタジオ向け管理ソフトウェアのスタートアップ。技術チームは指導担当者と私の二人だけだったので、全レイヤーを担当しました。フロントエンドは React、バックエンドは Supabase、データベースは PostgreSQL で、新機能のためのテーブルとクエリを設計しました。",
    clientsTitle: "クライアントプロジェクト",
    clients: {
      salon: { name: "美容サロン", desc: "予約の重複を防ぎ、Google カレンダーと同期し、確認メールを送る予約システム。" },
      nutrition: { name: "栄養士", desc: "管理画面と Stripe 決済連携を備えたウェブサイト。" },
      athlete: { name: "アスリート兼コンテンツクリエイター", desc: "開発者に頼らず公開できる独自のコンテンツエディター付きウェブサイト。" },
      events: { name: "イベントブランド", desc: "Sanity の編集パネルと 3D シーンを備えたデジタルマガジン。" },
      designer: { name: "グラフィックデザイナー", desc: "分野ごとのセクション（ブランディング、パッケージ、エディトリアル、写真、イラスト）、滑らかなスクロール、カーソルに反応するカードを備えたポートフォリオ。" },
    },
  },
  zh: {
    nav: "经历",
    label: "经历",
    title: "我的工作经历。",
    internRole: "全栈开发者 · 实习",
    internDesc:
      "一家为音乐工作室开发管理软件的初创公司。技术团队只有我的导师和我，所以我参与了每一层：前端用 React，后端用 Supabase，数据库用 PostgreSQL，并为新功能设计了数据表和查询。",
    clientsTitle: "客户项目",
    clients: {
      salon: { name: "美容院", desc: "避免时间冲突的预约系统，与 Google 日历同步并发送邮件确认。" },
      nutrition: { name: "营养师", desc: "带管理后台并集成 Stripe 支付的网站。" },
      athlete: { name: "运动员兼内容创作者", desc: "自带内容编辑器的网站，无需开发者即可发布内容。" },
      events: { name: "活动品牌", desc: "带 Sanity 编辑后台和 3D 场景的数字杂志。" },
      designer: { name: "平面设计师", desc: "按领域分区（品牌、包装、编辑设计、摄影和插画）的作品集，带平滑滚动和随光标变化的卡片。" },
    },
  },
  ar: {
    nav: "الخبرة",
    label: "الخبرة",
    title: "أين عملت.",
    internRole: "مطور ويب متكامل · تدريب",
    internDesc:
      "شركة ناشئة تطوّر برنامج إدارة لاستوديوهات الموسيقى. كان الفريق التقني مكوّنًا من مشرفي وأنا، لذا عملت على كل الطبقات: الواجهة الأمامية بـ React، والخلفية على Supabase، وقاعدة بيانات PostgreSQL حيث صمّمت جداول واستعلامات لميزات جديدة.",
    clientsTitle: "مشاريع للعملاء",
    clients: {
      salon: { name: "صالون تجميل", desc: "نظام حجوزات يمنع التداخل، ويزامن المواعيد مع Google Calendar ويرسل تأكيدات بالبريد الإلكتروني." },
      nutrition: { name: "أخصائية تغذية", desc: "موقع بلوحة إدارة وتكامل مدفوعات Stripe." },
      athlete: { name: "رياضية وصانعة محتوى", desc: "موقع بمحرر محتوى خاص للنشر دون الاعتماد على مطوّر." },
      events: { name: "علامة فعاليات", desc: "مجلة رقمية بلوحة تحرير في Sanity ومشهد ثلاثي الأبعاد." },
      designer: { name: "مصممة جرافيك", desc: "معرض أعمال بقسم لكل تخصص (الهوية البصرية والتغليف والتصميم التحريري والتصوير والرسم)، مع تمرير سلس وبطاقات تتفاعل مع المؤشر." },
    },
  },
  ru: {
    nav: "Опыт",
    label: "Опыт",
    title: "Где я работал.",
    internRole: "Full Stack разработчик · Стажировка",
    internDesc:
      "Стартап, который делает систему управления для музыкальных студий. Технической командой были мой куратор и я, поэтому я работал на всех уровнях: фронтенд на React, бэкенд на Supabase и база данных PostgreSQL, где я проектировал таблицы и запросы для новых функций.",
    clientsTitle: "Проекты для клиентов",
    clients: {
      salon: { name: "Салон красоты", desc: "Система бронирования без наложений, с синхронизацией с Google Calendar и подтверждениями по email." },
      nutrition: { name: "Нутрициолог", desc: "Сайт с панелью администратора и интеграцией платежей Stripe." },
      athlete: { name: "Спортсменка и автор контента", desc: "Сайт с собственным редактором контента, чтобы публиковать без разработчика." },
      events: { name: "Бренд мероприятий", desc: "Цифровой журнал с редакционной панелью в Sanity и 3D-сценой." },
      designer: { name: "Графический дизайнер", desc: "Портфолио с разделом на каждое направление (брендинг, упаковка, редакционный дизайн, фотография и иллюстрация), плавной прокруткой и карточками, которые реагируют на курсор." },
    },
  },
  ko: {
    nav: "경력",
    label: "경력",
    title: "일해 온 곳.",
    internRole: "풀스택 개발자 · 인턴십",
    internDesc:
      "음악 스튜디오용 관리 소프트웨어를 만드는 스타트업. 기술 팀은 지도 담당자와 저 둘뿐이어서 모든 계층을 맡았습니다. 프런트엔드는 React, 백엔드는 Supabase, 데이터베이스는 PostgreSQL이며 새 기능을 위한 테이블과 쿼리를 설계했습니다.",
    clientsTitle: "클라이언트 프로젝트",
    clients: {
      salon: { name: "뷰티 살롱", desc: "예약 중복을 막고 Google 캘린더와 동기화하며 이메일 확인을 보내는 예약 시스템." },
      nutrition: { name: "영양사", desc: "관리자 패널과 Stripe 결제 연동을 갖춘 웹사이트." },
      athlete: { name: "운동선수 겸 콘텐츠 크리에이터", desc: "개발자 없이도 게시할 수 있는 자체 콘텐츠 편집기가 있는 웹사이트." },
      events: { name: "이벤트 브랜드", desc: "Sanity 편집 패널과 3D 장면을 갖춘 디지털 매거진." },
      designer: { name: "그래픽 디자이너", desc: "분야별 섹션(브랜딩, 패키지, 편집, 사진, 일러스트레이션), 부드러운 스크롤, 커서에 반응하는 카드를 갖춘 포트폴리오." },
    },
  },
  hi: {
    nav: "अनुभव",
    label: "अनुभव",
    title: "मैंने कहाँ काम किया है।",
    internRole: "फुल स्टैक डेवलपर · इंटर्नशिप",
    internDesc:
      "संगीत स्टूडियो के लिए मैनेजमेंट सॉफ़्टवेयर बनाने वाला एक स्टार्टअप। टेक टीम में मेरे मेंटर और मैं ही थे, इसलिए मैंने हर लेयर पर काम किया: फ्रंटएंड React में, बैकएंड Supabase पर और PostgreSQL डेटाबेस, जिसमें मैंने नई सुविधाओं के लिए टेबल और क्वेरी डिज़ाइन कीं।",
    clientsTitle: "क्लाइंट प्रोजेक्ट",
    clients: {
      salon: { name: "ब्यूटी सैलून", desc: "बुकिंग सिस्टम जो ओवरलैप रोकता है, Google Calendar से सिंक करता है और ईमेल से पुष्टि भेजता है।" },
      nutrition: { name: "न्यूट्रिशनिस्ट", desc: "एडमिन पैनल और Stripe भुगतान इंटीग्रेशन वाली वेबसाइट।" },
      athlete: { name: "एथलीट और कंटेंट क्रिएटर", desc: "अपने कंटेंट एडिटर वाली वेबसाइट, ताकि डेवलपर के बिना प्रकाशित किया जा सके।" },
      events: { name: "इवेंट ब्रांड", desc: "Sanity एडिटोरियल पैनल और 3D दृश्य वाली डिजिटल पत्रिका।" },
      designer: { name: "ग्राफ़िक डिज़ाइनर", desc: "हर विधा के लिए एक सेक्शन (ब्रांडिंग, पैकेजिंग, एडिटोरियल, फ़ोटोग्राफ़ी और इलस्ट्रेशन), स्मूद स्क्रॉल और कर्सर पर प्रतिक्रिया देने वाले कार्ड वाला पोर्टफ़ोलियो।" },
    },
  },
  tr: {
    nav: "Deneyim",
    label: "Deneyim",
    title: "Nerelerde çalıştım.",
    internRole: "Full Stack Geliştirici · Staj",
    internDesc:
      "Müzik stüdyoları için yönetim yazılımı geliştiren bir girişim. Teknik ekip danışmanım ve benden oluşuyordu, bu yüzden her katmanda çalıştım: React ile frontend, Supabase ile backend ve yeni özellikler için tablo ve sorgular tasarladığım PostgreSQL veritabanı.",
    clientsTitle: "Müşteri projeleri",
    clients: {
      salon: { name: "Güzellik salonu", desc: "Çakışmaları önleyen, randevuları Google Calendar ile eşitleyen ve e-postayla onay gönderen rezervasyon sistemi." },
      nutrition: { name: "Diyetisyen", desc: "Yönetim paneli ve Stripe ödeme entegrasyonu olan web sitesi." },
      athlete: { name: "Sporcu ve içerik üreticisi", desc: "Bir geliştiriciye bağlı kalmadan yayın yapabilmesi için kendi içerik editörü olan web sitesi." },
      events: { name: "Etkinlik markası", desc: "Sanity editör paneli ve 3D sahnesi olan dijital dergi." },
      designer: { name: "Grafik tasarımcı", desc: "Her disiplin için bir bölümü (marka kimliği, ambalaj, editoryal, fotoğraf ve illüstrasyon), yumuşak kaydırması ve imlece tepki veren kartları olan bir portfolyo." },
    },
  },
  nl: {
    nav: "Ervaring",
    label: "Ervaring",
    title: "Waar ik heb gewerkt.",
    internRole: "Full Stack Ontwikkelaar · Stage",
    internDesc:
      "Een startup die beheersoftware voor muziekstudio’s bouwt. Het techteam bestond uit mijn begeleider en mij, dus werkte ik aan elke laag: frontend in React, backend op Supabase en een PostgreSQL-database, waarvoor ik tabellen en queries voor nieuwe functies ontwierp.",
    clientsTitle: "Klantprojecten",
    clients: {
      salon: { name: "Schoonheidssalon", desc: "Boekingssysteem zonder overlappingen, gesynchroniseerd met Google Calendar en met bevestigingen per e-mail." },
      nutrition: { name: "Voedingsdeskundige", desc: "Website met beheerpaneel en Stripe-betalingsintegratie." },
      athlete: { name: "Sporter en contentmaker", desc: "Website met een eigen content-editor om te publiceren zonder ontwikkelaar." },
      events: { name: "Evenementenmerk", desc: "Digitaal magazine met een Sanity-redactiepaneel en een 3D-scène." },
      designer: { name: "Grafisch ontwerper", desc: "Portfolio met één sectie per discipline (branding, verpakking, editorial, fotografie en illustratie), vloeiend scrollen en kaarten die op de cursor reageren." },
    },
  },
  sv: {
    nav: "Erfarenhet",
    label: "Erfarenhet",
    title: "Där jag har jobbat.",
    internRole: "Fullstack-utvecklare · Praktik",
    internDesc:
      "En startup som bygger administrationsprogram för musikstudior. Tekniska teamet var min handledare och jag, så jag jobbade i alla lager: frontend i React, backend på Supabase och en PostgreSQL-databas där jag designade tabeller och frågor för nya funktioner.",
    clientsTitle: "Kundprojekt",
    clients: {
      salon: { name: "Skönhetssalong", desc: "Bokningssystem utan överlappningar, synkat med Google Calendar och med bekräftelser via e-post." },
      nutrition: { name: "Nutritionist", desc: "Webbplats med adminpanel och Stripe-betalningar." },
      athlete: { name: "Idrottare och innehållsskapare", desc: "Webbplats med egen innehållsredigerare för att publicera utan utvecklare." },
      events: { name: "Eventvarumärke", desc: "Digitalt magasin med redaktionspanel i Sanity och en 3D-scen." },
      designer: { name: "Grafisk designer", desc: "Portfolio med en sektion per disciplin (varumärken, förpackningar, redaktionellt, foto och illustration), mjuk scrollning och kort som reagerar på markören." },
    },
  },
  pl: {
    nav: "Doświadczenie",
    label: "Doświadczenie",
    title: "Gdzie pracowałem.",
    internRole: "Full Stack Developer · Staż",
    internDesc:
      "Startup tworzący oprogramowanie do zarządzania studiami muzycznymi. Zespół techniczny to był mój opiekun i ja, więc pracowałem na każdej warstwie: frontend w React, backend w Supabase i baza PostgreSQL, w której projektowałem tabele i zapytania do nowych funkcji.",
    clientsTitle: "Projekty dla klientów",
    clients: {
      salon: { name: "Salon kosmetyczny", desc: "System rezerwacji bez nakładania się terminów, zsynchronizowany z Google Calendar, z potwierdzeniami e-mail." },
      nutrition: { name: "Dietetyczka", desc: "Strona z panelem administracyjnym i integracją płatności Stripe." },
      athlete: { name: "Sportsmenka i twórczyni treści", desc: "Strona z własnym edytorem treści, by publikować bez programisty." },
      events: { name: "Marka eventowa", desc: "Cyfrowy magazyn z panelem redakcyjnym w Sanity i sceną 3D." },
      designer: { name: "Graficzka", desc: "Portfolio z sekcją dla każdej dziedziny (branding, opakowania, edytorstwo, fotografia i ilustracja), płynnym przewijaniem i kartami reagującymi na kursor." },
    },
  },
  vi: {
    nav: "Kinh nghiệm",
    label: "Kinh nghiệm",
    title: "Nơi tôi đã làm việc.",
    internRole: "Lập trình viên Full Stack · Thực tập",
    internDesc:
      "Một startup làm phần mềm quản lý cho phòng thu âm nhạc. Đội kỹ thuật chỉ có người hướng dẫn và tôi, nên tôi làm ở mọi tầng: frontend bằng React, backend trên Supabase và cơ sở dữ liệu PostgreSQL, nơi tôi thiết kế bảng và truy vấn cho tính năng mới.",
    clientsTitle: "Dự án cho khách hàng",
    clients: {
      salon: { name: "Tiệm làm đẹp", desc: "Hệ thống đặt lịch tránh trùng giờ, đồng bộ với Google Calendar và gửi xác nhận qua email." },
      nutrition: { name: "Chuyên gia dinh dưỡng", desc: "Website có trang quản trị và tích hợp thanh toán Stripe." },
      athlete: { name: "Vận động viên và nhà sáng tạo nội dung", desc: "Website có trình soạn nội dung riêng để đăng bài mà không cần lập trình viên." },
      events: { name: "Thương hiệu sự kiện", desc: "Tạp chí số với trang biên tập trên Sanity và một cảnh 3D." },
      designer: { name: "Nhà thiết kế đồ họa", desc: "Portfolio chia mỗi lĩnh vực một phần (thương hiệu, bao bì, dàn trang, nhiếp ảnh và minh họa), cuộn mượt và thẻ phản hồi theo con trỏ." },
    },
  },
};

/** Label of the button that opens a client project's case study. */
export const OPEN_PROJECT: Record<Lang, string> = {
  es: "Explorar proyecto",
  en: "Explore project",
  eu: "Proiektua arakatu",
  fr: "Explorer le projet",
  it: "Esplora il progetto",
  de: "Projekt erkunden",
  pt: "Explorar projeto",
  ca: "Explorar el projecte",
  gl: "Explorar o proxecto",
  ja: "プロジェクトを見る",
  zh: "探索项目",
  ar: "استكشف المشروع",
  ru: "Изучить проект",
  ko: "프로젝트 살펴보기",
  hi: "प्रोजेक्ट देखें",
  tr: "Projeyi keşfet",
  nl: "Project verkennen",
  sv: "Utforska projektet",
  pl: "Poznaj projekt",
  vi: "Khám phá dự án",
};
