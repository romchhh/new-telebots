type Lang = 'uk' | 'en' | 'pl' | 'ru';

export type PortfolioCardCategory = 'chatbots' | 'websites';

export type PortfolioCardCopy = {
  title: string;
  subtitle: string;
  tags: string[];
  highlights: string;
};

export type PortfolioCard = {
  id: string;
  image: string;
  category: PortfolioCardCategory;
  liveUrl?: string;
  copy: Record<Lang, PortfolioCardCopy>;
};

const t = (
  title: string,
  subtitleUk: string,
  subtitleEn: string,
  tagsUk: string[],
  tagsEn: string[],
  highlightsUk: string,
  highlightsEn: string,
  subtitlePl?: string,
  subtitleRu?: string,
  tagsPl?: string[],
  tagsRu?: string[],
  highlightsPl?: string,
  highlightsRu?: string
): Record<Lang, PortfolioCardCopy> => ({
  uk: { title, subtitle: subtitleUk, tags: tagsUk, highlights: highlightsUk },
  en: { title, subtitle: subtitleEn, tags: tagsEn, highlights: highlightsEn },
  pl: {
    title,
    subtitle: subtitlePl || subtitleEn,
    tags: tagsPl || tagsEn,
    highlights: highlightsPl || highlightsEn,
  },
  ru: {
    title,
    subtitle: subtitleRu || subtitleEn,
    tags: tagsRu || tagsEn,
    highlights: highlightsRu || highlightsEn,
  },
});

