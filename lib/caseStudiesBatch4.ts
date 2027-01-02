import type { Language } from '@/components/translations';
import type { CaseStudyCopy, CaseStudyDefinition } from '@/lib/caseStudies';

const RELATED: Record<Language, Pick<CaseStudyCopy, 'relatedTitle' | 'relatedCta'>> = {
  uk: { relatedTitle: 'Інші кейси', relatedCta: 'Усі кейси' },
  en: { relatedTitle: 'Other cases', relatedCta: 'All cases' },
  pl: { relatedTitle: 'Inne realizacje', relatedCta: 'Wszystkie realizacje' },
  ru: { relatedTitle: 'Другие кейсы', relatedCta: 'Все кейсы' },
};

type LangBody = Omit<CaseStudyCopy, 'relatedTitle' | 'relatedCta'>;

function withRelated(copy: Record<Language, LangBody>): Record<Language, CaseStudyCopy> {
  return {
    uk: { ...copy.uk, ...RELATED.uk },
    en: { ...copy.en, ...RELATED.en },
    pl: { ...copy.pl, ...RELATED.pl },
    ru: { ...copy.ru, ...RELATED.ru },
  };
}

const carbit: CaseStudyDefinition = {
  id: 'carbit',
  liveUrl: 'https://carbit.info/',
  mainImage: '/portfolio/portfolio-carbit.jpg',
  portfolioCategory: 'websites',
  copy: withRelated({
    uk: {
      breadcrumbLabel: 'Carbit',
      seoTitle: 'Кейс Carbit: моніторинг автооголошень',
      heroTitle: 'Carbit — SaaS-моніторинг автооголошень AUTO.RIA та OLX',
      heroLead:
        'Вебсервіс для моніторингу автомобільних оголошень, який об’єднує AUTO.RIA, OLX та Telegram в одному пошуку. Швидкий старт, зручні фільтри, зрозумілі тарифи й миттєві сповіщення про нові лоти.',
      visitSite: 'Відкрити сайт',
      stats: [
        { value: '3', label: 'джерела: AUTO.RIA, OLX, Telegram' },
        { value: '↑', label: 'моніторинг за кілька кліків' },
        { value: '1', label: 'SaaS із тарифами' },
        { value: '↑', label: 'миттєві сповіщення' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання проєкту Carbit',
        lead:
          'Підбірникам і перекупникам потрібен був один інструмент замість ручного моніторингу кількох майданчиків — із швидким запуском і чіткою цінністю підписки.',
        items: [
          'Пошук мав охоплювати AUTO.RIA, OLX і Telegram разом',
          'Фільтри мали налаштовуватись швидко й зрозуміло',
          'Моніторинг — запуск за кілька кліків',
          'Сповіщення про нові оголошення мали приходити миттєво',
          'Тарифи мали презентуватись прозоро',
          'Перший екран мав одразу показувати цінність SaaS',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Розробка рішення для Carbit',
        lead:
          'Зібрали сучасний SaaS під моніторинг авторинку: єдиний пошук, фільтри, тарифи й конверсія в платну підписку.',
        items: [
          'Єдиний пошук по AUTO.RIA, OLX і Telegram',
          'Зручне налаштування фільтрів моніторингу',
          'Швидкий сценарій запуску моніторингу',
          'Миттєві сповіщення про нові оголошення',
          'Зрозуміла презентація тарифів',
          'Інтерфейс і структура під конверсію у платних користувачів',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Carbit отримав SaaS-продукт, який показує цінність з першого екрана, спрощує пошук авто для підбірників і перекупників та ефективно конвертує відвідувачів у платну підписку.',
      },
    },
    en: {
      breadcrumbLabel: 'Carbit',
      seoTitle: 'Carbit case: auto listings monitoring',
      heroTitle: 'Carbit — SaaS monitoring for AUTO.RIA and OLX listings',
      heroLead:
        'A web service that monitors car listings across AUTO.RIA, OLX and Telegram in one search. Fast setup, clear filters, transparent pricing and instant alerts on new ads.',
      visitSite: 'Visit site',
      stats: [
        { value: '3', label: 'sources: AUTO.RIA, OLX, Telegram' },
        { value: '↑', label: 'monitoring in a few clicks' },
        { value: '1', label: 'SaaS with pricing plans' },
        { value: '↑', label: 'instant alerts' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Project challenge: Carbit',
        lead:
          'Sourcers and resellers needed one tool instead of manually watching several marketplaces — with a fast start and a clear subscription value.',
        items: [
          'Search had to cover AUTO.RIA, OLX and Telegram together',
          'Filters had to be quick and clear',
          'Monitoring had to start in a few clicks',
          'New-listing alerts had to arrive instantly',
          'Pricing had to be transparent',
          'The first screen had to prove SaaS value immediately',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Solution built for Carbit',
        lead:
          'We built a modern car-market monitoring SaaS: unified search, filters, pricing and conversion into paid plans.',
        items: [
          'Unified search across AUTO.RIA, OLX and Telegram',
          'Convenient monitoring filter setup',
          'Fast monitoring launch flow',
          'Instant alerts for new listings',
          'Clear pricing presentation',
          'UI and structure tuned for paid conversion',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Result',
        text:
          'Carbit got a SaaS product that shows value from the first screen, simplifies car search for sourcers and resellers, and converts visitors into paid subscribers.',
      },
    },
    pl: {
      breadcrumbLabel: 'Carbit',
      seoTitle: 'Serwis monitoringu ogłoszeń motoryzacyjnych Carbit',
      heroTitle: 'Carbit — SaaS monitoringu ogłoszeń AUTO.RIA, OLX i Telegram',
      heroLead:
        'Serwis internetowy monitorujący ogłoszenia samochodowe: AUTO.RIA, OLX i Telegram w jednym wyszukiwaniu. Szybki start, filtry, taryfy i natychmiastowe alerty.',
      visitSite: 'Otwórz stronę',
      stats: [
        { value: '3', label: 'źródła: AUTO.RIA, OLX, Telegram' },
        { value: '↑', label: 'monitoring w kilka kliknięć' },
        { value: '1', label: 'SaaS z taryfami' },
        { value: '↑', label: 'natychmiastowe alerty' },
      ],
      challenge: {
        eyebrow: '/ WYZWANIE',
        title: 'Wyzwanie projektu Carbit',
        lead:
          'Pośrednikom i odsprzedawcom potrzebne było jedno narzędzie zamiast ręcznego monitoringu wielu platform.',
        items: [
          'Wyszukiwanie AUTO.RIA, OLX i Telegram razem',
          'Szybkie, jasne filtry',
          'Uruchomienie monitoringu w kilka kliknięć',
          'Natychmiastowe alerty o nowych ogłoszeniach',
          'Przejrzyste taryfy',
          'Pierwszy ekran pokazuje zalety serwisu',
        ],
      },
      solution: {
        eyebrow: '/ ROZWIĄZANIE',
        title: 'Rozwiązanie dla Carbit',
        lead: 'Nowoczesny serwis do monitoringu rynku aut: jedno wyszukiwanie, filtry, taryfy i droga do subskrypcji.',
        items: [
          'Jedno wyszukiwanie po AUTO.RIA, OLX i Telegram',
          'Wygodne ustawianie filtrów',
          'Szybki start monitoringu',
          'Natychmiastowe powiadomienia',
          'Jasna prezentacja taryf',
          'Interfejs zachęcający do płatnej subskrypcji',
        ],
      },
      outcome: {
        eyebrow: '/ EFEKT',
        title: 'Efekt',
        text:
          'Carbit dostał produkt SaaS, który pokazuje wartość od pierwszego ekranu, upraszcza poszukiwanie aut i zamienia odwiedzających w płacących subskrybentów.',
      },
    },
    ru: {
      breadcrumbLabel: 'Carbit',
      seoTitle: 'Кейс Carbit: мониторинг автообъявлений',
      heroTitle: 'Carbit — SaaS-мониторинг автообъявлений AUTO.RIA и OLX',
      heroLead:
        'Веб-сервис мониторинга автомобильных объявлений: AUTO.RIA, OLX и Telegram в одном поиске. Быстрый старт, фильтры, тарифы и мгновенные уведомления.',
      visitSite: 'Открыть сайт',
      stats: [
        { value: '3', label: 'источники: AUTO.RIA, OLX, Telegram' },
        { value: '↑', label: 'мониторинг за несколько кликов' },
        { value: '1', label: 'SaaS с тарифами' },
        { value: '↑', label: 'мгновенные уведомления' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача проекта Carbit',
        lead:
          'Подборщикам и перекупам нужен был один инструмент вместо ручного мониторинга нескольких площадок.',
        items: [
          'Поиск по AUTO.RIA, OLX и Telegram вместе',
          'Быстрые понятные фильтры',
          'Запуск мониторинга за несколько кликов',
          'Мгновенные уведомления о новых объявлениях',
          'Прозрачные тарифы',
          'Первый экран сразу показывает ценность SaaS',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Решение для Carbit',
        lead: 'Современный SaaS мониторинга авторынка: единый поиск, фильтры, тарифы и конверсия в подписку.',
        items: [
          'Единый поиск по AUTO.RIA, OLX и Telegram',
          'Удобная настройка фильтров',
          'Быстрый сценарий запуска',
          'Мгновенные уведомления',
          'Понятная презентация тарифов',
          'Интерфейс под конверсию в платных пользователей',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Carbit получил SaaS-продукт, который показывает ценность с первого экрана, упрощает поиск авто и конвертирует посетителей в платную подписку.',
      },
    },
  }),
};

const thirteenPm: CaseStudyDefinition = {
  id: '13pm',
  liveUrl: 'https://13pm.com.ua/',
  mainImage: '/portfolio/portfolio-13pm.jpg',
  portfolioCategory: 'websites',
  copy: withRelated({
    uk: {
      breadcrumbLabel: '13PM Tactic',
      seoTitle: 'Кейс 13PM Tactic: e-commerce тактичного одягу',
      heroTitle: '13PM Tactic — e-commerce бренду тактичного одягу',
      heroLead:
        'Інтернет-магазин українського бренду тактичного одягу: швидкий вибір товарів, зручний каталог, презентація лінійок і просте оформлення замовлення з будь-якого пристрою.',
      visitSite: 'Відкрити сайт',
      stats: [
        { value: '↑', label: 'каталог і лінійки продукції' },
        { value: '1', label: 'просте оформлення замовлення' },
        { value: '↑', label: 'акції та популярні товари' },
        { value: '1', label: 'адаптив під усі пристрої' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання проєкту 13PM Tactic',
        lead:
          'Бренду тактичного одягу потрібен був магазин, який швидко веде від каталогу до покупки й підсилює довіру до власного виробництва.',
        items: [
          'Каталог мав допомагати швидко знайти товар',
          'Лінійки продукції мали презентуватись зрозуміло',
          'Оформлення замовлення — просте з будь-якого пристрою',
          'Потрібно було показати переваги бренду',
          'Популярні товари й акції — на видному місці',
          'Сайт мав конвертувати відвідувачів у покупців',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Розробка рішення для 13PM Tactic',
        lead:
          'Зібрали e-commerce під тактичний бренд: каталог, лінійки, акції й короткий шлях до замовлення.',
        items: [
          'Зручний каталог із швидким вибором',
          'Презентація лінійок продукції',
          'Блоки переваг бренду та власного виробництва',
          'Популярні товари й акції',
          'Просте оформлення замовлення',
          'Повна адаптивність і швидка робота магазину',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          '13PM Tactic отримали e-commerce сайт, який професійно презентує виробництво, підсилює довіру до бренду, показує популярні товари й акції та ефективніше конвертує відвідувачів у покупців.',
      },
    },
    en: {
      breadcrumbLabel: '13PM Tactic',
      seoTitle: '13PM Tactic case: tactical apparel store',
      heroTitle: '13PM Tactic — e-commerce for a tactical apparel brand',
      heroLead:
        'An online store for a Ukrainian tactical clothing brand: fast product discovery, a clear catalog, product-line presentation and simple checkout on any device.',
      visitSite: 'Visit site',
      stats: [
        { value: '↑', label: 'catalog & product lines' },
        { value: '1', label: 'simple checkout' },
        { value: '↑', label: 'promos & bestsellers' },
        { value: '1', label: 'responsive on all devices' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Project challenge: 13PM Tactic',
        lead:
          'The tactical apparel brand needed a store that moves quickly from catalog to purchase and builds trust in in-house production.',
        items: [
          'The catalog had to help find products fast',
          'Product lines needed a clear presentation',
          'Checkout had to stay simple on any device',
          'Brand advantages had to stand out',
          'Bestsellers and promos needed visibility',
          'The site had to convert visitors into buyers',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Solution built for 13PM Tactic',
        lead:
          'We built e-commerce for the tactical brand: catalog, lines, promos and a short path to order.',
        items: [
          'Convenient catalog for fast selection',
          'Product-line presentation',
          'Brand and in-house production advantages',
          'Bestsellers and promo blocks',
          'Simple checkout',
          'Full responsiveness and fast store performance',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Result',
        text:
          '13PM Tactic got an e-commerce site that presents production professionally, strengthens brand trust, highlights bestsellers and promos, and converts visitors into buyers more effectively.',
      },
    },
    pl: {
      breadcrumbLabel: '13PM Tactic',
      seoTitle: 'Sklep internetowy z odzieżą taktyczną 13PM Tactic',
      heroTitle: '13PM Tactic — sklep internetowy marki odzieży taktycznej',
      heroLead:
        'Sklep internetowy ukraińskiej marki odzieży taktycznej: szybki wybór, katalog, linie produktów i proste zamówienie na każdym urządzeniu.',
      visitSite: 'Otwórz stronę',
      stats: [
        { value: '↑', label: 'katalog i linie produktów' },
        { value: '1', label: 'proste zamówienie' },
        { value: '↑', label: 'promocje i hitowe produkty' },
        { value: '1', label: 'pełna responsywność' },
      ],
      challenge: {
        eyebrow: '/ WYZWANIE',
        title: 'Wyzwanie projektu 13PM Tactic',
        lead:
          'Marka odzieży taktycznej potrzebowała sklepu, który szybko prowadzi od katalogu do zakupu i buduje zaufanie do własnej produkcji.',
        items: [
          'Szybkie znajdowanie produktów',
          'Jasna prezentacja linii',
          'Proste zamówienie na każdym urządzeniu',
          'Widoczne przewagi marki',
          'Hitowe produkty i promocje',
          'Zamiana odwiedzających w kupujących',
        ],
      },
      solution: {
        eyebrow: '/ ROZWIĄZANIE',
        title: 'Rozwiązanie dla 13PM Tactic',
        lead: 'Sklep dla marki odzieży taktycznej: katalog, linie, promocje i krótka ścieżka do zamówienia.',
        items: [
          'Wygodny katalog',
          'Prezentacja linii produktów',
          'Sekcje o zaletach marki i produkcji',
          'Hity i promocje',
          'Proste zamówienie',
          'Pełna responsywność i szybkość',
        ],
      },
      outcome: {
        eyebrow: '/ EFEKT',
        title: 'Efekt',
        text:
          '13PM Tactic dostało sklep, który profesjonalnie prezentuje produkcję, wzmacnia zaufanie i skuteczniej zamienia odwiedzających w kupujących.',
      },
    },
    ru: {
      breadcrumbLabel: '13PM Tactic',
      seoTitle: 'Кейс 13PM Tactic: e-commerce тактической одежды',
      heroTitle: '13PM Tactic — e-commerce бренда тактической одежды',
      heroLead:
        'Интернет-магазин украинского бренда тактической одежды: быстрый выбор, удобный каталог, презентация линеек и простое оформление заказа с любого устройства.',
      visitSite: 'Открыть сайт',
      stats: [
        { value: '↑', label: 'каталог и линейки продукции' },
        { value: '1', label: 'простое оформление заказа' },
        { value: '↑', label: 'акции и популярные товары' },
        { value: '1', label: 'адаптив для всех устройств' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача проекта 13PM Tactic',
        lead:
          'Бренду тактической одежды нужен был магазин, который быстро ведёт от каталога к покупке и усиливает доверие к собственному производству.',
        items: [
          'Быстрый поиск товара в каталоге',
          'Понятная презентация линеек',
          'Простое оформление заказа с любого устройства',
          'Видимые преимущества бренда',
          'Популярные товары и акции',
          'Конверсия посетителей в покупателей',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Решение для 13PM Tactic',
        lead: 'E-commerce под тактический бренд: каталог, линейки, акции и короткий путь к заказу.',
        items: [
          'Удобный каталог',
          'Презентация линеек продукции',
          'Блоки преимуществ бренда и производства',
          'Популярные товары и акции',
          'Простое оформление заказа',
          'Полный адаптив и быстрая работа',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          '13PM Tactic получили e-commerce сайт, который профессионально презентует производство, усиливает доверие к бренду и эффективнее конвертирует посетителей в покупателей.',
      },
    },
  }),
};

const newStudyLine: CaseStudyDefinition = {
  id: 'newlineschool',
  liveUrl: 'https://newstudyline.com.ua/',
  mainImage: '/portfolio/portfolio-newlineschool.jpg',
  portfolioCategory: 'websites',
  copy: withRelated({
    uk: {
      breadcrumbLabel: 'New Study Line',
      seoTitle: 'Кейс New Study Line: сайт школи англійської',
      heroTitle: 'New Study Line — сайт школи англійської із записом на пробний урок',
      heroLead:
        'Сайт, який приводить школі учнів: форми запису на пробний урок, онлайн-тест рівня англійської та блог для пошуку Google. Написаний без конструкторів, тому швидко відкривається.',
      visitSite: 'Відкрити сайт',
      stats: [
        { value: '↑', label: 'форми на пробні уроки' },
        { value: '1', label: 'онлайн-тест рівня' },
        { value: '1', label: 'SEO-блог' },
        { value: '↑', label: 'чистий код, без конструкторів' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання проєкту New Study Line',
        lead:
          'Школі потрібен був сайт щоб отримувати заявки з реклами Google та з пошуку — з конверсійними формами, тестом рівня та SEO-структурою, а не шаблонним конструктором.',
        items: [
          'Зручні форми реєстрації на пробні уроки',
          'Онлайн-тест визначення рівня англійської',
          'SEO-блог для органічного трафіку',
          'Грамотна SEO-структура під просування',
          'Максимальна швидкість без конструкторів',
          'Унікальний дизайн, не схожий на типові шкільні шаблони',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Розробка рішення для New Study Line',
        lead:
          'Зібрали сайт школи як конверсійний інструмент: реклама, органіка й чіткі точки входу в навчання.',
        items: [
          'Форми на пробні уроки',
          'Інтеграція онлайн-тесту рівня',
          'SEO-блог і структура під Google',
          'Акцент на заявки з реклами та пошуку',
          'Чистий код без конструкторів для швидкості',
          'Індивідуальний дизайн після ітерацій із замовником',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Школа отримала швидкий, унікальний сайт для збору заявок: пробні уроки, тест рівня й SEO-база для Google Ads та органічного росту.',
      },
    },
    en: {
      breadcrumbLabel: 'New Study Line',
      seoTitle: 'New Study Line case: English school site',
      heroTitle: 'New Study Line — English school website with trial lesson sign-up',
      heroLead:
        'A website that brings the school new students: trial lesson forms, an online English level test and a blog for Google search. Built without page builders, so it loads fast.',
      visitSite: 'Visit site',
      stats: [
        { value: '↑', label: 'trial-lesson forms' },
        { value: '1', label: 'online level test' },
        { value: '1', label: 'SEO blog' },
        { value: '↑', label: 'clean code, no builders' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Project challenge: New Study Line',
        lead:
          'The school needed a site as a lead channel via Google Ads and organic search — with conversion forms, a level test and SEO structure, not a generic builder template.',
        items: [
          'Convenient trial-lesson registration forms',
          'Online English level test',
          'SEO blog for organic traffic',
          'Solid SEO structure for growth',
          'Maximum speed without page builders',
          'Unique design unlike typical school templates',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Solution built for New Study Line',
        lead:
          'We built the school site as a conversion tool: ads, organic and clear entry points into learning.',
        items: [
          'Trial-lesson forms',
          'Online level-test integration',
          'SEO blog and Google-ready structure',
          'Focus on lead gen from Ads and organic',
          'Clean code without builders for speed',
          'Custom design refined with the client',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Result',
        text:
          'The school got a fast unique site for lead generation: trial lessons, a level test and an SEO base for Google Ads and organic growth.',
      },
    },
    pl: {
      breadcrumbLabel: 'New Study Line',
      seoTitle: 'Strona dla szkoły angielskiego New Study Line',
      heroTitle: 'New Study Line — strona szkoły angielskiego z zapisem na lekcję próbną',
      heroLead:
        'Strona, która przyprowadza szkole uczniów: formularze zapisu na lekcję próbną, test poziomu angielskiego i blog pod wyszukiwarkę Google. Bez kreatorów, więc ładuje się szybko.',
      visitSite: 'Otwórz stronę',
      stats: [
        { value: '↑', label: 'formularze lekcji próbnych' },
        { value: '1', label: 'test poziomu online' },
        { value: '1', label: 'blog SEO' },
        { value: '↑', label: 'czysty kod, bez kreatorów' },
      ],
      challenge: {
        eyebrow: '/ WYZWANIE',
        title: 'Wyzwanie projektu New Study Line',
        lead:
          'Szkoła potrzebowała strony pozyskującej zgłoszenia z Google Ads i wyszukiwarki — z formularzami, testem i SEO zamiast szablonu z kreatora.',
        items: [
          'Formularze lekcji próbnych',
          'Test poziomu angielskiego online',
          'Blog SEO pod ruch z wyszukiwarki',
          'Struktura przygotowana pod pozycjonowanie',
          'Maksymalna szybkość bez kreatorów',
          'Unikalny projekt, inny niż typowe szablony szkół',
        ],
      },
      solution: {
        eyebrow: '/ ROZWIĄZANIE',
        title: 'Rozwiązanie dla New Study Line',
        lead: 'Strona szkoły jako narzędzie konwersji: reklama, wyszukiwarka i jasne wejścia do nauki.',
        items: [
          'Formularze lekcji próbnych',
          'Integracja testu poziomu',
          'Blog SEO i struktura pod Google',
          'Zgłoszenia z reklam i wyszukiwarki',
          'Czysty kod bez kreatorów',
          'Indywidualny projekt tworzony z klientem',
        ],
      },
      outcome: {
        eyebrow: '/ EFEKT',
        title: 'Efekt',
        text:
          'Szkoła dostała szybką, unikalną stronę do pozyskiwania uczniów: lekcje próbne, test poziomu i podstawy SEO pod reklamy i ruch z wyszukiwarki.',
      },
    },
    ru: {
      breadcrumbLabel: 'New Study Line',
      seoTitle: 'Кейс New Study Line: сайт школы английского',
      heroTitle: 'New Study Line — сайт школы английского с записью на пробный урок',
      heroLead:
        'Сайт, который приводит школе учеников: формы записи на пробный урок, онлайн-тест уровня английского и блог для поиска Google. Сделан без конструкторов, поэтому быстро открывается.',
      visitSite: 'Открыть сайт',
      stats: [
        { value: '↑', label: 'формы на пробные уроки' },
        { value: '1', label: 'онлайн-тест уровня' },
        { value: '1', label: 'SEO-блог' },
        { value: '↑', label: 'чистый код, без конструкторов' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача проекта New Study Line',
        lead:
          'Школе нужен был сайт как канал лидогенерации через Google Ads и органику — с формами, тестом и SEO-структурой, а не шаблоном конструктора.',
        items: [
          'Удобные формы на пробные уроки',
          'Онлайн-тест уровня английского',
          'SEO-блог для органики',
          'Грамотная SEO-структура',
          'Максимальная скорость без конструкторов',
          'Уникальный дизайн, не как типовые школьные шаблоны',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Решение для New Study Line',
        lead: 'Сайт школы как конверсионный инструмент: реклама, органика и точки входа в обучение.',
        items: [
          'Формы на пробные уроки',
          'Интеграция онлайн-теста уровня',
          'SEO-блог и структура под Google',
          'Фокус на лидогенерацию из Ads и органики',
          'Чистый код без конструкторов',
          'Индивидуальный дизайн с заказчиком',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Школа получила быстрый уникальный сайт под лидогенерацию: пробные уроки, тест уровня и SEO-база для Google Ads и органического роста.',
      },
    },
  }),
};

const vevyne: CaseStudyDefinition = {
  id: 'vevyne-dating-bot',
  liveUrl: 'https://t.me/VevyneDatingBot',
  mainImage: '/portfolio/portfolio-vevyne-dating-bot.jpg',
  portfolioCategory: 'chatbots',
  copy: withRelated({
    uk: {
      breadcrumbLabel: 'Vevene',
      seoTitle: 'Кейс Vevene: Telegram-бот для знайомств',
      heroTitle: 'Vevene — Telegram-бот для знайомств без зайвих додатків',
      heroLead:
        'Ідея клієнта: знайомитись прямо в Telegram. Ми зібрали Vevene — бот, який замінює класичні дейтинг-сервіси: KYC-перевірка профілів, підбір за інтересами, DateRadar по геолокації та щоденні персональні рекомендації.',
      visitSite: 'Відкрити бота',
      stats: [
        { value: '1', label: 'KYC-перевірка профілів' },
        { value: '↑', label: 'підбір за інтересами' },
        { value: '1', label: 'DateRadar по геолокації' },
        { value: '↑', label: 'щоденні рекомендації' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання проєкту Vevene',
        lead:
          'Користувачі втомились від окремих дейтинг-додатків. Потрібен був сучасний сервіс знайомств усередині Telegram — швидкий, простий і безпечніший за випадкові чати.',
        items: [
          'Знайомства мали відбуватись без зайвих додатків',
          'Профілі потрібно було перевіряти, щоб відсікати ботів і фейки',
          'Підбір пари — за інтересами, а не випадково',
          'Потрібні були знайомства поблизу через геолокацію',
          'Щоденні персональні рекомендації мали тримати залученість',
          'Увесь сценарій мав жити всередині Telegram',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Розробка рішення для Vevene',
        lead:
          'Перетворили ідею на повноцінний Telegram dating-продукт із безпекою, релевантним матчингом і гео-сценаріями.',
        items: [
          'KYC-перевірка профілів проти ботів і фейків',
          'Підбір пари за інтересами',
          'DateRadar — знайомства по геолокації',
          'Щоденні персональні рекомендації',
          'Повний сценарій знайомств усередині Telegram',
          'Швидше, простіше й безпечніше користування порівняно з класичними додатками',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Сучасний зручний сервіс знайомств у Telegram: перевірені профілі, релевантний підбір, геолокація та щоденні рекомендації — без потреби в окремих дейтинг-додатках.',
      },
    },
    en: {
      breadcrumbLabel: 'Vevene',
      seoTitle: 'Vevene case: Telegram dating bot',
      heroTitle: 'Vevene — Telegram dating bot without extra apps',
      heroLead:
        'The client’s idea: let people meet inside Telegram. We built Vevene — a bot that replaces classic dating apps: KYC profile checks, interest-based matching, DateRadar by geolocation and daily personal recommendations.',
      visitSite: 'Open bot',
      stats: [
        { value: '1', label: 'KYC profile checks' },
        { value: '↑', label: 'interest-based matching' },
        { value: '1', label: 'DateRadar by geolocation' },
        { value: '↑', label: 'daily recommendations' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Project challenge: Vevene',
        lead:
          'People were tired of separate dating apps. They needed a modern dating product inside Telegram — faster, simpler and safer than random chats.',
        items: [
          'Dating had to work without extra apps',
          'Profiles needed verification against bots and fakes',
          'Matching by interests, not at random',
          'Nearby dating via geolocation',
          'Daily personal recommendations to keep engagement',
          'The full journey had to live inside Telegram',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Solution built for Vevene',
        lead:
          'We turned the idea into a full Telegram dating product with safety, relevant matching and geo scenarios.',
        items: [
          'KYC profile checks against bots and fakes',
          'Interest-based pair matching',
          'DateRadar for geolocation dating',
          'Daily personal recommendations',
          'Full dating journey inside Telegram',
          'Faster, simpler, safer UX than classic apps',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Result',
        text:
          'A modern convenient dating service in Telegram: verified profiles, relevant matching, geolocation and daily recommendations — without separate dating apps.',
      },
    },
    pl: {
      breadcrumbLabel: 'Vevene',
      seoTitle: 'Bot randkowy na Telegramie — Vevene',
      heroTitle: 'Vevene — bot randkowy na Telegramie bez osobnej aplikacji',
      heroLead:
        'Pomysł klienta: poznawać się na Telegramie. Zbudowaliśmy Vevene — bota zamiast klasycznych aplikacji: KYC, dopasowanie po zainteresowaniach, DateRadar i codzienne rekomendacje.',
      visitSite: 'Otwórz bota',
      stats: [
        { value: '1', label: 'weryfikacja KYC profili' },
        { value: '↑', label: 'dopasowanie po zainteresowaniach' },
        { value: '1', label: 'DateRadar po geolokalizacji' },
        { value: '↑', label: 'codzienne rekomendacje' },
      ],
      challenge: {
        eyebrow: '/ WYZWANIE',
        title: 'Wyzwanie projektu Vevene',
        lead:
          'Użytkownicy zmęczyli się osobnymi aplikacjami randkowymi. Potrzebny był nowoczesny serwis na Telegramie — szybki, prosty i bezpieczniejszy.',
        items: [
          'Randki bez zbędnych aplikacji',
          'Weryfikacja profili przeciw botom i fałszywym kontom',
          'Dopasowanie po zainteresowaniach',
          'Randki w pobliżu przez geolokalizację',
          'Codzienne spersonalizowane rekomendacje',
          'Cała ścieżka na Telegramie',
        ],
      },
      solution: {
        eyebrow: '/ ROZWIĄZANIE',
        title: 'Rozwiązanie dla Vevene',
        lead: 'Kompletny serwis randkowy na Telegramie: bezpieczeństwo, trafne dopasowanie i funkcje lokalizacji.',
        items: [
          'KYC profili przeciw botom i fałszywym kontom',
          'Dobór pary po zainteresowaniach',
          'DateRadar — geolokalizacja',
          'Codzienne rekomendacje',
          'Pełny scenariusz na Telegramie',
          'Szybszy, prostszy, bezpieczniejszy UX',
        ],
      },
      outcome: {
        eyebrow: '/ EFEKT',
        title: 'Efekt',
        text:
          'Nowoczesny wygodny serwis randkowy na Telegramie: zweryfikowane profile, trafne dopasowanie, geolokalizacja i codzienne rekomendacje — bez osobnych aplikacji.',
      },
    },
    ru: {
      breadcrumbLabel: 'Vevene',
      seoTitle: 'Кейс Vevene: Telegram-бот для знакомств',
      heroTitle: 'Vevene — Telegram-бот для знакомств без лишних приложений',
      heroLead:
        'Идея клиента: знакомиться прямо в Telegram. Мы собрали Vevene — бот вместо классических дейтинг-сервисов: KYC, подбор по интересам, DateRadar и ежедневные рекомендации.',
      visitSite: 'Открыть бота',
      stats: [
        { value: '1', label: 'KYC-проверка профилей' },
        { value: '↑', label: 'подбор по интересам' },
        { value: '1', label: 'DateRadar по геолокации' },
        { value: '↑', label: 'ежедневные рекомендации' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача проекта Vevene',
        lead:
          'Пользователи устали от отдельных дейтинг-приложений. Нужен был современный сервис знакомств внутри Telegram — быстрый, простой и безопаснее случайных чатов.',
        items: [
          'Знакомства без лишних приложений',
          'Проверка профилей против ботов и фейков',
          'Подбор по интересам, а не случайно',
          'Знакомства рядом через геолокацию',
          'Ежедневные персональные рекомендации',
          'Весь сценарий внутри Telegram',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Решение для Vevene',
        lead: 'Превратили идею в полноценный Telegram dating-продукт с безопасностью, релевантным матчингом и geo-сценариями.',
        items: [
          'KYC-проверка профилей',
          'Подбор пары по интересам',
          'DateRadar — знакомства по геолокации',
          'Ежедневные персональные рекомендации',
          'Полный сценарий внутри Telegram',
          'Более быстрый, простой и безопасный UX',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Современный удобный сервис знакомств в Telegram: проверенные профили, релевантный подбор, геолокация и ежедневные рекомендации — без отдельных дейтинг-приложений.',
      },
    },
  }),
};

const flixMarketWeb: CaseStudyDefinition = {
  id: 'flix-market',
  liveUrl: 'https://flix-market.com/',
  siblingCaseId: 'flixmarket',
  mainImage: '/portfolio/portfolio-flix-market.jpg',
  portfolioCategory: 'websites',
  copy: withRelated({
    uk: {
      breadcrumbLabel: 'Flix Market',
      seoTitle: 'Кейс Flix Market: сайт-каталог цифрових підписок',
      heroTitle: 'Flix Market — сайт для оформлення підписок без зайвих рухів',
      heroLead:
        'Зробили веб-каталог для сервісу цифрових підписок: Netflix, TV, AI та інші. Задача — дати зручний шлях поруч із Telegram-ботом: обрати тариф, оплатити через Monobank і забрати доступ у кабінеті за пару хвилин.',
      visitSite: 'Відкрити сайт',
      stats: [
        { value: '2 хв', label: 'від оплати до доступу' },
        { value: '1', label: 'каталог + особистий кабінет' },
        { value: '↑', label: 'оплата Monobank' },
        { value: '↑', label: 'автовидача замовлень' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання проєкту Flix Market',
        lead:
          'Частина клієнтів хоче купувати не лише в боті, а на звичному сайті: з каталогом, цінами й кабінетом. Потрібно було зберегти швидкість сценарію «оплатив — отримав» і не розгубити довіру.',
        items: [
          'Каталог мав показувати наявність і ціну «на сьогодні»',
          'Фільтри за категоріями: акції, кіно, TV, AI',
          'Оплата карткою через Monobank у пару кліків',
          'Кабінет із підписками, строками й кодами 2FA',
          'Звʼязка з ботом — щоб звичні клієнти не губились',
          'Мобільна версія під швидке оформлення з телефону',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Розробка рішення для Flix Market',
        lead:
          'Зібрали легкий e-commerce під цифровий товар: каталог, checkout, кабінет і підтримка поруч із ботом.',
        items: [
          'Каталог підписок із картками пропозицій і кнопкою «Оформити»',
          'Категорії: акційні, кіносервіси, телебачення, AI',
          'Сценарій у 3 кроки: обрав → оплатив → зайшов у кабінет',
          'Особистий кабінет: статуси, дати, коди підтвердження',
          'Блок довіри: відгуки, заміна при збої, живий чат',
          'Адаптив і звʼязка з Telegram-ботом / VPN-пропозицією',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Сайт, на якому підписку оформлюють без зайвих рухів: видно ціну, є оплата й кабінет із доступами. Канал продажів розширився за межі бота — без втрати швидкості видачі.',
      },
    },
    en: {
      breadcrumbLabel: 'Flix Market',
      seoTitle: 'Flix Market case: digital subscriptions catalog site',
      heroTitle: 'Flix Market — subscription catalog site with pay & cabinet',
      heroLead:
        'We built a web catalog for a digital subscriptions service: Netflix, TV, AI and more. The goal was a smooth path alongside the Telegram bot: pick a plan, pay via Monobank, get access in the cabinet within minutes.',
      visitSite: 'Visit site',
      stats: [
        { value: '2 min', label: 'from payment to access' },
        { value: '1', label: 'catalog + personal cabinet' },
        { value: '↑', label: 'Monobank payments' },
        { value: '↑', label: 'auto order delivery' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Project challenge: Flix Market',
        lead:
          'Some clients prefer buying on a normal website — not only in a bot. We needed to keep the “pay → get access” speed and not lose trust.',
        items: [
          'Catalog had to show availability and today’s price',
          'Filters by category: promos, cinema, TV, AI',
          'Card payment via Monobank in a few clicks',
          'Cabinet with subscriptions, dates and 2FA codes',
          'Bot connection so existing clients are not lost',
          'Mobile UX for fast checkout on the phone',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Solution built for Flix Market',
        lead:
          'We shipped a light e-commerce for digital goods: catalog, checkout, cabinet and support next to the bot.',
        items: [
          'Subscription catalog with offer cards and Order CTAs',
          'Categories: promos, cinema, TV, AI',
          'Three-step flow: choose → pay → open cabinet',
          'Personal cabinet: statuses, dates, confirmation codes',
          'Trust blocks: reviews, replacement on failure, live chat',
          'Responsive design and link to the Telegram bot / VPN offer',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Result',
        text:
          'A site where subscriptions are ordered without friction: clear prices, payment and a cabinet with access. Sales moved beyond the bot without losing delivery speed.',
      },
    },
    pl: {
      breadcrumbLabel: 'Flix Market',
      seoTitle: 'Sklep z subskrypcjami cyfrowymi Flix Market',
      heroTitle: 'Flix Market — strona katalogu subskrypcji z płatnością i panelem',
      heroLead:
        'Zrobiliśmy katalog internetowy dla serwisu subskrypcji cyfrowych: Netflix, TV, AI i więcej. Cel — wygodna ścieżka obok bota Telegram: wybór planu, płatność Monobank i dostęp w panelu w kilka minut.',
      visitSite: 'Otwórz stronę',
      stats: [
        { value: '2 min', label: 'od płatności do dostępu' },
        { value: '1', label: 'katalog + panel klienta' },
        { value: '↑', label: 'płatności Monobank' },
        { value: '↑', label: 'automatyczna realizacja zamówień' },
      ],
      challenge: {
        eyebrow: '/ WYZWANIE',
        title: 'Wyzwanie projektu Flix Market',
        lead:
          'Część klientów chce kupować na zwykłej stronie, nie tylko w bocie. Trzeba było zachować szybkość „zapłać → otrzymaj” i nie stracić zaufania.',
        items: [
          'Katalog miał pokazywać dostępność i cenę na dziś',
          'Filtry: promocje, kino, TV, AI',
          'Płatność kartą przez Monobank w kilka kliknięć',
          'Panel z subskrypcjami, terminami i kodami 2FA',
          'Powiązanie z botem dla stałych klientów',
          'Wygodne, szybkie zamówienie z telefonu',
        ],
      },
      solution: {
        eyebrow: '/ ROZWIĄZANIE',
        title: 'Rozwiązanie dla Flix Market',
        lead:
          'Stworzyliśmy lekki sklep z produktami cyfrowymi: katalog, koszyk, panel i wsparcie obok bota.',
        items: [
          'Katalog subskrypcji z kartami ofert i CTA „Zamów”',
          'Kategorie: promocje, kino, TV, AI',
          '3 kroki: wybierz → zapłać → wejdź do panelu',
          'Panel klienta: statusy, daty, kody potwierdzenia',
          'Blok zaufania: opinie, wymiana przy awarii, czat na żywo',
          'Responsywność i link do bota Telegram / oferty VPN',
        ],
      },
      outcome: {
        eyebrow: '/ EFEKT',
        title: 'Efekt',
        text:
          'Strona, na której subskrypcję bierzesz bez zbędnych ruchów: widać cenę, jest płatność i panel z dostępami. Kanał sprzedaży wyszedł poza bota — bez utraty szybkości realizacji.',
      },
    },
    ru: {
      breadcrumbLabel: 'Flix Market',
      seoTitle: 'Кейс Flix Market: сайт-каталог цифровых подписок',
      heroTitle: 'Flix Market — сайт для оформления подписок без лишних движений',
      heroLead:
        'Сделали веб-каталог для сервиса цифровых подписок: Netflix, TV, AI и другие. Задача — удобный путь рядом с Telegram-ботом: выбрать тариф, оплатить через Monobank и забрать доступ в кабинете за пару минут.',
      visitSite: 'Открыть сайт',
      stats: [
        { value: '2 мин', label: 'от оплаты до доступа' },
        { value: '1', label: 'каталог + личный кабинет' },
        { value: '↑', label: 'оплата Monobank' },
        { value: '↑', label: 'автовыдача заказов' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача проекта Flix Market',
        lead:
          'Часть клиентов хочет покупать не только в боте, а на привычном сайте: с каталогом, ценами и кабинетом. Нужно было сохранить скорость сценария «оплатил — получил» и не потерять доверие.',
        items: [
          'Каталог должен показывать наличие и цену «на сегодня»',
          'Фильтры по категориям: акции, кино, TV, AI',
          'Оплата картой через Monobank в пару кликов',
          'Кабинет с подписками, сроками и кодами 2FA',
          'Связка с ботом — чтобы привычные клиенты не терялись',
          'Мобильная версия под быстрое оформление с телефона',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Решение для Flix Market',
        lead:
          'Собрали лёгкий e-commerce под цифровой товар: каталог, checkout, кабинет и поддержка рядом с ботом.',
        items: [
          'Каталог подписок с карточками офферов и CTA «Оформить»',
          'Категории: акции, киносервисы, телевидение, AI',
          'Сценарий в 3 шага: выбрал → оплатил → зашёл в кабинет',
          'Личный кабинет: статусы, даты, коды подтверждения',
          'Блок доверия: отзывы, замена при сбое, живой чат',
          'Адаптив и связка с Telegram-ботом / VPN-оффером',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Сайт, на котором подписку оформляют без лишних движений: видна цена, есть оплата и кабинет с доступами. Канал продаж расширился за пределы бота — без потери скорости выдачи.',
      },
    },
  }),
};

const royalGlow: CaseStudyDefinition = {
  id: 'royal-glow',
  liveUrl: 'https://www.royalglow.services/',
  mainImage: '/portfolio/portfolio-royal-glow.jpg',
  portfolioCategory: 'websites',
  copy: withRelated({
    uk: {
      breadcrumbLabel: 'Royal Glow',
      seoTitle: 'Кейс Royal Glow: сайт клінінгу в New Jersey',
      heroTitle: 'Royal Glow — сайт преміального клінінгу в New Jersey',
      heroLead:
        'Зробили сайт для сервісу домашнього клінінгу в Monmouth, Ocean, Mercer і Burlington Counties. Задача — виглядати як преміум-бренд, чітко показати типи прибирань і ціни та зібрати заявку за кілька хвилин: ZIP, послуга, контакти.',
      visitSite: 'Відкрити сайт',
      stats: [
        { value: '4', label: 'типи прибирань' },
        { value: '118+', label: 'міст у зоні сервісу' },
        { value: '1', label: 'онлайн-заявка з ZIP' },
        { value: '↑', label: 'прозорі стартові ціни' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання проєкту Royal Glow',
        lead:
          'Локальний клінінг у NJ конкурує з десятками «швидких» сайтів. Потрібен був лендінг, який продає довіру: хто приїде, скільки коштує, які райони покриваємо — і куди натиснути, щоб забронювати.',
        items: [
          'Преміальний тон без «дешевого клінінгу»',
          'Чітка різниця між Standard, Deep, Move-In/Out і Laundry',
          'Прозорі стартові ціни за розміром будинку',
          'Зона покриття по counties і містах — без плутанини',
          'Швидкий сценарій заявки: ZIP + послуга + контакт',
          'Мобільна версія під дзвінок і бронювання з телефону',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Розробка рішення для Royal Glow',
        lead:
          'Зібрали продаючий сайт під локальний сервіс: оффер, послуги, прайс, зона роботи, FAQ і форма бронювання.',
        items: [
          'Перший екран із чіткою пропозицією та кнопками Book / Free quote',
          'Картки послуг із деталями та стартовими цінами',
          'Блок How it works — 3 кроки до чистого дому',
          'Прайс за розміром будинку + add-ons',
          'Service area по counties із перевіркою ZIP',
          'Форма заявки, відгуки, FAQ і контакти під конверсію',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Сайт, який виглядає як преміальний локальний бренд і реально збирає заявки: клієнт розуміє послугу, ціну й зону покриття — і залишає запит або дзвонить без зайвих кроків.',
      },
    },
    en: {
      breadcrumbLabel: 'Royal Glow',
      seoTitle: 'Royal Glow case: New Jersey cleaning website',
      heroTitle: 'Royal Glow — premium home cleaning website in New Jersey',
      heroLead:
        'We built a site for a residential cleaning service across Monmouth, Ocean, Mercer and Burlington Counties. The goal: premium brand feel, clear service types and pricing, and a booking flow that takes minutes — ZIP, service, contact.',
      visitSite: 'Visit site',
      stats: [
        { value: '4', label: 'cleaning service types' },
        { value: '118+', label: 'cities in service area' },
        { value: '1', label: 'online quote with ZIP' },
        { value: '↑', label: 'transparent starting rates' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Project challenge: Royal Glow',
        lead:
          'Local NJ cleaning competes with dozens of generic sites. The brand needed a page that sells trust: who shows up, what it costs, which areas are covered — and where to book.',
        items: [
          'Premium tone without looking like cheap cleaning ads',
          'Clear difference between Standard, Deep, Move-In/Out and Laundry',
          'Transparent starting prices by home size',
          'Coverage by counties and towns without confusion',
          'Fast lead flow: ZIP + service + contact',
          'Mobile UX for call and book on the phone',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Solution built for Royal Glow',
        lead:
          'We shipped a conversion-focused local service site: offer, services, pricing, coverage, FAQ and booking form.',
        items: [
          'Hero with a clear offer and Book / Free quote CTAs',
          'Service cards with details and starting prices',
          'How it works — three steps to a clean home',
          'Pricing by home size plus add-ons',
          'Service area by county with ZIP check',
          'Lead form, reviews, FAQ and contacts tuned for conversion',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Result',
        text:
          'A site that reads as a premium local brand and actually collects leads: clients understand the service, price and coverage — then request a quote or call without friction.',
      },
    },
    pl: {
      breadcrumbLabel: 'Royal Glow',
      seoTitle: 'Strona dla firmy sprzątającej w New Jersey',
      heroTitle: 'Royal Glow — strona premium sprzątania domów w New Jersey',
      heroLead:
        'Zrobiliśmy stronę dla serwisu sprzątania domów w Monmouth, Ocean, Mercer i Burlington Counties. Cel: premium odbiór marki, czytelne typy usług i ceny oraz rezerwacja w kilka minut — ZIP, usługa, kontakt.',
      visitSite: 'Otwórz stronę',
      stats: [
        { value: '4', label: 'typy sprzątania' },
        { value: '118+', label: 'miast w obszarze usług' },
        { value: '1', label: 'wycena online z ZIP' },
        { value: '↑', label: 'przejrzyste ceny startowe' },
      ],
      challenge: {
        eyebrow: '/ WYZWANIE',
        title: 'Wyzwanie projektu Royal Glow',
        lead:
          'Lokalne sprzątanie w NJ konkuruje z dziesiątkami podobnych stron. Potrzebna była strona, która sprzedaje zaufanie: kto przyjedzie, ile kosztuje, jakie tereny obsługujemy — i gdzie kliknąć, by zarezerwować.',
        items: [
          'Ton premium bez wrażenia „taniego sprzątania”',
          'Jasna różnica między Standard, Deep, Move-In/Out i Laundry',
          'Przejrzyste ceny startowe wg wielkości domu',
          'Obszar usług według hrabstw i miast bez chaosu',
          'Szybkie zgłoszenie: kod ZIP + usługa + kontakt',
          'Wygoda na telefonie i szybka rezerwacja',
        ],
      },
      solution: {
        eyebrow: '/ ROZWIĄZANIE',
        title: 'Rozwiązanie dla Royal Glow',
        lead:
          'Stworzyliśmy stronę sprzedażową dla lokalnej firmy: oferta, usługi, cennik, obszar, FAQ i formularz rezerwacji.',
        items: [
          'Pierwszy ekran z jasną ofertą i przyciskami Book / Free quote',
          'Karty usług ze szczegółami i cenami startowymi',
          'Sekcja „How it works” — 3 kroki do czystego domu',
          'Cennik wg wielkości domu + usługi dodatkowe',
          'Obszar działania według hrabstw ze sprawdzaniem kodu ZIP',
          'Formularz, opinie, FAQ i kontakty pod konwersję',
        ],
      },
      outcome: {
        eyebrow: '/ EFEKT',
        title: 'Efekt',
        text:
          'Strona, która wygląda jak premium lokalna marka i realnie zbiera zapytania: klient rozumie usługę, cenę i obszar — i zostawia zapytanie albo dzwoni bez zbędnych kroków.',
      },
    },
    ru: {
      breadcrumbLabel: 'Royal Glow',
      seoTitle: 'Кейс Royal Glow: сайт клининга в New Jersey',
      heroTitle: 'Royal Glow — сайт премиального клининга в New Jersey',
      heroLead:
        'Сделали сайт для сервиса домашней уборки в Monmouth, Ocean, Mercer и Burlington Counties. Задача — премиум-восприятие бренда, понятные типы уборок и цены и заявка за несколько минут: ZIP, услуга, контакты.',
      visitSite: 'Открыть сайт',
      stats: [
        { value: '4', label: 'типа уборки' },
        { value: '118+', label: 'городов в зоне сервиса' },
        { value: '1', label: 'онлайн-заявка с ZIP' },
        { value: '↑', label: 'прозрачные стартовые цены' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача проекта Royal Glow',
        lead:
          'Локальный клининг в NJ конкурирует с десятками шаблонных сайтов. Нужна была страница, которая продаёт доверие: кто приедет, сколько стоит, какие районы покрываем — и куда нажать, чтобы забронировать.',
        items: [
          'Премиальный тон без ощущения «дешёвого клининга»',
          'Чёткая разница между Standard, Deep, Move-In/Out и Laundry',
          'Прозрачные стартовые цены по размеру дома',
          'Зона покрытия по counties и городам без путаницы',
          'Быстрый сценарий заявки: ZIP + услуга + контакт',
          'Мобильная версия под звонок и бронирование',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Решение для Royal Glow',
        lead:
          'Собрали продающий сайт под локальный сервис: оффер, услуги, прайс, зона работы, FAQ и форма бронирования.',
        items: [
          'Hero с чётким оффером и CTA Book / Free quote',
          'Карточки услуг с деталями и стартовыми ценами',
          'How it works — 3 шага до чистого дома',
          'Прайс по размеру дома + add-ons',
          'Service area по counties с проверкой ZIP',
          'Форма заявки, отзывы, FAQ и контакты под конверсию',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Сайт, который выглядит как премиальный локальный бренд и реально собирает заявки: клиент понимает услугу, цену и зону покрытия — и оставляет запрос или звонит без лишних шагов.',
      },
    },
  }),
};

const twelveFeet: CaseStudyDefinition = {
  id: '12-feet',
  mainImage: '/portfolio/portfolio-12-feet.jpg',
  portfolioCategory: 'websites',
  copy: withRelated({
    uk: {
      breadcrumbLabel: '12 FEET',
      seoTitle: 'Кейс 12 FEET: сайт більярдного клубу в Братиславі',
      heroTitle: '12 FEET — сайт преміального більярдного клубу в Братиславі',
      heroLead:
        'Зробили сайт для більярдного клубу та джентльменського простору, який поєднує затишок, якісний відпочинок і стиль. Задача — передати стриману естетику закладу, відчуття елітного закритого клубу і зробити бронювання столів та перегляд меню максимально простими.',
      visitSite: 'Відкрити сайт',
      stats: [
        { value: '1', label: 'онлайн-бронювання столів' },
        { value: '12 ft', label: 'столи для піраміди' },
        { value: '↑', label: 'темна преміум-естетика' },
        { value: '100%', label: 'адаптив під мобільні' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання проєкту 12 FEET',
        lead:
          'Заклад мав звучати як закритий джентльменський клуб, а не як звичайна більярдна. Сайт повинен був одразу передавати атмосферу й вести до бронювання без зайвих кроків.',
        items: [
          'Візуал мав бути темним, стриманим і преміальним',
          'Бронювання столів — просте й помітне',
          'Послуги, ціни та меню — структуровані й зрозумілі',
          'Потрібно підкреслити 12-футові столи для піраміди',
          'Мобільна версія критична для швидкого запису',
          'Тон і дизайн мали відповідати атмосфері клубу',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Розробка рішення для 12 FEET',
        lead:
          'Зібрали елегантний сайт під клубний досвід: атмосфера, бронювання й чітка інформація про заклад.',
        items: [
          'Елегантний дизайн із темною гамою та класичною естетикою',
          'Зручний блок онлайн-бронювання (Book a Table)',
          'Структура послуг, цін і меню',
          'Акцент на особливості клубу — 12-футові столи',
          'Повна адаптація під мобільні',
          'Інтерфейс, що веде від атмосфери до гостя закладу',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Стильний сайт преміум-рівня, який занурює в атмосферу джентльменського клубу і допомагає перетворювати відвідувачів сайту на гостей закладу.',
      },
    },
    en: {
      breadcrumbLabel: '12 FEET',
      seoTitle: '12 FEET case: billiard club website in Bratislava',
      heroTitle: '12 FEET — premium billiard club website in Bratislava',
      heroLead:
        'We built a site for a billiard club and gentlemen’s lounge that mixes comfort, quality leisure and style. The goal was to carry the venue’s restrained aesthetic on screen, feel like an elite private club, and make table booking and menu browsing simple.',
      visitSite: 'Visit site',
      stats: [
        { value: '1', label: 'online table booking' },
        { value: '12 ft', label: 'pyramid tables' },
        { value: '↑', label: 'dark premium aesthetic' },
        { value: '100%', label: 'mobile-ready' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Project challenge: 12 FEET',
        lead:
          'The venue needed to read as a private gentlemen’s club — not a generic billiard hall. The site had to set the mood instantly and lead to booking without friction.',
        items: [
          'Visuals had to stay dark, restrained and premium',
          'Table booking had to be clear and easy',
          'Services, prices and menu needed clean structure',
          'Highlight the 12-foot pyramid tables',
          'Mobile experience critical for quick booking',
          'Tone and design had to match the club atmosphere',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Solution built for 12 FEET',
        lead:
          'We shipped an elegant club site: atmosphere first, then booking and clear venue information.',
        items: [
          'Elegant dark palette with classic aesthetics',
          'Convenient online booking block (Book a Table)',
          'Structured services, pricing and menu',
          'Emphasis on 12-foot pyramid tables',
          'Full mobile adaptation',
          'Interface that turns browsers into guests',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Result',
        text:
          'A stylish premium site that immerses visitors in a gentlemen’s club atmosphere and helps turn website traffic into real guests.',
      },
    },
    pl: {
      breadcrumbLabel: '12 FEET',
      seoTitle: 'Strona dla klubu bilardowego w Bratysławie',
      heroTitle: '12 FEET — strona premium klubu bilardowego w Bratysławie',
      heroLead:
        'Zrobiliśmy stronę dla klubu bilardowego i klubu dla dżentelmenów, który łączy przytulność, jakość wypoczynku i styl. Celem było przenieść stonowaną estetykę lokalu na ekran, dać poczucie elitarnego klubu i uprościć rezerwację stołów oraz przegląd menu.',
      visitSite: 'Otwórz stronę',
      stats: [
        { value: '1', label: 'rezerwacja stołów online' },
        { value: '12 ft', label: 'stoły do piramidy' },
        { value: '↑', label: 'ciemna premium estetyka' },
        { value: '100%', label: 'wersja mobilna' },
      ],
      challenge: {
        eyebrow: '/ WYZWANIE',
        title: 'Wyzwanie projektu 12 FEET',
        lead:
          'Lokal miał kojarzyć się z zamkniętym klubem dla dżentelmenów, a nie zwykła biliardówka. Strona miała od razu budować atmosferę i prowadzić do rezerwacji bez zbędnych kroków.',
        items: [
          'Wizual miał być ciemny, stonowany i premium',
          'Rezerwacja stołów — prosta i widoczna',
          'Usługi, ceny i menu — uporządkowane',
          'Trzeba było podkreślić stoły 12-stopowe',
          'Wygoda na telefonie przy szybkiej rezerwacji',
          'Ton i design miały pasować do klimatu klubu',
        ],
      },
      solution: {
        eyebrow: '/ ROZWIĄZANIE',
        title: 'Rozwiązanie dla 12 FEET',
        lead:
          'Stworzyliśmy elegancką stronę pod doświadczenie klubowe: atmosfera, rezerwacje i czytelne informacje o lokalu.',
        items: [
          'Elegancki projekt w ciemnej gamie i klasycznej estetyce',
          'Wygodny blok rezerwacji online',
          'Struktura usług, cen i menu',
          'Akcent na stoły 12-stopowe do piramidy',
          'Pełna adaptacja mobilna',
          'Interfejs, który prowadzi od atmosfery do gościa lokalu',
        ],
      },
      outcome: {
        eyebrow: '/ EFEKT',
        title: 'Efekt',
        text:
          'Stylowa strona premium, która zanurza w atmosferę klubu dla dżentelmenów i pomaga zamieniać odwiedzających stronę w gości lokalu.',
      },
    },
    ru: {
      breadcrumbLabel: '12 FEET',
      seoTitle: 'Кейс 12 FEET: сайт бильярдного клуба в Братиславе',
      heroTitle: '12 FEET — сайт премиального бильярдного клуба в Братиславе',
      heroLead:
        'Сделали сайт для бильярдного клуба и джентльменского пространства, где сочетаются уют, качественный отдых и стиль. Задача — передать сдержанную эстетику заведения, ощущение элитного закрытого клуба и сделать бронирование столов и просмотр меню максимально простыми.',
      visitSite: 'Открыть сайт',
      stats: [
        { value: '1', label: 'онлайн-бронирование столов' },
        { value: '12 ft', label: 'столы для пирамиды' },
        { value: '↑', label: 'тёмная премиум-эстетика' },
        { value: '100%', label: 'адаптив под мобильные' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача проекта 12 FEET',
        lead:
          'Заведение должно было звучать как закрытый джентльменский клуб, а не обычная бильярдная. Сайт обязан сразу передавать атмосферу и вести к бронированию без лишних шагов.',
        items: [
          'Визуал — тёмный, сдержанный, премиальный',
          'Бронирование столов — простое и заметное',
          'Услуги, цены и меню — структурированы',
          'Нужно подчеркнуть 12-футовые столы для пирамиды',
          'Мобильная версия критична для быстрой записи',
          'Тон и дизайн — под атмосферу клуба',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Решение для 12 FEET',
        lead:
          'Собрали элегантный сайт под клубный опыт: атмосфера, бронирование и понятная информация о заведении.',
        items: [
          'Элегантный дизайн в тёмной гамме и классической эстетике',
          'Удобный блок онлайн-бронирования (Book a Table)',
          'Структура услуг, цен и меню',
          'Акцент на 12-футовых столах',
          'Полная адаптация под мобильные',
          'Интерфейс, который ведёт от атмосферы к гостю заведения',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Стильный сайт премиум-уровня, который погружает в атмосферу джентльменского клуба и помогает превращать посетителей сайта в гостей заведения.',
      },
    },
  }),
};

const filoEstate: CaseStudyDefinition = {
  id: 'filo-estate',
  liveUrl: 'https://filo.estate/en',
  mainImage: '/portfolio/portfolio-filo-estate.jpg',
  portfolioCategory: 'websites',
  copy: withRelated({
    uk: {
      breadcrumbLabel: 'Filo Estate',
      seoTitle: 'Кейс Filo Estate: сайт нерухомості в Анталії',
      heroTitle: 'Filo Estate — сайт агентства нерухомості в Анталії',
      heroLead:
        'Зробили сайт для агентства, яке працює з новобудовами та інвестиційними об’єктами. Задача була не зібрати черговий каталог квартир, а передати рівень бренду і допомогти клієнту швидко зорієнтуватися в пропозиціях.',
      visitSite: 'Відкрити сайт',
      stats: [
        { value: '1', label: 'каталог з фільтрами' },
        { value: '↑', label: 'шлях до заявки' },
        { value: '↑', label: 'блоки про райони' },
        { value: '100%', label: 'адаптив під мобільні' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання проєкту Filo Estate',
        lead:
          'Ринок нерухомості Анталії перенасичений шаблонними каталогами. Потрібен був сайт, який виглядає як преміум-бренд і веде міжнародного покупця від перегляду до заявки без плутанини.',
        items: [
          'Каталог мав бути зрозумілим, а не «стіною» з оголошень',
          'Фільтри й картки об’єктів — щоб швидко знайти релевантне',
          'Шлях від перегляду до заявки мав бути коротким',
          'Потрібні блоки про райони та ринок для орієнтації',
          'Мобільна версія критична для трафіку з телефону',
          'Візуал і тон мали відповідати рівню агентства',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Розробка рішення для Filo Estate',
        lead:
          'Зібрали сучасний сайт під продаж новобудов і інвестиційних об’єктів: структура, каталог і конверсія в заявку.',
        items: [
          'Зрозумілий каталог нерухомості',
          'Фільтри та детальні сторінки об’єктів',
          'Сценарій від перегляду до заявки',
          'Блоки про райони та ринок',
          'Повна адаптація під мобільні',
          'Дизайн і навігація під преміальний бренд',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Сучасний сайт, який виглядає як бренд нерухомості преміум-рівня і реально допомагає продавати об’єкти: клієнт швидше орієнтується в пропозиціях і легше залишає заявку.',
      },
    },
    en: {
      breadcrumbLabel: 'Filo Estate',
      seoTitle: 'Filo Estate case: Antalya real estate website',
      heroTitle: 'Filo Estate — real estate agency website in Antalya',
      heroLead:
        'We built a site for an agency focused on new builds and investment properties. The goal was not another apartment catalog — it was to convey brand level and help buyers navigate offers quickly.',
      visitSite: 'Visit site',
      stats: [
        { value: '1', label: 'catalog with filters' },
        { value: '↑', label: 'path to inquiry' },
        { value: '↑', label: 'area & market blocks' },
        { value: '100%', label: 'mobile-ready' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Project challenge: Filo Estate',
        lead:
          'Antalya’s market is full of template catalogs. The agency needed a premium-feeling site that guides international buyers from browsing to an inquiry without friction.',
        items: [
          'The catalog had to stay clear, not a wall of listings',
          'Filters and property pages for fast shortlisting',
          'A short path from viewing to contact',
          'Areas and market context for orientation',
          'Mobile experience critical for phone traffic',
          'Visual tone had to match a premium agency',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Solution built for Filo Estate',
        lead:
          'We shipped a modern site for new builds and investment stock: structure, catalog and conversion into leads.',
        items: [
          'Clear real-estate catalog',
          'Filters and detailed property pages',
          'Browse-to-inquiry flow',
          'Blocks about areas and the market',
          'Full mobile adaptation',
          'Design and UX tuned for premium brand perception',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Result',
        text:
          'A modern site that reads as a premium real-estate brand and actually helps sell properties: buyers orient faster and leave inquiries more easily.',
      },
    },
    pl: {
      breadcrumbLabel: 'Filo Estate',
      seoTitle: 'Strona agencji nieruchomości w Antalyi — Filo Estate',
      heroTitle: 'Filo Estate — strona agencji nieruchomości w Antalyi',
      heroLead:
        'Zrobiliśmy stronę dla agencji pracującej z nowymi inwestycjami i obiektami inwestycyjnymi. Celem nie był kolejny katalog mieszkań, lecz prestiż marki i szybka orientacja w ofercie.',
      visitSite: 'Otwórz stronę',
      stats: [
        { value: '1', label: 'katalog z filtrami' },
        { value: '↑', label: 'ścieżka do zapytania' },
        { value: '↑', label: 'bloki o dzielnicach' },
        { value: '100%', label: 'wersja mobilna' },
      ],
      challenge: {
        eyebrow: '/ WYZWANIE',
        title: 'Wyzwanie projektu Filo Estate',
        lead:
          'Rynek Antalyi jest pełen szablonowych katalogów. Potrzebna była strona premium, która prowadzi międzynarodowego kupującego od przeglądania do zapytania bez chaosu.',
        items: [
          'Katalog miał być czytelny, nie ścianą ogłoszeń',
          'Filtry i karty obiektów do szybkiego wyboru',
          'Krótka ścieżka od podglądu do kontaktu',
          'Bloki o dzielnicach i rynku dla orientacji',
          'Wygoda dla użytkowników telefonów',
          'Wizual i ton miały pasować do poziomu agencji',
        ],
      },
      solution: {
        eyebrow: '/ ROZWIĄZANIE',
        title: 'Rozwiązanie dla Filo Estate',
        lead:
          'Stworzyliśmy nowoczesną stronę pod sprzedaż nowych inwestycji: struktura, katalog i droga do zapytania.',
        items: [
          'Czytelny katalog nieruchomości',
          'Filtry i szczegółowe strony obiektów',
          'Scenariusz od przeglądania do zapytania',
          'Bloki o dzielnicach i rynku',
          'Pełna adaptacja mobilna',
          'Projekt i UX budujące wizerunek premium',
        ],
      },
      outcome: {
        eyebrow: '/ EFEKT',
        title: 'Efekt',
        text:
          'Nowoczesna strona, która wygląda jak marka nieruchomości premium i realnie pomaga sprzedawać obiekty: klient szybciej się orientuje i łatwiej zostawia zapytanie.',
      },
    },
    ru: {
      breadcrumbLabel: 'Filo Estate',
      seoTitle: 'Кейс Filo Estate: сайт недвижимости в Анталье',
      heroTitle: 'Filo Estate — сайт агентства недвижимости в Анталье',
      heroLead:
        'Сделали сайт для агентства, которое работает с новостройками и инвестиционными объектами. Задача — не очередной каталог квартир, а уровень бренда и быстрая ориентация клиента в предложениях.',
      visitSite: 'Открыть сайт',
      stats: [
        { value: '1', label: 'каталог с фильтрами' },
        { value: '↑', label: 'путь к заявке' },
        { value: '↑', label: 'блоки о районах' },
        { value: '100%', label: 'адаптив под мобильные' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача проекта Filo Estate',
        lead:
          'Рынок недвижимости Антальи перенасыщен шаблонными каталогами. Нужен был сайт премиум-уровня, который ведёт международного покупателя от просмотра к заявке без путаницы.',
        items: [
          'Каталог должен быть понятным, а не «стеной» объявлений',
          'Фильтры и карточки объектов — для быстрого выбора',
          'Путь от просмотра к заявке — коротким',
          'Нужны блоки о районах и рынке',
          'Мобильная версия критична для трафика с телефона',
          'Визуал и тон — под уровень агентства',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Решение для Filo Estate',
        lead:
          'Собрали современный сайт под продажу новостроек и инвестиционных объектов: структура, каталог и конверсия в заявку.',
        items: [
          'Понятный каталог недвижимости',
          'Фильтры и детальные страницы объектов',
          'Сценарий от просмотра до заявки',
          'Блоки о районах и рынке',
          'Полная адаптация под мобильные',
          'Дизайн и UX под премиум-восприятие бренда',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Современный сайт, который выглядит как бренд недвижимости премиум-уровня и реально помогает продавать объекты: клиент быстрее ориентируется и проще оставляет заявку.',
      },
    },
  }),
};

const emaroAutocare: CaseStudyDefinition = {
  id: 'emaro-autocare',
  liveUrl: 'https://emaroautocare.pl/uk',
  mainImage: '/portfolio/portfolio-emaro-autocare.jpg',
  portfolioCategory: 'websites',
  copy: withRelated({
    uk: {
      breadcrumbLabel: 'Emaro Auto Care',
      seoTitle: 'Кейс Emaro Premium Auto Care: мобільний детейлінг у Варшаві',
      heroTitle: 'Emaro Premium Auto Care — сайт мобільного преміум-детейлінгу',
      heroLead:
        'Зробили багатомовний сайт для мобільного детейлінгу у Варшаві та околицях: легкові авто, буси й вантажівки, послуги з цінами, галерея «до/після», відгуки та форма заявки з вибором послуги.',
      visitSite: 'Відкрити сайт',
      stats: [
        { value: '3', label: 'категорії авто' },
        { value: '↑', label: 'мобільний сервіс «до вас»' },
        { value: '1', label: 'форма заявки з послугою' },
        { value: '↑', label: 'галерея та до/після' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання проєкту Emaro',
        lead:
          'Молодий бренд детейлінгу мав виглядати преміально й одразу пояснювати, що сервіс приїжджає до клієнта — з різними прайсами для авто, бусів і кабін тягачів.',
        items: [
          'Преміальний тон без «гаражного» клінінгу',
          'Чіткі блоки послуг: салон, сидіння, зовнішнє миття',
          'Окремі ціни для легкових, бусів і вантажівок',
          'Галерея та порівняння до/після для довіри',
          'Швидка заявка: імʼя, телефон, послуга',
          'UA / PL / EN для клієнтів у Варшаві',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Розробка рішення для Emaro',
        lead:
          'Зібрали продаючий сайт локального мобільного сервісу: перший екран про виїзд, послуги, ціни, галерея, відгуки та контакти.',
        items: [
          'Перший екран із пропозицією «преміум-детейлінг з виїздом» і кнопкою заявки',
          'Картки послуг за типами авто з цінами «від»',
          'Блок до/після з інтерактивним порівнянням',
          'Галерея результатів робіт',
          'Відгуки клієнтів і блок «про нас»',
          'Форма заявки з вибором послуги та мультимовність',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Сайт, який продає мобільний детейлінг як преміум-сервіс: клієнт бачить послуги, ціни й приклади робіт — і залишає заявку або телефонує без зайвих кроків.',
      },
    },
    en: {
      breadcrumbLabel: 'Emaro Auto Care',
      seoTitle: 'Emaro Premium Auto Care case: mobile detailing in Warsaw',
      heroTitle: 'Emaro Premium Auto Care — premium mobile detailing website',
      heroLead:
        'We built a multilingual site for mobile detailing in Warsaw and nearby areas: cars, vans and trucks, services with pricing, before/after gallery, reviews and a lead form with service selection.',
      visitSite: 'Visit site',
      stats: [
        { value: '3', label: 'vehicle categories' },
        { value: '↑', label: 'we come to you' },
        { value: '1', label: 'lead form with service pick' },
        { value: '↑', label: 'gallery & before/after' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Project challenge: Emaro',
        lead:
          'A new detailing brand had to feel premium and instantly explain that the team travels to the client — with different pricing for cars, vans and truck cabs.',
        items: [
          'Premium tone without “garage wash” vibes',
          'Clear service blocks: interior, seats, exterior wash',
          'Separate pricing for cars, vans and trucks',
          'Gallery and before/after for trust',
          'Fast lead flow: name, phone, service',
          'UA / PL / EN for Warsaw-area clients',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Solution built for Emaro',
        lead:
          'We shipped a conversion-focused local mobile service site: travel-to-you hero, services, pricing, gallery, reviews and contacts.',
        items: [
          'Hero with mobile premium detailing offer and CTA',
          'Service cards by vehicle type with “from” pricing',
          'Before/after comparison block',
          'Results gallery',
          'Client reviews and about section',
          'Lead form with service select and multilingual UI',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Result',
        text:
          'A site that sells mobile detailing as a premium service: clients see services, prices and real work — then submit a request or call without friction.',
      },
    },
    pl: {
      breadcrumbLabel: 'Emaro Auto Care',
      seoTitle: 'Strona dla mobilnego auto detailingu w Warszawie',
      heroTitle: 'Emaro Premium Auto Care — strona mobilnego auto detailingu premium',
      heroLead:
        'Zrobiliśmy wielojęzyczną stronę mobilnego auto detailingu w Warszawie i okolicach: auta osobowe, busy i ciężarówki, usługi z cenami, galeria przed/po, opinie i formularz z wyborem usługi.',
      visitSite: 'Otwórz stronę',
      stats: [
        { value: '3', label: 'kategorie pojazdów' },
        { value: '↑', label: 'serwis mobilny „do Ciebie”' },
        { value: '1', label: 'formularz z wyborem usługi' },
        { value: '↑', label: 'galeria i przed/po' },
      ],
      challenge: {
        eyebrow: '/ WYZWANIE',
        title: 'Wyzwanie projektu Emaro',
        lead:
          'Młoda marka detailingu musiała wyglądać premium i od razu tłumaczyć, że ekipa przyjeżdża do klienta — z osobnym cennikiem dla aut, busów i kabin ciężarówek.',
        items: [
          'Ton premium bez wrażenia „myjni garażowej”',
          'Czytelne usługi: salon, fotele, mycie zewnętrzne',
          'Osobne ceny dla aut, busów i ciężarówek',
          'Galeria i przed/po dla zaufania',
          'Szybkie zgłoszenie: imię, telefon, usługa',
          'UA / PL / EN dla klientów z Warszawy',
        ],
      },
      solution: {
        eyebrow: '/ ROZWIĄZANIE',
        title: 'Rozwiązanie dla Emaro',
        lead:
          'Stworzyliśmy stronę sprzedażową mobilnej usługi: pierwszy ekran z informacją o dojeździe, usługi, ceny, galeria, opinie i kontakt.',
        items: [
          'Pierwszy ekran z ofertą detailingu premium i przyciskiem kontaktu',
          'Karty usług wg typu auta z cenami „od”',
          'Blok przed/po z porównaniem',
          'Galeria efektów pracy',
          'Opinie klientów i sekcja o nas',
          'Formularz z wyborem usługi i wielojęzyczność',
        ],
      },
      outcome: {
        eyebrow: '/ EFEKT',
        title: 'Efekt',
        text:
          'Strona, która sprzedaje mobilny detailing jako usługę premium: klient widzi usługi, ceny i realne efekty — i zostawia zapytanie lub dzwoni bez przeszkód.',
      },
    },
    ru: {
      breadcrumbLabel: 'Emaro Auto Care',
      seoTitle: 'Кейс Emaro Premium Auto Care: мобильный детейлинг в Варшаве',
      heroTitle: 'Emaro Premium Auto Care — сайт мобильного премиум-детейлинга',
      heroLead:
        'Сделали мультиязычный сайт мобильного детейлинга в Варшаве и окрестностях: легковые авто, буси и грузовики, услуги с ценами, галерея «до/после», отзывы и форма заявки с выбором услуги.',
      visitSite: 'Открыть сайт',
      stats: [
        { value: '3', label: 'категории авто' },
        { value: '↑', label: 'выезд к клиенту' },
        { value: '1', label: 'форма с выбором услуги' },
        { value: '↑', label: 'галерея и до/после' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача проекта Emaro',
        lead:
          'Молодому бренду детейлинга нужно было выглядеть премиально и сразу объяснять, что команда приезжает к клиенту — с разными ценами для авто, бусов и кабин тягачей.',
        items: [
          'Премиальный тон без «гаражной мойки»',
          'Понятные блоки услуг: салон, сиденья, внешняя мойка',
          'Отдельные цены для легковых, бусов и грузовиков',
          'Галерея и сравнение до/после для доверия',
          'Быстрая заявка: имя, телефон, услуга',
          'UA / PL / EN для клиентов в Варшаве',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Решение для Emaro',
        lead:
          'Собрали продающий сайт локального мобильного сервиса: hero с выездом, услуги, цены, галерея, отзывы и контакты.',
        items: [
          'Hero с оффером премиум-детейлинга и CTA',
          'Карточки услуг по типам авто с ценами «от»',
          'Блок до/после с интерактивным сравнением',
          'Галерея результатов работ',
          'Отзывы клиентов и блок «о нас»',
          'Форма заявки с выбором услуги и мультиязычность',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Сайт, который продаёт мобильный детейлинг как премиум-сервис: клиент видит услуги, цены и примеры работ — и оставляет заявку или звонит без лишних шагов.',
      },
    },
  }),
};

export const BATCH4_CASE_STUDIES: Record<string, CaseStudyDefinition> = {
  [flixMarketWeb.id]: flixMarketWeb,
  [emaroAutocare.id]: emaroAutocare,
  [royalGlow.id]: royalGlow,
  [twelveFeet.id]: twelveFeet,
  [filoEstate.id]: filoEstate,
  [carbit.id]: carbit,
  [thirteenPm.id]: thirteenPm,
  [newStudyLine.id]: newStudyLine,
  [vevyne.id]: vevyne,
};
