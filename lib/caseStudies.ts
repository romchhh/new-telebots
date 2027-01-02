import type { Language } from '@/components/translations';

export type CaseStudyStat = { value: string; label: string };

export type CaseStudySection = {
  eyebrow: string;
  title: string;
  lead: string;
  items: string[];
};

export type CaseStudyCopy = {
  breadcrumbLabel: string;
  /** Document <title> when it must differ from visible <h1> / heroTitle */
  seoTitle?: string;
  heroTitle: string;
  heroLead: string;
  visitSite: string;
  challenge: CaseStudySection;
  solution: CaseStudySection;
  outcome: {
    eyebrow: string;
    title: string;
    text: string;
  };
  relatedTitle: string;
  relatedCta: string;
  stats: CaseStudyStat[];
  technologies?: {
    eyebrow: string;
    title: string;
    lead: string;
    items: string[];
  };
};

export type CaseStudyDefinition = {
  id: string;
  liveUrl?: string;
  mainImage: string;
  portfolioCategory: 'chatbots' | 'websites';
  /** Посилання на пов’язаний продукт (наприклад бот ↔ сайт того ж бренду). */
  siblingCaseId?: string;
  copy: Record<Language, CaseStudyCopy>;
};

const RELATED: Record<Language, Pick<CaseStudyCopy, 'relatedTitle' | 'relatedCta'>> = {
  uk: { relatedTitle: 'Інші кейси', relatedCta: 'Усі кейси' },
  en: { relatedTitle: 'Other cases', relatedCta: 'All cases' },
  pl: { relatedTitle: 'Inne realizacje', relatedCta: 'Wszystkie realizacje' },
  ru: { relatedTitle: 'Другие кейсы', relatedCta: 'Все кейсы' },
};

export type CaseStudyLangBody = Omit<CaseStudyCopy, 'relatedTitle' | 'relatedCta'>;

export function withRelated(copy: Record<Language, CaseStudyLangBody>): Record<Language, CaseStudyCopy> {
  return {
    uk: { ...copy.uk, ...RELATED.uk },
    en: { ...copy.en, ...RELATED.en },
    pl: { ...copy.pl, ...RELATED.pl },
    ru: { ...copy.ru, ...RELATED.ru },
  };
}

