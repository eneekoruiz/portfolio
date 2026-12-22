import type { Dictionary } from "./types";

const pl: Dictionary = {
  role: "Full Stack i DevSecOps Developer",
  welcome: ["Witaj", "jestem"],
  nav: {
    hero: "Główna",
    work: "Projekty",
    experience: "Doświadczenie",
    about: "O mnie",
    skills: "Technologie",
    contact: "Kontakt",
  },
  titles: {
    work: "moje {projekty}",
    github: "Ostatnia aktywność",
    experience: "{Doświadczenie}",
    about: "Więcej niż {kod}",
    skills: "{Technologie}, które znam najlepiej",
    contact: "Porozmawiajmy",
  },
  cta: {
    work: "Zobacz projekty",
    contact: "Kontakt",
    cv: "Zobacz CV",
  },
  projects: {
    explore: "Poznaj projekt",
    details: "Szczegóły",
    code: "Zobacz kod źródłowy",
    demo: "Zobacz demo",
    prev: "Poprzedni projekt",
    next: "Następny projekt",
    all: "Wszystkie Projekty",
    problem: "Problem",
    madeWith: "Zbudowane z",
    personal: "Projekt własny",
    university: "Projekt ze studiów",
    client: "Projekt dla klienta",
    loading: "Wczytywanie…",
    waking: "Serwer zasypia, gdy nikt nie gra. Obudzenie go może potrwać minutę.",
  },
  repos: {
    open: "Zobacz repozytorium",
    live: "Zobacz stronę",
    empty: "Brak opisu.",
    updated: "Zaktualizowano",
    more: "Więcej na GitHub",
    error: "Nie udało się wczytać aktywności. Wszystko jest na GitHubie.",
  },
  experience: {
    role: "Full Stack Developer · Staż",
    text: "Startup tworzący oprogramowanie do zarządzania studiami muzycznymi. Zespół techniczny to był mój opiekun i ja, więc pracowałem na każdej warstwie: frontend w React, backend w Supabase i baza PostgreSQL, w której projektowałem tabele i zapytania do nowych funkcji.",
    clients: "Projekty dla klientów",
  },
  about: {
    text: "W marcu 2027 kończę informatykę na UPV/EHU. W międzyczasie pracowałem w startupie, zrobiłem strony dla pięciu klientów i zbudowałem aplikację, którą organizuję swój dzień.",
    ci: "Każda zmiana w Recordatorios przechodzi przez to",
    steps: [
      "Testy logiki",
      "Testy w prawdziwej przeglądarce",
      "Analiza bezpieczeństwa kodu",
      "Szukanie wyciekłych kluczy",
      "Zależności ze znanymi lukami",
    ],
    spoken: ["Baskijski C1", "Hiszpański, ojczysty", "Angielski C1"],
    certificates: "Certyfikaty na życzenie",
    sand: "Piasek i litery na okładce to scena 3D, którą zaprogramowałem od zera, bez silnika 3D.",
    play: "Pobaw się piaskiem",
  },
  skills: {
    areas: ["Backend", "Frontend", "DevSecOps i systemy", "Dane i Narzędzia", "AI i Agenci LLM"],
    hint: "Przeciągnij, aby przeglądać · kółko lub strzałki ← →",
  },
  contact: {
    line: "Dostępny na stanowisko junior od marca 2027 · Donostia lub zdalnie",
    write: "Napisz do mnie",
    connect: "Nawiąż kontakt",
    profile: "Zobacz profil",
    copy: "Kopiuj adres e-mail",
    copied: "Adres e-mail został skopiowany.",
    copyFailed: "Nie udało się skopiować. Zaznacz adres, aby go skopiować.",
  },
  ui: {
    skip: "Przejdź do głównej treści",
    navigation: "Nawigacja główna",
    openMenu: "Otwórz menu",
    close: "Zamknij",
    back: "Wróć",
    newTab: "Otwórz w nowej karcie",
    siteCode: "Kod tej strony",
    search: "Szukaj",
    searchPlaceholder: "Szukaj sekcji...",
    searchKeys: "Wybieraj za pomocą ↑ ↓ i Enter",
    searchTouch: "Wybierz opcję",
    options: "opcji",
    noResults: "Brak wyników",
    retry: "Spróbuj innego wyszukiwania lub naciśnij Esc, aby zamknąć.",
    goTo: "NAWIGACJA",
    language: "Język",
    searchLanguage: "Wyszukaj język",
    noLanguages: "Nie znaleziono języków",
    theme: "Zmień motyw",
    motionPause: "Wstrzymaj animacje",
    motionResume: "Włącz animacje",
    tiltEnable: "Włącz sterowanie przechyleniem",
    tiltEnabled: "Sterowanie przechyleniem włączone",
    tiltTouch: "Użyj gestu dotykowego",
  },
  cv: {
    unavailable: "Nie udało się wyświetlić CV",
    fallback: "Użyj przycisku powyżej, aby otworzyć CV w nowej karcie.",
  },
  lost: {
    title: "Ta strona zgubiła drogę.",
    text: "Wróćmy do portfolio, żeby odkrywać dalej.",
    home: "Wróć na stronę główną",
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
        text: "Instaluje się jak każda inna aplikacja. Każda zmiana przechodzi przez testy, testy w przeglądarce oraz skan bezpieczeństwa z CodeQL i Gitleaks.",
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
        text: "Część kryptograficzna ma własne testy w Vitest, a główne ścieżki są sprawdzane od początku do końca w Playwright.",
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
        "Backend codziennej gry w zgadywanie piłkarza: API, z którego korzysta frontend, oraz panel do aktualizowania zawodników, klubów i lig.",
      how: {
        title: "Chroniony panel administracyjny",
        text: "Panel renderowany po stronie serwera w EJS do poprawiania transferów i zakończeń kariery oraz zarządzania administratorami. Dostęp opiera się na sesjach (express-session), a hasła są zapisywane z bcrypt. Skrypt seed wczytuje zbiór zawodników z JSON.",
      },
      detail: {
        title: "Model danych i filtry",
        text: "Zawodnicy, kluby i ligi to powiązane kolekcje MongoDB zamodelowane w Mongoose. API filtruje po nazwisku, klubie, pozycji, numerze na koszulce lub narodowości i zwraca każdego zawodnika z klubem i ligą już rozwiązanymi przez populate.",
      },
      result: {
        title: "Wdrożone na Render",
        text: "API w Express 5 wdrożone na Render, z testami na wbudowanym runnerze Node i CI w GitHub Actions przy każdym pushu.",
      },
    },
    tabs: {
      line: "Graj z zespołem, śpiewaj i strój, także offline",
      problem:
        "Chciałem narzędzia do ćwiczeń na gitarze, basie i wokalu bez reklam i bez zależności od sieci: otworzyć piosenkę, zagrać ją z zespołem, który podąża za akordami, zaśpiewać z podpowiedzią intonacji i nastroić instrument — wszystko w przeglądarce, nawet w sali prób bez zasięgu.",
      how: {
        title: "Zespół, który nie gubi rytmu",
        text: "Tryb Play Along planuje każde uderzenie z wyprzedzeniem na zegarze Web Audio. Gdy przeglądarka spowalnia timery, pomija spóźnione uderzenia zamiast grać je wszystkie naraz; gdy iOS przerywa dźwięk, wstrzymuje odtwarzanie; kompensuje też opóźnienie słuchawek Bluetooth. Trener tempa podnosi prędkość o 5% przy każdym przejściu pętli.",
      },
      detail: {
        title: "Stroik, przewodnik śpiewu i sprawdzone akordy",
        text: "Stroik wyznacza częstotliwość z mikrofonu metodą autokorelacji, a przewodnik śpiewu korzysta z metody McLeoda (Pitchy). AlphaTab odtwarza pliki Guitar Pro i MusicXML. Każda piosenka w katalogu przechodzi kontrolę harmonii, która szacuje jej tonację, a arkusze akordów można importować i eksportować w formacie ChordPro.",
      },
      result: {
        title: "Opublikowany i przetestowany",
        text: "PWA na Vercelu, która działa offline dzięki Service Workerowi, oraz aplikacja desktopowa w Tauri. Ponad 60 testów jednostkowych i ponad 400 testów Playwright, z audytami dostępności w axe-core.",
      },
    },
    rides24ofiziala: {
      line: "Wspólne przejazdy w Javie",
      problem:
        "Aplikacja desktopowa, w której kierowcy publikują przejazdy, a pasażerowie rezerwują miejsca, z logiką biznesową oddzieloną od interfejsu.",
      how: {
        title: "Jedna fasada, dwa tryby",
        text: "Interfejs Swing rozmawia tylko z fasadą biznesową (BLFacade). Ta sama aplikacja działa lokalnie z ObjectDB albo w trybie klient–serwer, z fasadą opublikowaną jako usługa sieciowa SOAP przez JAX-WS.",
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
        text: "Każda rezerwacja przechodzi przez transakcję Firestore, która blokuje dzień, ponownie odczytuje potwierdzone wizyty i sprawdza termin. Jeśli dwie osoby rezerwują w tej samej chwili, wchodzi tylko jedna. Wizyty synchronizują się w obie strony z Kalendarzem Google, a klientka dostaje potwierdzenie e-mailem (Resend).",
      },
      result: {
        title: "Dostarczone",
        text: "Panel dla właścicielki: wizyty, zablokowane terminy, urlopy, godziny specjalne i magazyn. Logika terminów i usługa rezerwacji mają testy. Przekazane klientce, która jeszcze go nie uruchomiła.",
      },
    },
    nutricion: {
      line: "Strona dietetyczki z panelem administracyjnym i płatnościami Stripe",
      problem:
        "Dietetyczka chciała, żeby strona przyprowadzała jej klientów, sprzedawała jej plany online i pozwalała zmieniać teksty, usługi i opinie bez proszenia kogokolwiek.",
      how: {
        title: "Panel administracyjny",
        text: "Chroniony panel do edycji treści, usług i opinii oraz obsługi zgłoszeń z formularzy. Next.js z trasami serwerowymi, Firebase i walidacją Zod.",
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
        text: "Artykuły, numery, wydarzenia i galerie to schematy Sanity ze stanami szkic, w recenzji i opublikowany. Studio jest wbudowane w stronę. Czytelnicy mogą przesyłać materiały, które trafiają do Sanity i czekają na recenzję.",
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
      line: "Wizualne portfolio graficzki",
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
      result: {
        title: "Dostarczone",
        text: "Portfolio przekazane klientce do prezentowania jej pracy.",
      },
    },
  },
};

export default pl;