/** Активні картки хабу /portfolio — порядок відображення. */
export const PORTFOLIO_CARDS: PortfolioCard[] = [
  {
    id: 'flavus-capital',
    image: '/portfolio/portfolio-flavus-capital.jpg',
    category: 'websites',
    liveUrl: 'https://flavus-capital-site.vercel.app/',
    copy: t(
      'FLAVUS CAPITAL',
      'Сайт агенції нерухомості в ОАЕ: buy, sell, rent, Health Check',
      'UAE real estate agency site: buy, sell, rent, Health Check',
      ['Real estate', 'UAE', 'Landing'],
      ['Real estate', 'UAE', 'Landing'],
      'Buy · Sell · Rent • Health Check • WhatsApp',
      'Buy · Sell · Rent • Health Check • WhatsApp',
      'Strona agencji nieruchomości w ZEA: buy, sell, rent, Health Check',
      'Сайт агентства недвижимости в ОАЭ: buy, sell, rent, Health Check',
      ['Nieruchomości', 'ZEA', 'Landing'],
      ['Недвижимость', 'ОАЭ', 'Лендинг'],
      'Buy · Sell · Rent • Health Check • WhatsApp',
      'Buy · Sell · Rent • Health Check • WhatsApp'
    ),
  },
  {
    id: 'flix-market',
    image: '/portfolio/portfolio-flix-market.jpg',
    category: 'websites',
    liveUrl: 'https://flix-market.com/',
    copy: t(
      'FLIX MARKET',
      'Сайт-каталог підписок: Netflix, TV, AI — оплата й кабінет',
      'Subscription catalog site: Netflix, TV, AI — pay & cabinet',
      ['E-commerce', 'Subscriptions', 'Monobank'],
      ['E-commerce', 'Subscriptions', 'Monobank'],
      'Каталог • Кабінет • Автовидача • Mobile',
      'Catalog • Cabinet • Auto-delivery • Mobile',
      'Katalog subskrypcji: Netflix, TV, AI — płatność i panel',
      'Сайт-каталог подписок: Netflix, TV, AI — оплата и кабинет',
      ['E-commerce', 'Subskrypcje', 'Monobank'],
      ['E-commerce', 'Подписки', 'Monobank'],
      'Katalog • Panel • Autowydanie • Mobile',
      'Каталог • Кабинет • Автовыдача • Mobile'
    ),
  },
  {
    id: 'emaro-autocare',
    image: '/portfolio/portfolio-emaro-autocare.jpg',
    category: 'websites',
    liveUrl: 'https://emaroautocare.pl/uk',
    copy: t(
      'EMARO AUTO CARE',
      'Мобільний преміум-детейлінг у Варшаві — послуги, ціни, галерея',
      'Premium mobile detailing in Warsaw — services, pricing, gallery',
      ['Detailing', 'Booking', 'Next.js'],
      ['Detailing', 'Booking', 'Next.js'],
      'Мобільний сервіс • До/після • Форма заявки',
      'Mobile service • Before/after • Lead form',
      'Mobilny detailing premium w Warszawie — usługi, ceny, galeria',
      'Мобильный премиум-детейлинг в Варшаве — услуги, цены, галерея',
      ['Detailing', 'Rezerwacja', 'Next.js'],
      ['Детейлинг', 'Заявка', 'Next.js'],
      'Mobilny serwis • Przed/po • Formularz',
      'Мобильный сервис • До/после • Форма'
    ),
  },
  {
    id: 'royal-glow',
    image: '/portfolio/portfolio-royal-glow.jpg',
    category: 'websites',
    liveUrl: 'https://www.royalglow.services/',
    copy: t(
      'ROYAL GLOW',
      'Сайт клінінгу в New Jersey: послуги, ціни, онлайн-заявка',
      'NJ cleaning site: services, pricing, online booking',
      ['Cleaning', 'Booking', 'Local SEO'],
      ['Cleaning', 'Booking', 'Local SEO'],
      'Standard • Deep Clean • ZIP quote • Mobile',
      'Standard • Deep Clean • ZIP quote • Mobile',
      'Strona sprzątania w New Jersey: usługi, ceny, booking',
      'Сайт клининга в New Jersey: услуги, цены, онлайн-заявка',
      ['Sprzątanie', 'Booking', 'Local SEO'],
      ['Клининг', 'Booking', 'Local SEO'],
      'Standard • Deep Clean • Wycena ZIP • Mobile',
      'Standard • Deep Clean • ZIP-оценка • Mobile'
    ),
  },
  {
    id: '12-feet',
    image: '/portfolio/portfolio-12-feet.jpg',
    category: 'websites',
    copy: t(
      '12 FEET',
      'Сайт більярдного клубу в Братиславі: бронювання, меню, атмосфера',
      'Billiard club site in Bratislava: booking, menu, atmosphere',
      ['Billiard Club', 'Booking', 'Premium'],
      ['Billiard Club', 'Booking', 'Premium'],
      'Book a Table • Меню • 12-футові столи • Mobile',
      'Book a Table • Menu • 12-foot tables • Mobile',
      'Strona klubu bilardowego w Bratysławie: rezerwacje, menu',
      'Сайт бильярдного клуба в Братиславе: бронирование, меню',
      ['Klub bilardowy', 'Rezerwacje', 'Premium'],
      ['Бильярдный клуб', 'Бронирование', 'Premium'],
      'Book a Table • Menu • Stoły 12 ft • Mobile',
      'Book a Table • Меню • 12-футовые столы • Mobile'
    ),
  },
  {
    id: 'filo-estate',
    image: '/portfolio/portfolio-filo-estate.jpg',
    category: 'websites',
    liveUrl: 'https://filo.estate/en',
    copy: t(
      'FILO ESTATE',
      'Сайт агентства нерухомості в Анталії: каталог, фільтри, заявки',
      'Real estate agency site in Antalya: catalog, filters, leads',
      ['Real Estate', 'Catalog', 'Next.js'],
      ['Real Estate', 'Catalog', 'Next.js'],
      'Новобудови • Інвестиції • Райони • Мобільна версія',
      'New builds • Investments • Areas • Mobile-first',
      'Strona agencji nieruchomości w Antalyi: katalog, filtry, zapytania',
      'Сайт агентства недвижимости в Анталье: каталог, фильтры, заявки',
      ['Nieruchomości', 'Katalog', 'Next.js'],
      ['Недвижимость', 'Каталог', 'Next.js'],
      'Nowe inwestycje • Filtry • Dzielnice • Mobile',
      'Новостройки • Инвестиции • Районы • Мобильная версия'
    ),
  },
  {
    id: 'tradeground-bot',
    image: '/portfolio/portfolio-tradeground-bot.jpg',
    category: 'chatbots',
    liveUrl: 'https://t.me/TradeGroundBot',
    copy: t(
      'TRADEGROUND',
      'Маркетплейс у Telegram: бот + міні-додаток',
      'Telegram marketplace: bot + mini app',
      ['Telegram', 'Mini App', 'Marketplace'],
      ['Telegram', 'Mini App', 'Marketplace'],
      'Каталог • Оплата • Профілі продавців • Адмінка',
      'Catalog • Payments • Seller profiles • Admin panel',
      'Marketplace w Telegram: bot + miniapp',
      'Маркетплейс в Telegram: бот + мини-приложение',
      ['Telegram', 'Mini App', 'Marketplace'],
      ['Telegram', 'Mini App', 'Marketplace'],
      'Katalog • Płatności • Profile • Panel admina',
      'Каталог • Оплата • Профили • Админка'
    ),
  },
  {
    id: '13vplus',
    image: '/portfolio/portfolio-13vplus.jpg',
    category: 'websites',
    liveUrl: 'https://13vplus.com/',
    copy: t(
      '13VPLUS',
      'Інтернет-магазин бренду жіночого одягу',
      'E-commerce for a women’s fashion brand',
      ['E-commerce', 'Fashion', 'Next.js'],
      ['E-commerce', 'Fashion', 'Next.js'],
      'WayForPay • Crypto • SEO • Meta Pixel',
      'WayForPay • Crypto • SEO • Meta Pixel',
      'Sklep internetowy marki odzieżowej',
      'Интернет-магазин бренда женской одежды'
    ),
  },
  {
    id: 'dr-tolstikova-bot',
    image: '/portfolio/portfolio-dr-tolstikova-bot.jpg',
    category: 'chatbots',
    liveUrl: 'https://t.me/FoodByDrTolstikovaBot',
    copy: t(
      'DR. TOLSTIKOVA',
      'Автоматизація підписок і доступу до ком’юніті',
      'Subscription and community access automation',
      ['Telegram', 'Subscriptions', 'WayForPay'],
      ['Telegram', 'Subscriptions', 'WayForPay'],
      'Підписки • Рекурентні платежі • Адмінка • Excel-звіти',
      'Subscriptions • Recurring payments • Admin • Excel reports',
      'Automatyzacja subskrypcji i dostępu do społeczności',
      'Автоматизация подписок и доступа к комьюнити',
      ['Telegram', 'Subskrypcje', 'WayForPay'],
      ['Telegram', 'Подписки', 'WayForPay'],
      'Subskrypcje • Płatności cykliczne • Panel • Raporty Excel',
      'Подписки • Рекуррентные платежи • Админка • Excel-отчёты'
    ),
  },
  {
    id: 'nieznany-piekarz',
    image: '/portfolio/portfolio-nieznany-piekarz.jpg',
    category: 'websites',
    liveUrl: 'https://nieznanypiekarz.com/pl',
    copy: t(
      'NIEZNANY PIEKARZ',
      'Платформа запису на кондитерські майстер-класи',
      'Booking platform for pastry masterclasses',
      ['Website', 'Booking', 'Przelewy24'],
      ['Website', 'Booking', 'Przelewy24'],
      'Оплата онлайн • Карта локацій • PL/EN • Telegram-алерти',
      'Online pay • Locations map • PL/EN • Telegram alerts',
      'Platforma zapisów na warsztaty cukiernicze',
      'Платформа записи на кондитерские мастер-классы'
    ),
  },
  {
    id: 'applum-bot',
    image: '/portfolio/portfolio-applum-bot.jpg',
    category: 'chatbots',
    liveUrl: 'https://t.me/ApplumBot',
    copy: t(
      'APPLUMBOT',
      'Автоматизація Apple-сервісу',
      'Apple service business automation',
      ['Telegram', 'Automation', 'CRM'],
      ['Telegram', 'Automation', 'CRM'],
      'Trade-In • Ремонт • Реферали • +40% конверсії',
      'Trade-In • Repairs • Referrals • +40% conversion',
      'Automatyzacja serwisu Apple',
      'Автоматизация Apple-сервиса',
      ['Telegram', 'Automatyzacja', 'CRM'],
      ['Telegram', 'Автоматизация', 'CRM'],
      'Trade-In • Naprawy • Polecenia • +40% konwersji',
      'Trade-In • Ремонт • Рефералы • +40% конверсии'
    ),
  },
  {
    id: 'flixmarket',
    image: '/portfolio/portfolio-flixmarket.jpg',
    category: 'chatbots',
    liveUrl: 'https://t.me/FlixMarketBot',
    copy: t(
      'FLIX MARKET',
      'Бот для оформлення підписок на сервіси',
      'Bot for subscription checkout',
      ['Telegram', 'Subscriptions', 'Monobank'],
      ['Telegram', 'Subscriptions', 'Monobank'],
      'Каталог сервісів • Monobank • Адмінка замовлень',
      'Service catalog • Monobank • Orders admin',
      'Bot do subskrypcji usług',
      'Бот оформления подписок',
      ['Telegram', 'Subskrypcje', 'Monobank'],
      ['Telegram', 'Подписки', 'Monobank'],
      'Katalog usług • Monobank • Panel zamówień',
      'Каталог сервисов • Monobank • Админка заказов'
    ),
  },
  {
    id: 'chars-kyiv',
    image: '/portfolio/portfolio-chars-kyiv.jpg',
    category: 'websites',
    liveUrl: 'https://charsua.com/uk',
    copy: t(
      'CHARS',
      'E-commerce платформа з фільтрами та Новою Поштою',
      'E-commerce with filters and Nova Poshta',
      ['E-commerce', 'Next.js', 'Nova Poshta'],
      ['E-commerce', 'Next.js', 'Nova Poshta'],
      'Каталог • Оплата онлайн • Адмінка • Telegram-алерти',
      'Catalog • Online pay • Admin • Telegram alerts',
      'Platforma e-commerce z filtrami i Nova Poshta',
      'E-commerce платформа с фильтрами и Новой Почтой'
    ),
  },
  {
    id: 'smart-bodycourse-bot',
    image: '/portfolio/portfolio-smart-bodycourse-bot.jpg',
    category: 'chatbots',
    liveUrl: 'https://t.me/Smart_BodyCourse_Bot',
    copy: t(
      'SMART BODY',
      'EdTech-бот: продаж і видача курсу в Telegram',
      'EdTech bot: course sales and delivery in Telegram',
      ['Telegram', 'EdTech', 'Monopay'],
      ['Telegram', 'EdTech', 'Monopay'],
      'Онбординг • Monopay • Миттєва видача контенту',
      'Onboarding • Monopay • Instant content delivery',
      'Bot EdTech: sprzedaż i wydanie kursu',
      'EdTech-бот: продажа и выдача курса',
      ['Telegram', 'EdTech', 'Monopay'],
      ['Telegram', 'EdTech', 'Monopay'],
      'Onboarding • Monopay • Natychmiastowy dostęp',
      'Онбординг • Monopay • Мгновенная выдача контента'
    ),
  },
  {
    id: 'cosmy',
    image: '/portfolio/portfolio-cosmy.jpg',
    category: 'chatbots',
    liveUrl: 'https://t.me/Cosmy_bot',
    copy: t(
      'COSMY',
      'Бот інтернет-магазину: замовлення, підтримка, відгуки',
      'E-commerce bot: orders, support, reviews',
      ['Telegram', 'E-commerce', 'Google Sheets'],
      ['Telegram', 'E-commerce', 'Google Sheets'],
      '400+ клієнтів • +40% зацікавленості • Історія замовлень',
      '400+ clients • +40% engagement • Order history',
      'Bot sklepu: zamówienia, support, opinie',
      'Бот интернет-магазина: заказы, поддержка, отзывы',
      ['Telegram', 'E-commerce', 'Google Sheets'],
      ['Telegram', 'E-commerce', 'Google Sheets'],
      '400+ klientów • +40% zaangażowania • Historia zamówień',
      '400+ клиентов • +40% вовлечённости • История заказов'
    ),
  },
  {
    id: 'normalnoauto',
    image: '/portfolio/portfolio-normalnoauto.jpg',
    category: 'chatbots',
    liveUrl: 'https://t.me/NormalnoAutoBot',
    copy: t(
      'NORMALNO AUTO',
      'Підбір авто на аукціонах США за 30 секунд',
      'US auction car search in 30 seconds',
      ['Telegram', 'Auto', 'Auctions'],
      ['Telegram', 'Auto', 'Auctions'],
      'Copart • IAAI • Автоліди • 2 кліки до заявки',
      'Copart • IAAI • Auto leads • 2 taps to request',
      'Dobór aut z aukcji USA w 30 sekund',
      'Подбор авто на аукционах США за 30 секунд',
      ['Telegram', 'Auto', 'Aukcje'],
      ['Telegram', 'Авто', 'Аукционы'],
      'Copart • IAAI • Zapytania o auta • 2 kliknięcia do zapytania',
      'Copart • IAAI • Автолиды • 2 клика до заявки'
    ),
  },
  {
    id: 'newlineschool',
    image: '/portfolio/portfolio-newlineschool.jpg',
    category: 'websites',
    liveUrl: 'https://newstudyline.com.ua/',
    copy: t(
      'NEW STUDY LINE',
      'Сайт школи англійської під лідогенерацію',
      'English school site built for lead gen',
      ['Education', 'SEO', 'Website'],
      ['Education', 'SEO', 'Website'],
      'Пробні уроки • Тест рівня • SEO-блог',
      'Trial lessons • Level test • SEO blog',
      'Strona dla szkoły angielskiego',
      'Сайт школы английского под лидогенерацию'
    ),
  },
  {
    id: 'butenko-fit',
    image: '/portfolio/portfolio-butenko-fit.jpg',
    category: 'websites',
    liveUrl: 'https://www.butenkofit.com/',
    copy: t(
      'BUTENKOFIT',
      'Сайт сертифікованої тренерки з пілатесу',
      'Website for a certified pilates coach',
      ['Fitness', 'Personal brand', 'Website'],
      ['Fitness', 'Personal brand', 'Website'],
      'Окремі сторінки програм • Повітря • Продаж 24/7',
      'Program pages • Breathing space • Sales 24/7',
      'Strona trenerki pilates',
      'Сайт тренера по пилатесу'
    ),
  },
  {
    id: 'wesauto',
    image: '/portfolio/portfolio-wesauto.jpg',
    category: 'websites',
    liveUrl: 'https://westautousa.com.ua/',
    copy: t(
      'WEST AUTO',
      'Пригін авто зі США — 70% після прибуття в Україну',
      'US car import — 70% paid after arrival in Ukraine',
      ['Auto', 'Import', 'Website'],
      ['Auto', 'Import', 'Website'],
      'Кейси • Відеовідгуки • Форми заявок',
      'Cases • Video reviews • Lead forms',
      'Sprowadzanie aut z USA — 70% po przyjeździe',
      'Пригон авто из США — 70% после прибытия'
    ),
  },
  {
    id: 'carbit',
    image: '/portfolio/portfolio-carbit.jpg',
    category: 'websites',
    liveUrl: 'https://carbit.info/',
    copy: t(
      'CARBIT',
      'SaaS-моніторинг автооголошень AUTO.RIA, OLX, Telegram',
      'SaaS monitoring for AUTO.RIA, OLX, Telegram listings',
      ['SaaS', 'Auto', 'Website'],
      ['SaaS', 'Auto', 'Website'],
      'Фільтри • Сповіщення • Тарифи',
      'Filters • Alerts • Pricing',
      'SaaS monitoringu ogłoszeń AUTO.RIA, OLX, Telegram',
      'SaaS-мониторинг автообъявлений AUTO.RIA, OLX, Telegram'
    ),
  },
  {
    id: 'movna-test',
    image: '/portfolio/portfolio-movna-test.jpg',
    category: 'websites',
    liveUrl: 'https://levelup.movna.online/placement_test',
    copy: t(
      'LEVEL UP TEST',
      'Інтерактивний placement-тест рівня англійської',
      'Interactive English placement test',
      ['Education', 'Landing', 'UX'],
      ['Education', 'Landing', 'UX'],
      'Покроковий тест • Авторівень • Адаптив',
      'Step-by-step test • Auto level • Responsive',
      'Interaktywny test poziomu angielskiego',
      'Интерактивный placement-тест английского'
    ),
  },
  {
    id: 'wayofprocessing',
    image: '/portfolio/portfolio-wayofprocessing.jpg',
    category: 'websites',
    liveUrl: 'https://wayofprocessing.com/ru',
    copy: t(
      'WAY OF PROCESSING',
      'Сайт міжнародного платіжного процесингу (Stripe)',
      'International payment processing site (Stripe)',
      ['Fintech', 'B2B', 'Website'],
      ['Fintech', 'B2B', 'Website'],
      'Підключення • Переваги • Кейси • Консультація',
      'Onboarding • Benefits • Cases • Consult',
      'Strona międzynarodowego processingu płatności',
      'Сайт международного платёжного процессинга'
    ),
  },
  {
    id: '13pm',
    image: '/portfolio/portfolio-13pm.jpg',
    category: 'websites',
    liveUrl: 'https://13pm.com.ua/',
    copy: t(
      '13PM TACTIC',
      'E-commerce бренду тактичного одягу',
      'E-commerce for a tactical apparel brand',
      ['E-commerce', 'Fashion', 'Tactical'],
      ['E-commerce', 'Fashion', 'Tactical'],
      'Каталог • Лінійки • Акції • Checkout',
      'Catalog • Lines • Promos • Checkout',
      'E-commerce marki odzieży taktycznej',
      'E-commerce бренда тактической одежды'
    ),
  },
  {
    id: 'kls',
    image: '/portfolio/portfolio-kls.jpg',
    category: 'websites',
    copy: t(
      'KLS',
      'Логістика: доставка з Китаю в Україну та світом',
      'Logistics: China to Ukraine and worldwide',
      ['Logistics', 'B2B', 'Website'],
      ['Logistics', 'B2B', 'Website'],
      'Контакт • Розрахунок вартості • Мобільний hero',
      'Contact • Cost estimate • Mobile hero',
      'Logistyka: Chiny → Ukraina i świat',
      'Логистика: Китай → Украина и мир'
    ),
  },
  {
    id: 'emvi-digital',
    image: '/portfolio/portfolio-emvi-digital.jpg',
    category: 'websites',
    liveUrl: 'https://emvi-digital.vercel.app/',
    copy: t(
      'EMVI DIGITAL',
      'Сайт digital-агенції: контент, брендинг, e-commerce',
      'Digital agency site: content, branding, e-commerce',
      ['Agency', 'Website', 'Brand'],
      ['Agency', 'Website', 'Brand'],
      'Послуги • Кейси • Пакети • Заявки',
      'Services • Cases • Packages • Leads',
      'Strona agencji: content, branding, e-commerce',
      'Сайт digital-агентства: контент, брендинг, e-com'
    ),
  },
  {
    id: 'litun-edu',
    image: '/portfolio/portfolio-litun-edu.jpg',
    category: 'websites',
    liveUrl: 'https://www.consultlitun.com/',
    copy: t(
      'TURBO EDUCATION',
      'Особистий бренд Іллі Літуна та освітня екосистема',
      'Illia Litun personal brand & education ecosystem',
      ['Education', 'Personal brand'],
      ['Education', 'Personal brand'],
      'Експертність • Social proof • Запис на консультацію',
      'Expertise • Social proof • Book a consult',
      'Marka osobista Illi Lituna i ekosystem edukacyjny',
      'Личный бренд Ильи Литуна и образовательная экосистема'
    ),
  },
  {
    id: 'zavadska',
    image: '/portfolio/portfolio-zavadska.jpg',
    category: 'websites',
    liveUrl: 'https://www.anastasiiazavadska.com/',
    copy: t(
      'ZAVADSKA',
      'Сайт психологині Анастасії Завадської',
      'Psychologist Anastasiia Zavadska website',
      ['Psychology', 'Personal brand'],
      ['Psychology', 'Personal brand'],
      'Довіра • Онлайн-запис • Експертність',
      'Trust • Online booking • Expertise',
      'Strona psycholożki Anastasii Zavadskiej',
      'Сайт психологини Анастасии Завадской'
    ),
  },
  {
    id: 'dente',
    image: '/portfolio/portfolio-dente.jpg',
    category: 'websites',
    copy: t(
      'DENTE',
      'Сайт стоматологічної клініки Denté',
      'Denté dental clinic website',
      ['Clinic', 'Healthcare', 'Website'],
      ['Clinic', 'Healthcare', 'Website'],
      'Довіра • Запис • Преміальний дизайн',
      'Trust • Booking • Premium design',
      'Strona kliniki stomatologicznej Denté',
      'Сайт стоматологической клиники Denté'
    ),
  },
  {
    id: 'toptrendshop',
    image: '/portfolio/portfolio-toptrendshop.jpg',
    category: 'websites',
    copy: t(
      'TOPTRENDSHOP',
      'E-commerce під товарку та масштабування оферів',
      'E-commerce for offers and scale',
      ['E-commerce', 'Admin', 'Website'],
      ['E-commerce', 'Admin', 'Website'],
      'Швидкі офери • Адмінка • Пошук • Обрані',
      'Fast offers • Admin • Search • Favorites',
      'E-commerce pod oferty i skalę',
      'E-commerce под товарку и масштаб'
    ),
  },
  {
    id: 'royal-academy',
    image: '/portfolio/portfolio-royal-academy.jpg',
    category: 'websites',
    liveUrl: 'https://www.royalacademyschool.in.ua/',
    copy: t(
      'ROYAL ACADEMY',
      'Сайт школи Royal Academy School',
      'Royal Academy School website',
      ['Education', 'Website'],
      ['Education', 'Website'],
      'Сильний перший екран • CTA • Реєстрація',
      'Strong first screen • CTAs • Enrollment',
      'Strona Royal Academy School',
      'Сайт школы Royal Academy'
    ),
  },
  {
    id: 'kreona',
    image: '/portfolio/portfolio-kreona.jpg',
    category: 'websites',
    liveUrl: 'https://kreona.net/uk',
    copy: t(
      'KREONA',
      'Підбір і доставка авто з США, Канади, Європи та Кореї',
      'Car sourcing & delivery from US, Canada, Europe, Korea',
      ['Auto', 'Import', 'Website'],
      ['Auto', 'Import', 'Website'],
      'Каталог • Заявки • Міжнародна логістика',
      'Catalog • Leads • International logistics',
      'Dobór i dostawa aut z USA, Kanady, Europy i Korei',
      'Подбор и доставка авто из США, Канады, Европы и Кореи'
    ),
  },
  {
    id: 'journey-zavadska',
    image: '/portfolio/portfolio-journey-zavadska.jpg',
    category: 'chatbots',
    liveUrl: 'https://journey.anastasiiazavadska.com/',
    copy: t(
      'JOURNEY COURSE',
      'Сайт курсу + оплата WayForPay + Telegram-бот доступу',
      'Course site + WayForPay + Telegram access bot',
      ['Course', 'WayForPay', 'Telegram'],
      ['Course', 'WayForPay', 'Telegram'],
      'Оплата → доступ → 7 днів навчання в боті',
      'Pay → access → 7 days of lessons in the bot',
      'Kurs + płatność + bot dostępu',
      'Сайт курса + оплата + бот доступа',
      ['Kurs', 'WayForPay', 'Telegram'],
      ['Курс', 'WayForPay', 'Telegram'],
      'Płatność → dostęp → 7 dni lekcji w bocie',
      'Оплата → доступ → 7 дней обучения в боте'
    ),
  },
  {
    id: 'vevyne-dating-bot',
    image: '/portfolio/portfolio-vevyne-dating-bot.jpg',
    category: 'chatbots',
    liveUrl: 'https://t.me/VevyneDatingBot',
    copy: t(
      'VEVENE',
      'Telegram-бот для знайомств: KYC, інтереси, DateRadar',
      'Telegram dating bot: KYC, interests, DateRadar',
      ['Telegram', 'Dating', 'KYC'],
      ['Telegram', 'Dating', 'KYC'],
      'Перевірка профілів • Геолокація • Щоденні рекомендації',
      'Profile checks • Geolocation • Daily recommendations',
      'Bot randkowy: KYC, zainteresowania, DateRadar',
      'Telegram-бот знакомств: KYC, интересы, DateRadar',
      ['Telegram', 'Randki', 'KYC'],
      ['Telegram', 'Знакомства', 'KYC'],
      'Weryfikacja profili • Geolokalizacja • Codzienne rekomendacje',
      'Проверка профилей • Геолокация • Ежедневные рекомендации'
    ),
  },
  {
    id: 'lumen-crm',
    image: '/portfolio/portfolio-lumen-crm.jpg',
    category: 'websites',
    copy: t(
      'LUMEN CRM',
      'Кастом під студію: каталог, черга запитів, ролі ACL',
      'Custom for a studio: catalog, inquiry queue, ACL roles',
      ['Custom CRM', 'Studio', 'ACL'],
      ['Custom CRM', 'Studio', 'ACL'],
      'Кастомне ТЗ • Каталог • Ліди • Ролі',
      'Custom brief • Catalog • Leads • Roles',
      'System dla studia: katalog, kolejka zapytań, role ACL',
      'Кастом под студию: каталог, очередь запросов, роли ACL',
      ['Custom CRM', 'Studio', 'ACL'],
      ['Custom CRM', 'Студия', 'ACL'],
      'Brief na zamówienie • Katalog • Zapytania • Role',
      'Кастомное ТЗ • Каталог • Лиды • Роли'
    ),
  },
  {
    id: 'adfocus-crm',
    image: '/portfolio/portfolio-adfocus-crm.jpg',
    category: 'websites',
    copy: t(
      'ADFOCUS CRM',
      'Кастом під компанію: фарм-зона + CRM і 4 ролі',
      'Custom for one company: farm zone + CRM & 4 roles',
      ['Custom CRM', 'Farm', 'Roles'],
      ['Custom CRM', 'Farm', 'Roles'],
      'Кастомне ТЗ • 2 зони • Ролі • KPI',
      'Custom brief • 2 zones • Roles • KPI',
      'CRM dla firmy: strefa farm + CRM i 4 role',
      'Кастом под компанию: фарм-зона + CRM и 4 роли',
      ['Custom CRM', 'Farm', 'Role'],
      ['Custom CRM', 'Фарм', 'Роли'],
      'Custom brief • 2 strefy • Role • KPI',
      'Кастомное ТЗ • 2 зоны • Роли • KPI'
    ),
  },
  {
    id: 'elf-duck-crm',
    image: '/portfolio/portfolio-elf-duck-crm.jpg',
    category: 'websites',
    copy: t(
      'ELF DUCK CRM',
      'Кастом під e-commerce: sales/marketing KPI і SKU',
      'Custom for e-commerce: sales/marketing KPI & SKU',
      ['Custom CRM', 'Sales', 'Insights'],
      ['Custom CRM', 'Sales', 'Insights'],
      'Кастомне ТЗ • Виручка • Реферали • Insights',
      'Custom brief • Revenue • Referrals • Insights',
      'System dla e-commerce: KPI sprzedaży, marketingu i SKU',
      'Кастом под e-commerce: sales/marketing KPI и SKU',
      ['Custom CRM', 'Sales', 'Insights'],
      ['Custom CRM', 'Продажи', 'Insights'],
      'Custom brief • Przychód • Referral • Insights',
      'Кастомное ТЗ • Выручка • Рефералы • Insights'
    ),
  },
];

