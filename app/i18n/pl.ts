import type { Dictionary } from "./types";

const pl: Dictionary = {
  role: "Full Stack i DevSecOps Developer",
  bio: "W marcu 2027 kończę informatykę na UPV/EHU. W międzyczasie pracowałem w startupie, zrobiłem strony dla pięciu klientów i zbudowałem aplikację, którą organizuję swój dzień.",
  welcome: ["Witaj", "jestem"],
  nav: {
    hero: "Główna",
    work: "Projekty",
    experience: "Doświadczenie",
    skills: "Technologie",
    contact: "Kontakt",
  },
  titles: {
    work: "moje {projekty}",
    github: "Ostatnia aktywność",
    experience: "{Doświadczenie}",
    skills: "{Technologie}, które znam najlepiej",
    contact: "Porozmawiajmy",
  },
  cta: { work: "Zobacz projekty", contact: "Kontakt", cv: "Zobacz CV" },
  projects: {
    explore: "Poznaj projekt",
    details: "Szczegóły",
    code: "Zobacz kod źródłowy",
    demo: "Zobacz demo",
    prev: "Poprzedni projekt",
    next: "Następny projekt",
    problem: "Problem",
    personal: "Projekt własny",
    university: "Projekt na studiach, w zespole",
    client: "Projekt dla klienta",
    loading: "Wczytywanie…",
    waking: "Serwer zasypia, gdy nikt nie gra. Obudzenie go może potrwać minutę.",
  },
  repos: {
    open: "Zobacz repozytorium",
    live: "Zobacz stronę",
    empty: "Brak opisu.",
    more: "Więcej na GitHub",
    error: "Nie udało się wczytać aktywności. Wszystko jest na GitHubie.",
  },
  experience: {
    role: "Full Stack Developer · Staż",
    when: "maj–sierpień 2026",
    text: "Startup tworzący oprogramowanie do zarządzania studiami muzycznymi. Zespół techniczny to był mój opiekun i ja, więc pracowałem na każdej warstwie: frontend w React, backend w Supabase i baza PostgreSQL, w której projektowałem tabele i zapytania do nowych funkcji.",
    degree: {
      title: "Studia inżynierskie z informatyki",
      when: "do marca 2027",
      text: "Uniwersytet Kraju Basków. Specjalność: inżynieria oprogramowania.",
    },
    clients: "Projekty dla klientów",
    clientsWhen: "kwiecień–sierpień 2026",
  },
  strings: {
    title: "Zagraj",
    text: "Przesuń palcem lub myszą po strunach albo wybierz akord. Naprawdę gra.",
  },
  redesign: {
    title: "Ten sam sejf, przebudowany z zewnątrz",
    text: "Contras to jeden z moich pierwszych projektów. W grudniu 2026 cały interfejs zmienił się w portfel: każde konto to karta, która powstaje z logo swojej marki. W środku nic się nie zmienia: te same dane, to samo szyfrowanie i to samo hasło główne.",
    before: "Wcześniej",
    now: "Teraz",
  },
  cipher: {
    title: "Zaszyfruj coś",
    text: "Napisz, co chcesz. Tekst jest szyfrowany tutaj, w przeglądarce, i nie opuszcza tej strony.",
    label: "Twój sekret",
  },
  checks: {
    title: "Każda zmiana przechodzi przez to",
    steps: [
      "Testy logiki",
      "Testy w prawdziwej przeglądarce",
      "Analiza bezpieczeństwa kodu",
      "Szukanie wyciekłych kluczy",
      "Zależności ze znanymi lukami",
    ],
    turn: "Odwróć klepsydrę",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps i systemy", "AI i Agenci LLM"],
    hint: "Przeciągnij, aby przeglądać · ← →",
  },
  contact: {
    line: "Dostępny na stanowisko junior od marca 2027 · Donostia lub zdalnie",
    spoken: ["Hiszpański, ojczysty", "Baskijski C1", "Angielski C1"],
    write: "Napisz do mnie",
    copy: "Kopiuj adres e-mail",
    copied: "Adres e-mail został skopiowany.",
    copyFailed: "Nie udało się skopiować. Zaznacz adres, aby go skopiować.",
  },
  ui: {
    skip: "Przejdź do głównej treści",
    skipIntro: "Pomiń",
    navigation: "Nawigacja główna",
    openMenu: "Otwórz menu",
    close: "Zamknij",
    back: "Wróć",
    newTab: "Otwórz w nowej karcie",
    siteCode: "Kod tej strony",
    search: "Szukaj",
    noResults: "Brak wyników",
    language: "Język",
    theme: "Zmień motyw",
    motionPause: "Wstrzymaj animacje",
    motionResume: "Włącz animacje",
  },
  lab: {
    title: "Pobaw się piaskiem",
    word: "Napisz na piasku",
    write: "Napisz",
    wind: "Wiatr",
    hint: "Przeciągnij, by zrobić bruzdę, dotknij, by puścić fale",
  },
  cv: {
    unavailable: "Nie udało się wyświetlić CV",
    fallback: "Użyj przycisku powyżej, aby otworzyć CV w nowej karcie.",
  },
  lost: { title: "Ta strona zgubiła drogę.", home: "Wróć na stronę główną" },
  names: {
    nutricion: "Strona dla dietetyczki",
    disenadora: "Portfolio dla graficzki",
  },
  cases: {
    recordatorios: {
      line: "Aplikacja, którą organizuję swój dzień, online i offline",
      problem:
        "Chciałem jednego miejsca na zakupy, siłownię, sprzątanie i cele na rok, które otwiera się od razu i działa także bez zasięgu.",
      how: {
        title: "Najpierw w telefonie, potem w chmurze",
        text: "Każda zmiana od razu zapisuje się na urządzeniu i czeka w kolejce. Gdy jest połączenie, aplikacja wysyła tylko to, co się zmieniło, i na bieżąco powiadamia pozostałe urządzenia.",
      },
      detail: {
        title: "Mówisz, a ona zapisuje",
        text: "Rozumie zdania typu „dentysta we wtorek o piątej” i ma serwer MCP, więc asystent AI może przejrzeć i uporządkować zadania za ciebie. Listy udostępnia się linkiem.",
      },
      result: {
        title: "Sam jej używam",
        text: "Zapisuję tu wszystko, co mam na co dzień. Instaluje się na telefonie i komputerze jak każda inna aplikacja.",
      },
    },
    passwordmanager: {
      line: "Menedżer haseł, który szyfruje wszystko w twojej przeglądarce",
      problem:
        "Powierzyć komuś swoje hasła to dużo. Tutaj są szyfrowane w przeglądarce, zanim zostaną zapisane, a to, co trafia do chmury, możesz przeczytać tylko ty.",
      how: {
        title: "Hasło główne nie jest nigdzie zapisywane",
        text: "Powstaje z niego klucz, przy użyciu PBKDF2 i 600 000 iteracji, żeby zgadywanie metodą prób było bardzo kosztowne. Każdy wpis jest szyfrowany AES-256-GCM z własnym wektorem inicjującym.",
      },
      detail: {
        title: "Otwiera się odciskiem palca lub twarzą",
        text: "Dzięki WebAuthn PRF klucz dostępu urządzenia odblokowuje sejf bez wpisywania hasła głównego. Generuje też kody weryfikacji dwuetapowej.",
      },
      result: {
        title: "Przetestowany tam, gdzie to najważniejsze",
        text: "Część kryptograficzna i portfel mają własne testy w Vitest, a logowanie jest sprawdzane od początku do końca w Playwright.",
      },
    },
    helen: {
      line: "Moja osobista asystentka: mówię, a ona robi",
      problem:
        "Umówienie wizyty, zapisanie wydatku, odpowiedź na maila czy zlecenie czegoś AI to cztery różne aplikacje. Chciałem powiedzieć to jednym zdaniem, do telefonu albo głośnika, i mieć to zrobione.",
      how: {
        title: "Nic nie wychodzi bez mojej zgody",
        text: "Model językowy rozumie zdanie i wybiera narzędzia; serwer sprawdza, o co prosi, i je uruchamia. Jeśli coś ma trafić do innej osoby, czeka jako podpisana propozycja, aż zgodzę się na dokładnie ten tekst.",
      },
      detail: {
        title: "Nie mówi „zrobione”, dopóki nie jest",
        text: "Modele czasem zapewniają, że zrobiły coś, czego nie zrobiły. Zanim odpowiedź się pojawi, serwer sprawdza, czy nie chwali się ona działaniem, którego żadne narzędzie nie ukończyło. Wtedy zdanie nie wychodzi, a model musi zrobić to naprawdę.",
      },
      result: {
        title: "Działa na co dzień, a kod jest jawny",
        text: "W środku jest moje życie, więc nie ma otwartego dema, ale kod jest publiczny. Ma ponad 400 testów automatycznych i awatar 3D zrobiony w WebGL, bez bibliotek.",
      },
    },
    regla: {
      line: "Śledzenie cyklu menstruacyjnego, prywatne z założenia",
      problem:
        "Dane o cyklu to jedne z najbardziej intymnych rzeczy w telefonie. Tutaj zostają na twoim: konto nie jest potrzebne, a aplikacja działa offline.",
      how: {
        title: "Przewiduje także nieregularne cykle",
        text: "Ostatnie cykle ważą więcej, a nietypowe mniej. Dzięki temu prognoza przydaje się także przy nieregularnych cyklach lub zespole policystycznych jajników (PCOS).",
      },
      detail: {
        title: "Synchronizuje, a serwer niczego nie czyta",
        text: "Do pracy na kilku urządzeniach wpisy są szyfrowane end-to-end, zanim opuszczą telefon: w API jest tylko szyfrogram. Interfejs powstał w Reakcie, a projekty iOS i Android są przygotowane w Capacitorze.",
      },
      result: {
        title: "Raport na wizytę",
        text: "Podsumowuje cykle w pliku PDF, który można zabrać do lekarza.",
      },
    },
    "who-are-ya-backend": {
      line: "Backend gry w zgadywanie piłkarzy",
      problem:
        "Za grą stoją dwie potrzeby: API z danymi każdego piłkarza i wygodny sposób, by je aktualizować po transferach.",
      how: {
        title: "Panel tylko dla administratorów",
        text: "W panelu dodaje się, poprawia i usuwa zawodników bez dotykania bazy danych. Żeby wejść, trzeba zalogować się jako administrator, a hasła są zapisywane z użyciem bcrypt.",
      },
      detail: {
        title: "Każdy zawodnik z drużyną i ligą",
        text: "Zawodnicy, drużyny i ligi to kolekcje MongoDB połączone przez Mongoose. API wyszukuje po nazwisku, drużynie, pozycji, numerze lub narodowości, a każdy zawodnik przychodzi z drużyną i ligą w tej samej odpowiedzi.",
      },
      result: {
        title: "Wdrożone na Render",
        text: "API powstało w Express 5. Testy korzystają z wbudowanego w Node narzędzia, a GitHub Actions uruchamia je przy każdej zmianie.",
      },
    },
    tabs: {
      line: "Graj z zespołem, śpiewaj i strój, także offline",
      problem:
        "Chciałem ćwiczyć gitarę, bas i śpiew bez reklam i bez zależności od sieci: otworzyć piosenkę, zagrać ją z zespołem, który podąża za akordami, i nastroić instrument, także w salce bez zasięgu.",
      how: {
        title: "Zespół, który nie gubi rytmu",
        text: "Każda nuta jest zaplanowana z wyprzedzeniem na zegarze Web Audio. Gdy przeglądarka się przytnie, spóźnione nuty są pomijane, zamiast zabrzmieć wszystkie naraz, a opóźnienie słuchawek Bluetooth jest wyrównywane.",
      },
      detail: {
        title: "Słucha przez mikrofon",
        text: "Stroik znajduje dźwięk przez autokorelację, a przewodnik śpiewu podpowiada, czy trafiasz w nuty. Otwiera też pliki Guitar Pro i MusicXML, a akordy każdej piosenki w katalogu przechodzą kontrolę.",
      },
      result: {
        title: "Opublikowany i przetestowany",
        text: "Instaluje się z przeglądarki i działa offline; jest też wersja na komputer, zrobiona w Tauri. Ma prawie sto testów jednostkowych i ponad 400 w przeglądarce.",
      },
    },
    rides24ofiziala: {
      line: "Wspólne przejazdy w Javie",
      problem:
        "Kierowca publikuje przejazd, a pasażerowie rezerwują miejsca. Wyzwaniem było oddzielenie logiki od interfejsu, tak by jedno dało się zmienić bez ruszania drugiego.",
      how: {
        title: "Jedna fasada, dwa tryby",
        text: "Interfejs Swing rozmawia tylko z fasadą biznesową. Dzięki temu ta sama aplikacja działa lokalnie, z ObjectDB, albo jako klient i serwer, z fasadą udostępnioną jako usługa sieciowa SOAP (JAX-WS).",
      },
      detail: {
        title: "Transakcje z rollbackiem",
        text: "Operacje na rezerwacjach i saldach działają w transakcji JPA: jeśli coś zawiedzie w połowie, wszystko jest wycofywane i nic nie zostaje zapisane do połowy.",
      },
      result: {
        title: "Przetestowany",
        text: "Testy jednostkowe i integracyjne w JUnit, testy z mockami w Mockito, pokrycie w JaCoCo i analiza w SonarCloud. Interfejs po hiszpańsku, baskijsku i angielsku.",
      },
    },
    salon: {
      line: "Rezerwacje online dla salonu kosmetycznego",
      problem:
        "Właścicielka prowadziła kalendarz ręcznie i przez telefon. Chciała, żeby klientki rezerwowały same, bez podwójnych rezerwacji, a ona nadal widziała wszystko w swoim Kalendarzu Google.",
      how: {
        title: "Usługi z czasem oczekiwania",
        text: "Koloryzacja ma fazę aktywną, czas oczekiwania, gdy produkt działa, i drugą fazę aktywną. Każdą usługę zamodelowałem jako te trzy fazy: czas oczekiwania zostaje wolny dla innej klientki, a dwie fazy aktywne nigdy się nie nakładają.",
      },
      detail: {
        title: "Żadnych podwójnych rezerwacji, nawet jednoczesnych",
        text: "Każda rezerwacja przechodzi przez transakcję Firestore, która blokuje dzień, ponownie odczytuje potwierdzone wizyty i sprawdza termin. Jeśli dwie osoby rezerwują w tej samej chwili, wchodzi tylko jedna. Wizyty synchronizują się w obie strony z Kalendarzem Google, a osoba rezerwująca dostaje potwierdzenie e-mailem (Resend).",
      },
      result: {
        title: "Dostarczone",
        text: "Panel dla właścicielki: wizyty, zablokowane terminy, urlopy, godziny specjalne i magazyn. Logika terminów i usługa rezerwacji mają testy. Przekazane klientce, która jeszcze go nie uruchomiła.",
      },
    },
    nutricion: {
      line: "Z panelem, w którym sama ją edytuje, i płatnościami Stripe",
      problem:
        "Dietetyczka chciała, żeby strona przyprowadzała jej klientów, sprzedawała jej plany online i pozwalała zmieniać teksty, usługi i opinie bez proszenia kogokolwiek.",
      how: {
        title: "Panel administracyjny",
        text: "W chronionym panelu edytuje treści, usługi i opinie oraz zarządza kontaktami z formularzy. Strona powstała w Next.js i Firebase, a dane sprawdza Zod.",
      },
      detail: {
        title: "Płatności przez Stripe",
        text: "Sesje płatności są tworzone na serwerze przez Stripe. Webhook weryfikuje podpis każdego zdarzenia i aktualizuje opłacone zamówienie lub status subskrypcji w Firestore. Stripe nadal działa w trybie testowym.",
      },
      result: {
        title: "Gotowe do przyjmowania płatności",
        text: "Ścieżka płatności działa od początku do końca w trybie testowym. Do prawdziwych płatności potrzeba tylko kluczy live Stripe.",
      },
    },
    deportista: {
      line: "Treningi online: strona, którą sportsmenka edytuje sama",
      problem:
        "Często zmienia programy, zdjęcia i teksty. Celem było, żeby robiła to sama, bezpośrednio na stronie, bez zależności od programisty.",
      how: {
        title: "Edycja na stronie",
        text: "Po zalogowaniu jako administratorka strona przechodzi w tryb edycji: każdy tekst i obraz edytuje się na miejscu i zapisuje w Supabase, gdy pole traci fokus, w wyświetlanym języku. Może ukrywać i pokazywać bloki oraz zmieniać kolejność list przeciąganiem.",
      },
      detail: {
        title: "Supabase jako CMS",
        text: "Teksty są w tabeli Supabase z kolumną na każdy język i zapisują się przez upsert po kluczu. Obrazy trafiają do Supabase Storage. Zarządza też opiniami, zgłoszeniami i dostępem do swoich kursów.",
      },
      result: {
        title: "Publikuje bez pomocy",
        text: "Każda zmiana treści odbywa się na samej stronie, bez kodu i bez ponownego wdrożenia.",
      },
    },
    eventos: {
      line: "Cyfrowy magazyn marki eventowej ze sceną 3D",
      problem:
        "Marka eventowa chciała własny cyfrowy magazyn: publikować artykuły, numery i galerie bez proszenia za każdym razem o wdrożenie, i stronę główną, którą się zapamiętuje.",
      how: {
        title: "Panel redakcyjny w Sanity",
        text: "Zespół pisze i publikuje artykuły, wydania, wydarzenia i galerie prosto ze strony, ze statusami: szkic, w recenzji i opublikowane. Czytelnicy też mogą przysyłać materiały, które czekają na sprawdzenie.",
      },
      detail: {
        title: "Scena 3D sterowana przewijaniem",
        text: "Strona główna to scena React Three Fiber: samolot porusza się razem z przewijaniem, tłumiony w każdej klatce, żeby ruch był płynny.",
      },
      result: {
        title: "Zespół publikuje sam",
        text: "Treści publikuje się z Sanity, bez kodu i bez ponownego wdrożenia.",
      },
    },
    disenadora: {
      line: "Najpierw widać jej prace, z osobną sekcją dla każdej dziedziny",
      problem:
        "Graficzka potrzebowała portfolio, w którym jej praca jest na pierwszym miejscu: branding, opakowania, edytorstwo, fotografia, merch i ilustracja.",
      how: {
        title: "Osobna sekcja dla każdej dziedziny",
        text: "Każda ma własne style w CSS Modules, na Reakcie i Vite z TypeScriptem.",
      },
      detail: {
        title: "Ruch w służbie pracy",
        text: "Płynne przewijanie z Lenis, paralaksa w każdej sekcji i karty, które przechylają się w stronę kursora na sprężynach Framer Motion. Ruch wspiera obrazy, zamiast z nimi konkurować.",
      },
      result: { title: "Dostarczone", text: "Portfolio przekazane klientce do prezentowania jej pracy." },
    },
  },
};

export default pl;
