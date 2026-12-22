import type { Dictionary } from "./types";

const tr: Dictionary = {
  role: "Full Stack ve DevSecOps Geliştirici",
  welcome: ["Hoş geldiniz", "ben"],
  nav: {
    hero: "Anasayfa",
    work: "Projeler",
    experience: "Deneyim",
    about: "Hakkımda",
    skills: "Yetenekler",
    contact: "İletişim",
  },
  titles: {
    work: "{projelerim}",
    github: "Son etkinlik",
    experience: "{Deneyim}",
    about: "{Kodun} ötesinde",
    skills: "Hâkim olduğum {teknolojiler}",
    contact: "Konuşalım",
  },
  cta: {
    work: "Projeleri gör",
    contact: "İletişim",
    cv: "Özgeçmişi görüntüle",
  },
  projects: {
    explore: "Projeyi keşfet",
    details: "Ayrıntılar",
    code: "Kaynak kodunu görüntüle",
    demo: "Demoyu gör",
    prev: "Önceki proje",
    next: "Sonraki proje",
    all: "Tüm Projeler",
    problem: "Sorun",
    madeWith: "Kullanılanlar",
    personal: "Kişisel proje",
    university: "Üniversite projesi",
    client: "Müşteri projesi",
    loading: "Yükleniyor…",
    waking: "Kimse oynamayınca sunucu uykuya geçer. Uyanması bir dakika sürebilir.",
  },
  repos: {
    open: "Depoyu gör",
    live: "Siteyi gör",
    empty: "Henüz açıklama yok.",
    updated: "Güncellendi",
    more: "GitHub'da daha fazla",
    error: "Etkinlik yüklenemedi. Tamamı GitHub’da.",
  },
  experience: {
    role: "Full Stack Geliştirici · Staj",
    text: "Müzik stüdyoları için yönetim yazılımı geliştiren bir girişim. Teknik ekip danışmanım ve benden oluşuyordu, bu yüzden her katmanda çalıştım: React ile frontend, Supabase ile backend ve yeni özellikler için tablo ve sorgular tasarladığım PostgreSQL veritabanı.",
    clients: "Müşteri projeleri",
  },
  about: {
    text: "UPV/EHU’daki Bilgisayar Mühendisliği eğitimimi Mart 2027’de bitiriyorum. Bu arada bir startup’ta çalıştım, beş müşteri için web sitesi yaptım ve günümü planladığım uygulamayı geliştirdim.",
    ci: "Recordatorios’taki her değişiklik buradan geçer",
    steps: [
      "Mantık testleri",
      "Gerçek tarayıcıda testler",
      "Kodun güvenlik analizi",
      "Sızan anahtar taraması",
      "Bilinen açıkları olan bağımlılıklar",
    ],
    spoken: ["Baskça C1", "İspanyolca ana dil", "İngilizce C1"],
    certificates: "Sertifikalar istek üzerine",
    sand: "Kapaktaki kum ve harfler, 3B motoru kullanmadan sıfırdan yazdığım bir 3B sahne.",
    play: "Kumla oyna",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps ve sistemler", "Veri ve Araçlar", "Yapay Zeka ve LLM Ajanları"],
    hint: "Keşfetmek için sürükleyin · tekerlek veya ok tuşları ← →",
  },
  contact: {
    line: "Mart 2027'den itibaren junior pozisyona hazır · Donostia veya uzaktan",
    write: "Bana e-posta gönderin",
    connect: "Bağlantı kur",
    profile: "Profili görüntüle",
    copy: "E-posta adresini kopyala",
    copied: "E-posta adresi kopyalandı.",
    copyFailed: "Kopyalanamadı. Kopyalamak için adresi seçin.",
  },
  ui: {
    skip: "Ana içeriğe geç",
    navigation: "Ana gezinme",
    openMenu: "Menüyü aç",
    close: "Kapat",
    back: "Geri",
    newTab: "Yeni sekmede aç",
    siteCode: "Bu sitenin kodu",
    search: "Ara",
    searchPlaceholder: "Bölümlerde ara...",
    searchKeys: "Gezinmek için ↑ ↓ ve Enter kullanın",
    searchTouch: "Bir seçenek seçin",
    options: "seçenek",
    noResults: "Sonuç bulunamadı",
    retry: "Başka bir arama deneyin veya kapatmak için Esc tuşuna basın.",
    goTo: "GEZİN",
    language: "Dil",
    searchLanguage: "Dil ara",
    noLanguages: "Dil bulunamadı",
    theme: "Temayı değiştir",
    motionPause: "Animasyonları duraklat",
    motionResume: "Animasyonları etkinleştir",
    tiltEnable: "Eğim kontrolünü etkinleştir",
    tiltEnabled: "Eğim kontrolü etkin",
    tiltTouch: "Dokunmatik hareketleri kullanın",
  },
  cv: {
    unavailable: "Özgeçmiş görüntülenemedi",
    fallback: "Özgeçmişi yeni sekmede açmak için yukarıdaki düğmeyi kullanın.",
  },
  lost: {
    title: "Bu sayfa haritanın dışına çıkmış.",
    text: "Keşfetmeye devam etmek için portfolyoya dönelim.",
    home: "Ana sayfaya dön",
  },
  cases: {
    recordatorios: {
      line: "Günümü planladığım uygulama, internet olsa da olmasa da",
      problem: "Alışveriş, spor salonu, temizlik ve yılın hedefleri için tek bir yer istedim: hemen açılsın, çekmeyen yerde de çalışsın.",
      how: {
        title: "Önce telefonda, sonra bulutta",
        text: "Her değişiklik anında cihaza kaydedilir ve sırada bekler. Bağlantı gelince uygulama yalnızca değişeni gönderir ve diğer cihazlara gerçek zamanlı haber verir.",
      },
      detail: {
        title: "Söylersin, not eder",
        text: "“Salı beşte dişçi” gibi cümleleri anlar ve bir MCP sunucusu vardır; böylece bir yapay zekâ asistanı görevlerine bakıp onları düzenleyebilir. Listeler bir bağlantıyla paylaşılır.",
      },
      result: {
        title: "Kendim kullanıyorum",
        text: "Diğer uygulamalar gibi yüklenir. Her değişiklik testlerden, tarayıcı testlerinden ve CodeQL ile Gitleaks güvenlik taramasından geçer.",
      },
    },
    passwordmanager: {
      line: "Her şeyi tarayıcında şifreleyen bir parola yöneticisi",
      problem:
        "Parolalarını başkasına emanet etmek büyük iş. Burada kaydedilmeden önce tarayıcında şifrelenirler ve buluta ulaşanı yalnızca sen okuyabilirsin.",
      how: {
        title: "Ana parola hiçbir yerde saklanmaz",
        text: "Anahtar ondan, PBKDF2 ve 600.000 yinelemeyle üretilir; böylece deneyerek bulmak çok pahalıya gelir. Her kayıt AES-256-GCM ve kendi başlatma vektörüyle şifrelenir.",
      },
      detail: {
        title: "Parmak iziyle ya da yüzle açılır",
        text: "WebAuthn PRF sayesinde cihazın geçiş anahtarı, ana parola yazılmadan kasayı açar. İki adımlı doğrulama kodlarını da üretir.",
      },
      result: {
        title: "En önemli yerde test edildi",
        text: "Kriptografi kısmının Vitest ile kendi testleri var; ana akışlar da Playwright ile baştan sona test ediliyor.",
      },
    },
    regla: {
      line: "Adet döngüsü takibi, baştan gizli",
      problem:
        "Döngü verileri bir telefonun sakladığı en özel şeylerden. Burada senin telefonunda kalır: hesap gerekmez, çevrimdışı da çalışır.",
      how: {
        title: "Düzensiz döngüyü de tahmin eder",
        text: "Son döngüler daha çok, alışılmadık olanlar daha az ağırlık taşır. Böylece tahmin, düzensiz döngülerde veya polikistik over sendromunda (PKOS) da işe yarar.",
      },
      detail: {
        title: "Sunucu hiçbir şey okumadan eşitler",
        text: "Birden çok cihazda kullanmak için kayıtlar cihazdan çıkmadan uçtan uca şifrelenir: API’de yalnızca şifreli metin bulunur. Arayüz React ile yazıldı; iOS ve Android projeleri Capacitor ile hazır.",
      },
      result: {
        title: "Muayene için bir rapor",
        text: "Döngüleri doktora götürebileceğin bir PDF’te özetler.",
      },
    },
    "who-are-ya-backend": {
      line: "Futbolcu tahmin oyununun backend’i",
      problem:
        "Her gün bir futbolcunun tahmin edildiği bir oyunun backend’i: frontend’in çağırdığı API ve oyuncuları, takımları ve ligleri güncel tutmak için bir panel.",
      how: {
        title: "Korumalı bir yönetim paneli",
        text: "Transferleri ve emeklilikleri düzeltmek ve yöneticileri yönetmek için sunucu tarafında render edilen bir EJS paneli. Erişim oturuma dayalıdır (express-session) ve parolalar bcrypt ile saklanır. Bir seed betiği oyuncu verisini JSON’dan yükler.",
      },
      detail: {
        title: "Veri modeli ve filtreler",
        text: "Oyuncular, takımlar ve ligler, Mongoose ile modellenmiş ilişkili MongoDB koleksiyonlarıdır. API; ada, takıma, mevkiye, forma numarasına veya uyruğa göre filtreler ve her oyuncuyu populate ile çözülmüş takımı ve ligiyle döndürür.",
      },
      result: {
        title: "Render’da yayında",
        text: "Render’da yayınlanan Express 5 API’si; Node’un yerleşik test çalıştırıcısında testler ve her push’ta GitHub Actions CI.",
      },
    },
    tabs: {
      line: "Grupla çal, şarkı söyle ve akort et, çevrimdışı da",
      problem:
        "Gitar, bas ve vokal için reklamsız ve ağa bağımlı olmayan bir prova aracı istiyordum: bir şarkıyı açmak, akorları takip eden bir grupla çalmak, bir entonasyon rehberiyle söylemek ve enstrümanı akort etmek; hepsi tarayıcıda, çekmeyen bir prova odasında bile.",
      how: {
        title: "Tempodan kaymayan bir grup",
        text: "Play Along modu her vuruşu Web Audio saatinde önceden planlar. Tarayıcı zamanlayıcıları yavaşlatırsa geç kalan vuruşları hepsini birden çalmak yerine atlar; iOS sesi keserse duraklar; Bluetooth kulaklıkların gecikmesini de telafi eder. Tempo antrenörü döngünün her turunda hızı %5 artırır.",
      },
      detail: {
        title: "Akort aleti, şarkı rehberi ve doğrulanmış akorlar",
        text: "Akort aleti mikrofonun frekansını otokorelasyonla bulur, şarkı rehberi McLeod yöntemini (Pitchy) kullanır. AlphaTab, Guitar Pro ve MusicXML dosyalarını çalar. Katalogdaki her şarkı tonunu tahmin eden bir armoni kontrolünden geçer; akor sayfaları ChordPro biçiminde içe ve dışa aktarılır.",
      },
      result: {
        title: "Yayında ve test edilmiş",
        text: "Bir Service Worker sayesinde çevrimdışı çalışan, Vercel'de yayınlanmış bir PWA ve Tauri ile hazırlanmış bir masaüstü uygulaması. 60'tan fazla birim testi ve 400'den fazla Playwright testi var; erişilebilirlik denetimleri axe-core ile yapılıyor.",
      },
    },
    rides24ofiziala: {
      line: "Java ile yolculuk paylaşımı",
      problem: "Sürücülerin yolculuk yayınladığı, yolcuların koltuk ayırttığı bir masaüstü uygulaması; iş mantığı arayüzden ayrı tutulur.",
      how: {
        title: "Tek cephe, iki mod",
        text: "Swing arayüzü yalnızca iş cephesiyle (BLFacade) konuşur. Aynı uygulama yerelde ObjectDB ile ya da istemci–sunucu olarak çalışır; cephe JAX-WS ile SOAP web servisi olarak yayınlanır.",
      },
      detail: {
        title: "Geri almalı işlemler",
        text: "Rezervasyonlara ve bakiyelere dokunan işlemler bir JPA işlemi içinde çalışır: yarıda bir şey başarısız olursa her şey geri alınır ve hiçbir şey yarım yazılı kalmaz.",
      },
      result: {
        title: "Test edildi",
        text: "JUnit ile birim ve entegrasyon testleri, Mockito ile mock tabanlı testler, JaCoCo kapsamı ve SonarCloud analizi. Arayüz İspanyolca, Baskça ve İngilizce.",
      },
    },
    salon: {
      line: "Bir güzellik salonu için online randevu",
      problem:
        "Salon sahibi ajandasını elle ve telefonla tutuyordu. Müşterilerin çift rezervasyon olmadan kendi başlarına randevu alabilmesini ve her şeyi Google Takvim’inde görmeye devam etmeyi istiyordu.",
      how: {
        title: "Bekleme süresi olan hizmetler",
        text: "Bir saç boyamanın aktif bir aşaması, ürün etki ederken bir bekleme süresi ve ikinci bir aktif aşaması vardır. Her hizmeti bu üç aşamayla modelledim: bekleme süresi başka bir müşteri için boş kalır ve iki aktif aşama asla çakışmaz.",
      },
      detail: {
        title: "Aynı anda gelseler bile çift rezervasyon yok",
        text: "Her rezervasyon, günü kilitleyen, onaylanmış randevuları yeniden okuyan ve saati kontrol eden bir Firestore işleminde çalışır. İki kişi aynı anda rezervasyon yaparsa yalnızca biri girer. Randevular Google Takvim ile iki yönlü senkronize olur ve müşteri e-postayla onay alır (Resend).",
      },
      result: {
        title: "Teslim edildi",
        text: "Salon sahibi için bir yönetim paneli: randevular, kapalı saatler, tatiller, özel çalışma saatleri ve stok. Saat mantığı ve rezervasyon servisi testlerle kapsanmıştır. Müşteriye teslim edildi; henüz kullanıma almadı.",
      },
    },
    nutricion: {
      line: "Yönetim paneli ve Stripe ödemeleriyle bir diyetisyenin web sitesi",
      problem:
        "Bir diyetisyen, sitesinin ona danışan getirmesini, planlarını online satmasını ve kimseye sormadan metinleri, hizmetleri ve yorumları değiştirebilmesini istiyordu.",
      how: {
        title: "Yönetim paneli",
        text: "İçerikleri, hizmetleri ve yorumları düzenlemek ve formlardan gelen talepleri yönetmek için korumalı bir panel. Sunucu rotalarıyla Next.js, Firebase ve Zod doğrulaması.",
      },
      detail: {
        title: "Stripe ile ödemeler",
        text: "Ödeme oturumları sunucuda Stripe ile oluşturulur. Bir webhook her olayın imzasını doğrular ve Firestore’da ödenen siparişi veya abonelik durumunu günceller. Stripe hâlâ test modunda.",
      },
      result: {
        title: "Ödeme almaya hazır",
        text: "Ödeme akışı test modunda baştan sona çalışıyor. Gerçek ödeme almak için yalnızca Stripe’ın canlı anahtarları gerekiyor.",
      },
    },
    deportista: {
      line: "Online antrenman: sporcunun kendisinin düzenlediği bir site",
      problem:
        "Programları, fotoğrafları ve metinleri sık sık değiştiriyor. Amaç, bir geliştiriciye bağlı kalmadan bunu sitenin üzerinde kendi başına yapabilmesiydi.",
      how: {
        title: "Sayfanın üzerinde düzenleme",
        text: "Yönetici olarak giriş yapınca site düzenleme moduna geçer: her metin ve görsel yerinde düzenlenir ve alan odağı kaybettiğinde, görüntülenen dilde Supabase’e kaydedilir. Blokları gizleyip gösterebilir, listeleri sürükleyerek yeniden sıralayabilir.",
      },
      detail: {
        title: "CMS olarak Supabase",
        text: "Metinler, her dil için bir sütunu olan bir Supabase tablosunda durur ve anahtara göre upsert ile kaydedilir. Görseller Supabase Storage’a gider. Yorumları, talepleri ve kurslarına erişimi de yönetir.",
      },
      result: {
        title: "Yardımsız yayınlıyor",
        text: "Her içerik değişikliği sitenin kendisinde yapılır; kod yok, yeniden dağıtım yok.",
      },
    },
    eventos: {
      line: "Bir etkinlik markasının 3D sahneli dijital dergisi",
      problem:
        "Bir etkinlik markası kendi dijital dergisini istiyordu: her seferinde dağıtım istemeden makale, sayı ve galeri yayınlamak ve akılda kalan bir ana sayfa.",
      how: {
        title: "Sanity’de yayın paneli",
        text: "Makaleler, sayılar, etkinlikler ve galeriler; taslak, incelemede ve yayında durumları olan Sanity şemalarıdır. Studio siteye gömülüdür. Okurlar katkı gönderebilir; bunlar incelenmek üzere Sanity’ye düşer.",
      },
      detail: {
        title: "Kaydırmayla yönlendirilen bir 3D sahne",
        text: "Ana sayfa bir React Three Fiber sahnesidir: uçak kaydırmayla hareket eder ve hareket akıcı kalsın diye her karede sönümlenir.",
      },
      result: {
        title: "Ekip kendi yayınlıyor",
        text: "İçerik Sanity’den yayınlanır; kod yok, yeniden dağıtım yok.",
      },
    },
    disenadora: {
      line: "Bir grafik tasarımcının görsel portfolyosu",
      problem:
        "Bir grafik tasarımcının, işinin ön planda olduğu bir portfolyoya ihtiyacı vardı: marka kimliği, ambalaj, editoryal, fotoğraf, ürün ve illüstrasyon.",
      how: {
        title: "Her disipline bir bölüm",
        text: "Her birinin CSS Modules ile kendi stilleri var; temelde React, Vite ve TypeScript.",
      },
      detail: {
        title: "İşe hizmet eden hareket",
        text: "Lenis ile yumuşak kaydırma, bölüm başına paralaks ve Framer Motion yaylarıyla imlece doğru eğilen kartlar. Hareket görsellerle yarışmak yerine onları destekler.",
      },
      result: {
        title: "Teslim edildi",
        text: "İşini sunması için müşteriye teslim edilen portfolyo.",
      },
    },
  },
};

export default tr;