const tradeground: CaseStudyDefinition = {
  id: 'tradeground-bot',
  liveUrl: 'https://t.me/TradeGroundBot',
  mainImage: '/portfolio/portfolio-tradeground-bot.jpg',
  portfolioCategory: 'chatbots',
  copy: withRelated({
    uk: {
      breadcrumbLabel: 'TradeGround',
      seoTitle: 'Кейс TradeGround: маркетплейс у Telegram',
      heroTitle: 'TradeGround — маркетплейс у Telegram: бот + міні-додаток',
      heroLead:
        'TradeGroundBot — повноцінний маркетплейс у Telegram: бот і міні-додаток, де можна продавати й купувати товари, не виходячи з месенджера. Ми зібрали каталог, профілі продавців, оплату через Monobank і адмінку в одній системі — як інструмент залучення та утримання користувачів.',
      visitSite: 'Відкрити бота',
      stats: [
        { value: '2', label: 'бот + міні-додаток' },
        { value: '1', label: 'оплата через Monobank' },
        { value: '↑', label: 'мультимовність і аналітика' },
        { value: '1', label: 'адмінка для модерації' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання проєкту TradeGround',
        lead:
          'Продавати й купувати в Telegram зручно, але без цілісної системи оголошення, оплата, модерація й профілі розсипаються між чатами й ручною роботою. Потрібен був продукт, який тримає весь сценарій маркетплейсу всередині месенджера.',
        items: [
          'Користувачі хочуть купувати й продавати, не залишаючи Telegram',
          'Потрібні каталог, фільтри, обране та профілі продавців в одному місці',
          'Оплата має бути простою — через Monobank',
          'Оголошення потребують модерації, розсилок і реферальної логіки',
          'Платні пакети для просування мають працювати без ручної рутини',
          'Система має масштабуватись і підтримувати мультимовність з аналітикою',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Розробка рішення для TradeGround',
        lead:
          'Зібрали маркетплейс із двох шарів: бот веде операції та комунікацію, міні-додаток — вітрину й навігацію по каталогу. Кожен блок закриває свою задачу в спільному сценарії.',
        items: [
          'Бот: оголошення, модерація, розсилки, реферали та платні пакети просування',
          'Міні-додаток: каталог, фільтри, обране, рекомендації та профілі продавців',
          'Оплата через Monobank у зрозумілому сценарії покупки',
          'Зручна адмін-панель для керування контентом і модерацією',
          'Мультимовність і аналітика для росту аудиторії',
          'Єдина логіка, щоб продавець і покупець залишались у Telegram від перегляду до угоди',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Простий, зрозумілий і масштабований маркетплейс у Telegram: каталог і профілі в міні-додатку, оголошення й монетизація в боті, оплата через Monobank і адмінка для команди. Користувач продає й купує, не виходячи з месенджера — з аналітикою та просуванням оголошень.',
      },
    },
    en: {
      breadcrumbLabel: 'TradeGround',
      seoTitle: 'TradeGround case: Telegram marketplace',
      heroTitle: 'TradeGround — Telegram marketplace: bot + mini app',
      heroLead:
        'TradeGroundBot is a full marketplace inside Telegram: a bot and a mini app where people sell and buy without leaving the messenger. Listings, seller profiles, Monobank payments and an admin panel live in one system — built for acquisition and retention.',
      visitSite: 'Open bot',
      stats: [
        { value: '2', label: 'bot + mini app' },
        { value: '1', label: 'Monobank payments' },
        { value: '↑', label: 'multilingual + analytics' },
        { value: '1', label: 'moderation admin' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Project challenge: TradeGround',
        lead:
          'Buying and selling in Telegram is convenient, but without a unified system listings, payments, moderation and profiles scatter across chats and manual work. The product had to keep the full marketplace journey inside the messenger.',
        items: [
          'Users want to buy and sell without leaving Telegram',
          'Catalog, filters, favorites and seller profiles needed to live in one place',
          'Payments had to stay simple — via Monobank',
          'Listings need moderation, broadcasts and referral logic',
          'Paid promotion packages should run without manual routine',
          'The system had to scale with multilingual support and analytics',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Solution built for TradeGround',
        lead:
          'We built the marketplace in two layers: the bot handles operations and communication; the mini app handles the storefront and catalog navigation. Each block owns one job in a shared flow.',
        items: [
          'Bot: listings, moderation, broadcasts, referrals and paid promotion packages',
          'Mini app: catalog, filters, favorites, recommendations and seller profiles',
          'Monobank payments in a clear purchase path',
          'Admin panel for content and moderation',
          'Multilingual setup and analytics for growth',
          'One journey so buyers and sellers stay in Telegram from browse to deal',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Result',
        text:
          'A simple, clear and scalable Telegram marketplace: catalog and profiles in the mini app, listings and monetization in the bot, Monobank payments and an admin for the team. Users sell and buy without leaving the messenger — with analytics and listing promotion.',
      },
    },
    pl: {
      breadcrumbLabel: 'TradeGround',
      seoTitle: 'Marketplace w Telegramie dla TradeGround',
      heroTitle: 'TradeGround — marketplace w Telegramie: bot i mini aplikacja',
      heroLead:
        'TradeGroundBot to pełny marketplace w Telegramie: bot i mini aplikacja, w których można sprzedawać i kupować bez wychodzenia z komunikatora. Ogłoszenia, profile, płatności Monobank i panel administratora w jednym systemie.',
      visitSite: 'Otwórz bota',
      stats: [
        { value: '2', label: 'bot + mini aplikacja' },
        { value: '1', label: 'płatności Monobank' },
        { value: '↑', label: 'wiele języków i analityka' },
        { value: '1', label: 'panel moderacji' },
      ],
      challenge: {
        eyebrow: '/ WYZWANIE',
        title: 'Wyzwanie projektu TradeGround',
        lead:
          'Kupowanie i sprzedawanie w Telegramie jest wygodne, ale bez spójnego systemu ogłoszenia, płatności i profile rozpraszają się po czatach. Potrzebny był produkt, który utrzyma całą ścieżkę zakupową marketplace’u w komunikatorze.',
        items: [
          'Użytkownicy chcą kupować i sprzedawać bez wychodzenia z Telegrama',
          'Katalog, filtry, ulubione i profile sprzedawców w jednym miejscu',
          'Proste płatności przez Monobank',
          'Moderacja, mailingi i program partnerski',
          'Płatne pakiety promowania bez ręcznej obsługi',
          'Skalowanie, wielojęzyczność i analityka',
        ],
      },
      solution: {
        eyebrow: '/ ROZWIĄZANIE',
        title: 'Rozwiązanie dla TradeGround',
        lead:
          'Marketplace w dwóch warstwach: bot obsługuje operacje i komunikację, a mini aplikacja — witrynę i katalog. Każdy element ma jedno zadanie we wspólnej ścieżce.',
        items: [
          'Bot: ogłoszenia, moderacja, mailingi, partnerzy i płatne pakiety',
          'Mini aplikacja: katalog, filtry, ulubione, rekomendacje i profile',
          'Płatności Monobank w przejrzystej ścieżce zakupu',
          'Panel administratora do zarządzania treściami i moderacji',
          'Wielojęzyczność i analityka',
          'Jedna ścieżka od przeglądania do transakcji w Telegramie',
        ],
      },
      outcome: {
        eyebrow: '/ EFEKT',
        title: 'Efekt',
        text:
          'Prosty i skalowalny marketplace w Telegramie: katalog w mini aplikacji, ogłoszenia i monetyzacja w bocie, Monobank i panel dla zespołu. Użytkownik kupuje i sprzedaje bez wychodzenia z komunikatora.',
      },
    },
    ru: {
      breadcrumbLabel: 'TradeGround',
      seoTitle: 'Кейс TradeGround: маркетплейс в Telegram',
      heroTitle: 'TradeGround — маркетплейс в Telegram: бот + мини-приложение',
      heroLead:
        'TradeGroundBot — полноценный маркетплейс в Telegram: бот и мини-приложение, где можно продавать и покупать, не выходя из мессенджера. Объявления, профили, оплата через Monobank и админка — в одной системе.',
      visitSite: 'Открыть бота',
      stats: [
        { value: '2', label: 'бот + мини-приложение' },
        { value: '1', label: 'оплата через Monobank' },
        { value: '↑', label: 'мультиязычность и аналитика' },
        { value: '1', label: 'админка модерации' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача проекта TradeGround',
        lead:
          'Покупать и продавать в Telegram удобно, но без единой системы объявления, оплата и профили рассыпаются между чатами. Нужен был продукт, который держит весь сценарий маркетплейса внутри мессенджера.',
        items: [
          'Пользователи хотят покупать и продавать, не покидая Telegram',
          'Каталог, фильтры, избранное и профили продавцов в одном месте',
          'Простая оплата через Monobank',
          'Модерация, рассылки и реферальная логика',
          'Платные пакеты продвижения без ручной рутины',
          'Масштабирование, мультиязычность и аналитика',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Решение для TradeGround',
        lead:
          'Маркетплейс из двух слоёв: бот ведёт операции и коммуникацию, мини-приложение — витрину и каталог. Каждый блок закрывает свою задачу в общем сценарии.',
        items: [
          'Бот: объявления, модерация, рассылки, рефералы и платные пакеты',
          'Мини-приложение: каталог, фильтры, избранное, рекомендации и профили',
          'Оплата через Monobank в понятном сценарии покупки',
          'Админ-панель для контента и модерации',
          'Мультиязычность и аналитика',
          'Единый путь от просмотра до сделки внутри Telegram',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Простой и масштабируемый маркетплейс в Telegram: каталог в мини-приложении, объявления и монетизация в боте, Monobank и админка для команды. Пользователь продаёт и покупает, не выходя из мессенджера.',
      },
    },
  }),
};

const thirteenVplus: CaseStudyDefinition = {
  id: '13vplus',
  liveUrl: 'https://13vplus.com/',
  mainImage: '/portfolio/portfolio-13vplus.jpg',
  portfolioCategory: 'websites',
  copy: withRelated({
    uk: {
      breadcrumbLabel: '13VPLUS',
      seoTitle: 'Кейс 13VPLUS: e-commerce жіночого одягу',
      heroTitle: '13VPLUS — інтернет-магазин бренду жіночого одягу',
      heroLead:
        '13VPLUS — магазин про стиль та індивідуальність. Ми створили платформу, яка виглядає так само вишукано, як колекції бренду, і при цьому працює швидко, стабільно: продумана навігація, акуратна стилістика та надійний прийом платежів.',
      visitSite: 'Відкрити сайт',
      stats: [
        { value: '2', label: 'платіжні системи: картки + crypto' },
        { value: '1', label: 'Meta Pixel для реклами' },
        { value: '↑', label: 'SEO-база та structured data' },
        { value: '1', label: 'швидкий e-commerce UX' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання проєкту 13VPLUS',
        lead:
          'Бренду жіночого одягу потрібна була не просто вітрина, а інструмент продажів: рівень візуалу мав відповідати колекціям, а checkout і аналітика — витримувати ріст без постійних технічних компромісів.',
        items: [
          'Сайт мав передавати стиль і індивідуальність бренду',
          'Навігація та деталі інтерфейсу мали підтримувати преміальне враження',
          'Потрібен був надійний прийом платежів картками та криптовалютою',
          'Реклама й аналітика вимагали Meta Pixel і чистої data-структури',
          'SEO-база мала бути закладена з першого релізу',
          'Платформа мала бути готовою до масштабування без переписування',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Розробка рішення для 13VPLUS',
        lead:
          'Зібрали e-commerce під бренд: візуал і мікроінтерфейси під колекції, стабільний checkout і технічну основу для просування. Кожен блок працює на довіру й покупку.',
        items: [
          'Побудували магазин із акцентом на швидкість, стабільність і вишуканий UX',
          'Опрацювали стилістику, ефекти та деталі інтерфейсу під образ бренду',
          'Підключили WayForPay для банківських карток',
          'Додали Plisio для криптоплатежів',
          'Інтегрували Meta Pixel для рекламних воронок',
          'Заклали structured data та SEO-базу для органічного просування',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Повноцінний інструмент для бізнесу: від прийому оплат до роботи з лояльністю та просуванням. Магазин виглядає на рівні колекцій бренду, приймає картки й crypto, вимірює рекламу через Meta Pixel і має технічну основу для росту в пошуку.',
      },
    },
    en: {
      breadcrumbLabel: '13VPLUS',
      seoTitle: '13VPLUS case: women\'s fashion e-commerce',
      heroTitle: '13VPLUS — e-commerce for a women’s fashion brand',
      heroLead:
        '13VPLUS is a store about style and individuality. We built a platform that looks as refined as the brand’s collections — and still runs fast and stable, with careful UX, clean styling, and reliable payments.',
      visitSite: 'Visit site',
      stats: [
        { value: '2', label: 'payment rails: cards + crypto' },
        { value: '1', label: 'Meta Pixel for ads' },
        { value: '↑', label: 'SEO base + structured data' },
        { value: '1', label: 'fast e-commerce UX' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Project challenge: 13VPLUS',
        lead:
          'A women’s fashion brand needed more than a brochure site: visuals had to match the collections, while checkout and analytics had to support growth without constant technical compromise.',
        items: [
          'The site had to express the brand’s style and individuality',
          'UX details could not undercut a premium feel',
          'Reliable card and crypto payments were required',
          'Ads and analytics needed Meta Pixel and clean data structure',
          'SEO foundations had to ship with the first release',
          'The platform had to be ready to scale without a rewrite',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Solution built for 13VPLUS',
        lead:
          'We built brand-led e-commerce: visuals and micro-interactions for the collections, a stable checkout, and a technical base for growth. Every block serves trust and purchase.',
        items: [
          'Built a store focused on speed, stability and refined UX',
          'Tuned styling, effects and interface details to the brand',
          'Connected WayForPay for bank cards',
          'Added Plisio for crypto payments',
          'Integrated Meta Pixel for ad funnels',
          'Laid structured data and an SEO base for organic growth',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Result',
        text:
          'A full business tool: from payments to loyalty and promotion. The store matches the brand’s level, accepts cards and crypto, measures ads via Meta Pixel, and has a technical foundation for search growth.',
      },
    },
    pl: {
      breadcrumbLabel: '13VPLUS',
      seoTitle: 'Sklep internetowy z odzieżą damską 13VPLUS',
      heroTitle: '13VPLUS — sklep internetowy marki odzieży damskiej',
      heroLead:
        '13VPLUS to sklep o stylu i indywidualności. Stworzyliśmy platformę tak dopracowaną wizualnie jak kolekcje marki — szybką, stabilną, z przemyślanym UX i niezawodnymi płatnościami.',
      visitSite: 'Otwórz stronę',
      stats: [
        { value: '2', label: 'płatności: karty i kryptowaluty' },
        { value: '1', label: 'Meta Pixel do reklam' },
        { value: '↑', label: 'podstawy SEO i dane strukturalne' },
        { value: '1', label: 'szybki i wygodny sklep' },
      ],
      challenge: {
        eyebrow: '/ WYZWANIE',
        title: 'Wyzwanie projektu 13VPLUS',
        lead:
          'Marka odzieży damskiej potrzebowała narzędzia sprzedaży, a nie strony wizytówki: warstwa wizualna musiała dorównać kolekcjom, a koszyk i analityka — wytrzymać wzrost bez ciągłych kompromisów.',
        items: [
          'Strona miała oddawać styl i indywidualność marki',
          'Detale UX nie mogły psuć wrażenia marki premium',
          'Potrzebne niezawodne płatności kartą i kryptowalutami',
          'Reklamy wymagały Meta Pixel i czystej struktury danych',
          'Podstawy SEO musiały powstać już w pierwszej wersji',
          'Platforma miała być gotowa na rozwój bez przepisywania od nowa',
        ],
      },
      solution: {
        eyebrow: '/ ROZWIĄZANIE',
        title: '/ ROZWIĄZANIE',
        lead:
          'Sklep internetowy szyty pod markę: warstwa wizualna i mikrointerakcje dopasowane do kolekcji, stabilny proces zamówienia i podstawy pod promocję. Każdy element buduje zaufanie i prowadzi do zakupu.',
        items: [
          'Sklep z naciskiem na szybkość, stabilność i dopracowany UX',
          'Stylistyka, efekty i detale zgodne z wizerunkiem marki',
          'WayForPay dla kart bankowych',
          'Plisio dla płatności kryptowalutami',
          'Meta Pixel do lejków reklamowych',
          'Dane strukturalne i podstawy SEO pod ruch organiczny',
        ],
      },
      outcome: {
        eyebrow: '/ EFEKT',
        title: 'Efekt',
        text:
          'Pełnoprawne narzędzie biznesowe: od płatności po lojalność i promocję. Sklep na poziomie kolekcji, karty i kryptowaluty, Meta Pixel oraz techniczny fundament pod SEO.',
      },
    },
    ru: {
      breadcrumbLabel: '13VPLUS',
      seoTitle: 'Кейс 13VPLUS: e-commerce женской одежды',
      heroTitle: '13VPLUS — интернет-магазин бренда женской одежды',
      heroLead:
        '13VPLUS — магазин о стиле и индивидуальности. Мы создали платформу, которая выглядит так же изысканно, как коллекции бренда, и при этом работает быстро и стабильно: продуманный UX, аккуратная стилистика и надёжный приём платежей.',
      visitSite: 'Открыть сайт',
      stats: [
        { value: '2', label: 'платежи: карты + crypto' },
        { value: '1', label: 'Meta Pixel для рекламы' },
        { value: '↑', label: 'SEO-база и structured data' },
        { value: '1', label: 'быстрый e-commerce UX' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача проекта 13VPLUS',
        lead:
          'Бренду женской одежды нужна была не визитка, а инструмент продаж: визуал на уровне коллекций, а checkout и аналитика — готовые к росту без постоянных компромиссов.',
        items: [
          'Сайт должен передавать стиль и индивидуальность бренда',
          'Детали UX не должны удешевлять премиальное ощущение',
          'Нужен надёжный приём карт и криптоплатежей',
          'Реклама требовала Meta Pixel и чистой data-структуры',
          'SEO-база должна быть заложена с первого релиза',
          'Платформа должна масштабироваться без переписывания',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Решение для 13VPLUS',
        lead:
          'Собрали e-commerce под бренд: визуал и микроинтерфейсы под коллекции, стабильный checkout и техническую основу для продвижения.',
        items: [
          'Магазин со скоростью, стабильностью и изысканным UX',
          'Стилистика, эффекты и детали интерфейса под образ бренда',
          'WayForPay для банковских карт',
          'Plisio для криптоплатежей',
          'Meta Pixel для рекламных воронок',
          'Structured data и SEO-база для органики',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Полноценный инструмент для бизнеса: от приёма оплат до работы с лояльностью и продвижением. Магазин на уровне коллекций, карты и crypto, Meta Pixel и техническая основа для роста в поиске.',
      },
    },
  }),
};

const drTolstikova: CaseStudyDefinition = {
  id: 'dr-tolstikova-bot',
  liveUrl: 'https://t.me/FoodByDrTolstikovaBot',
  mainImage: '/portfolio/portfolio-dr-tolstikova-bot.jpg',
  portfolioCategory: 'chatbots',
  copy: withRelated({
    uk: {
      breadcrumbLabel: 'Dr. Толстікова',
      seoTitle: 'Автоматизація продажів Dr. Толстікова',
      heroTitle: 'Dr. Толстікова — автоматизація продажів у Telegram',
      heroLead:
        'Telegram-бот для Dr. Толстікової: продажі, підписки, платежі та аналітика працюють самі — без менеджерів і ручної рутини, 24/7. Бот продає й продовжує підписки, приймає WayForPay і тримає доступ до закритого ком’юніті.',
      visitSite: 'Відкрити бота',
      stats: [
        { value: '95%', label: 'процесів автоматизовано' },
        { value: '24/7', label: 'продажі без менеджерів' },
        { value: '1', label: 'WayForPay: разові + рекурентні' },
        { value: '↑', label: 'конверсія після запуску' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання проєкту Dr. Толстікова',
        lead:
          'Продажі підписок, доступ до ком’юніті й перевірка оплат тягнули на ручну роботу. Бізнесу потрібен був контур, який сам продає, продовжує доступ і відсікає прострочені підписки.',
        items: [
          'Продажі та продовження підписок не мали залежати від менеджерів',
          'Потрібні разові та рекурентні платежі через WayForPay',
          'Після оплати користувача треба автоматично додавати в закрите ком’юніті',
          'Доступ має регулярно перевірятись і зніматись при простроченні',
          'Команді потрібні аналітика, Excel-звіти та розсилки',
          'Повторні платежі мають іти без ручних нагадувань',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Розробка рішення для Dr. Толстікова',
        lead:
          'Побудували Telegram-бота як операційний шар бізнесу: продаж, оплата, доступ і контроль підписки в одному сценарії.',
        items: [
          'Автоматичний продаж і продовження підписок',
          'Інтеграція WayForPay для разових і рекурентних платежів',
          'Автододавання в закрите ком’юніті після успішної оплати',
          'Регулярна перевірка доступу й відключення прострочених підписок',
          'Адмін-панель з аналітикою, Excel-звітами та розсилками',
          'Єдиний цикл без ручної перевірки чеків і нагадувань',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Близько 95% процесів бізнесу автоматизовано: конверсія зросла, повторні платежі йдуть без нагадувань, а доступ до ком’юніті керується ботом цілодобово.',
      },
    },
    en: {
      breadcrumbLabel: 'Dr. Tolstikova',
      seoTitle: 'Dr. Tolstikova sales automation',
      heroTitle: 'Dr. Tolstikova — sales automation in Telegram',
      heroLead:
        'A Telegram bot for Dr. Tolstikova where sales, subscriptions, payments and analytics run on their own — no managers, no manual routine, 24/7. The bot sells and renews access, takes WayForPay payments and keeps the closed community gated.',
      visitSite: 'Open bot',
      stats: [
        { value: '95%', label: 'of processes automated' },
        { value: '24/7', label: 'sales without managers' },
        { value: '1', label: 'WayForPay: one-off + recurring' },
        { value: '↑', label: 'conversion after launch' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Project challenge: Dr. Tolstikova',
        lead:
          'Subscription sales, community access and payment checks depended on manual work. The business needed a loop that sells, renews access and cuts expired subscriptions on its own.',
        items: [
          'Sales and renewals could not depend on managers',
          'One-off and recurring WayForPay payments were required',
          'After payment, users had to join the closed community automatically',
          'Access had to be checked and revoked when subscriptions expire',
          'The team needed analytics, Excel reports and broadcasts',
          'Repeat payments had to run without manual reminders',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Solution built for Dr. Tolstikova',
        lead:
          'We built a Telegram bot as the business operations layer: sell, pay, grant access and control subscriptions in one flow.',
        items: [
          'Automatic subscription sales and renewals',
          'WayForPay for one-off and recurring payments',
          'Auto-add to the closed community after successful payment',
          'Regular access checks and revocation of expired subscriptions',
          'Admin panel with analytics, Excel reports and broadcasts',
          'One loop without manual receipt checks or reminders',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Result',
        text:
          'About 95% of business processes are automated: conversion improved, renewals run without reminders, and community access is managed by the bot around the clock.',
      },
    },
    pl: {
      breadcrumbLabel: 'Dr. Tolstikova',
      seoTitle: 'Bot Telegram do sprzedaży dla Dr. Tolstikovej',
      heroTitle: 'Dr. Tolstikova — automatyzacja sprzedaży w Telegramie',
      heroLead:
        'Bot Telegram dla Dr. Tolstikovej: sprzedaż, subskrypcje, płatności i analityka działają same — bez menedżerów i ręcznej pracy, 24/7.',
      visitSite: 'Otwórz bota',
      stats: [
        { value: '95%', label: 'procesów zautomatyzowanych' },
        { value: '24/7', label: 'sprzedaż bez menedżerów' },
        { value: '1', label: 'WayForPay: jednorazowe + cykliczne' },
        { value: '↑', label: 'konwersja po wdrożeniu' },
      ],
      challenge: {
        eyebrow: '/ WYZWANIE',
        title: 'Wyzwanie projektu Dr. Tolstikova',
        lead:
          'Sprzedaż subskrypcji, dostęp do społeczności i weryfikacja płatności wymagały ręcznej pracy. Potrzebny był system, który sam sprzedaje, odnawia dostęp i odbiera go po wygaśnięciu subskrypcji.',
        items: [
          'Sprzedaż i odnowienia nie mogły zależeć od menedżerów',
          'Płatności jednorazowe i cykliczne przez WayForPay',
          'Po płatności — automatyczne dodanie do zamkniętej społeczności',
          'Regularna kontrola dostępu i jego odbieranie po wygaśnięciu',
          'Analityka, raporty Excel i mailingi dla zespołu',
          'Kolejne płatności bez ręcznych przypomnień',
        ],
      },
      solution: {
        eyebrow: '/ ROZWIĄZANIE',
        title: 'Rozwiązanie dla Dr. Tolstikovej',
        lead:
          'Bot Telegram jako zaplecze operacyjne: sprzedaż, płatność, dostęp i kontrola subskrypcji w jednej ścieżce.',
        items: [
          'Automatyczna sprzedaż i odnawianie subskrypcji',
          'WayForPay: płatności jednorazowe i cykliczne',
          'Automatyczne dodawanie do społeczności po udanej płatności',
          'Kontrola dostępu i wyłączanie wygasłych subskrypcji',
          'Panel administratora z analityką, raportami Excel i mailingami',
          'Pełny cykl bez ręcznego sprawdzania płatności',
        ],
      },
      outcome: {
        eyebrow: '/ EFEKT',
        title: 'Efekt',
        text:
          'Ok. 95% procesów zautomatyzowanych: wyższa konwersja, odnowienia bez przypomnień, dostęp do społeczności zarządzany przez bota 24/7.',
      },
    },
    ru: {
      breadcrumbLabel: 'Dr. Толстикова',
      seoTitle: 'Автоматизация продаж Dr. Толстикова',
      heroTitle: 'Dr. Толстикова — автоматизация продаж в Telegram',
      heroLead:
        'Telegram-бот для Dr. Толстиковой: продажи, подписки, платежи и аналитика работают сами — без менеджеров и ручной рутины, 24/7.',
      visitSite: 'Открыть бота',
      stats: [
        { value: '95%', label: 'процессов автоматизировано' },
        { value: '24/7', label: 'продажи без менеджеров' },
        { value: '1', label: 'WayForPay: разовые + рекуррентные' },
        { value: '↑', label: 'конверсия после запуска' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача проекта Dr. Толстикова',
        lead:
          'Продажи подписок, доступ в комьюнити и проверка оплат держались на ручной работе. Нужен был контур, который сам продаёт, продлевает доступ и отключает просроченные подписки.',
        items: [
          'Продажи и продления не должны зависеть от менеджеров',
          'Разовые и рекуррентные платежи через WayForPay',
          'После оплаты — автодобавление в закрытое комьюнити',
          'Регулярная проверка доступа и отключение при просрочке',
          'Аналитика, Excel-отчёты и рассылки для команды',
          'Повторные платежи без ручных напоминаний',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Решение для Dr. Толстикова',
        lead:
          'Telegram-бот как операционный слой: продажа, оплата, доступ и контроль подписки в одном сценарии.',
        items: [
          'Автопродажа и продление подписок',
          'WayForPay для разовых и рекуррентных платежей',
          'Автодобавление в комьюнити после оплаты',
          'Проверка доступа и отключение просроченных подписок',
          'Админка с аналитикой, Excel и рассылками',
          'Полный цикл без ручной проверки чеков',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Около 95% процессов автоматизировано: конверсия выросла, повторные платежи идут без напоминаний, доступ в комьюнити управляется ботом круглосуточно.',
      },
    },
  }),
};

const nieznanyPiekarz: CaseStudyDefinition = {
  id: 'nieznany-piekarz',
  liveUrl: 'https://nieznanypiekarz.com/pl',
  mainImage: '/portfolio/portfolio-nieznany-piekarz.jpg',
  portfolioCategory: 'websites',
  copy: withRelated({
    uk: {
      breadcrumbLabel: 'Nieznany Piekarz',
      seoTitle: 'Кейс Nieznany Piekarz: запис на майстер-класи',
      heroTitle: 'Nieznany Piekarz — запис на майстер-класи онлайн',
      heroLead:
        'Платформа, де купити майстер-клас з кондитерства в Польщі можна за кілька кліків — без дзвінків і очікування. Сайт приймає оплату, показує локації та одразу повідомляє команду про нові записи.',
      visitSite: 'Відкрити сайт',
      stats: [
        { value: '2', label: 'мови: PL / EN' },
        { value: '1', label: 'оплата Przelewy24' },
        { value: '↑', label: 'автоматизація бронювань' },
        { value: '1', label: 'карта локацій майстер-класів' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання проєкту Nieznany Piekarz',
        lead:
          'Запис на майстер-класи через дзвінки й ручну координацію гальмував ріст. Потрібна була платформа, яка продає місця онлайн і знімає рутину з команди.',
        items: [
          'Клієнти мали бронювати майстер-клас без дзвінків',
          'Оплата онлайн мала закриватись за секунди',
          'Локації майстер-класів потрібно було показати на карті',
          'Команда мала миттєво дізнаватись про нові записи',
          'Потрібні звіти й трекінг бронювань без таблиць «вручну»',
          'Сайт мав бути готовим до нових міст і міжнародної аудиторії',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Розробка рішення для Nieznany Piekarz',
        lead:
          'Зібрали сучасну платформу бронювання: Next.js на фронті, платежі та інтеграції на бекенді, простий і швидкий запис.',
        items: [
          'Frontend: Next.js 15, React 19, TypeScript, Tailwind, Framer Motion',
          'Оплата онлайн через Przelewy24',
          'Заявки в Google Sheets і миттєві Telegram-сповіщення',
          'Інтерактивна карта з локаціями майстер-класів',
          'Мультимовність PL / EN і адаптивний дизайн',
          'Автоматичні звіти та трекінг бронювань',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Мінімум ручної роботи й максимум автоматизації: простий процес бронювання для клієнтів і платформа, готова масштабуватись на нові міста та міжнародну аудиторію.',
      },
    },
    en: {
      breadcrumbLabel: 'Nieznany Piekarz',
      seoTitle: 'Nieznany Piekarz case: masterclass booking',
      heroTitle: 'Nieznany Piekarz — online booking for pastry masterclasses',
      heroLead:
        'A platform where buying a pastry masterclass in Poland takes a few clicks — no calls, no waiting. The site takes payment, shows locations and notifies the team about new bookings instantly.',
      visitSite: 'Visit site',
      stats: [
        { value: '2', label: 'languages: PL / EN' },
        { value: '1', label: 'Przelewy24 payments' },
        { value: '↑', label: 'booking automation' },
        { value: '1', label: 'map of masterclass locations' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Project challenge: Nieznany Piekarz',
        lead:
          'Booking masterclasses by phone and manual coordination slowed growth. The brand needed a platform that sells seats online and removes routine from the team.',
        items: [
          'Clients had to book without phone calls',
          'Online payment had to close in seconds',
          'Masterclass locations needed a map',
          'The team needed instant alerts on new bookings',
          'Reports and booking tracking without manual spreadsheets',
          'The site had to be ready for new cities and international audiences',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Solution built for Nieznany Piekarz',
        lead:
          'We built a modern booking platform: Next.js on the front, payments and integrations on the back, UX tuned for fast enrollment.',
        items: [
          'Frontend: Next.js 15, React 19, TypeScript, Tailwind, Framer Motion',
          'Online payments via Przelewy24',
          'Google Sheets intake and instant Telegram alerts',
          'Interactive map of masterclass locations',
          'PL / EN multilingual setup and responsive design',
          'Automatic reports and booking tracking',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Result',
        text:
          'Minimum manual work and maximum automation: a simple booking path for clients and a platform ready to scale to new cities and international audiences.',
      },
    },
    pl: {
      breadcrumbLabel: 'Nieznany Piekarz',
      seoTitle: 'Strona z rezerwacją warsztatów cukierniczych',
      heroTitle: 'Nieznany Piekarz — zapisy online na warsztaty cukiernicze',
      heroLead:
        'Platforma, na której miejsce na warsztatach cukierniczych w Polsce kupisz w kilka kliknięć — bez telefonów i czekania. Płatność online, mapa lokalizacji i natychmiastowe powiadomienia dla zespołu.',
      visitSite: 'Otwórz stronę',
      stats: [
        { value: '2', label: 'języki: PL / EN' },
        { value: '1', label: 'płatności Przelewy24' },
        { value: '↑', label: 'automatyzacja rezerwacji' },
        { value: '1', label: 'mapa lokalizacji warsztatów' },
      ],
      challenge: {
        eyebrow: '/ WYZWANIE',
        title: 'Wyzwanie projektu Nieznany Piekarz',
        lead:
          'Zapisy przez telefon i ręczna koordynacja hamowały rozwój. Potrzebna była platforma, która sprzedaje miejsca online i odciąża zespół z rutynowej pracy.',
        items: [
          'Klienci mieli rezerwować bez telefonów',
          'Płatność online w kilka sekund',
          'Lokalizacje warsztatów na mapie',
          'Natychmiastowe powiadomienia o nowych zapisach',
          'Raporty i śledzenie rezerwacji bez ręcznych arkuszy',
          'Gotowość na nowe miasta i międzynarodową publiczność',
        ],
      },
      solution: {
        eyebrow: '/ ROZWIĄZANIE',
        title: 'Rozwiązanie dla Nieznanego Piekarza',
        lead:
          'Nowoczesna platforma rezerwacji: Next.js na froncie, płatności i integracje na backendzie, UX nastawiony na szybki zapis.',
        items: [
          'Frontend: Next.js 15, React 19, TypeScript, Tailwind, Framer Motion',
          'Płatności online przez Przelewy24',
          'Google Sheets i natychmiastowe powiadomienia Telegram',
          'Interaktywna mapa lokalizacji warsztatów',
          'Dwie wersje językowe PL / EN i responsywny design',
          'Automatyczne raporty i śledzenie rezerwacji',
        ],
      },
      outcome: {
        eyebrow: '/ EFEKT',
        title: 'Efekt',
        text:
          'Minimum ręcznej pracy, maksimum automatyzacji: prosty proces rezerwacji dla klientów i platforma gotowa na dalszy rozwój.',
      },
    },
    ru: {
      breadcrumbLabel: 'Nieznany Piekarz',
      seoTitle: 'Кейс Nieznany Piekarz: запись на мастер-классы',
      heroTitle: 'Nieznany Piekarz — онлайн-запись на мастер-классы',
      heroLead:
        'Платформа, где мастер-класс по кондитерству в Польше покупается за несколько кликов — без звонков и ожидания. Оплата онлайн, карта локаций и мгновенные уведомления команде.',
      visitSite: 'Открыть сайт',
      stats: [
        { value: '2', label: 'языки: PL / EN' },
        { value: '1', label: 'оплата Przelewy24' },
        { value: '↑', label: 'автоматизация бронирований' },
        { value: '1', label: 'карта локаций мастер-классов' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача проекта Nieznany Piekarz',
        lead:
          'Запись через звонки и ручную координацию тормозила рост. Нужна была платформа, которая продаёт места онлайн и снимает рутину с команды.',
        items: [
          'Клиенты должны бронировать без звонков',
          'Онлайн-оплата за секунды',
          'Локации мастер-классов на карте',
          'Мгновенные алерты о новых записях',
          'Отчёты и трекинг без ручных таблиц',
          'Готовность к новым городам и международной аудитории',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Решение для Nieznany Piekarz',
        lead:
          'Современная платформа бронирования: Next.js на фронте, платежи и интеграции на бэке, UX под быстрый запись.',
        items: [
          'Frontend: Next.js 15, React 19, TypeScript, Tailwind, Framer Motion',
          'Оплата онлайн через Przelewy24',
          'Google Sheets и мгновенные Telegram-уведомления',
          'Интерактивная карта локаций',
          'Мультиязычность PL / EN и адаптивный дизайн',
          'Автоотчёты и трекинг бронирований',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Минимум ручной работы и максимум автоматизации: простой путь записи для клиентов и платформа, готовая к масштабированию.',
      },
    },
  }),
};

const applum: CaseStudyDefinition = {
  id: 'applum-bot',
  liveUrl: 'https://t.me/ApplumBot',
  mainImage: '/portfolio/portfolio-applum-bot.jpg',
  portfolioCategory: 'chatbots',
  copy: withRelated({
    uk: {
      breadcrumbLabel: 'Applum',
      seoTitle: 'Кейс Applum: автоматизація Apple-сервісу',
      heroTitle: 'Applum — автоматизація Apple-сервісу в Telegram',
      heroLead:
        'Власнику Apple-сервісу потрібно було автоматизувати весь бізнес. Ми створили Telegram-бота, який закриває продажі з Trade-In, заявки на ремонт і реферальну програму — замість рутини кількох співробітників.',
      visitSite: 'Відкрити бота',
      stats: [
        { value: '+40%', label: 'конверсії за 30 днів' },
        { value: '−50%', label: 'рутини команди' },
        { value: '24/7', label: 'продажі без паузи' },
        { value: '0', label: 'помилок від ручного фактора' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання проєкту Applum',
        lead:
          'Продажі техніки, сервіс і залучення клієнтів тримались на людях. Бізнесу потрібен був бот, який веде клієнта до покупки й знімає операційну рутину.',
        items: [
          'Потрібно було автоматизувати продажі iPhone, iPad, MacBook з Trade-In',
          'Сервіс мав приймати заявки на ремонт із діагностикою',
          'Реферальна програма мала працювати без ручного обліку',
          'Усі заявки мали потрапляти в Google Sheets як CRM',
          'Потрібні масові розсилки акцій і новинок',
          'Команда мала контролювати процеси з адмін-панелі',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Розробка рішення для Applum',
        lead:
          'Зібрали Telegram-бота як єдину точку входу для продажів, сервісу та бонусів — зі smart-діалогами й автоматизаціями.',
        items: [
          'Продажі: замовлення техніки з Trade-In',
          'Сервіс: прийом заявок на ремонт із діагностикою',
          'Бонуси: реферальна програма для залучення клієнтів',
          'Google Sheets — усі заявки автоматично в CRM',
          'Smart-діалоги, що ведуть клієнта до покупки',
          'Масові розсилки та адмін-панель для контролю процесів',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'За 30 днів: +40% конверсії, −50% рутини, продажі 24/7 і нуль помилок від людського фактора. Бот замінив рутину трьох співробітників і лишив команді важливі задачі.',
      },
    },
    en: {
      breadcrumbLabel: 'Applum',
      seoTitle: 'Applum case: Apple service automation',
      heroTitle: 'Applum — Apple service automation in Telegram',
      heroLead:
        'An Apple service owner needed to automate the whole business. We built a Telegram bot that covers Trade-In sales, repair intake and a referral program — replacing the routine of several staff members.',
      visitSite: 'Open bot',
      stats: [
        { value: '+40%', label: 'conversion in 30 days' },
        { value: '−50%', label: 'team routine' },
        { value: '24/7', label: 'sales without pause' },
        { value: '0', label: 'manual-factor errors' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Project challenge: Applum',
        lead:
          'Device sales, service and acquisition depended on people. The business needed a bot that guides clients to purchase and removes operational routine.',
        items: [
          'Automate iPhone, iPad and MacBook sales with Trade-In',
          'Service had to accept repair requests with diagnostics',
          'A referral program had to run without manual tracking',
          'All leads had to land in Google Sheets as CRM',
          'Broadcasts for promos and new arrivals were required',
          'The team needed an admin panel to control processes',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Solution built for Applum',
        lead:
          'We built a Telegram bot as a single entry point for sales, service and bonuses — with smart dialogs and automations.',
        items: [
          'Sales: device orders with Trade-In',
          'Service: repair intake with diagnostics',
          'Bonuses: referral program for acquisition',
          'Google Sheets CRM for every request',
          'Smart dialogs that guide clients to purchase',
          'Broadcasts and an admin panel for process control',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Result',
        text:
          'In 30 days: +40% conversion, −50% routine, 24/7 sales and zero manual-factor errors. The bot replaced the routine of three staff members and left the team with high-value work.',
      },
    },
    pl: {
      breadcrumbLabel: 'Applum',
      seoTitle: 'Bot Telegram dla serwisu Apple — Applum',
      heroTitle: 'Applum — automatyzacja serwisu Apple w Telegramie',
      heroLead:
        'Właściciel serwisu Apple potrzebował zautomatyzować cały biznes. Bot Telegram obsługuje sprzedaż z Trade-In, zgłoszenia napraw i program partnerski — zamiast rutynowej pracy kilku osób.',
      visitSite: 'Otwórz bota',
      stats: [
        { value: '+40%', label: 'konwersji w 30 dni' },
        { value: '−50%', label: 'mniej rutyny w zespole' },
        { value: '24/7', label: 'sprzedaż bez przerwy' },
        { value: '0', label: 'błędów ludzkich' },
      ],
      challenge: {
        eyebrow: '/ WYZWANIE',
        title: 'Wyzwanie projektu Applum',
        lead:
          'Sprzedaż sprzętu, serwis i pozyskiwanie klientów opierały się na pracy ludzi. Potrzebny był bot, który prowadzi do zakupu i przejmuje rutynowe operacje.',
        items: [
          'Automatyzacja sprzedaży iPhone, iPad, MacBook z Trade-In',
          'Serwis: zgłoszenia napraw z diagnostyką',
          'Program partnerski bez ręcznej ewidencji',
          'Wszystkie zgłoszenia w Google Sheets jako CRM',
          'Masowe mailingi o promocjach i nowościach',
          'Panel administratora do kontroli procesów',
        ],
      },
      solution: {
        eyebrow: '/ ROZWIĄZANIE',
        title: 'Rozwiązanie dla Applum',
        lead:
          'Bot Telegram jako jeden punkt kontaktu: sprzedaż, serwis i bonusy — z inteligentnymi dialogami i automatyzacjami.',
        items: [
          'Sprzedaż: zamówienia sprzętu z Trade-In',
          'Serwis: przyjęcie napraw z diagnostyką',
          'Bonusy: program partnerski',
          'CRM w Google Sheets dla wszystkich zgłoszeń',
          'Inteligentne dialogi prowadzące do zakupu',
          'Mailingi i panel administratora',
        ],
      },
      outcome: {
        eyebrow: '/ EFEKT',
        title: 'Efekt',
        text:
          'W 30 dni: +40% konwersji, −50% rutyny, sprzedaż 24/7 i zero błędów ludzkich. Bot przejął rutynową pracę trzech osób.',
      },
    },
    ru: {
      breadcrumbLabel: 'Applum',
      seoTitle: 'Кейс Applum: автоматизация Apple-сервиса',
      heroTitle: 'Applum — автоматизация Apple-сервиса в Telegram',
      heroLead:
        'Владельцу Apple-сервиса нужно было автоматизировать весь бизнес. Telegram-бот закрывает продажи с Trade-In, заявки на ремонт и реферальную программу — вместо рутины нескольких сотрудников.',
      visitSite: 'Открыть бота',
      stats: [
        { value: '+40%', label: 'конверсии за 30 дней' },
        { value: '−50%', label: 'рутины команды' },
        { value: '24/7', label: 'продажи без паузы' },
        { value: '0', label: 'ошибок от человеческого фактора' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача проекта Applum',
        lead:
          'Продажи техники, сервис и привлечение клиентов держались на людях. Нужен был бот, который ведёт к покупке и снимает операционную рутину.',
        items: [
          'Автоматизация продаж iPhone, iPad, MacBook с Trade-In',
          'Сервис: заявки на ремонт с диагностикой',
          'Реферальная программа без ручного учёта',
          'Все заявки в Google Sheets как CRM',
          'Массовые рассылки акций и новинок',
          'Админ-панель для контроля процессов',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Решение для Applum',
        lead:
          'Telegram-бот как единая точка входа: продажи, сервис и бонусы — со smart-диалогами и автоматизациями.',
        items: [
          'Продажи: заказы техники с Trade-In',
          'Сервис: приём ремонтов с диагностикой',
          'Бонусы: реферальная программа',
          'Google Sheets CRM для всех заявок',
          'Smart-диалоги до покупки',
          'Рассылки и админ-панель',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'За 30 дней: +40% конверсии, −50% рутины, продажи 24/7 и ноль ошибок от человеческого фактора. Бот заменил рутину трёх сотрудников.',
      },
    },
  }),
};

const flixmarket: CaseStudyDefinition = {
  id: 'flixmarket',
  liveUrl: 'https://t.me/FlixMarketBot',
  siblingCaseId: 'flix-market',
  mainImage: '/portfolio/portfolio-flixmarket.jpg',
  portfolioCategory: 'chatbots',
  copy: withRelated({
    uk: {
      breadcrumbLabel: 'Flix Market',
      seoTitle: 'Кейс Flix Market: бот для продажу підписок',
      heroTitle: 'Flix Market — бот для оформлення підписок на сервіси',
      heroLead:
        'Flix Market Bot — окремий продукт від сайту flix-market.com. У Telegram клієнт обирає підписку на кіно, музику, VPN чи інший сервіс, оплачує через Monobank і отримує оформлене замовлення без дзвінка менеджеру. Каталог, кошик сценарію й адмінка товарів живуть у боті.',
      visitSite: 'Відкрити бота',
      stats: [
        { value: '1', label: 'оплата через Monobank' },
        { value: '↑', label: 'каталог підписок у боті' },
        { value: '1', label: 'адмінка товарів і замовлень' },
        { value: '24/7', label: 'оформлення без менеджера' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання проєкту Flix Market',
        lead:
          'Flix Market продає цифрові підписки людям, які вже сидять у Telegram. Потрібен був короткий шлях: побачити сервіс, ціну й строк, оплатити й не чекати, поки менеджер вручну видасть доступ. Сайт з’явився пізніше як окремий каталог — бот лишився каналом для тих, хто купує в месенджері.',
        items: [
          'Клієнт мав оформити підписку кількома натисканнями в боті',
          'Потрібен каталог популярних сервісів із тарифами',
          'Оплата мала йти через Monobank',
          'Команді потрібна адмін-панель для товарів і замовлень',
          'Підключення й підтримка мали бути оперативними після оплати',
          'Процес не мав залежати від ручної видачі доступу менеджером',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Розробка рішення для Flix Market',
        lead:
          'Зібрали бота-магазин: каталог сервісів, оформлення в чаті, рахунок Monobank і адмінка замовлень. Сайт flix-market.com закриває інший сценарій — каталог і кабінет у браузері — і не замінює бота.',
        items: [
          'Каталог підписок: кіно, музика, VPN та інші сервіси',
          'Повний сценарій оформлення прямо в Telegram',
          'Оплата через Monobank',
          'Адмін-панель для товарів і замовлень',
          'Підключення після оплати без ручної видачі менеджером',
          'Підтримка клієнта на всіх етапах сценарію',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Flix Market Bot став каналом продажів підписок у Telegram: оформлення без менеджера, Monobank і адмінка для команди. Клієнт проходить каталог у чаті, а команда бачить замовлення в панелі. Веб-каталог того ж бренду описаний в окремому кейсі сайту flix-market.com — це інший продукт, зі своїм кабінетом у браузері. Скріншот бота є на цій сторінці; живий бот відкривається кнопкою.',
      },
      technologies: {
        eyebrow: '/ STACK',
        title: 'Технології бота Flix Market',
        lead: 'Стек під продаж підписок у месенджері, окремо від сайту-каталогу.',
        items: [
          'Telegram Bot API — каталог, оформлення, статуси',
          'Monobank — оплата замовлення',
          'Адмін-панель товарів і замовлень',
          'Автоматична видача доступу після оплати',
          'Окремий від сайту flix-market.com канал продажів у месенджері',
        ],
      },
    },
    en: {
      breadcrumbLabel: 'Flix Market',
      seoTitle: 'Flix Market case: Telegram bot for subscriptions',
      heroTitle: 'Flix Market — bot for digital subscription checkout',
      heroLead:
        'Flix Market Bot is a separate product from the flix-market.com website. In Telegram the customer picks a movie, music, VPN or other subscription, pays with Monobank and gets the order without calling a manager. Catalog, checkout flow and product admin live in the bot.',
      visitSite: 'Open bot',
      stats: [
        { value: '1', label: 'Monobank payments' },
        { value: '↑', label: 'subscription catalog in-bot' },
        { value: '1', label: 'admin for products & orders' },
        { value: '24/7', label: 'checkout without a manager' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Project challenge: Flix Market',
        lead:
          'Flix Market sells digital subscriptions to people already in Telegram. The path had to stay short: see the service, price and term, pay, and not wait for a manager to issue access by hand. The website came later as a separate catalog — the bot stayed the messenger channel.',
        items: [
          'Clients had to subscribe in a few taps inside the bot',
          'A catalog of popular services with rates was required',
          'Payments had to run through Monobank',
          'The team needed an admin for products and orders',
          'Activation and support had to stay fast after payment',
          'Fulfillment could not depend on a manager issuing access by hand',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Solution built for Flix Market',
        lead:
          'We built a store bot: service catalog, in-chat checkout, Monobank invoice and order admin. The flix-market.com site covers a different flow — catalog and cabinet in the browser — and does not replace the bot.',
        items: [
          'Subscription catalog: movies, music, VPN and more',
          'Full checkout flow inside Telegram',
          'Monobank payments',
          'Admin panel for products and orders',
          'Fast activation after payment',
          'Support across the whole journey',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Result',
        text:
          'Flix Market Bot became the Telegram sales channel for subscriptions: checkout without a manager, Monobank, and an admin for the team. The brand’s web catalog is documented in a separate website case — the products are not merged.',
      },
      technologies: {
        eyebrow: '/ STACK',
        title: 'Flix Market bot technologies',
        lead: 'Stack for selling subscriptions in the messenger, separate from the catalog website.',
        items: [
          'Telegram Bot API — catalog, checkout, statuses',
          'Monobank — order payment',
          'Admin panel for products and orders',
          'Access delivery after payment',
        ],
      },
    },
    pl: {
      breadcrumbLabel: 'Flix Market',
      seoTitle: 'Bot Telegram do sprzedaży subskrypcji',
      heroTitle: 'Flix Market — bot Telegram z subskrypcjami usług cyfrowych',
      heroLead:
        'Sklep w Telegramie, w którym szybko i taniej kupisz subskrypcje filmów, muzyki, VPN i innych usług. Kilka kliknięć w bocie, płatność Monobank i gotowe.',
      visitSite: 'Otwórz bota',
      stats: [
        { value: '1', label: 'płatności Monobank' },
        { value: '↑', label: 'katalog subskrypcji w bocie' },
        { value: '1', label: 'panel produktów i zamówień' },
        { value: '24/7', label: 'zamówienia bez menedżera' },
      ],
      challenge: {
        eyebrow: '/ WYZWANIE',
        title: 'Wyzwanie projektu Flix Market',
        lead:
          'Sprzedaż subskrypcji wymagała krótkiej ścieżki w Telegramie: katalog, płatność i wsparcie bez zbędnych kroków i ręcznej realizacji.',
        items: [
          'Klient miał kupić subskrypcję w kilka kliknięć',
          'Katalog popularnych usług w korzystnych cenach',
          'Płatności przez Monobank',
          'Panel administratora do produktów i zamówień',
          'Szybka aktywacja i wsparcie na każdym etapie',
          'Realizacja bez ręcznego wydawania dostępu',
        ],
      },
      solution: {
        eyebrow: '/ ROZWIĄZANIE',
        title: 'Rozwiązanie dla Flix Market',
        lead:
          'Bot-sklep z subskrypcjami: od wyboru usługi po płatność i zarządzanie zamówieniami w panelu.',
        items: [
          'Katalog: film, muzyka, VPN i inne',
          'Cała ścieżka zamówienia w Telegramie',
          'Płatności Monobank',
          'Panel administratora produktów i zamówień',
          'Szybka aktywacja po płatności',
          'Wsparcie na całej ścieżce',
        ],
      },
      outcome: {
        eyebrow: '/ EFEKT',
        title: 'Efekt',
        text:
          'Wygodny kanał sprzedaży subskrypcji w Telegramie: szybkie zamówienie, Monobank, panel dla zespołu i mniej ręcznej pracy.',
      },
    },
    ru: {
      breadcrumbLabel: 'Flix Market',
      seoTitle: 'Кейс Flix Market: бот для подписок',
      heroTitle: 'Flix Market — бот для оформления подписок на сервисы',
      heroLead:
        'Онлайн-магазин в Telegram, где можно купить подписки на кино, музыку, VPN и другие сервисы быстро и выгоднее. Несколько нажатий в боте — и заказ оформлен с оплатой через Monobank.',
      visitSite: 'Открыть бота',
      stats: [
        { value: '1', label: 'оплата через Monobank' },
        { value: '↑', label: 'каталог подписок в боте' },
        { value: '1', label: 'админка товаров и заказов' },
        { value: '24/7', label: 'оформление без менеджера' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача проекта Flix Market',
        lead:
          'Продажа цифровых подписок требовала быстрого сценария внутри Telegram: каталог, оплата и поддержка без лишних шагов и ручной выдачи.',
        items: [
          'Клиент должен оформить подписку несколькими нажатиями',
          'Каталог популярных сервисов с выгодными тарифами',
          'Оплата через Monobank',
          'Админ-панель для товаров и заказов',
          'Оперативное подключение и поддержка на всех этапах',
          'Процесс без ручной выдачи доступа менеджером',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Решение для Flix Market',
        lead:
          'Собрали бота-магазин подписок: от выбора сервиса до оплаты и управления заказами в админке.',
        items: [
          'Каталог подписок: кино, музыка, VPN и другое',
          'Полный сценарий оформления в Telegram',
          'Оплата через Monobank',
          'Админ-панель товаров и заказов',
          'Оперативное подключение после оплаты',
          'Поддержка на всех этапах сценария',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Удобный канал продаж подписок в Telegram: быстрое оформление, Monobank, админка для команды и сервис без лишней ручной рутины.',
      },
    },
  }),
};

const charsKyiv: CaseStudyDefinition = {
  id: 'chars-kyiv',
  liveUrl: 'https://charsua.com/uk',
  mainImage: '/portfolio/portfolio-chars-kyiv.jpg',
  portfolioCategory: 'websites',
  copy: withRelated({
    uk: {
      breadcrumbLabel: 'Chars',
      seoTitle: 'Кейс Chars: e-commerce платформа продажів',
      heroTitle: 'Chars — e-commerce платформа для онлайн-продажів',
      heroLead:
        'E-commerce платформа, де легко керувати товарами, приймати оплати й відстежувати замовлення без зайвих клопотів. Каталог із фільтрами, онлайн-оплата, Нова Пошта й Telegram-сповіщення про покупки.',
      visitSite: 'Відкрити сайт',
      stats: [
        { value: '↑', label: 'фільтри: колір, розмір, ціна' },
        { value: '1', label: 'оплата онлайн' },
        { value: '1', label: 'доставка Новою Поштою' },
        { value: '1', label: 'Telegram-сповіщення про замовлення' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання проєкту Chars',
        lead:
          'Бренду потрібен був простий онлайн-канал продажів без важкої системи: каталог, checkout, доставка й контроль замовлень у одному місці.',
        items: [
          'Каталог мав фільтруватись за кольором, розміром і ціною',
          'Сторінка товару — з фото та характеристиками',
          'Потрібні онлайн-оплата й доставка через Нову Пошту',
          'Адмін-панель для товарів і замовлень без складних процесів',
          'Команда мала миттєво дізнаватись про нові покупки',
          'Рішення мало лишатись простим для брендів без складних корпоративних систем',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Розробка рішення для Chars',
        lead:
          'Зібрали e-commerce під щоденну роботу магазину: від каталогу до сповіщень про оплату.',
        items: [
          'Каталог із фільтрами за кольором, розміром і ціною',
          'Зручна сторінка товару з фото та характеристиками',
          'Оплата онлайн і доставка через Нову Пошту',
          'Адмін-панель для керування товарами та замовленнями',
          'Telegram-сповіщення про нові покупки',
          'Чистий інтерфейс для клієнтів і проста робота з аналітикою',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Менше ручної роботи, автоматизовані процеси й зручний інтерфейс для клієнтів. Просте рішення для брендів, які хочуть продавати онлайн без складних систем.',
      },
    },
    en: {
      breadcrumbLabel: 'Chars',
      seoTitle: 'Chars case: e-commerce sales platform',
      heroTitle: 'Chars — e-commerce platform for online sales',
      heroLead:
        'An e-commerce platform to manage products, take payments and track orders without extra friction. Filtered catalog, online checkout, Nova Poshta delivery and Telegram alerts on purchases.',
      visitSite: 'Visit site',
      stats: [
        { value: '↑', label: 'filters: color, size, price' },
        { value: '1', label: 'online payments' },
        { value: '1', label: 'Nova Poshta delivery' },
        { value: '1', label: 'Telegram order alerts' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Project challenge: Chars',
        lead:
          'The brand needed a simple online sales channel without a heavy system: catalog, checkout, delivery and order control in one place.',
        items: [
          'Catalog filtering by color, size and price',
          'Product pages with photos and specs',
          'Online payments and Nova Poshta delivery',
          'Admin for products and orders without complex process',
          'Instant alerts on new purchases for the team',
          'A solution simple enough for brands without an enterprise stack',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Solution built for Chars',
        lead:
          'We built e-commerce for daily store operations: from catalog to payment alerts.',
        items: [
          'Catalog with color, size and price filters',
          'Clear product pages with photos and specs',
          'Online payments and Nova Poshta delivery',
          'Admin panel for products and orders',
          'Telegram notifications for new purchases',
          'Clean client UX and simple analytics workflows',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Result',
        text:
          'Less manual work, automated processes and a clear interface for customers. A simple setup for brands that want to sell online without complex systems.',
      },
    },
    pl: {
      breadcrumbLabel: 'Chars',
      seoTitle: 'Sklep internetowy Chars — platforma e-commerce',
      heroTitle: 'Chars — sklep internetowy do sprzedaży online',
      heroLead:
        'Sklep internetowy do zarządzania produktami, płatnościami i zamówieniami bez zbędnych komplikacji. Filtry, koszyk, dostawa Nova Poshta i powiadomienia w Telegramie.',
      visitSite: 'Otwórz stronę',
      stats: [
        { value: '↑', label: 'filtry: kolor, rozmiar, cena' },
        { value: '1', label: 'płatności online' },
        { value: '1', label: 'dostawa Nova Poshta' },
        { value: '1', label: 'powiadomienia o zamówieniach' },
      ],
      challenge: {
        eyebrow: '/ WYZWANIE',
        title: 'Wyzwanie projektu Chars',
        lead:
          'Marka potrzebowała prostego kanału sprzedaży online bez rozbudowanego systemu: katalog, zamówienie, dostawa i kontrola zamówień w jednym miejscu.',
        items: [
          'Filtry katalogu: kolor, rozmiar, cena',
          'Karty produktów ze zdjęciami i parametrami',
          'Płatności online i dostawa Nova Poshta',
          'Panel administratora bez skomplikowanych procesów',
          'Natychmiastowe powiadomienia o nowych zakupach',
          'Proste rozwiązanie dla marek bez systemów klasy enterprise',
        ],
      },
      solution: {
        eyebrow: '/ ROZWIĄZANIE',
        title: 'Rozwiązanie dla Chars',
        lead:
          'Sklep dopasowany do codziennej pracy: od katalogu po powiadomienia o płatnościach.',
        items: [
          'Katalog z filtrami koloru, rozmiaru i ceny',
          'Wygodna karta produktu',
          'Płatności online i Nova Poshta',
          'Panel produktów i zamówień',
          'Powiadomienia Telegram o zakupach',
          'Przejrzysty UX i łatwa praca z analityką',
        ],
      },
      outcome: {
        eyebrow: '/ EFEKT',
        title: 'Efekt',
        text:
          'Mniej ręcznej pracy, zautomatyzowane procesy i wygodny interfejs dla klientów. Proste rozwiązanie dla marek bez ciężkich systemów.',
      },
    },
    ru: {
      breadcrumbLabel: 'Chars',
      seoTitle: 'Кейс Chars: e-commerce платформа продаж',
      heroTitle: 'Chars — e-commerce платформа для онлайн-продаж',
      heroLead:
        'E-commerce платформа для управления товарами, оплаты и заказов без лишней сложности. Фильтры, онлайн-оплата, Новая Почта и Telegram-уведомления о покупках.',
      visitSite: 'Открыть сайт',
      stats: [
        { value: '↑', label: 'фильтры: цвет, размер, цена' },
        { value: '1', label: 'онлайн-оплата' },
        { value: '1', label: 'доставка Новой Почтой' },
        { value: '1', label: 'Telegram-уведомления о заказах' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача проекта Chars',
        lead:
          'Бренду нужен был простой онлайн-канал продаж без тяжёлой системы: каталог, checkout, доставка и контроль заказов в одном месте.',
        items: [
          'Фильтры каталога по цвету, размеру и цене',
          'Карточка товара с фото и характеристиками',
          'Онлайн-оплата и доставка Новой Почтой',
          'Админка товаров и заказов без сложных процессов',
          'Мгновенные алерты о новых покупках',
          'Решение, простое для брендов без enterprise-стека',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Решение для Chars',
        lead:
          'Собрали e-commerce под ежедневную работу магазина: от каталога до уведомлений об оплате.',
        items: [
          'Каталог с фильтрами по цвету, размеру и цене',
          'Удобная страница товара',
          'Онлайн-оплата и Новая Почта',
          'Админ-панель товаров и заказов',
          'Telegram-уведомления о покупках',
          'Чистый UX и простая работа с аналитикой',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Меньше ручной работы, автоматизированные процессы и удобный интерфейс для клиентов. Простое решение для брендов без сложных систем.',
      },
    },
  }),
};

const smartBody: CaseStudyDefinition = {
  id: 'smart-bodycourse-bot',
  liveUrl: 'https://t.me/Smart_BodyCourse_Bot',
  mainImage: '/portfolio/portfolio-smart-bodycourse-bot.jpg',
  portfolioCategory: 'chatbots',
  copy: withRelated({
    uk: {
      breadcrumbLabel: 'Smart Body',
      seoTitle: 'Кейс Smart Body: продаж курсу в Telegram',
      heroTitle: 'Smart Body — EdTech-система продажу курсу в Telegram',
      heroLead:
        'Інструмент для автоматизації продажу та доставки контенту авторського курсу зі схуднення. Зручний онбординг, оплата через Monopay і миттєва видача файлів після підтвердження транзакції — автономний магазин 24/7.',
      visitSite: 'Відкрити бота',
      stats: [
        { value: '1', label: 'інтеграція Monopay' },
        { value: '↑', label: 'миттєва видача контенту' },
        { value: '24/7', label: 'автономні продажі' },
        { value: '0', label: 'ручних перевірок чеків' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання проєкту Smart Body',
        lead:
          'Продаж курсу в Instagram тримався на ручному виставленні рахунків і перевірці чеків. Потрібно було поєднати онбординг, оплату та retention в одному Telegram-сценарії.',
        items: [
          'Потрібен був зручний онбординг у боті',
          'Оплата мала генеруватись унікальним посиланням прямо в чаті',
          'Після підтвердження транзакції контент мав видаватись миттєво',
          'Система утримання користувача мала працювати без менеджерів',
          'Ручна перевірка чеків в Instagram мала зникнути',
          'Магазин мав працювати автономно 24/7',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Розробка рішення для Smart Body',
        lead:
          'Зібрали EdTech-контур у Telegram: прогрів, продаж, оплата й доставка контенту в одному боті.',
        items: [
          'Онбординг і сценарій продажу авторського курсу',
          'Monopay: унікальні посилання на оплату прямо в чаті',
          'Миттєва видача файлів після підтвердження транзакції',
          'Логіка retention для утримання користувача після покупки',
          'Автономний цикл без ручного виставлення рахунків',
          'Мінімізація людського фактора й витрат на менеджерів',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Замовник отримав повністю автономний магазин: бот сам прогріває, продає, приймає оплати й видає товар. Без ручних чеків в Instagram і з роботою 24/7.',
      },
    },
    en: {
      breadcrumbLabel: 'Smart Body',
      seoTitle: 'Smart Body case: course sales in Telegram',
      heroTitle: 'Smart Body — EdTech course sales system in Telegram',
      heroLead:
        'A tool that automates selling and delivering an author’s weight-loss course. Smooth onboarding, Monopay checkout and instant file delivery after payment confirmation — an autonomous store running 24/7.',
      visitSite: 'Open bot',
      stats: [
        { value: '1', label: 'Monopay integration' },
        { value: '↑', label: 'instant content delivery' },
        { value: '24/7', label: 'autonomous sales' },
        { value: '0', label: 'manual receipt checks' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Project challenge: Smart Body',
        lead:
          'Course sales on Instagram depended on manual invoicing and receipt checks. Onboarding, payment and retention had to live in one Telegram flow.',
        items: [
          'Smooth in-bot onboarding was required',
          'Payment links had to generate uniquely inside the chat',
          'Content had to unlock instantly after payment confirmation',
          'Retention had to work without managers',
          'Manual Instagram receipt checks had to disappear',
          'The store had to run autonomously 24/7',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Solution built for Smart Body',
        lead:
          'We built an EdTech loop in Telegram: warm-up, sell, pay and deliver content inside one bot.',
        items: [
          'Onboarding and sales flow for the author’s course',
          'Monopay: unique payment links inside the chat',
          'Instant file delivery after transaction confirmation',
          'Retention logic after purchase',
          'Autonomous cycle without manual invoicing',
          'Less human factor and lower manager costs',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Result',
        text:
          'The client got a fully autonomous store: the bot warms up, sells, takes payments and delivers the product — without manual Instagram receipts, running 24/7.',
      },
    },
    pl: {
      breadcrumbLabel: 'Smart Body',
      seoTitle: 'Bot Telegram do sprzedaży kursu online',
      heroTitle: 'Smart Body — sprzedaż kursu online przez bota Telegram',
      heroLead:
        'Narzędzie do automatycznej sprzedaży i udostępniania materiałów autorskiego kursu odchudzania. Wdrożenie użytkownika, Monopay i natychmiastowe wydanie plików po płatności — samodzielny sklep 24/7.',
      visitSite: 'Otwórz bota',
      stats: [
        { value: '1', label: 'integracja Monopay' },
        { value: '↑', label: 'natychmiastowe wydanie treści' },
        { value: '24/7', label: 'samodzielna sprzedaż' },
        { value: '0', label: 'ręcznych sprawdzeń płatności' },
      ],
      challenge: {
        eyebrow: '/ WYZWANIE',
        title: '/ WYZWANIE',
        lead:
          'Sprzedaż kursu na Instagramie opierała się na ręcznym wystawianiu rachunków i sprawdzaniu płatności. Pierwsze kroki użytkownika, płatność i utrzymanie klienta musiały się zmieścić w jednej ścieżce w Telegramie.',
        items: [
          'Wygodne pierwsze kroki w bocie',
          'Unikalne linki do płatności w czacie',
          'Natychmiastowe wydanie treści po potwierdzeniu',
          'Utrzymanie klientów bez menedżerów',
          'Koniec ręcznego sprawdzania płatności na Instagramie',
          'Samodzielny sklep 24/7',
        ],
      },
      solution: {
        eyebrow: '/ ROZWIĄZANIE',
        title: 'Rozwiązanie dla Smart Body',
        lead:
          'System sprzedaży kursu w Telegramie: rozgrzanie klienta, sprzedaż, płatność i dostarczenie treści w jednym bocie.',
        items: [
          'Wprowadzenie użytkownika i ścieżka sprzedaży kursu',
          'Monopay: unikalne linki w czacie',
          'Natychmiastowa dostawa plików po płatności',
          'Działania utrzymujące klienta po zakupie',
          'Cały cykl bez ręcznego wystawiania rachunków',
          'Mniej błędów ludzkich i kosztów pracy menedżerów',
        ],
      },
      outcome: {
        eyebrow: '/ EFEKT',
        title: 'Efekt',
        text:
          'W pełni samodzielny sklep: bot rozgrzewa klienta, sprzedaje, przyjmuje płatności i wydaje produkt — bez ręcznych płatności na Instagramie, 24/7.',
      },
    },
    ru: {
      breadcrumbLabel: 'Smart Body',
      seoTitle: 'Кейс Smart Body: продажа курса в Telegram',
      heroTitle: 'Smart Body — EdTech-система продажи курса в Telegram',
      heroLead:
        'Инструмент автоматизации продажи и доставки контента авторского курса похудения. Онбординг, оплата через Monopay и мгновенная выдача файлов после подтверждения транзакции — автономный магазин 24/7.',
      visitSite: 'Открыть бота',
      stats: [
        { value: '1', label: 'интеграция Monopay' },
        { value: '↑', label: 'мгновенная выдача контента' },
        { value: '24/7', label: 'автономные продажи' },
        { value: '0', label: 'ручных проверок чеков' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача проекта Smart Body',
        lead:
          'Продажа курса в Instagram держалась на ручном выставлении счетов и проверке чеков. Нужно было соединить онбординг, оплату и retention в одном Telegram-сценарии.',
        items: [
          'Удобный онбординг в боте',
          'Уникальные ссылки на оплату прямо в чате',
          'Мгновенная выдача контента после подтверждения',
          'Retention без менеджеров',
          'Отказ от ручной проверки чеков в Instagram',
          'Автономный магазин 24/7',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Решение для Smart Body',
        lead:
          'Собрали EdTech-контур в Telegram: прогрев, продажа, оплата и доставка контента в одном боте.',
        items: [
          'Онбординг и сценарий продажи авторского курса',
          'Monopay: уникальные ссылки на оплату в чате',
          'Мгновенная выдача файлов после подтверждения',
          'Логика retention после покупки',
          'Автономный цикл без ручных счетов',
          'Минимум человеческого фактора и затрат на менеджеров',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Полностью автономный магазин: бот сам прогревает, продаёт, принимает оплаты и выдаёт товар — без ручных чеков в Instagram и с работой 24/7.',
      },
    },
  }),
};

import { MORE_CASE_STUDIES } from '@/lib/caseStudiesMore';
import { BATCH3_CASE_STUDIES } from '@/lib/caseStudiesBatch3';
import { BATCH4_CASE_STUDIES } from '@/lib/caseStudiesBatch4';
import { CRM_CASE_STUDIES } from '@/lib/caseStudiesCrm';
import { FLAVUS_CASE_STUDIES } from '@/lib/caseStudiesFlavus';

const STUDIES: Record<string, CaseStudyDefinition> = {
  [tradeground.id]: tradeground,
  [thirteenVplus.id]: thirteenVplus,
  [drTolstikova.id]: drTolstikova,
  [nieznanyPiekarz.id]: nieznanyPiekarz,
  [applum.id]: applum,
  [flixmarket.id]: flixmarket,
  [charsKyiv.id]: charsKyiv,
  [smartBody.id]: smartBody,
  ...MORE_CASE_STUDIES,
  ...BATCH3_CASE_STUDIES,
  ...BATCH4_CASE_STUDIES,
  ...CRM_CASE_STUDIES,
  ...FLAVUS_CASE_STUDIES,
};

export function getCaseStudy(caseId: string): CaseStudyDefinition | undefined {
  return STUDIES[caseId];
}

export function getCaseStudyCopy(caseId: string, lang: Language): CaseStudyCopy | undefined {
  const study = getCaseStudy(caseId);
  if (!study) return undefined;
  return study.copy[lang] || study.copy.uk;
}
