import { Language } from '@/components/translations';

export type PricingSectionId = 'websites' | 'chatbots' | 'design' | 'apps' | 'crm';

export interface PricingSectionCopy {
  id: PricingSectionId;
  /** Коротке пояснення категорії безпосередньо над таблицею тарифів */
  plansNote: string;
  bullets: string[];
  paragraphs: string[];
}

export interface PricingPageCopy {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  h1: string;
  subtitle: string;
  intro: string;
  introSecondary: string;
  paymentAndEstimate: string;
  plansBlockTitle: string;
  plansBlockIntro: string;
  plansBlockItems: string[];
  factorsTitle: string;
  factorsItems: string[];
  factorsClosing: string;
  timelineTitle: string;
  timelineParagraphs: string[];
  supportTitle: string;
  supportParagraphs: string[];
  techStackTitle: string;
  techStackParagraphs: string[];
  sections: PricingSectionCopy[];
  closingSeo: string;
  disclaimer: string;
  ctaBanner: string;
  btnServicePage: string;
  btnConsult: string;
  btnContactForm: string;
  linkAllServices: string;
  formSectionEyebrow: string;
  faqTitle: string;
  faqItems: Array<{ question: string; answer: string }>;
  resourceLinksTitle: string;
  resourceLinks: Array<{ label: string; href: string }>;
}

