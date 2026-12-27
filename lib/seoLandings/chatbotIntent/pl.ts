import { buildChatbotIntentLanding, type ChatbotIntentLocale, type ChatbotIntentSlug } from './build';
import type { SeoLandingCopy } from '../types';

/** Etykiety nawigacji to UI, nie treść strony — mogą być wspólne. */
const LABELS = {
  relatedServiceLabel: 'Wszystkie chatboty',
  pricingLabel: 'Cennik',
  portfolioLabel: 'Portfolio',
  contactLabel: 'Kontakt',
} as const;

type IntentBody = Omit<ChatbotIntentLocale, keyof typeof LABELS>;

/** „kup chatboty” — zamiar zakupu gotowego rozwiązania pod klucz. */
const BUY_BODY: IntentBody = {
  benefitsTitle: 'Co dokładnie kupujesz',
  benefits: [
    'Bot zbudowany pod Twój proces, a nie szablon z konstruktora z opłatą miesięczną',
    'Kod źródłowy i wszystkie dostępy zostają u Ciebie — bez uzależnienia od wykonawcy',
    'Przyjmowanie płatności w czacie: Stripe, Przelewy24 lub krypto',
    'Połączenie z CRM, Google Sheets i wewnętrznymi API Twojego zespołu',
    'Panel admina do zmiany tekstów, pakietów i mailingów bez programisty',
    'Poprawki gwarancyjne po starcie oraz instrukcja dla zespołu',
  ],
  audienceTitle: 'Kiedy warto kupić gotowe rozwiązanie',
  audience: [
    'Konstruktory były już testowane — pojawiły się limity i stałe opłaty',
    'Bot musi działać na konkretną datę startu lub kampanii',
    'Nie ma własnego programisty, który utrzyma rozwiązanie',
    'Zapytania z Instagrama, reklam i strony trzeba zebrać w jednym kanale',
    'Chcesz przyjmować płatności bez osobnej strony kasowej',
    'Potrzebujesz jasnego zakresu i stałej kwoty przed startem prac',
  ],
  deliverablesTitle: 'Co obejmuje zakup',
  deliverables: [
    { title: 'Scenariusz i teksty', text: 'Mapa dialogu, gałęzie, treść przycisków i kryteria skutecznego leada.' },
    { title: 'Bot na produkcji', text: 'Wdrożony bot z bazą danych, logami i monitoringiem działania.' },
    { title: 'Kod i dostępy', text: 'Repozytorium, tokeny i dokumentacja przekazywane po odbiorze.' },
    { title: 'Szkolenie zespołu', text: 'Pokazujemy, jak zmieniać treści i czytać statystyki. Jesteśmy dostępni w pierwszych tygodniach.' },
  ],
  useCasesTitle: 'Co klienci kupują najczęściej',
  useCases: [
    { title: 'Bot leadowy', text: 'Menu usług, formularz kontaktu, natychmiastowe powiadomienie handlowca.' },
    { title: 'Sprzedaż w czacie', text: 'Katalog, koszyk, płatność i status zamówienia bez wychodzenia z rozmowy.' },
    { title: 'Klub subskrypcyjny', text: 'Płatność za dostęp, automatyczne odnowienie, nadawanie i odbieranie dostępu.' },
    { title: 'Chatbot wsparcia', text: 'Odpowiedzi na powtarzalne pytania i przekazanie trudnych spraw człowiekowi.' },
  ],
  showcaseTitle: 'Chatboty już przekazane klientom',
  showcaseIntro: 'Wdrożenia pod klucz: sprzedaż z płatnościami, zapytania i automatyzacja obsługi.',
  showcaseCaptions: [
    'Chatbot sprzedażowy z płatnością',
    'Chatbot subskrypcji i dostępu',
    'Automatyzacja zapytań w czacie',
  ],
  stats: [
    { value: '200+', label: 'wdrożonych projektów' },
    { value: 'od $100', label: 'bot pod klucz' },
    { value: '3–10 dni', label: 'do przekazania' },
    { value: '100%', label: 'kod własnością klienta' },
  ],
  sections: [
    {
      title: 'Gotowy bot czy konstruktor — co wybrać',
      paragraphs: [
        'Konstruktory sprawdzają się przy prostym menu i testowaniu pomysłu. Gdy pojawiają się płatności, własna baza klientów lub nietypowa logika, zaczynają się obejścia i opłaty za każdą integrację.',
        'Rozwój na zamówienie kosztuje więcej na starcie, ale kod i dane należą do Ciebie. Bot rośnie razem z firmą, zamiast zatrzymywać się na limicie planu.',
      ],
    },
  ],
  processTitle: 'Jak wygląda zakup',
  processSteps: [
    { title: 'Brief i wycena', text: 'Omawiamy zadanie i ustalamy zakres oraz kwotę przed rozpoczęciem prac.' },
    { title: 'Tworzenie i demo', text: 'Pokazujemy działającego bota na etapach pośrednich — korygujesz przed startem.' },
    { title: 'Przekazanie i gwarancja', text: 'Oddajemy dostępy, kod i instrukcję. Poprawki gwarancyjne po uruchomieniu.' },
  ],
  midCtaText: 'Powiedz, jaki proces zautomatyzować — dobierzemy gotowy format i podamy kwotę.',
  ctaText: 'Zostaw kontakt: zakres prac i cenę wyślemy w ciągu 24 godzin.',
};

