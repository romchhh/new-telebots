import type { ServiceLongFormBundle } from './types';
import type { ServiceSeoSlug } from './types';

const priceFaq =
  'Dokładną wycenę ustalamy po bezpłatnej konsultacji i zakresie; orientacyjne poziomy znajdziesz w tabeli planów poniżej na stronie.';

export const PL_SERVICE_LONGFORM: Record<ServiceSeoSlug, ServiceLongFormBundle> = {
  chatbots: {
    audienceSection: {
      title: 'Dla kogo',
      titleAccent: 'to jest:',
      items: [
        'E-commerce przyjmujące zamówienia i płatności w Telegramie',
        'Usługi (salony, kliniki, studia) z automatyczną rezerwacją',
        'Projekty edukacyjne: dostęp, przypomnienia, zadania',
        'Agencje nieruchomości: selekcja ofert i umówienie spotkań',
        'HoReCa: menu, rezerwacja stolika, dostawy',
        'B2B: kwalifikacja klientów i prezentacje demo',
        'Media i społeczności z płatnym lub ograniczonym dostępem',
      ],
    },
    aboutParagraphs: [
      'W komunikatorach klienci oczekują szybkiej odpowiedzi bez zbędnych kroków. Bot Telegram to kanał sprzedaży i obsługi 24/7 — zapytanie, rezerwacja albo status zamówienia bez czekania na pracownika.',
      'Dla firm z Polski robimy m.in. boty zapisów, katalog z koszykiem i powiadomienia dla zespołu. Przykład strony z rynku PL: Nieznany Piekarz — zapisy na warsztaty i Przelewy24. W botach podłączamy płatności, które realnie wdrażamy: Stripe, LiqPay, WayForPay, Mono.',
      'Pakiet LITE startuje od $100 (ok. 400 zł), PRO z płatnością i CRM — $200–300. CUSTOM od $300. Ponad 200 wdrożeń; pierwszy prototyp scenariusza — zwykle w 24 h, pełne wdrożenie 2–4 tygodnie.',
      'Technologie: Python (aiogram, Pyrogram, Telethon), Node.js, AmoCRM, HubSpot, Arkusze Google. Po starcie zostajemy przy wsparciu — zakres ustalamy osobno.',
    ],
    whatWeDoTitle: 'Co budujemy',
    whatWeDoItems: [
      {
        title: 'Boty sprzedażowe w Telegramie',
        body: 'Katalog, koszyk, płatności online (Mono, LiqPay, WayForPay). Klient finalizuje zakup w komunikatorze, a zamówienia trafiają do CRM lub Arkuszy bez ręcznego przepisywania.',
      },
      {
        title: 'Boty rezerwacyjne',
        body: 'Wolne terminy, rezerwacja, przypomnienia (np. dzień i godzinę przed). Dla salonów, terapeutów, lekarzy, korepetytorów, trenerów.',
      },
      {
        title: 'Boty wsparcia',
        body: 'FAQ, status zamówienia, zasady dostawy, cennik 24/7. Trudniejsze wątki przekazujemy do konsultanta.',
      },
      {
        title: 'Asystenci AI (GPT)',
        body: 'OpenAI do nietypowych pytań, triażu i rekomendacji opartych o Twoją bazę wiedzy — w granicach polityki marki.',
      },
      {
        title: 'Mailingi i powiadomienia',
        body: 'Segmentowane wysyłki, promocje, przypomnienia i statusy — automatycznie, bez ręcznych list.',
      },
    ],
    techTitle: 'Technologie i integracje',
    techLines: [
      'Platformy: Telegram, WhatsApp Business API, Viber, Facebook Messenger',
      'Języki: Python (aiogram 3, Pyrogram, Telethon), Node.js',
      'Płatności: Mono, LiqPay, WayForPay, Stripe',
      'CRM: AmoCRM, HubSpot, Pipedrive, Arkusze Google',
      'Bazy: PostgreSQL, MongoDB, SQLite',
      'AI: OpenAI GPT-4o, function calling, RAG w razie potrzeby',
      'Hosting: VPS/chmura (DigitalOcean, Hetzner itd.) pod obciążenie',
    ],
    faqTitle: 'FAQ',
    faq: [
      { question: 'Ile kosztuje bot Telegram?', answer: priceFaq },
      {
        question: 'Ile trwa stworzenie chatbota?',
        answer:
          'Prosty bot: ok. 1–2 tygodnie. Z płatnościami i integracjami: 2–4 tygodnie. Pierwszy prototyp scenariusza możliwy szybko po starcie po uzgodnieniu zakresu.',
      },
      {
        question: 'Czy chatbot sprawdzi się w małej firmie?',
        answer:
          'Tak — szybsza odpowiedź i mniej utraconych zapytań zwykle zwraca się już przy umiarkowanym ruchu.',
      },
      {
        question: 'Czy jest opieka po wdrożeniu?',
        answer:
          'Tak — ustalamy SLA, poprawki i rozwój osobno; przekazujemy dostępy i krótkie szkolenie.',
      },
      {
        question: 'Czy robicie boty na WhatsApp i Viber?',
        answer:
          'Tak — Telegram, WhatsApp Business API, Viber, Messenger, także wielokanałowo.',
      },
      {
        question: 'Czy bot może łączyć się ze stroną?',
        answer:
          'Tak — przyciski, formularze i UTM kierują zapytania do bota i dalej do CRM lub bazy.',
      },
    ],
  },
  websites: {
    audienceSection: {
      title: 'Strona pod klucz',
      titleAccent: 'dla Ciebie, jeśli:',
      items: [
        'Potrzebujesz szybkiej, nowoczesnej strony internetowej na każdym urządzeniu',
        'Chcesz zbierać zapytania i płatności bez plątaniny wtyczek',
        'Planujesz sklep lub katalog z wygodnym panelem',
        'Zależy Ci na SEO i czytelnej analityce',
        'Potrzebujesz integracji CRM, komunikatorów, e-maila, reklam',
        'Nie chcesz sztywnego konstruktora z tymi samymi szablonami',
        'Szukasz jednego wykonawcy: od struktury do startu i opieki',
      ],
    },
    aboutParagraphs: [
      'Dla klienta z Polski liczą się trzy rzeczy na pierwszym ekranie telefonu: co sprzedajesz, ile to kosztuje i jak zostawić zapytanie. Reszta strony tego nie nadrobi.',
      'Budujemy na Next.js 14+ i TypeScript. Landing page startuje od $150 (ok. 600 zł przy kursie ok. 4 zł/$), typowo w 1–2 tygodnie. Treści i ceny zmieniasz w panelu.',
      'W pakiecie: Google Analytics, Search Console, formularz do Telegrama lub e-maila, sitemap.xml i SSL. Przykłady z rynku PL: detailing EMARO Auto Care w Warszawie oraz zapisy Nieznany Piekarz z płatnością Przelewy24.',
      'Strona firmowa zwykle 2–4 tygodnie, sklep — od 4 tygodni. Budżet i etapy ustalamy po briefie; widełki w USD i orientacyjnie w PLN są w tabeli poniżej.',
    ],
    whatWeDoTitle: 'Typy stron',
    whatWeDoItems: [
      {
        title: 'Landing page',
        body: 'Strona jednostronicowa nastawiona na sprzedaż: oferta, opinie, przycisk kontaktu. Świetny na start produktu lub kampanie płatne.',
      },
      {
        title: 'Strona wizytówka',
        body: '3–6 podstron: usługi, o nas, realizacje, kontakt — zestaw informacji, który szybko buduje zaufanie.',
      },
      {
        title: 'Strona firmowa',
        body: 'Rozbudowana struktura, blog, FAQ, integracje CRM i czatu — skalowalna bez przepisywania wszystkiego od zera.',
      },
      {
        title: 'Sklep internetowy',
        body: 'Katalog, filtry, koszyk, finalizacja zamówienia, płatności, konto klienta, panel admina, opcjonalna synchronizacja stanów.',
      },
      {
        title: 'Strona dla eksperta',
        body: 'Marka osobista z rezerwacją (Google Calendar, Calendly lub moduł dedykowany).',
      },
    ],
    techTitle: 'Technologie',
    techLines: [
      'Frontend: Next.js 14+, React, TypeScript',
      'Style: Tailwind CSS, CSS Modules, styled-components — wg projektu',
      'CMS: Sanity, Strapi, Contentful lub własny panel',
      'Hosting: Vercel, DigitalOcean, Hetzner',
      'Serwer: Ubuntu, Nginx, PM2, SSL (Let’s Encrypt)',
      'Bazy: PostgreSQL, MongoDB',
    ],
    faqTitle: 'FAQ',
    faq: [
      { question: 'Ile kosztuje strona pod klucz?', answer: priceFaq },
      {
        question: 'Jak długo trwa realizacja?',
        answer:
          'Landing page: 1–2 tygodnie po uzgodnionym zakresie. Strona wizytówka: 1–2 tygodnie. Strona firmowa: 2–4 tygodnie. Sklep zależy od integracji — opisujemy harmonogram w ofercie.',
      },
      {
        question: 'Czy pomagacie w SEO po wdrożeniu?',
        answer:
          'Wdrażamy fundamenty techniczne. Dalsze treści i linkowanie — osobny zakres, jeśli potrzebujesz wzrostu.',
      },
      {
        question: 'Czy można zamówić sam design lub sam kod?',
        answer:
          'Tak — projekt w Figmie, wdrożenie z gotowych makiet lub optymalizacja istniejącej witryny.',
      },
      {
        question: 'Czy utrzymujecie strony po starcie?',
        answer:
          'Tak — pakiety utrzymania: aktualizacje, monitoring, drobne zmiany i rozwój funkcji.',
      },
    ],
    websitesExtras: {
      scopeTitle: 'Co zwykle obejmuje wdrożenie',
      scopeItems: [
        'Analiza niszy i konkurentów',
        'Makiety i prototyp w Figma',
        'Projekt wizualny zgodny z marką',
        'Wdrożenie responsywne',
        'SEO: meta, sitemap.xml, robots.txt',
        'Optymalizacja wydajności (Core Web Vitals)',
        'Formularze do Telegrama lub e-maila',
        'Google Analytics i Search Console',
        'Wdrożenie z SSL',
        'Przekazanie dostępów i szkolenie',
        'Opieka po wdrożeniu — wg umowy',
      ],
    },
  },
  design: {
    audienceSection: {
      title: 'Design z nami',
      titleAccent: 'jeśli:',
      items: [
        'Startujesz z produktem lub rebrandingiem i potrzebujesz logo oraz systemu wizualnego',
        'Strona lub aplikacja wygląda przestarzałe — potrzebny nowoczesny UI/UX',
        'Potrzebujesz makiet w Figmie z dobrym przekazaniem programistom',
        'Druk i social media wymagają spójnej palety i typografii',
        'Masz zespół developerski — potrzebujesz specyfikacji i komponentów',
        'Chcesz spójności marki na wszystkich punktach styku',
      ],
    },
    aboutParagraphs: [
      'Design buduje zaufanie zanim użytkownik przeczyta tekst. Chaos wizualny sygnalizuje nieprofesjonalizm — porządkujemy to procesem i pakietem plików.',
      'TeleBots: projektowanie logo i identyfikacji wizualnej dla firm, UI/UX stron i aplikacji, gotowe zestawy w Figmie. Projektant z doświadczeniem w e-commerce, B2B, medycynie, edukacji, HoReCa.',
      'Projektujemy interfejsy pod cel: hierarchia, kolor i typografia wspierają konwersję i rozpoznawalność.',
    ],
    whatWeDoTitle: 'Zakres usług designu',
    whatWeDoItems: [
      {
        title: 'Logo i identyfikacja wizualna',
        body: 'Koncepcje, iteracje, paleta, typografia, wzory, ikony. Pliki AI, SVG, PNG (jasny/ciemny).',
      },
      {
        title: 'Księga znaku',
        body: 'Zasady użycia logo, kolorów, typografii, odstępów, zakazów. Szablony pod social i prezentacje.',
      },
      {
        title: 'UI/UX stron',
        body: 'Wireframe’y do pełnego UI w Figmie (desktop + mobile), auto-layout, komentarze dla programistów.',
      },
      {
        title: 'UI/UX dla Telegram Web App',
        body: 'Ekrany zgodne z ograniczeniami platformy iOS/Android, biblioteka komponentów.',
      },
      {
        title: 'Szablony social',
        body: 'Posty, stories, okładki, highlighty w jednym stylu marki.',
      },
      {
        title: 'Materiały drukowane',
        body: 'Wizytówki, ulotki, bannery, prezentacje — pliki pod druk (CMYK, 300 dpi, spady).',
      },
    ],
    techTitle: 'Narzędzia i przekazanie',
    techLines: [
      'Figma: prototypy, UI kit, auto-layout',
      'Illustrator / Photoshop: logo i print',
      'Komponenty i zmienne dla przewidywalnego wdrożenia',
      'Dopasowanie do istniejącej księgi znaku, jeśli jest',
    ],
    faqTitle: 'FAQ',
    faq: [
      { question: 'Ile kosztuje projekt logo dla firmy?', answer: priceFaq },
      {
        question: 'W jakich formatach dostanę pliki?',
        answer: 'AI/SVG/PNG/PDF dla identyfikacji; projekt Figma z komponentami dla UI/UX.',
      },
      {
        question: 'Czy macie portfolio?',
        answer: 'Tak — sekcja portfolio na stronie z przykładami brandingu i UI.',
      },
      {
        question: 'Jak długo trwa projekt logo?',
        answer: 'Zależy od rund i zakresu — ustalamy po briefie; orientacje w tabeli poniżej.',
      },
      {
        question: 'Czy odświeżacie istniejące logo?',
        answer: 'Tak — aktualizacja kształtu pod digital, typografia, eksport nowych pakietów.',
      },
      {
        question: 'Pakiety MVP dla startupów?',
        answer: 'Tak — kompaktowe zestawy logo + baza stylu + projekt landing page lub aplikacji.',
      },
    ],
    designExtras: {
      processTitle: 'Nasz proces',
      processItems: [
        'Brief: formularz lub rozmowa — cele i ograniczenia',
        'Analiza: rynek, konkurencja, odbiorcy',
        'Koncepcje: 2–3 kierunki do wyboru',
        'Dopracowanie: iteracje do finału',
        'Przekazanie: pliki, wytyczne, komponenty Figma',
      ],
    },
  },
  apps: {
    audienceSection: {
      title: 'Tworzenie aplikacji pasuje',
      titleAccent: 'jeśli:',
      items: [
        'Potrzebujesz aplikacji na iOS i Android z jednym backendem',
        'Startujesz MVP: katalog, konto, zapytania lub płatności',
        'Chcesz push, logowanie i analitykę od pierwszej wersji',
        'Planujesz publikację w App Store i Google Play',
        'Potrzebujesz integracji z CRM, płatnościami, API strony lub bota',
        'Szukasz zespołu od briefu i prototypu do publikacji w sklepach z aplikacjami',
      ],
    },
    aboutParagraphs: [
      'Aplikacja mobilna dla firmy to kanał, który zawsze jest w kieszeni klienta: push, szybki dostęp do konta, płatności bez zbędnych kart przeglądarki. Budujemy MVP, by sprawdzić pomysł — nie rok „idealnego” produktu.',
      'Typowe technologie: React Native lub Flutter na iOS i Android z jednego kodu; moduły natywne gdy trzeba. Backend, panel i analityka idą w tym samym cyklu co ekrany.',
      'Po wdrożeniu pomagamy z aktualizacjami, weryfikacją w sklepach z aplikacjami i nowymi funkcjami — nie znikamy po przekazaniu.',
    ],
    whatWeDoTitle: 'Co obejmuje tworzenie aplikacji',
    whatWeDoItems: [
      {
        title: 'MVP do sprawdzenia pomysłu',
        body: 'Kluczowe ekrany, logowanie, podstawowa analityka. Szybka ścieżka do TestFlight / testów wewnętrznych Play.',
      },
      {
        title: 'Aplikacja produktowa',
        body: 'Katalog, konto osobiste, płatności, CRM/API, panel treści i role użytkowników.',
      },
      {
        title: 'Push i retencja',
        body: 'Firebase / APNs: powiadomienia transakcyjne i marketingowe z segmentacją.',
      },
      {
        title: 'Publikacja w App Store i Google Play',
        body: 'Wersje produkcyjne, opisy, zrzuty ekranu i pomoc przy weryfikacji w App Store i Google Play.',
      },
      {
        title: 'Integracje',
        body: 'Płatności, Twoja strona, bot Telegram, CRM — wspólna logika zamówień i statusów.',
      },
      {
        title: 'Wsparcie po wdrożeniu',
        body: 'Aktualizacje SDK, drobne funkcje, monitoring awarii i kolejne wersje.',
      },
    ],
    techTitle: 'Technologie',
    techLines: [
      'React Native lub Flutter — wieloplatformowo na iOS i Android',
      'Swift / Kotlin — moduły natywne w razie potrzeby',
      'Node.js / Nest / Firebase — backend i realtime',
      'CI/CD: TestFlight, Play Console, GitHub Actions',
    ],
    faqTitle: 'Częste pytania',
    faq: [
      {
        question: 'Ile kosztuje stworzenie aplikacji mobilnej?',
        answer: priceFaq,
      },
      {
        question: 'React Native, Flutter czy aplikacja natywna?',
        answer:
          'Dla większości biznesowych MVP polecamy cross-platform: szybciej i taniej utrzymać jeden kod. Native — gdy potrzebne głębokie API systemowe lub UX pod platformę.',
      },
      {
        question: 'Jak długo trwa MVP?',
        answer:
          'Typowo 4–8 tygodni w zależności od ekranów i integracji. Termin ustalamy po briefie.',
      },
      {
        question: 'Czy publikujecie w App Store i Google Play?',
        answer:
          'Tak. Pomagamy z kontami deweloperskimi, buildami, metadanymi i moderacją.',
      },
      {
        question: 'Czy można zacząć od designu?',
        answer:
          'Tak. UI/UX w Figma osobno lub razem z programowaniem — mniej poprawek po starcie kodu.',
      },
    ],
  },
  crm: {
    audienceSection: {
      title: 'Dedykowany system CRM',
      titleAccent: 'pasuje, jeśli:',
      items: [
        'Masz wymagania, których nie ma w uniwersalnym SaaS „dla wszystkich”',
        'Potrzebujesz własnych encji i modułów pod proces Twojej firmy',
        'Role dostępu muszą odzwierciedlać działy i strefy odpowiedzialności',
        'Zapytania z bota, strony i poczty muszą trafiać do Twoich pól',
        'Na dashboardzie — Twoje KPI, a nie szablonowe widżety z pudełka',
        'Kod i dane zostają u Ciebie na dalszy rozwój',
      ],
    },
    aboutParagraphs: [
      'Tworzymy dedykowane systemy CRM dla firm: najpierw ustalamy nietypowe wymagania, potem składamy moduły, role i integracje pod ten proces — nie odwrotnie.',
      'Typowe potrzeby, które realizujemy: osobne strefy robocze (np. farm + CRM), katalog produktów + kolejka zapytań, KPI sprzedaży i marketingu, program poleceń, ewidencja czasu/projektów, niestandardowe ACL, API i migracja z Excel lub obcego SaaS.',
      'Realizacje Lumen, AdFocus i Elf Duck — trzy różne firmy z różnymi specyfikacjami. Wspólne: system odwzorowuje ich proces 1:1, dane nie giną w czatach, kod należy do klienta.',
    ],
    whatWeDoTitle: 'Jakie nietypowe potrzeby realizujemy',
    whatWeDoItems: [
      {
        title: 'Moduły pod niszę firmy',
        body: 'Nie tylko „leady i transakcje”: katalog i zapytania, strefa farm, SKU-insights, ewidencja godzin, referral — tego nie ma w pudełku, ale jest w Twoim procesie.',
      },
      {
        title: 'Role i strefy dostępu',
        body: 'Superadmin, menedżer, wykonawca, osobne działy. Kto widzi sprzedaż, kto tylko swój moduł. Bez „wszyscy w jednej tabeli”.',
      },
      {
        title: 'Dashboard pod Twoje KPI',
        body: 'Przychód, powtórne zakupy, aktywni klienci, kolejka zapytań — widżety z briefu, bez abonamentu za zbędne bloki SaaS.',
      },
      {
        title: 'Integracje z narzędziami, których już używasz',
        body: 'Bot Telegram, formularze strony, email, płatności, Google Sheets, zewnętrzne API — statusy synchronizują się bez ręcznego kopiowania.',
      },
      {
        title: 'Migracja z arkuszy i SaaS',
        body: 'Przenosimy klientów, deale i historię z Excel / Sheets / innej CRM do Twojego nowego systemu z weryfikacją pól.',
      },
      {
        title: 'Kod i rozwój u Ciebie',
        body: 'Repozytorium, BD, dokumentacja. Po starcie dodajemy moduły pod nowe wymagania firmy — bez vendor lock-in.',
      },
    ],
    techTitle: 'Technologie',
    techLines: [
      'Backend: FastAPI, Flask, Node.js / Nest — według specyfikacji firmy',
      'UI: HTMX/Jinja lub React/Next dla dedykowanego panelu',
      'BD: PostgreSQL z migracjami',
      'Auth: role i ACL na sekcje / strefy',
      'Integracje: Telegram, SMTP/Gmail, webhooks REST',
    ],
    faqTitle: 'Częste pytania',
    faq: [
      {
        question: 'Ile kosztuje system CRM dla firmy?',
        answer: priceFaq,
      },
      {
        question: 'Czym dedykowany CRM różni się od gotowego programu CRM, np. AmoCRM lub Bitrix?',
        answer:
          'Pudełko jest szybsze na start, ale dopasowuje Cię do swoich pól. CRM na zamówienie jest potrzebny przy unikalnych modułach, rolach, strefach lub integracjach — jak w przypadku Lumen, AdFocus i Elf Duck.',
      },
      {
        question: 'Jakie nietypowe projekty już realizowaliście?',
        answer:
          'Osobne strefy farm+CRM z 4 rolami; admin studia (katalog, zapytania, media, ACL); panel e-commerce z KPI sprzedaży i marketingu, programem poleceń i analizą SKU; migracje z arkuszy i API dla sąsiednich serwisów.',
      },
      {
        question: 'Kiedy będzie gotowa pierwsza wersja?',
        answer:
          'Typowo 3–8 tygodni po briefie wymagań i uzgodnionej liście modułów.',
      },
      {
        question: 'Kto jest właścicielem kodu i danych?',
        answer:
          'Ty. Przekazujemy repozytorium, dostępy do serwera/BD i krótką dokumentację dla zespołu.',
      },
    ],
  },

};