/** Polskie podpisy kart, które inaczej pokazywałyby tekst angielski. */
const PL_HIGHLIGHTS: Record<string, string> = {
  'nieznany-piekarz': 'Płatności online • Mapa lokalizacji • PL/EN • Alerty Telegram',
  'chars-kyiv': 'Katalog • Płatności online • Panel • Alerty Telegram',
  'newlineschool': 'Lekcje próbne • Test poziomu • Blog SEO',
  'butenko-fit': 'Strony programów • Przejrzysty układ • Sprzedaż 24/7',
  'wesauto': 'Realizacje • Opinie wideo • Formularze leadowe',
  'carbit': 'Filtry • Alerty • Cennik',
  'movna-test': 'Test krok po kroku • Automatyczny poziom • Wersja mobilna',
  'wayofprocessing': 'Onboarding • Korzyści • Realizacje • Konsultacja',
  '13pm': 'Katalog • Kolekcje • Promocje • Zamówienie',
  'kls': 'Kontakt • Wycena kosztów • Mobilna sekcja główna',
  'emvi-digital': 'Usługi • Realizacje • Pakiety • Zapytania',
  'litun-edu': 'Ekspertyza • Społeczny dowód słuszności • Zapis na konsultację',
  'zavadska': 'Zaufanie • Rezerwacja online • Ekspertyza',
  'dente': 'Zaufanie • Rezerwacja • Design premium',
  'toptrendshop': 'Szybkie oferty • Panel • Wyszukiwarka • Ulubione',
  'royal-academy': 'Mocny pierwszy ekran • Wezwania do działania • Zapisy',
  'kreona': 'Katalog • Zapytania • Logistyka międzynarodowa',
  'lumen-crm': 'Brief na zamówienie • Katalog • Zapytania • Role',
  'adfocus-crm': 'Brief na zamówienie • 2 strefy • Role • KPI',
  'elf-duck-crm': 'Brief na zamówienie • Przychód • Polecenia • Analizy',
};