/** „cena rozwoju chatbotów” — zamiar poznania budżetu przed startem. */
const PRICE_BODY: IntentBody = {
  benefitsTitle: 'Z czego składa się cena',
  benefits: [
    'Liczba gałęzi dialogu i ekranów, które trzeba zaprojektować',
    'Integracje: bramka płatności, CRM, magazyn, zewnętrzne API — każda dokłada godzin',
    'Praca z danymi: własna baza, konta użytkowników, historia zamówień',
    'Moduł AI i baza wiedzy, jeśli potrzebne są swobodne odpowiedzi zamiast przycisków',
    'Wersje językowe interfejsu bota i panelu administracyjnego',
    'Forma wsparcia po starcie: pojedyncze poprawki czy stała opieka miesięczna',
  ],
  audienceTitle: 'Komu przyda się to zestawienie',
  audience: [
    'Planujesz budżet kwartalny i potrzebujesz realnych widełek',
    'Porównujesz oferty wykonawców i chcesz zrozumieć różnicę w cenach',
    'Dostałeś wycenę, która wygląda na zawyżoną albo podejrzanie niską',
    'Musisz uzasadnić wydatek zarządowi lub inwestorowi',
    'Wybierasz między MVP teraz a pełną wersją później',
    'Chcesz policzyć koszt utrzymania, a nie tylko samego wdrożenia',
  ],
  deliverablesTitle: 'Co otrzymujesz razem z wyceną',
  deliverables: [
    { title: 'Rozbicie na etapy', text: 'Ile godzin zajmuje scenariusz, development, integracje i testy.' },
    { title: 'Kilka wariantów zakresu', text: 'Minimalne MVP, wersja robocza i rozszerzona — każda z własną kwotą.' },
    { title: 'Lista wykluczeń', text: 'Hosting, płatne API i treści — żeby faktura nie zaskoczyła.' },
    { title: 'Termin ważności oferty', text: 'Utrzymujemy cenę przez ustalony okres, gdy podejmujesz decyzję.' },
  ],
  useCasesTitle: 'Orientacyjne budżety według typu bota',
  useCases: [
    { title: 'Bot leadowy — od $100', text: 'Menu, formularz zgłoszenia, powiadomienie handlowca, podstawowe statystyki.' },
    { title: 'Bot z płatnościami — od $200', text: 'Katalog, koszyk, bramka płatnicza i potwierdzenie zamówienia.' },
    { title: 'Bot z CRM — od $300', text: 'Synchronizacja szans sprzedaży, segmenty klientów, automatyczne mailingi.' },
    { title: 'AI i złożona logika — wg specyfikacji', text: 'Baza wiedzy, role, konta użytkowników i zewnętrzne API.' },
  ],
  showcaseTitle: 'Projekty w różnych budżetach',
  showcaseIntro: 'Od prostego bota leadowego po systemy z płatnościami i panelem — przykłady z różnych przedziałów cenowych.',
  showcaseCaptions: [
    'TradeGround — złożona logika i role',
    'Bot z płatnościami i subskrypcjami',
    'Automatyzacja zapytań w średnim budżecie',
  ],
  stats: [
    { value: 'od $100', label: 'bot leadowy' },
    { value: 'od $200', label: 'bot z płatnościami' },
    { value: '24h', label: 'na wycenę' },
    { value: '0', label: 'ukrytych dopłat' },
  ],
  sections: [
    {
      title: 'Dlaczego podobne boty kosztują różnie',
      paragraphs: [
        'Dwie oferty na „bota z płatnościami” potrafią różnić się trzykrotnie. Różnica zwykle nie leży w stawce, tylko w zakresie: czy w ogóle policzono testy płatności, obsługę błędów, logi, panel admina i dokumentację.',
        'Pokazujemy kalkulację etapami, żeby było widać, za co dokładnie płacisz. Przy ograniczonym budżecie usuwamy to, co opcjonalne, i wracamy do tego po pierwszych sprzedażach.',
      ],
    },
  ],
  processTitle: 'Jak liczymy koszt',
  processSteps: [
    { title: 'Brief 20–30 minut', text: 'Ustalamy cel, scenariusz, integracje i spodziewaną liczbę zgłoszeń.' },
    { title: 'Wycena etapami', text: 'Wysyłamy rozbicie godzin i widełki budżetu z wariantami zakresu.' },
    { title: 'Zapis w umowie', text: 'Ustaloną kwotę i terminy utrwalamy — dopłaty tylko za nowe zadania.' },
  ],
  midCtaText: 'Opisz zadanie — wrócimy z budżetem rozbitym na etapy.',
  ctaText: 'Wyślemy wycenę z kilkoma wariantami zakresu w ciągu 24 godzin.',
};