export const pricingPageCopy: Record<Language, PricingPageCopy> = {
  uk: {
    metaTitle: 'Розробка чат-ботів ціна | Telegram-боти від $100',
    metaDescription:
      'Розробка чат-ботів ціна від $100: чат-боти купити під ключ, Telegram з оплатою від $200. LITE/PRO/CUSTOM. 200+ проєктів. Безкоштовна консультація — TeleBots agency Ukraine.',
    metaKeywords:
      'чат бот ціна, розробка чат ботів ціна, чат боти купити, вартість телеграм бота, telegram бот на замовлення ціна, чат-бот замовити вартість, TeleBots',
    h1: 'Ціни на розробку чат-ботів, Telegram-ботів і сайтів',
    subtitle:
      'Прозорі діапазони бюджету для сайтів, ботів і дизайну: орієнтуйтесь у вилках, а точну суму отримайте після брифу та узгодженого ТЗ.',
    intro:
      'На цій сторінці зібрані орієнтовні діапазони вартості розробки сайтів, чат-ботів у месенджерах та дизайну інтерфейсів. Фінальна ціна завжди залежить від обсягу інтеграцій, кількості мов, рівня кастомізації, дедлайнів і супроводу після запуску — тому перед стартом ми узгоджуємо технічне завдання та комерційну пропозицію без прихованих пунктів.',
    introSecondary:
      'TeleBots спеціалізується на веб-розробці (Next.js та сучасний стек), Telegram-ботах з оплатою та CRM, а також на UI/UX і брендингу. Ми працюємо з бізнесом по всій Україні та з міжнародними замовниками: комунікація українською, англійською, польською та російською. Типові проєкти — від лендінгів і каталогів до складних e-commerce та багатокрокових ботів з адмін-панелями. Сторінка корисна для SEO-запитів на кшталт «скільки коштує розробка сайту», «вартість телеграм-бота з оплатою», «ціни на дизайн сайту під ключ» — нижче наведено структуровані вилки та фактори, що рухають бюджет.',
    paymentAndEstimate:
      'Оплата зазвичай розбивається на етапи: перед стартом робіт і після приймання результату або по спринтах для великих систем. Можливі переказ на ФОП, рахунок для юридичних осіб, а також міжнародні платежі за домовленістю. Після короткого брифу ми даємо зрозумілу оцінку термінів і бюджету; якщо потрібно — пропонуємо поетапний запуск (MVP), щоб швидше вийти на ринок і доробити функціонал пізніше. Валюта в комерційних пропозиціях може бути в доларах США або еквіваленті в гривні за курсом на дату рахунку.',
    plansBlockTitle: 'Звідки ці ціни і що вони включають',
    plansBlockIntro:
      'Нижче — офіційні орієнтири TeleBots у доларах США ($). Це не фіксований прайс, а діапазони за типовими пакетами, які ми регулярно робимо для бізнесу в Україні та на міжнародних ринках. Точну суму фіксуємо після безкоштовного брифу та узгодженого технічного завдання — без прихованих пунктів.',
    plansBlockItems: [
      'Цифри вказані «від» і «до» за пакет: у таблиці видно, що входить у LITE, PRO, CUSTOM або LANDING, BUSINESS, E-COMMERCE тощо.',
      'У вартість розробки зазвичай входить: дизайн/верстка або сценарій бота, програмування, базове тестування та передача проєкту. Хостинг, домен і платні API — окремо або за домовленістю.',
      'Додаткові інтеграції (CRM, MonoPay/LiqPay/WayForPay, склад, AI, мультимовність) та стислі терміни можуть змінити фінальну ціну в межах або вище діапазону.',
      'Для України можливий розрахунок у гривні за курсом на дату рахунку. Актуальні деталі — у комерційній пропозиції після консультації.',
    ],
    factorsTitle: 'Що найбільше впливає на вартість',
    factorsItems: [
      'Обсяг інтеграцій: CRM, платежі, склад, маркетингові пікселі, внутрішні API та кількість сторонніх сервісів.',
      'Кількість унікальних шаблонів сторінок, мовних версій і ролей користувачів (гість, клієнт, адміністратор).',
      'Рівень кастомізації дизайну замість готових шаблонів і кількість ітерацій правок після узгодження макетів.',
      'Терміни: стислі дедлайни потребують паралельної роботи і часто збільшують бюджет порівняно з стандартним графіком.',
      'Підтримка після запуску: лише критичні виправлення, регулярні оновлення залежностей, або повний супровід з пріоритетом у черзі.',
    ],
    factorsClosing:
      'Для порівняння: два проєкти з однаковою «назвою» (наприклад, «інтернет-магазин») можуть суттєво відрізнятися за ціною, якщо в одному 200 товарів у двох мовах без складу, а в іншому — синхронізація з ERP, промокоди та складські залишки в реальному часі.',
    timelineTitle: 'Терміни та етапи роботи',
    timelineParagraphs: [
      'Типовий лендинг або невеликий корпоративний сайт: від 2 до 6 тижнів з моменту затвердженого ТЗ і контенту. Інтернет-магазин середньої складності часто потребує 6–12 тижнів залежно від інтеграцій, кількості мов і тестування оплат.',
      'Telegram-бот з оплатою та CRM зазвичай проходить етапи: прототип сценаріїв → розробка → тести на staging → запуск у продакшн; для складних систем можливі спринти по 2 тижні з демо та прийманням.',
    ],
    supportTitle: 'Підтримка та розвиток після запуску',
    supportParagraphs: [
      'Після релізу ми можемо залишатися на звʼязку: оновлення залежностей, моніторинг доступності, дрібні правки текстів і зображень, додавання нових блоків на сайті або сценаріїв у боті — обсяг фіксується окремим пакетом або погодинно.',
      'Якщо ви плануєте регулярні оновлення каталогу, акції та A/B-тести лендингів, варто закласти бюджет на супровід на квартал наперед — так швидше проходить погодження і пріоритизація задач.',
    ],
    techStackTitle: 'Технології та якість',
    techStackParagraphs: [
      'Для вебу використовуємо сучасний стек (зокрема React/Next.js), адаптивну верстку, семантичну розмітку та оптимізацію швидкості завантаження — це важливо і для SEO, і для користувачів на мобільних.',
      'Боти будуємо з урахуванням стабільності webhook-ів, обробки помилок платіжних провайдерів і зручної адмін-панелі для вашої команди, щоб не залежати від розробника для кожної дрібної зміни в текстах.',
    ],
    sections: [
      {
        id: 'websites',
        plansNote:
          'Тарифи на сайти та інтернет-магазини: від лендингу ($150–300) до корпоративного сайту ($500–800) та e-commerce (від $400). Розробка на Next.js, адаптив, SEO, адмінка та інтеграції за обсягом ТЗ.',
        bullets: [
          'Лендинги та промо-сторінки з формами заявок і базовою аналітикою',
          'Корпоративні сайти з кількома розділами, блогом, мультимовністю',
          'Інтернет-магазини: каталог, кошик, інтеграції оплати (LiqPay, WayForPay, MonoPay тощо)',
          'SEO-структура URL, мета-теги, швидкість завантаження (Core Web Vitals)',
          'Інтеграції з CRM, email-розсилками, рекламними пікселями та месенджерами',
        ],
        paragraphs: [
          'Типовий лендінг або сайт-візитка з адаптивною версткою та адмінкою часто вкладається в нижню частину діапазону; вартість зростає разом із кількістю унікальних шаблонів сторінок, фільтрами в каталозі, особистими кабінетами та нестандартними інтеграціями.',
          'Для інтернет-магазинів важливі обсяг номенклатури, синхронізація з обліковими системами, складські залишки та сценарії промо — усе це обговорюється на етапі оцінки. Після запуску пропонуємо технічний супровід: оновлення залежностей, моніторинг, дрібні правки контенту.',
        ],
      },
      {
        id: 'chatbots',
        plansNote:
          'Тарифи на чат-ботів у Telegram, WhatsApp або Viber: LITE ($100–200) — перша лінія та заявки; PRO ($200–300) — оплата, CRM, розсилки; CUSTOM ($300+) — складна логіка, AI та інтеграції.',
        bullets: [
          'Сценарії продажів, підтримки, запису на послуги та розсилки з сегментацією',
          'Оплата в боті, кошик, звʼязка з Google Sheets / CRM / внутрішніми API',
          'Мультимовність, ролі адміністраторів, логування звернень',
          'Інтеграція ШІ (за потреби) для відповідей у межах вашої бази знань',
        ],
        paragraphs: [
          'Простий інформаційний бот з кількома гілками діалогу коштує менше, ніж система з оплатою, особистими кабінетами та синхронізацією замовлень. Чим більше зовнішніх сервісів підключається, тим більше часу йде на стабільність і тестування.',
          'Ми допомагаємо сформувати мінімально життєздатний продукт (MVP) бота, щоб швидко перевірити гіпотезу, а потім нарощувати функціонал без «переписування з нуля».',
        ],
      },
      {
        id: 'design',
        plansNote:
          'Тарифи на дизайн: LOGO ($150–300) — знак і базова айдентика; BRAND ($300–600) — повний фірмовий стиль; UI/UX ($500+) — макети в Figma під верстку та конверсію.',
        bullets: [
          'UX-дослідження структури, прототипи, UI-кит у Figma',
          'Логотип, гайдлайни кольорів і типографіки для вебу та соцмереж',
          'Адаптація макетів під розробку, передача активів розробникам',
        ],
        paragraphs: [
          'Вартість залежить від кількості екранів, станів інтерфейсу та необхідності розширеного брендбуку. Для невеликих проєктів достатньо чіткого UI-киту; для екосистеми бренду — повний пакет носіїв і узгодження з маркетингом.',
          'Дизайн можна замовити окремо або в пакеті з розробкою сайту чи бота — так узгодження між дизайном і кодом швидше, а правки дешевші на етапі прототипу.',
        ],
      },
      {
        id: 'apps',
        plansNote:
          'Тарифи на додатки: MVP ($2 000–4 000) — перший реліз; PRODUCT ($4 000–8 000) — кабінет і оплата; CUSTOM (від $8 000) — складна логіка та нативні модулі.',
        bullets: [
          'iOS і Android: React Native / Flutter або натив за ТЗ',
          'MVP з ключовими екранами, авторизацією та базовими пушами',
          'Оплата в додатку, особистий кабінет, інтеграції API/CRM',
          'Публікація в App Store і Google Play, супровід після релізу',
        ],
        paragraphs: [
          'Вартість зростає з кількістю екранів, офлайн-режимом, картами, нативними модулями та кількістю зовнішніх інтеграцій. Для перевірки гіпотези стартуємо з MVP і нарощуємо продукт без повного переписування.',
          'Дизайн у Figma, бекенд і стори можна замовити пакетом — так швидше узгоджуються екрани, API й вимоги модерації.',
        ],
      },
      {
        id: 'crm',
        plansNote:
          'Тарифи на CRM: START ($750–1 500) — клієнти, ролі, дашборд; BUSINESS ($1 500–3 000) — воронка, задачі, API; CUSTOM (від $3 000) — складна логіка та міграції.',
        bullets: [
          'Воронка, картки клієнтів, задачі та облік часу під ваш процес',
          'Ролі, ACL і адмінка користувачів',
          'Інтеграції: Telegram-бот, сайт, email, платежі, Google Sheets',
          'Дашборд, звіти та REST API для мобільних і зовнішніх сервісів',
        ],
        paragraphs: [
          'Легка CRM для команди дешевша за систему з кількома відділами, воронкою угод, обліком часу та глибокими інтеграціями. Оцінку даємо після брифу процесів і модуля.',
          'Можна стартувати з START і нарощувати модулі — код і дані залишаються у вас, без прив’язки до чужого SaaS.',
        ],
      },
    ],
    closingSeo:
      'Якщо ви шукаєте підрядника на розробку сайту під ключ, телеграм-бота з оплатою або редизайн продукту — надішліть опис задачі через форму нижче або замовте безкоштовну консультацію. Ми підкажемо оптимальний стек, орієнтовний бюджет і терміни, щоб ви могли порівняти пропозицію з іншими виконавцями на прозорих умовах. Для великих проєктів можемо підготувати порівняльну таблицю етапів і орієнтовних витрат по кожному модулі.',
    disclaimer:
      'Усі суми на сторінці є орієнтирами, а не публічною офертою. Актуальна вартість фіксується в комерційній пропозиції або договорі після узгодження ТЗ.',
    ctaBanner:
      'Потрібна точна оцінка під ваш проєкт? Оберіть зручний спосіб звʼязку — сторінка послуги, форма або коротка консультація.',
    btnServicePage: 'Сторінка послуги',
    btnConsult: 'Консультація',
    btnContactForm: 'До форми заявки',
    linkAllServices: 'Усі послуги',
    formSectionEyebrow: 'Заявка',
    faqTitle: 'Часті питання про ціни',
    faqItems: [
      {
        question: 'Скільки коштує чат-бот або Telegram-бот для бізнесу?',
        answer:
          'Базовий пакет LITE — від $100–200: FAQ, збір заявок, передача менеджеру. PRO з оплатою, CRM і розсилками — $200–300. CUSTOM (AI, складна логіка, багатомовність) — індивідуально. Точну суму фіксуємо після безкоштовного брифу.',
      },
      {
        question: 'Скільки коштує розробка сайту або інтернет-магазину?',
        answer:
          'Лендинг — $150–300, корпоративний сайт — $500–800, інтернет-магазин — від $400. У вартість зазвичай входить верстка, базове SEO, адмін-панель і тестування; інтеграції та додаткові мови обговорюються окремо.',
      },
      {
        question: 'Чи є приховані платежі в ціні розробки?',
        answer:
          'Ні. У комерційній пропозиції перелічені всі етапи робіт. Хостинг, домен, платні API та підтримка після запуску узгоджуються окремо — без сюрпризів у договорі.',
      },
      {
        question: 'Чому ціни вказані в доларах, а не в гривні?',
        answer:
          'Орієнтири на сторінці в USD для зручності міжнародних клієнтів. Для замовників з України можливий розрахунок у гривні за курсом на дату рахунку — деталі в комерційній пропозиції.',
      },
      {
        question: 'Як швидко отримати точну оцінку проєкту?',
        answer:
          'Напишіть через форму нижче або замовте безкоштовну консультацію — зазвичай відповідаємо протягом робочого дня з орієнтовним бюджетом, термінами та рекомендованим пакетом LITE/PRO/CUSTOM.',
      },
    ],
    resourceLinksTitle: 'Корисні матеріали',
    resourceLinks: [
      { label: 'Розробка сайту ціна', href: '/uk/solutions/website-development-price' },
      { label: 'Скільки коштує лендинг', href: '/uk/solutions/landing-page-price' },
      { label: 'Ціна інтернет-магазину', href: '/uk/solutions/online-store-price' },
      { label: 'Чат-боти купити', href: '/uk/solutions/chatbots-buy' },
      { label: 'Розробка чат-ботів ціна', href: '/uk/solutions/chatbot-development-price' },
      { label: 'Telegram-бот на замовлення', href: '/uk/solutions/telegram-bot-order-price' },
      { label: 'Скільки коштує сайт (блог)', href: '/uk/blog/skilky-koshtuye-sayt' },
      { label: 'Розробка сайтів', href: '/uk/services/websites' },
      { label: 'Чат-боти в Telegram', href: '/uk/services/chatbots' },
      { label: 'Дизайн і UI/UX', href: '/uk/services/design' },
      { label: 'Мобільні додатки', href: '/uk/services/apps' },
      { label: 'CRM-системи', href: '/uk/services/crm' },
    ],
  },
  en: {
    metaTitle: 'Chatbot development price | Telegram bots from $100',
    metaDescription:
      'Chatbot development price from $100. Buy turnkey Telegram bots, payments from $200. LITE/PRO/CUSTOM. 200+ projects. Free consultation — TeleBots agency Ukraine.',
    metaKeywords:
      'telegram bot price, chatbot development cost, website development cost Ukraine, landing page pricing, ecommerce development quote, UI UX design cost, chatbot development estimate',
    h1: 'Pricing and cost estimates',
    subtitle:
      'Clear budget bands for sites, bots and design — use the ranges as a guide; the exact quote follows your brief and agreed scope.',
    intro:
      'This page lists indicative budget ranges for websites, messenger chatbots and interface design. The final quote depends on integrations, languages, customization level, deadlines and post-launch support — we always align scope and price in a written proposal before work starts.',
    introSecondary:
      'TeleBots focuses on modern web (including Next.js), Telegram bots with payments and CRM hooks, plus UI/UX and branding. We work with clients across Ukraine and internationally and communicate in Ukrainian, English, Polish and Russian. Typical projects range from landing pages to complex e-commerce and multi-step bots with admin panels. This page targets searches like “how much does a website cost”, “Telegram bot with payment price” and “UI/UX design rates” — we outline structured tiers and cost drivers below.',
    paymentAndEstimate:
      'Payments are usually split into milestones: before kick-off and after acceptance, or per sprint for larger builds. Bank transfer to sole proprietor, invoicing for companies, and international options are available where agreed. After a short brief we provide a clear timeline and budget; when useful we suggest a phased MVP launch. Quotes may be in USD or local currency equivalent at the invoice date.',
    plansBlockTitle: 'Where these prices come from and what they cover',
    plansBlockIntro:
      'Below are official TeleBots estimates in US dollars ($). These are not fixed list prices but typical package ranges we deliver for businesses in Ukraine and internationally. The exact quote is confirmed after a free brief and agreed scope — no hidden line items.',
    plansBlockItems: [
      'Figures show “from” and “to” per package — the table lists what is included in LITE, PRO, CUSTOM or LANDING, BUSINESS, E-COMMERCE, etc.',
      'Development usually includes design or bot flows, engineering, basic QA and handoff. Hosting, domains and paid APIs are separate unless agreed.',
      'Extra integrations (CRM, MonoPay/LiqPay/WayForPay, inventory, AI, multilingual) and tight deadlines may move the final price within or above the range.',
      'Ukraine-based clients may pay in UAH at the exchange rate on the invoice date. Details are fixed in the written quote after consultation.',
    ],
    factorsTitle: 'What drives the price most',
    factorsItems: [
      'Integration scope: CRM, payments, inventory, marketing pixels, internal APIs and number of third-party systems.',
      'Unique page templates, languages and user roles (guest, customer, admin).',
      'Design customization vs templates and the number of revision rounds after sign-off.',
      'Deadlines: tight deadlines often require parallel work and a higher budget than a standard schedule.',
      'Post-launch: hotfixes only, regular dependency updates, or full retainers with priority queue.',
    ],
    factorsClosing:
      'Two projects with the same label (“web store”) can differ a lot: one may be 200 SKUs in two languages without stock sync, another may sync with ERP, promo codes and real-time inventory.',
    timelineTitle: 'Timelines and phases',
    timelineParagraphs: [
      'Typical landing or small corporate site: about 2–6 weeks from a signed spec and content. Mid-size e-commerce often needs 6–12 weeks depending on integrations, languages and payment testing.',
      'A Telegram bot with payments and CRM usually follows: flow prototype → build → staging tests → production launch; larger systems may use 2-week sprints with demos and acceptance.',
    ],
    supportTitle: 'Support and evolution after launch',
    supportParagraphs: [
      'After go-live we can stay on retainer: dependency updates, uptime checks, minor copy/image tweaks, new blocks on the site or new bot flows — as a fixed package or hourly.',
      'If you plan frequent catalog updates, campaigns and landing experiments, budgeting quarterly support upfront speeds up prioritisation and approvals.',
    ],
    techStackTitle: 'Technology and quality',
    techStackParagraphs: [
      'For the web we use a modern stack (including React/Next.js), responsive layouts, semantic HTML and performance tuning — important for SEO and mobile users.',
      'Bots are built with reliable webhooks, payment error handling and an admin UI your team can use without a developer for every text change.',
    ],
    sections: [
      {
        id: 'websites',
        plansNote:
          'Website & e-commerce tiers: landing ($150–300), corporate site ($500–800), online store (from $400). Next.js build, responsive layout, SEO, admin panel and integrations per agreed scope.',
        bullets: [
          'Landing pages with lead forms and basic analytics',
          'Corporate sites with multiple sections, blog, multilingual setup',
          'E-commerce: catalog, cart, payment integrations (LiqPay, WayForPay, MonoPay, etc.)',
          'SEO-friendly URLs, meta, performance (Core Web Vitals)',
          'CRM, email, ads pixels and messenger integrations',
        ],
        paragraphs: [
          'A typical responsive marketing site with CMS often sits in the lower half of the range; cost grows with unique templates, advanced catalog filters, user areas and custom integrations.',
          'For online stores, assortment size, stock sync and promo logic drive effort. After launch we offer maintenance: dependency updates, monitoring and content tweaks.',
        ],
      },
      {
        id: 'chatbots',
        plansNote:
          'Messenger bot tiers (Telegram, WhatsApp, Viber): LITE ($100–200) for first-line leads; PRO ($200–300) with payments, CRM and broadcasts; CUSTOM ($300+) for complex logic, AI and integrations.',
        bullets: [
          'Sales/support flows, bookings, segmented broadcasts',
          'In-bot payments, cart, Google Sheets / CRM / internal API links',
          'Multilingual UI, admin roles, conversation logging',
          'Optional AI layer grounded in your knowledge base',
        ],
        paragraphs: [
          'A small FAQ-style bot costs less than a system with payments, user accounts and order sync. More external services mean more testing and hardening.',
          'We help shape an MVP bot to validate the idea quickly, then extend features without rewriting from scratch.',
        ],
      },
      {
        id: 'design',
        plansNote:
          'Design tiers: LOGO ($150–300) for mark and basic identity; BRAND ($300–600) for full guidelines; UI/UX ($500+) for Figma screens ready for development and conversion.',
        bullets: [
          'UX structure, prototypes, Figma UI kit',
          'Logo, colour & typography guidelines for web and social',
          'Hand-off ready for developers',
        ],
        paragraphs: [
          'Pricing scales with screen count, states and brand scope. Small projects need a tight UI kit; larger brands need full guidelines and marketing alignment.',
          'Design can be booked alone or bundled with web/bot delivery for smoother design–dev handoff.',
        ],
      },
      {
        id: 'apps',
        plansNote:
          'App tiers: MVP ($2,000–4,000) — first release; PRODUCT ($4,000–8,000) — account and payments; CUSTOM (from $8,000) — complex logic and native modules.',
        bullets: [
          'iOS and Android: React Native / Flutter or native per brief',
          'MVP with key screens, auth and basic push',
          'In-app payments, personal account, API/CRM integrations',
          'App Store and Google Play publishing, post-launch support',
        ],
        paragraphs: [
          'Cost grows with screen count, offline mode, maps, native modules and external integrations. We start with an MVP to validate the idea, then grow the product without a full rewrite.',
          'Figma design, backend and store release can be ordered as a package — screens, APIs and review requirements stay aligned.',
        ],
      },
      {
        id: 'crm',
        plansNote:
          'CRM tiers: START ($750–1,500) — clients, roles, dashboard; BUSINESS ($1,500–3,000) — pipeline, tasks, API; CUSTOM (from $3,000) — complex logic and migrations.',
        bullets: [
          'Pipeline, client cards, tasks and time tracking for your process',
          'Roles, ACL and user admin',
          'Integrations: Telegram bot, site, email, payments, Google Sheets',
          'Dashboard, reports and REST API for mobile and external services',
        ],
        paragraphs: [
          'A light team CRM costs less than multi-department builds with deal pipeline, time tracking and deep integrations. We quote after a process and modules brief.',
          'You can start with START and grow modules — code and data stay with you, without generic SaaS lock-in.',
        ],
      },
    ],
    closingSeo:
      'If you need a turnkey website, a payment-enabled Telegram bot or a product redesign, use the form below or book a free consultation. We will suggest stack, ballpark budget and timeline so you can compare options transparently. For large builds we can break down modules and indicative costs per stage.',
    disclaimer:
      'All figures here are indicative, not a binding offer. The binding price is set in the quote or contract after the scope is agreed.',
    ctaBanner:
      'Need an exact estimate? Pick what suits you — service page, form or a short consultation.',
    btnServicePage: 'Service page',
    btnConsult: 'Consultation',
    btnContactForm: 'Go to contact form',
    linkAllServices: 'All services',
    formSectionEyebrow: 'Request',
    faqTitle: 'Pricing FAQ',
    faqItems: [
      {
        question: 'How much does a business chatbot or Telegram bot cost?',
        answer:
          'LITE package starts at $100–200: FAQ, lead capture, handoff to a manager. PRO with payments, CRM and broadcasts — $200–300. CUSTOM (AI, complex logic, multilingual) — on request. Exact price is fixed after a free brief.',
      },
      {
        question: 'How much does a website or online store cost?',
        answer:
          'Landing page — $150–300, corporate site — $500–800, e-commerce — from $400. Development usually includes layout, basic SEO, admin panel and QA; integrations and extra languages are scoped separately.',
      },
      {
        question: 'Are there hidden fees in the quoted price?',
        answer:
          'No. The written proposal lists all work stages. Hosting, domain, paid APIs and post-launch support are agreed separately — no surprises in the contract.',
      },
      {
        question: 'Why are prices shown in US dollars?',
        answer:
          'USD ranges help international clients compare options. Ukraine-based clients may pay in UAH at the exchange rate on the invoice date — details are in the quote.',
      },
      {
        question: 'How fast can I get an exact estimate?',
        answer:
          'Use the form below or book a free consultation — we usually reply within one business day with budget, timeline and a recommended LITE/PRO/CUSTOM package.',
      },
    ],
    resourceLinksTitle: 'Related guides',
    resourceLinks: [
      { label: 'Website development price', href: '/en/solutions/website-development-price' },
      { label: 'Landing page cost', href: '/en/solutions/landing-page-price' },
      { label: 'Online store price', href: '/en/solutions/online-store-price' },
      { label: 'Buy chatbots', href: '/en/solutions/chatbots-buy' },
      { label: 'Chatbot development price', href: '/en/solutions/chatbot-development-price' },
      { label: 'Custom Telegram bot cost', href: '/en/solutions/telegram-bot-order-price' },
      { label: 'Website services', href: '/en/services/websites' },
      { label: 'Chatbot development', href: '/en/services/chatbots' },
      { label: 'Design and UI/UX', href: '/en/services/design' },
      { label: 'Mobile apps', href: '/en/services/apps' },
      { label: 'CRM systems', href: '/en/services/crm' },
    ],
  },
  pl: {
    metaTitle: 'Ile kosztuje strona internetowa? Cennik',
    metaDescription:
      'Landing page od 600 zł ($150), sklep od 1600 zł ($400), strona firmowa od 2000 zł ($500), chatbot od 400 zł ($100). Darmowa konsultacja i wycena.',
    metaKeywords:
      'ile kosztuje strona internetowa, cena strony internetowej, landing page cena, sklep internetowy cena, projektowanie UI UX cena, chatbot dla firm cena, TeleBots',
    h1: 'Ile kosztuje strona internetowa? Cennik',
    subtitle:
      'Landing page od 150 USD (ok. 600 zł), sklep internetowy od 400 USD (ok. 1600 zł). Dokładną cenę strony lub sklepu podajemy po bezpłatnej konsultacji.',
    intro:
      'Ile kosztuje strona internetowa, sklep, chatbot i projekt graficzny? Zebraliśmy tu orientacyjne przedziały cenowe. Chatbot startuje od $100–200 (pakiet LITE), PRO z płatnością to $200–300, a CUSTOM od $300 — nie „od $300 za każdego bota”. Obok dolarów podajemy orientacyjne złotówki (ok. 4 zł za $1); faktura może być w USD albo w PLN według kursu z dnia wystawienia.',
    introSecondary:
      'TeleBots tworzy nowoczesne strony i sklepy internetowe (m.in. w Next.js), chatboty z CRM i płatnościami, a także projekty UI/UX i identyfikację wizualną. Współpracujemy z klientami z Ukrainy i zagranicą; komunikacja po ukraińsku, angielsku, polsku i rosyjsku. Realizujemy projekty od landing page po rozbudowane sklepy internetowe. Poniżej znajdziesz widełki cenowe i czynniki, od których zależy cena strony internetowej i sklepu.',
    paymentAndEstimate:
      'Płatności zwykle dzielimy na etapy: przed startem i po odbiorze, a przy większych systemach po sprintach. Możliwy jest przelew na konto jednoosobowej działalności, faktura dla firm oraz płatności międzynarodowe po uzgodnieniu. Po krótkim briefie podajemy orientacyjny harmonogram i budżet. Kwoty w tabeli są w USD i orientacyjnie w PLN (ok. 4 zł/$); na fakturze obowiązuje kurs z dnia.',
    plansBlockTitle: 'Skąd biorą się te ceny i co obejmują',
    plansBlockIntro:
      'Poniżej oficjalne orientacyjne widełki TeleBots w dolarach USA ($). To nie jest sztywny cennik, lecz typowe pakiety, które regularnie realizujemy. Dokładną kwotę ustalamy po bezpłatnym briefie i uzgodnionym zakresie — bez ukrytych pozycji.',
    plansBlockItems: [
      'Kwoty to przedziały „od–do” za pakiet — w tabeli widać, co wchodzi w LITE, PRO, CUSTOM lub LANDING, BUSINESS, E-COMMERCE itd.',
      'W cenę zwykle wchodzą: projekt i wdrożenie, programowanie, podstawowe testy oraz przekazanie. Hosting, domena i płatne API są rozliczane osobno lub po uzgodnieniu.',
      'Dodatkowe integracje (CRM, płatności, magazyn, AI, wielojęzyczność) i krótkie terminy mogą zmienić cenę końcową w ramach widełek lub ponad nie.',
      'Dla klientów z Ukrainy możliwa płatność w UAH po kursie z dnia faktury. Szczegóły — w ofercie po konsultacji.',
    ],
    factorsTitle: 'Co najbardziej wpływa na koszt',
    factorsItems: [
      'Zakres integracji: CRM, płatności, magazyn, piksele reklamowe, API i liczba systemów zewnętrznych.',
      'Liczba unikalnych szablonów, wersji językowych i ról użytkowników.',
      'Stopień indywidualizacji projektu w porównaniu z szablonem oraz liczba rund poprawek po akceptacji makiet.',
      'Terminy: krótkie terminy często wymagają pracy równoległej i wyższego budżetu.',
      'Wsparcie po wdrożeniu: tylko krytyczne poprawki, regularne aktualizacje lub stały abonament z priorytetem.',
    ],
    factorsClosing:
      'Dwa „sklepy internetowe” mogą mocno różnić się ceną: w jednym jest 200 produktów w dwóch językach bez obsługi magazynu, w drugim synchronizacja z ERP, kody promocyjne i stany magazynowe na żywo.',
    timelineTitle: 'Terminy i fazy',
    timelineParagraphs: [
      'Typowy landing page lub niewielka strona firmowa: ok. 2–6 tygodni od zamkniętego zakresu i treści. Średni sklep internetowy to często 6–12 tygodni w zależności od integracji i testów płatności.',
      'Chatbot z płatnością i CRM: prototyp → programowanie → testy w środowisku testowym → wdrożenie; większe systemy możemy realizować w 2-tygodniowych sprintach.',
    ],
    supportTitle: 'Wsparcie i rozwój po starcie',
    supportParagraphs: [
      'Po wdrożeniu możemy zająć się utrzymaniem: aktualizacje, monitoring, drobne zmiany treści, nowe bloki na stronie lub scenariusze w chatbocie — pakiet lub stawka godzinowa.',
      'Przy częstych promocjach i testach landing page warto zaplanować budżet kwartalny z góry.',
    ],
    techStackTitle: 'Technologie i jakość',
    techStackParagraphs: [
      'Do stron i sklepów używamy m.in. React/Next.js, responsywności, semantyki i optymalizacji wydajności — co jest ważne dla SEO i użytkowników mobilnych.',
      'Chatboty projektujemy ze stabilnymi webhookami, obsługą błędów płatności i panelem admina dla zespołu.',
    ],
    sections: [
      {
        id: 'websites',
        plansNote:
          'Pakiety stron i sklepów: landing page ($150–300), strona firmowa ($500–800), sklep internetowy (od $400). Next.js, responsywność, SEO, panel admina i integracje według zakresu.',
        bullets: [
          'Landing page z formularzem zapytań i podstawową analityką',
          'Strony firmowe z wieloma sekcjami, blogiem, wielojęzycznością',
          'Sklepy internetowe: katalog, koszyk, integracje płatności (LiqPay, WayForPay, MonoPay itd.)',
          'Struktura pod SEO, meta tagi, szybkość (Core Web Vitals)',
          'Integracje z CRM, e-mail, pikselami reklamowymi i komunikatorami',
        ],
        paragraphs: [
          'Typowa responsywna strona z CMS często mieści się w dolnej części widełek; koszt rośnie wraz z liczbą unikalnych szablonów, filtrów w katalogu, kontami użytkowników i niestandardowymi integracjami.',
          'W sklepach ważna jest wielkość asortymentu, synchronizacja stanów i logika promocji — to ustalamy przy wycenie. Po wdrożeniu oferujemy utrzymanie: aktualizacje, monitoring, drobne poprawki treści.',
        ],
      },
      {
        id: 'chatbots',
        plansNote:
          'Pakiety chatbotów: LITE ($100–200) — pierwsza linia i zapytania; PRO ($200–300) — płatności, CRM, mailingi; CUSTOM ($300+) — złożona logika, AI i integracje.',
        bullets: [
          'Scenariusze sprzedaży, obsługi klienta i rezerwacji, wysyłki z segmentacją',
          'Płatność w chatbocie, koszyk, Google Sheets / CRM / wewnętrzne API',
          'Wielojęzyczność, role administratorów, zapis historii rozmów',
          'Opcjonalnie moduł AI oparty na Twojej bazie wiedzy',
        ],
        paragraphs: [
          'Prosty chatbot informacyjny kosztuje mniej niż system z płatnościami, kontami użytkowników i synchronizacją zamówień. Więcej usług zewnętrznych oznacza więcej testów.',
          'Pomagamy zbudować MVP chatbota, aby szybko zweryfikować pomysł, a potem rozwijać funkcje bez przepisywania projektu od zera.',
        ],
      },
      {
        id: 'design',
        plansNote:
          'Pakiety projektowe: LOGO ($150–300) — znak i podstawowa identyfikacja; BRAND ($300–600) — pełny styl; UI/UX ($500+) — makiety w Figmie pod wdrożenie i konwersję.',
        bullets: [
          'Struktura UX, prototypy, zestaw UI w Figmie',
          'Logo, paleta kolorów i typografia pod web i social media',
          'Przekazanie plików programistom do wdrożenia',
        ],
        paragraphs: [
          'Cena zależy od liczby ekranów, stanów interfejsu i zakresu brandingu. Małe projekty potrzebują zwięzłego UI kitu; duże marki — pełnych wytycznych.',
          'Projekt można zamówić osobno lub w pakiecie ze stroną albo botem — wtedy przekazanie do kodu jest szybsze i tańsze na etapie prototypu.',
        ],
      },
      {
        id: 'apps',
        plansNote:
          'Aplikacje: MVP ($2 000–4 000) — pierwsza wersja; PRODUCT ($4 000–8 000) — konto i płatności; CUSTOM (od $8 000) — złożona logika i moduły natywne.',
        bullets: [
          'iOS i Android: React Native / Flutter lub native wg briefu',
          'MVP z kluczowymi ekranami, logowaniem i podstawowymi powiadomieniami push',
          'Płatności w aplikacji, konto klienta, integracje API/CRM',
          'Publikacja w App Store i Google Play, wsparcie po publikacji',
        ],
        paragraphs: [
          'Koszt rośnie z liczbą ekranów, trybem offline, mapami, modułami natywnymi i integracjami. Zaczynamy od MVP, potem rozwijamy produkt bez pełnego przepisywania.',
          'Projekt w Figmie, backend i publikację w sklepach można zamówić w pakiecie — ekrany, API i wymagania moderacji są spójne.',
        ],
      },
      {
        id: 'crm',
        plansNote:
          'CRM: START ($750–1 500) — klienci, role, dashboard; BUSINESS ($1 500–3 000) — lejek, zadania, API; CUSTOM (od $3 000) — złożona logika i migracje.',
        bullets: [
          'Lejek sprzedaży, karty klientów, zadania i czas pracy pod Twój proces',
          'Role, ACL i panel użytkowników',
          'Integracje: bot Telegram, strona, email, płatności, Google Sheets',
          'Panel, raporty i REST API dla aplikacji mobilnych i zewnętrznych serwisów',
        ],
        paragraphs: [
          'Lekki CRM dla małego zespołu kosztuje mniej niż system z wieloma działami, lejkiem transakcji i głębokimi integracjami. Wycenę dajemy po briefie procesów i modułów.',
          'Możesz zacząć od START i dokładać moduły — kod i dane zostają u Ciebie, bez uzależnienia od cudzego SaaS.',
        ],
      },
    ],
    closingSeo:
      'Szukasz wykonawcy strony pod klucz, sklepu internetowego lub odświeżenia produktu? Wyślij opis zadania w formularzu lub zamów bezpłatną konsultację. Zaproponujemy technologie, orientacyjny budżet i terminy przy przejrzystych założeniach. Przy dużych projektach możemy rozłożyć koszty na moduły i etapy.',
    disclaimer:
      'Kwoty na stronie mają charakter orientacyjny i nie stanowią oferty w rozumieniu prawa. Wiążąca cena jest ustalana w ofercie lub umowie po uzgodnieniu zakresu.',
    ctaBanner:
      'Potrzebujesz dokładnej wyceny? Wybierz dogodną opcję — strona usługi, formularz lub krótka konsultacja.',
    btnServicePage: 'Strona usługi',
    btnConsult: 'Konsultacja',
    btnContactForm: 'Do formularza',
    linkAllServices: 'Wszystkie usługi',
    formSectionEyebrow: 'Zgłoszenie',
    faqTitle: 'Najczęstsze pytania o ceny',
    faqItems: [
      {
        question: 'Ile kosztuje strona lub sklep internetowy?',
        answer:
          'Landing page — $150–300, strona firmowa — $500–800, sklep internetowy — od $400. W cenie zwykle: układ strony, podstawowe SEO, panel admina i testy; integracje i dodatkowe języki osobno.',
      },
      {
        question: 'Ile kosztuje chatbot dla biznesu?',
        answer:
          'Pakiet LITE od $100–200: FAQ, zbieranie zapytań i przekazanie do menedżera. PRO z płatnościami, CRM i mailingami — $200–300. CUSTOM (AI, złożona logika, wiele języków) — indywidualnie. Dokładna kwota po bezpłatnym briefie.',
      },
      {
        question: 'Czy w cenie są ukryte opłaty?',
        answer:
          'Nie. W ofercie wymienione są wszystkie etapy prac. Hosting, domenę, płatne API i wsparcie po starcie uzgadniamy osobno.',
      },
      {
        question: 'Dlaczego ceny są w dolarach i złotówkach?',
        answer:
          'Widełki w USD ułatwiają porównanie. Dla klientów z Polski podajemy też orientacyjne kwoty w PLN (ok. 4 zł za $1). Na fakturze obowiązuje kurs z dnia — szczegóły w ofercie.',
      },
      {
        question: 'Jak szybko otrzymam dokładną wycenę?',
        answer:
          'Wypełnij formularz poniżej lub umów bezpłatną konsultację — zwykle odpowiadamy w ciągu dnia roboczego z budżetem, terminami i rekomendowanym pakietem.',
      },
    ],
    resourceLinksTitle: 'Powiązane materiały',
    resourceLinks: [
      { label: 'Strona dla firmy — cena', href: '/pl/solutions/website-development-price' },
      { label: 'Landing page — cena', href: '/pl/solutions/landing-page-price' },
      { label: 'Sklep internetowy — cena', href: '/pl/solutions/online-store-price' },
      { label: 'Strony internetowe', href: '/pl/services/websites' },
      { label: 'Tworzenie chatbotów', href: '/pl/services/chatbots' },
      { label: 'Projektowanie UI/UX', href: '/pl/services/design' },
      { label: 'Chatbot dla firm', href: '/pl/solutions/chatbots-buy' },
      { label: 'Cena tworzenia chatbota', href: '/pl/solutions/chatbot-development-price' },
      { label: 'Koszt bota Telegram na zamówienie', href: '/pl/solutions/telegram-bot-order-price' },
      { label: 'Aplikacje mobilne', href: '/pl/services/apps' },
      { label: 'Systemy CRM', href: '/pl/services/crm' },
    ],
  },
  ru: {
    metaTitle: 'Цены на чат-боты и Telegram-ботов | от $100',
    metaDescription:
      'Чат-бот для бизнеса от $100, Telegram-бот с оплатой от $200, лендинг от $150, интернет-магазин от $400. Прозрачные тарифы LITE/PRO/CUSTOM. Бесплатная консультация и оценка проекта.',
    metaKeywords:
      'стоимость чат бота, цена разработка сайта, стоимость телеграм бота, лендинг цена, чат-бот стоимость, интернет магазин разработка цена, UI UX дизайн стоимость',
    h1: 'Цены на разработку чат-ботов и сайтов',
    subtitle:
      'Понятные диапазоны бюджета для сайтов, ботов и дизайна — ориентируйтесь по вилкам; точная сумма после брифа и согласованного ТЗ.',
    intro:
      'На этой странице собраны ориентировочные диапазоны стоимости разработки сайтов, чат-ботов в мессенджерах и дизайна интерфейсов. Итоговая цена зависит от интеграций, языков, уровня кастомизации, сроков и сопровождения после запуска — поэтому перед стартом мы согласуем техническое задание и коммерческое предложение без скрытых пунктов.',
    introSecondary:
      'TeleBots специализируется на веб-разработке (в том числе Next.js), Telegram-ботах с оплатой и CRM, а также на UI/UX и брендинге. Работаем с бизнесом по Украине и с международными заказчиками; коммуникация на украинском, английском, польском и русском. Типичные проекты — от лендингов и каталогов до сложного e-commerce и многошаговых ботов с админ-панелями. Ниже — структурированные вилки и факторы, влияющие на стоимость, в том числе под запросы «сколько стоит разработка сайта», «цена телеграм-бота с оплатой», «стоимость дизайна сайта под ключ».',
    paymentAndEstimate:
      'Оплата обычно делится на этапы: перед началом работ и после приёмки или спринтами для крупных систем. Возможен перевод на ФОП, счёт для юрлиц, а также международные платежи по договорённости. После короткого брифа даём понятную оценку сроков и бюджета; при необходимости предлагаем поэтапный запуск (MVP). В коммерческих предложениях суммы могут быть в USD или эквиваленте в гривне по курсу на дату счёта.',
    plansBlockTitle: 'Откуда эти цены и что они включают',
    plansBlockIntro:
      'Ниже — официальные ориентиры TeleBots в долларах США ($). Это не фиксированный прайс, а типовые пакеты, которые мы регулярно делаем для бизнеса в Украине и на международных рынках. Точную сумму фиксируем после бесплатного брифа и согласованного ТЗ — без скрытых пунктов.',
    plansBlockItems: [
      'Цифры указаны «от» и «до» за пакет — в таблице видно, что входит в LITE, PRO, CUSTOM или LANDING, BUSINESS, E-COMMERCE и т.д.',
      'В стоимость разработки обычно входят: дизайн/вёрстка или сценарий бота, программирование, базовое тестирование и передача проекта. Хостинг, домен и платные API — отдельно или по договорённости.',
      'Дополнительные интеграции (CRM, MonoPay/LiqPay/WayForPay, склад, AI, мультиязычность) и сжатые сроки могут изменить итоговую цену в пределах или выше диапазона.',
      'Для Украины возможен расчёт в гривне по курсу на дату счёта. Детали — в коммерческом предложении после консультации.',
    ],
    factorsTitle: 'Что сильнее всего влияет на стоимость',
    factorsItems: [
      'Объём интеграций: CRM, платежи, склад, рекламные пиксели, внутренние API и число внешних сервисов.',
      'Количество уникальных шаблонов страниц, языковых версий и ролей пользователей.',
      'Уровень кастомизации дизайна и число итераций правок после согласования макетов.',
      'Сроки: сжатые дедлайны часто требуют параллельной работы и увеличения бюджета.',
      'Сопровождение после запуска: только критические исправления, регулярные обновления или полный ретейнер с приоритетом в очереди.',
    ],
    factorsClosing:
      'Два проекта с одинаковым названием («интернет-магазин») могут сильно отличаться по цене: в одном 200 товаров на двух языках без складского учёта, в другом — синхронизация с ERP, промокоды и остатки в реальном времени.',
    timelineTitle: 'Сроки и этапы работы',
    timelineParagraphs: [
      'Типичный лендинг или небольшой корпоративный сайт: порядка 2–6 недель после утверждённого ТЗ и контента. Средний интернет-магазин часто 6–12 недель в зависимости от интеграций, языков и тестирования оплат.',
      'Telegram-бот с оплатой и CRM обычно проходит этапы: прототип сценариев → разработка → тесты на staging → запуск; для сложных систем возможны спринты по 2 недели с демо и приёмкой.',
    ],
    supportTitle: 'Поддержка и развитие после запуска',
    supportParagraphs: [
      'После релиза можем оставаться на связи: обновления зависимостей, мониторинг доступности, мелкие правки текстов и изображений, новые блоки на сайте или сценарии в боте — отдельным пакетом или погодово.',
      'Если планируются частые обновления каталога, акции и A/B-тесты лендингов, разумно заложить бюджет на сопровождение кварталом вперёд — так быстрее согласуются приоритеты задач.',
    ],
    techStackTitle: 'Технологии и качество',
    techStackParagraphs: [
      'Для веба используем современный стек (в том числе React/Next.js), адаптивную вёрстку, семантическую разметку и оптимизацию скорости — это важно и для SEO, и для мобильных пользователей.',
      'Боты строим с учётом стабильности webhook-ов, обработки ошибок платёжных провайдеров и удобной админ-панели для вашей команды.',
    ],
    sections: [
      {
        id: 'websites',
        plansNote:
          'Тарифы на сайты и интернет-магазины: лендинг ($150–300), корпоративный сайт ($500–800), e-commerce (от $400). Next.js, адаптив, SEO, админка и интеграции по объёму ТЗ.',
        bullets: [
          'Лендинги и промо-страницы с формами заявок и базовой аналитикой',
          'Корпоративные сайты с несколькими разделами, блогом, мультиязычностью',
          'Интернет-магазины: каталог, корзина, интеграции оплаты (LiqPay, WayForPay, MonoPay и др.)',
          'SEO-структура URL, мета-теги, скорость загрузки (Core Web Vitals)',
          'Интеграции с CRM, email-рассылками, рекламными пикселями и мессенджерами',
        ],
        paragraphs: [
          'Типичный лендинг или сайт-визитка с адаптивной вёрсткой и админкой часто укладывается в нижнюю часть диапазона; стоимость растёт вместе с числом уникальных шаблонов страниц, фильтрами в каталоге, личными кабинетами и нестандартными интеграциями.',
          'Для интернет-магазинов важны объём номенклатуры, синхронизация с учётными системами, складские остатки и промо-сценарии — всё это обсуждается на этапе оценки. После запуска предлагаем техническое сопровождение: обновления, мониторинг, мелкие правки контента.',
        ],
      },
      {
        id: 'chatbots',
        plansNote:
          'Тарифы на чат-ботов (Telegram, WhatsApp, Viber): LITE ($100–200) — первая линия и заявки; PRO ($200–300) — оплата, CRM, рассылки; CUSTOM ($300+) — сложная логика, AI и интеграции.',
        bullets: [
          'Сценарии продаж, поддержки, записи на услуги и рассылки с сегментацией',
          'Оплата в боте, корзина, связка с Google Sheets / CRM / внутренними API',
          'Мультиязычность, роли администраторов, логирование обращений',
          'Интеграция ИИ (по необходимости) для ответов в рамках вашей базы знаний',
        ],
        paragraphs: [
          'Простой информационный бот с несколькими ветками диалога стоит меньше, чем система с оплатой, личными кабинетами и синхронизацией заказов. Чем больше внешних сервисов подключается, тем больше времени уходит на стабильность и тестирование.',
          'Мы помогаем сформировать минимально жизнеспособный продукт (MVP) бота, чтобы быстро проверить гипотезу, а затем наращивать функционал без «переписывания с нуля».',
        ],
      },
      {
        id: 'design',
        plansNote:
          'Тарифы на дизайн: LOGO ($150–300) — знак и базовая айдентика; BRAND ($300–600) — полный фирменный стиль; UI/UX ($500+) — макеты в Figma под вёрстку и конверсию.',
        bullets: [
          'UX-структура, прототипы, UI-кит в Figma',
          'Логотип, гайдлайны цветов и типографики для веба и соцсетей',
          'Адаптация макетов под разработку, передача активов разработчикам',
        ],
        paragraphs: [
          'Стоимость зависит от количества экранов, состояний интерфейса и необходимости расширенного брендбука. Для небольших проектов достаточно чёткого UI-кита; для экосистемы бренда — полный пакет носителей.',
          'Дизайн можно заказать отдельно или в пакете с разработкой сайта или бота — так согласование между дизайном и кодом быстрее, а правки дешевле на этапе прототипа.',
        ],
      },
      {
        id: 'apps',
        plansNote:
          'Тарифы на приложения: MVP ($2 000–4 000) — первый релиз; PRODUCT ($4 000–8 000) — кабинет и оплата; CUSTOM (от $8 000) — сложная логика и нативные модули.',
        bullets: [
          'iOS и Android: React Native / Flutter или натив по ТЗ',
          'MVP с ключевыми экранами, авторизацией и базовыми пушами',
          'Оплата в приложении, личный кабинет, интеграции API/CRM',
          'Публикация в App Store и Google Play, сопровождение после релиза',
        ],
        paragraphs: [
          'Стоимость растёт с числом экранов, офлайном, картами, нативными модулями и внешними интеграциями. Для проверки гипотезы стартуем с MVP и наращиваем продукт без полного переписывания.',
          'Дизайн в Figma, бэкенд и сторы можно заказать пакетом — так быстрее согласовываются экраны, API и требования модерации.',
        ],
      },
      {
        id: 'crm',
        plansNote:
          'Тарифы на CRM: START ($750–1 500) — клиенты, роли, дашборд; BUSINESS ($1 500–3 000) — воронка, задачи, API; CUSTOM (от $3 000) — сложная логика и миграции.',
        bullets: [
          'Воронка, карточки клиентов, задачи и учёт времени под ваш процесс',
          'Роли, ACL и админка пользователей',
          'Интеграции: Telegram-бот, сайт, email, платежи, Google Sheets',
          'Дашборд, отчёты и REST API для мобильных и внешних сервисов',
        ],
        paragraphs: [
          'Лёгкая CRM для команды дешевле системы с несколькими отделами, воронкой сделок и глубокими интеграциями. Оценку даём после брифа процессов и модулей.',
          'Можно стартовать с START и наращивать модули — код и данные остаются у вас, без привязки к чужому SaaS.',
        ],
      },
    ],
    closingSeo:
      'Если вы ищете подрядчика на разработку сайта под ключ, телеграм-бота с оплатой или редизайн продукта — пришлите описание задачи через форму ниже или закажите бесплатную консультацию. Мы подскажем стек, ориентировочный бюджет и сроки на прозрачных условиях. Для крупных проектов можем привести разбивку по модулям и этапам.',
    disclaimer:
      'Все суммы на странице являются ориентирами, а не публичной офертой. Актуальная стоимость фиксируется в коммерческом предложении или договоре после согласования ТЗ.',
    ctaBanner:
      'Нужна точная оценка под ваш проект? Выберите удобный способ — страница услуги, форма или короткая консультация.',
    btnServicePage: 'Страница услуги',
    btnConsult: 'Консультация',
    btnContactForm: 'К форме заявки',
    linkAllServices: 'Все услуги',
    formSectionEyebrow: 'Заявка',
    faqTitle: 'Частые вопросы о ценах',
    faqItems: [
      {
        question: 'Сколько стоит чат-бот или Telegram-бот для бизнеса?',
        answer:
          'Пакет LITE — от $100–200: FAQ, сбор заявок, передача менеджеру. PRO с оплатой, CRM и рассылками — $200–300. CUSTOM (AI, сложная логика, мультиязычность) — индивидуально. Точная сумма после бесплатного брифа.',
      },
      {
        question: 'Сколько стоит разработка сайта или интернет-магазина?',
        answer:
          'Лендинг — $150–300, корпоративный сайт — $500–800, интернет-магазин — от $400. Обычно включены вёрстка, базовое SEO, админ-панель и тестирование; интеграции и языки обсуждаются отдельно.',
      },
      {
        question: 'Есть ли скрытые платежи в цене разработки?',
        answer:
          'Нет. В коммерческом предложении перечислены все этапы работ. Хостинг, домен, платные API и поддержка после запуска согласуются отдельно.',
      },
      {
        question: 'Почему цены указаны в долларах?',
        answer:
          'Ориентиры в USD удобны для международных клиентов. Для заказчиков из Украины возможен расчёт в гривне по курсу на дату счёта — детали в КП.',
      },
      {
        question: 'Как быстро получить точную оценку проекта?',
        answer:
          'Форма ниже или бесплатная консультация — обычно отвечаем в течение рабочего дня с бюджетом, сроками и рекомендуемым пакетом LITE/PRO/CUSTOM.',
      },
    ],
    resourceLinksTitle: 'Полезные материалы',
    resourceLinks: [
      { label: 'Разработка сайта цена', href: '/ru/solutions/website-development-price' },
      { label: 'Сколько стоит лендинг', href: '/ru/solutions/landing-page-price' },
      { label: 'Цена интернет-магазина', href: '/ru/solutions/online-store-price' },
      { label: 'Чат-боты купить', href: '/ru/solutions/chatbots-buy' },
      { label: 'Разработка чат-ботов цена', href: '/ru/solutions/chatbot-development-price' },
      { label: 'Telegram-бот на заказ', href: '/ru/solutions/telegram-bot-order-price' },
      { label: 'Разработка сайтов', href: '/ru/services/websites' },
      { label: 'Мобильные приложения', href: '/ru/services/apps' },
      { label: 'CRM-системы', href: '/ru/services/crm' },
    ],
  },
};
