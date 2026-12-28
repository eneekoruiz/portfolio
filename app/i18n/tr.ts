import type { Dictionary } from "./types";

const tr: Dictionary = {
  role: "Full Stack ve DevSecOps Geliştirici",
  bio: "UPV/EHU’daki Bilgisayar Mühendisliği eğitimimi Mart 2027’de bitiriyorum. Bu arada bir startup’ta çalıştım, beş müşteri için web sitesi yaptım ve günümü planladığım uygulamayı geliştirdim.",
  welcome: ["Hoş geldiniz", "ben"],
  nav: {
    hero: "Anasayfa",
    work: "Projeler",
    experience: "Deneyim",
    skills: "Yetenekler",
    contact: "İletişim",
  },
  titles: {
    work: "{projelerim}",
    github: "Son etkinlik",
    experience: "{Deneyim}",
    skills: "Hâkim olduğum {teknolojiler}",
    contact: "Konuşalım",
  },
  cta: { work: "Projeleri gör", contact: "İletişim", cv: "Özgeçmişi görüntüle" },
  projects: {
    explore: "Projeyi keşfet",
    details: "Ayrıntılar",
    code: "Kaynak kodunu görüntüle",
    demo: "Demoyu gör",
    prev: "Önceki proje",
    next: "Sonraki proje",
    problem: "Sorun",
    personal: "Kişisel proje",
    university: "Üniversite projesi, ekip çalışması",
    client: "Müşteri projesi",
    loading: "Yükleniyor…",
    waking: "Kimse oynamayınca sunucu uykuya geçer. Uyanması bir dakika sürebilir.",
  },
  repos: {
    open: "Depoyu gör",
    live: "Siteyi gör",
    empty: "Henüz açıklama yok.",
    more: "GitHub'da daha fazla",
    error: "Etkinlik yüklenemedi. Tamamı GitHub’da.",
  },
  experience: {
    role: "Full Stack Geliştirici · Staj",
    when: "Mayıs–Ağustos 2026",
    text: "Müzik stüdyoları için yönetim yazılımı geliştiren bir girişim. Teknik ekip danışmanım ve benden oluşuyordu, bu yüzden her katmanda çalıştım: React ile frontend, Supabase ile backend ve yeni özellikler için tablo ve sorgular tasarladığım PostgreSQL veritabanı.",
    degree: {
      title: "Bilgisayar Mühendisliği lisansı",
      when: "Mart 2027’ye kadar",
      text: "Bask Ülkesi Üniversitesi. Yazılım Mühendisliği alanında uzmanlaşma.",
    },
    clients: "Müşteri projeleri",
    clientsWhen: "Nisan–Ağustos 2026",
  },
  strings: {
    title: "Çalmayı deneyin",
    text: "Parmağınızı ya da fareyi tellerin üzerinde gezdirin veya bir akor seçin. Ses çıkar.",
  },
  redesign: {
    title: "Aynı kasa, dışı yeniden yapıldı",
    text: "Contras ilk projelerimden biriydi. Aralık 2026’da tüm arayüzü bir cüzdan gibi yeniden yaptım: her hesap, markasının logosundan oluşan bir kart. İçeride hiçbir şey değişmiyor: aynı veriler, aynı şifreleme ve aynı ana parola.",
    before: "Önce",
    now: "Şimdi",
  },
  cipher: {
    title: "Bir şey şifreleyin",
    text: "İstediğinizi yazın. Burada, tarayıcınızda şifrelenir ve bu sayfadan çıkmaz.",
    label: "Sırrınız",
  },
  checks: {
    title: "Her değişiklik buradan geçer",
    steps: [
      "Mantık testleri",
      "Gerçek tarayıcıda testler",
      "Kodun güvenlik analizi",
      "Sızan anahtar taraması",
      "Bilinen açıkları olan bağımlılıklar",
    ],
    turn: "Kum saatini çevir",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps ve sistemler", "Yapay Zeka ve LLM Ajanları"],
    hint: "Keşfetmek için sürükleyin · ← →",
  },
  contact: {
    line: "Mart 2027'den itibaren junior pozisyona hazır · Donostia veya uzaktan",
    spoken: ["İspanyolca ana dil", "Baskça C1", "İngilizce C1"],
    write: "Bana e-posta gönderin",
    copy: "E-posta adresini kopyala",
    copied: "E-posta adresi kopyalandı.",
    copyFailed: "Kopyalanamadı. Kopyalamak için adresi seçin.",
  },
  ui: {
    skip: "Ana içeriğe geç",
    skipIntro: "Geç",
    navigation: "Ana gezinme",
    openMenu: "Menüyü aç",
    close: "Kapat",
    back: "Geri",
    newTab: "Yeni sekmede aç",
    siteCode: "Bu sitenin kodu",
    search: "Ara",
    noResults: "Sonuç bulunamadı",
    language: "Dil",
    theme: "Temayı değiştir",
    motionPause: "Animasyonları duraklat",
    motionResume: "Animasyonları etkinleştir",
  },
  lab: {
    title: "Kumla oyna",
    word: "Kuma yaz",
    write: "Yaz",
    wind: "Rüzgâr",
    hint: "Sürükleyince iz açılır, dokununca dalga olur",
  },
  cv: {
    unavailable: "Özgeçmiş görüntülenemedi",
    fallback: "Özgeçmişi yeni sekmede açmak için yukarıdaki düğmeyi kullanın.",
  },
  lost: { title: "Bu sayfa haritanın dışına çıkmış.", home: "Ana sayfaya dön" },
  names: {
    nutricion: "Diyetisyen web sitesi",
    disenadora: "Grafik tasarımcı portfolyosu",
  },
  cases: {
    recordatorios: {
      line: "Günümü planladığım uygulama, internet olsa da olmasa da",
      problem:
        "Alışveriş, spor salonu, temizlik ve yılın hedefleri için tek bir yer istedim: hemen açılsın, çekmeyen yerde de çalışsın.",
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
        text: "Günlük her şeyi buraya yazıyorum. Telefona ve bilgisayara diğer uygulamalar gibi yüklenir.",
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
        text: "Kriptografi kısmının ve cüzdanın Vitest ile kendi testleri var; giriş de Playwright ile baştan sona test ediliyor.",
      },
    },
    helen: {
      line: "Kişisel asistanım: ben söylerim, o yapar",
      problem:
        "Randevu almak, bir harcamayı not etmek, bir e-postayı yanıtlamak ya da bir yapay zekâya iş vermek dört ayrı uygulama demek. Bunu telefona ya da bir hoparlöre tek cümleyle söyleyeyim, iş bitsin istedim.",
      how: {
        title: "İznim olmadan hiçbir şey gitmez",
        text: "Bir dil modeli cümleyi anlar ve araçları seçer; sunucu ne istediğini denetler ve onları çalıştırır. Bir şey başka birine gidecekse, tam o metne evet diyene kadar imzalı bir öneri olarak bekler.",
      },
      detail: {
        title: "Bitmeden “tamam” demez",
        text: "Modeller bazen yapmadıkları bir şeyi yaptıklarını öne sürer. Yanıt gösterilmeden önce sunucu, hiçbir aracın tamamlamadığı bir işle övünüp övünmediğine bakar. Öyleyse cümle çıkmaz ve modelin onu gerçekten yapması gerekir.",
      },
      result: {
        title: "Yayında, kodu da ortada",
        text: "İçinde kendi hayatım var, bu yüzden açık bir demo yok; ama kodu herkese açık. 400’den fazla otomatik testi ve kütüphane kullanmadan WebGL ile yapılmış bir 3B avatarı var.",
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
        "Oyunun arkasında iki şey gerekiyor: her futbolcunun bilgilerini içeren bir API ve transferlerde bu bilgileri kolayca güncellemenin bir yolu.",
      how: {
        title: "Yalnızca yöneticilere açık panel",
        text: "Panelden, veritabanına dokunmadan oyuncu ekleniyor, düzeltiliyor ve siliniyor. Girmek için yönetici olarak oturum açmak gerekiyor; parolalar bcrypt ile saklanıyor.",
      },
      detail: {
        title: "Her oyuncu, takımı ve ligiyle birlikte",
        text: "Oyuncular, takımlar ve ligler Mongoose ile bağlanan MongoDB koleksiyonları. API ada, takıma, mevkiye, forma numarasına veya uyruğa göre arıyor; her oyuncu takımı ve ligiyle aynı yanıtta geliyor.",
      },
      result: {
        title: "Render’da yayında",
        text: "API, Express 5 ile yazıldı. Testleri Node’un kendi test çalıştırıcısını kullanıyor ve GitHub Actions bunları her değişiklikte çalıştırıyor.",
      },
    },
    tabs: {
      line: "Grupla çal, şarkı söyle ve akort et, çevrimdışı da",
      problem:
        "Gitarı, bası ve vokali reklamsız ve internete bağlı kalmadan çalışmak istedim: bir şarkı açmak, akorları izleyen bir grupla çalmak ve akort yapmak; çekmeyen bir prova odasında bile.",
      how: {
        title: "Ritmi hiç kaçırmayan bir grup",
        text: "Her nota, Web Audio’nun saatine önceden yerleştiriliyor. Tarayıcı takılırsa geç kalan notalar hep birden çalmak yerine atlanıyor, Bluetooth kulaklıkların gecikmesi de telafi ediliyor.",
      },
      detail: {
        title: "Sizi mikrofondan dinliyor",
        text: "Akort aleti notayı otokorelasyonla buluyor, şan rehberi de doğru sesi verip vermediğinizi söylüyor. Guitar Pro ve MusicXML dosyalarını da açıyor; katalogdaki her şarkının akorları denetimden geçiyor.",
      },
      result: {
        title: "Yayında ve test edilmiş",
        text: "Tarayıcıdan kuruluyor ve çevrimdışı çalışıyor; Tauri ile yapılmış bir masaüstü sürümü de var. Yüze yakın birim testi ve tarayıcıda 400’den fazla testi var.",
      },
    },
    rides24ofiziala: {
      line: "Java ile yolculuk paylaşımı",
      problem:
        "Sürücü yolculuğunu yayımlıyor, yolcular yer ayırtıyor. Zor olan, birini değiştirirken diğerine dokunmamak için mantığı arayüzden ayırmaktı.",
      how: {
        title: "Tek cephe, iki mod",
        text: "Swing arayüzü yalnızca bir iş cephesiyle konuşuyor. Böylece aynı uygulama ObjectDB ile yerel olarak da, cephenin SOAP web servisi (JAX-WS) olarak yayımlandığı istemci-sunucu düzeninde de çalışıyor.",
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
        text: "Her rezervasyon, günü kilitleyen, onaylanmış randevuları yeniden okuyan ve saati kontrol eden bir Firestore işleminde çalışır. İki kişi aynı anda rezervasyon yaparsa yalnızca biri girer. Randevular Google Takvim ile iki yönlü senkronize olur ve randevuyu alan kişi e-postayla onay alır (Resend).",
      },
      result: {
        title: "Teslim edildi",
        text: "Salon sahibi için bir yönetim paneli: randevular, kapalı saatler, tatiller, özel çalışma saatleri ve stok. Saat mantığı ve rezervasyon servisi testlerle kapsanmıştır. Müşteriye teslim edildi; henüz kullanıma almadı.",
      },
    },
    nutricion: {
      line: "Kendisinin düzenlediği bir panel ve Stripe ödemeleriyle",
      problem:
        "Bir diyetisyen, sitesinin ona danışan getirmesini, planlarını online satmasını ve kimseye sormadan metinleri, hizmetleri ve yorumları değiştirebilmesini istiyordu.",
      how: {
        title: "Yönetim paneli",
        text: "Korumalı bir panelden içerikleri, hizmetleri ve yorumları düzenliyor, formlardan gelen iletişim isteklerini yönetiyor. Next.js ve Firebase ile yapıldı; veriler Zod ile doğrulanıyor.",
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
        text: "Ekip yazıları, sayıları, etkinlikleri ve galerileri doğrudan siteden yazıp yayımlıyor; taslak, incelemede ve yayında durumları var. Okurlar da yazı gönderebiliyor, bunlar inceleme bekliyor.",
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
      line: "Önce işleri görünür, her disiplinin kendi bölümü var",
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
      result: { title: "Teslim edildi", text: "İşini sunması için müşteriye teslim edilen portfolyo." },
    },
  },
};

export default tr;