/** Polskie nazwy tagów, które w danych są po angielsku. */
const PL_TAGS: Record<string, string> = {
  Website: 'Strona', Booking: 'Rezerwacje', Education: 'Edukacja', 'Personal brand': 'Marka osobista',
  Auto: 'Motoryzacja', Logistics: 'Logistyka', Agency: 'Agencja', Brand: 'Marka', Psychology: 'Psychologia',
  Clinic: 'Klinika', Healthcare: 'Zdrowie', Fashion: 'Moda', Tactical: 'Odzież taktyczna', Admin: 'Panel',
  'Custom CRM': 'CRM na zamówienie', Sales: 'Sprzedaż', Role: 'Role',
};

const RU_HIGHLIGHTS: Record<string, string> = {
  'nieznany-piekarz': 'Оплата онлайн • Карта локаций • PL/EN • Telegram-алерты',
  'chars-kyiv': 'Каталог • Оплата онлайн • Админка • Telegram-алерты',
  'newlineschool': 'Пробные уроки • Тест уровня • SEO-блог',
  'butenko-fit': 'Страницы программ • Свободная вёрстка • Продажи 24/7',
  'wesauto': 'Кейсы • Видеоотзывы • Формы заявок',
  'carbit': 'Фильтры • Уведомления • Тарифы',
  'movna-test': 'Пошаговый тест • Автоматический уровень • Адаптив',
  'wayofprocessing': 'Онбординг • Преимущества • Кейсы • Консультация',
  '13pm': 'Каталог • Линейки • Акции • Оформление заказа',
  'kls': 'Контакты • Расчёт стоимости • Мобильный первый экран',
  'emvi-digital': 'Услуги • Кейсы • Пакеты • Заявки',
  'litun-edu': 'Экспертиза • Соцдоказательства • Запись на консультацию',
  'zavadska': 'Доверие • Онлайн-запись • Экспертиза',
  'dente': 'Доверие • Запись • Премиальный дизайн',
  'toptrendshop': 'Быстрые офферы • Админка • Поиск • Избранное',
  'royal-academy': 'Сильный первый экран • Призывы к действию • Запись',
  'kreona': 'Каталог • Заявки • Международная логистика',
  'lumen-crm': 'Индивидуальный бриф • Каталог • Лиды • Роли',
  'adfocus-crm': 'Индивидуальный бриф • 2 зоны • Роли • KPI',
  'elf-duck-crm': 'Индивидуальный бриф • Выручка • Рефералы • Аналитика',
};

/** Na polskiej wersji najpierw pokazujemy realizacje dla klientów z Polski. */
const PL_FIRST = ['emaro-autocare', 'nieznany-piekarz'];

export function getPortfolioCards(lang: Lang): Array<
  PortfolioCard & { title: string; subtitle: string; tags: string[]; highlights: string }
> {
  const rank = (id: string) => (PL_FIRST.includes(id) ? 0 : 1);
  const ordered =
    lang === 'pl' ? [...PORTFOLIO_CARDS].sort((a, b) => rank(a.id) - rank(b.id)) : PORTFOLIO_CARDS;
  return ordered.map((card) => {
    const c = card.copy[lang] || card.copy.uk;
    return {
      ...card,
      title: c.title,
      subtitle: c.subtitle,
      tags: lang === 'pl' ? c.tags.map((tag) => PL_TAGS[tag] ?? tag) : c.tags,
      highlights:
        (lang === 'pl' && PL_HIGHLIGHTS[card.id]) ||
        (lang === 'ru' && RU_HIGHLIGHTS[card.id]) ||
        c.highlights,
    };
  });
}