/** „chatbot na zamówienie” — zamiar zbudowania nietypowego rozwiązania. */
const ORDER_BODY: IntentBody = {
  benefitsTitle: 'Czym bot na zamówienie różni się od szablonu',
  benefits: [
    'Scenariusz piszemy pod Twój lejek, zamiast dopasowywać proces do gotowca',
    'Dowolna logika: kalkulacje, warunki, role, ograniczenia czasowe lub regionalne',
    'Integracja z tym, co już działa w firmie — od księgowości po własne API',
    'Struktura i ton komunikatów zgodne z Twoją marką',
    'Obciążenie i bezpieczeństwo projektowane pod realną liczbę rozmów',
    'Rozwój etapami: najpierw MVP, potem moduły według priorytetu',
  ],
  audienceTitle: 'Kiedy potrzebne jest rozwiązanie na zamówienie',
  audience: [
    'Proces sprzedaży ma nietypowe kroki, których nie obsługują gotowe narzędzia',
    'Potrzebna integracja z wewnętrznym systemem księgowym lub własnym API',
    'Bot musi obsłużyć kilka ról: klient, pracownik, administrator',
    'Kalkulacje dzieją się w bocie: cena, dostawa, rabaty, stany magazynowe',
    'Planujesz rozwijać produkt i dokładać moduły w ciągu roku',
    'Liczy się kontrola dostępów, logowanie i trzymanie danych po Twojej stronie',
  ],
  deliverablesTitle: 'Co obejmuje zamówienie',
  deliverables: [
    { title: 'Specyfikacja techniczna', text: 'Scenariusze, role, dane i integracje spisane i zatwierdzone przed rozpoczęciem programowania.' },
    { title: 'Praca w sprintach', text: 'Pokazujemy efekt co tydzień, a Ty korygujesz priorytety w trakcie.' },
    { title: 'Testy obciążeniowe', text: 'Sprawdzamy zachowanie przy szczytowym ruchu i awariach usług zewnętrznych.' },
    { title: 'Opieka po wdrożeniu', text: 'Monitoring, aktualizacje zależności i nowe moduły jako osobne zadania.' },
  ],
  useCasesTitle: 'Przykłady botów na zamówienie',
  useCases: [
    { title: 'Marketplace w czacie', text: 'Sprzedawcy, oferty, transakcje, prowizja i spory rozstrzygane w chatbocie.' },
    { title: 'Usługi z dojazdem', text: 'Zgłoszenie, dobór specjalisty, kalkulacja ceny i status realizacji.' },
    { title: 'Chatbot wewnętrzny firmy', text: 'Wnioski pracowników, akceptacje, raporty i powiadomienia dla kierownictwa.' },
    { title: 'Chatbot z kontem klienta', text: 'Historia zamówień, saldo, dokumenty i ponowny zakup jednym kliknięciem.' },
  ],
  showcaseTitle: 'Chatboty zbudowane od zera',
  showcaseIntro: 'Nietypowe scenariusze z rolami, kalkulacjami i integracjami pod konkretny biznes.',
  showcaseCaptions: [
    'TradeGround — role, transakcje i prowizja',
    'Bot z kalkulacjami i kontem klienta',
    'Integracja z systemami wewnętrznymi',
  ],
  stats: [
    { value: 'od $100', label: 'bot na zamówienie' },
    { value: '3–10 dni', label: 'MVP' },
    { value: '2–4 tygodnie', label: 'złożone integracje' },
    { value: '24h', label: 'na odpowiedź' },
  ],
  sections: [
    {
      title: 'Trzy przykłady ceny bota Telegram',
      paragraphs: [
        'LITE $100–200 (ok. 400–800 zł): bot FAQ i do zapytań — powitanie, odpowiedzi na typowe pytania, przycisk do konsultanta. Typowo 1–2 tygodnie.',
        'PRO $200–300 (ok. 800–1 200 zł): katalog albo zapis, płatność (Stripe, Przelewy24 lub inna bramka) i zapis do CRM lub Google Sheets. Zwykle 2–4 tygodnie.',
        'CUSTOM od $300 (ok. 1 200 zł+): role, kalkulacje, konto klienta, kilka integracji. Termin po specyfikacji; złożone wdrożenia często 2–4 tygodnie od uzgodnionego zakresu.',
      ],
    },
    {
      title: 'Czego ta strona nie obejmuje',
      paragraphs: [
        'Nie ma tu cennika stron landing page, sklepów ani projektów graficznych — to jest na stronie /pl/pricing. Tu zostaje wyłącznie koszt bota Telegram na zamówienie i przykłady zakresu.',
      ],
    },
  ],
  processTitle: 'Jak zamówić bota',
  processSteps: [
    { title: 'Rozmowa i specyfikacja', text: 'Analizujemy proces i spisujemy scenariusze, role oraz integracje.' },
    { title: 'Prototyp scenariusza', text: 'Pokazujemy strukturę dialogu przed napisaniem kodu — zmiany na tym etapie są bezpłatne.' },
    { title: 'Start i rozwój', text: 'Uruchamiamy, obserwujemy realne rozmowy i dopracowujemy na podstawie danych.' },
  ],
  midCtaText: 'Opowiedz o procesie — zaproponujemy strukturę bota, termin i koszt.',
  ctaText: 'Opisz zadanie: plan prac i koszt wrócą do Ciebie w 24 godziny.',
};

const FAQ_TAIL_PL = [
  {
    question: 'Ile trwa tworzenie bota?',
    answer: 'MVP często 3–10 dni. Złożone integracje — 2–4 tygodnie. Odpowiedź w 24h.',
  },
  {
    question: 'Płatności i CRM?',
    answer: 'Tak — bramki płatności i CRM/arkusze pod Twój proces sprzedaży.',
  },
  {
    question: 'Własny serwer?',
    answer: 'Doradzimy hosting; większość botów biznesowych działa na stabilnym VPS.',
  },
];

export const PL_CHATBOT_INTENT: Record<ChatbotIntentSlug, SeoLandingCopy> = {
  'chatbots-buy': buildChatbotIntentLanding(
    { ...LABELS, ...BUY_BODY },
    {
      metaTitle: 'Chatbot dla firmy — kup gotowe wdrożenie od 400 zł',
      metaDescription:
        'Kup chatbota dla firmy od $100 (ok. 400 zł): zapytania, płatności, CRM, AI. Kod i dostępy zostają u Ciebie. Darmowa konsultacja — TeleBots.',
      keywords: 'kup chatbota, chatbot dla firmy, chatbot biznesowy, cena chatbota, chatbot na zamówienie, TeleBots',
      h1: 'Kup chatbota dla firmy — od $100 (ok. 400 zł)',
      intro: 'Nie szablon z konstruktora — działający chatbot pod Twój proces sprzedaży i obsługi.',
      lead: 'Potrzebujesz gotowego narzędzia do obsługi zapytań, a nie masz własnych programistów? Projektujemy, budujemy, wdrażamy i przekazujemy razem z kodem i instrukcją.',
      breadcrumbLabel: 'Kup chatbota',
      faqTitle: 'FAQ: zakup chatbota',
      faq: [
        {
          question: 'Ile kosztuje chatbot?',
          answer: 'Prosty bot do zapytań od $100. Płatności, CRM — od $200–300 lub custom. Cena po briefie.',
        },
        {
          question: 'Czy kod zostaje u nas po zakupie?',
          answer:
            'Tak. Po odbiorze przekazujemy repozytorium, tokeny i dokumentację, więc nie jesteś od nas zależny przy dalszym utrzymaniu.',
        },
        ...FAQ_TAIL_PL,
      ],
      midCtaTitle: 'Chcesz bota pod swój scenariusz?',
      ctaTitle: 'Kup chatbota — wycena',
    }
  ),
  'chatbot-development-price': buildChatbotIntentLanding(
    { ...LABELS, ...PRICE_BODY },
    {
      metaTitle: 'Ile kosztuje chatbot? Cennik od 400 zł',
      metaDescription:
        'Ile kosztuje chatbot dla firmy? Od $100 (ok. 400 zł). Widełki według typu bota: zapytania, płatności, CRM, AI. Z czego składa się cena — TeleBots.',
      keywords: 'ile kosztuje chatbot, chatbot cennik, cena chatbota, koszt chatbota, TeleBots',
      h1: 'Ile kosztuje chatbot? Cena od $100 (ok. 400 zł)',
      intro: 'Przejrzyste widełki cenowe tworzenia chatbotów dla firm.',
      lead: 'Poniżej: co realnie kształtuje cenę chatbota, orientacyjne widełki według typu bota i sposób liczenia wyceny.',
      breadcrumbLabel: 'Cena chatbota',
      faqTitle: 'FAQ: cena chatbotów',
      faq: [
        {
          question: 'Ile kosztuje stworzenie chatbota?',
          answer: 'LITE od $100. PRO od $200–300. CUSTOM wg specyfikacji.',
        },
        {
          question: 'Co wchodzi w cenę?',
          answer: 'Scenariusz, kod, deploy, podstawowe integracje, dokumentacja.',
        },
        {
          question: 'Czy cena może się zmienić w trakcie?',
          answer:
            'Ustalony zakres jest zapisany w umowie. Kwota zmienia się tylko wtedy, gdy dokładasz zadania spoza pierwotnej specyfikacji.',
        },
        ...FAQ_TAIL_PL.slice(0, 2),
      ],
      midCtaTitle: 'Potrzebujesz dokładnej wyceny?',
      ctaTitle: 'Sprawdź cenę chatbota',
    }
  ),
  'telegram-bot-order-price': buildChatbotIntentLanding(
    { ...LABELS, ...ORDER_BODY },
    {
      metaTitle: 'Ile kosztuje bot Telegram? Cena od 400 zł',
      metaDescription:
        'Ile kosztuje bot Telegram na zamówienie: LITE $100–200, PRO $200–300, CUSTOM od $300. Przykłady zakresu i terminów — TeleBots.',
      keywords: 'cena bota telegram, bot telegram na zamówienie, koszt bota telegram, TeleBots',
      h1: 'Ile kosztuje bot Telegram na zamówienie?',
      intro: 'Tu jest tylko wycena bota Telegram: pakiety, przykłady zakresu i terminy. Ceny stron i sklepów znajdziesz w osobnym cenniku.',
      lead: 'Jeśli pytasz „ile kosztuje bot Telegram”, poniżej są trzy poziomy ceny i przykłady, co wchodzi w każdy z nich — bez tabel stron www.',
      breadcrumbLabel: 'Chatbot na zamówienie',
      faqTitle: 'FAQ: chatbot na zamówienie',
      faq: [
        {
          question: 'Ile kosztuje chatbot na zamówienie?',
          answer: 'Od $100 za prosty chatbot do zapytań. Płatności, CRM — od $200–300.',
        },
        {
          question: 'Co wpływa na koszt?',
          answer: 'Gałęzie dialogu, integracje, języki, moduł AI, terminy i wsparcie.',
        },
        {
          question: 'Czy można zacząć od MVP i rozwijać później?',
          answer:
            'Tak, to najczęstsza ścieżka. Wersję bazową uruchamiamy w 3–10 dni, potem dokładamy moduły według priorytetu i danych z realnych rozmów.',
        },
        ...FAQ_TAIL_PL,
      ],
      midCtaTitle: 'Potrzebujesz chatbota na zamówienie?',
      ctaTitle: 'Zamów chatbota — wycena',
    }
  ),
};
