import type { Language } from '@/components/translations';
import type { CaseStudyCopy, CaseStudyDefinition } from '@/lib/caseStudies';

const RELATED: Record<Language, Pick<CaseStudyCopy, 'relatedTitle' | 'relatedCta'>> = {
  uk: { relatedTitle: 'Інші кейси', relatedCta: 'Усі кейси' },
  en: { relatedTitle: 'Other cases', relatedCta: 'All cases' },
  pl: { relatedTitle: 'Inne case’y', relatedCta: 'Wszystkie case’y' },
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

const lumenCrm: CaseStudyDefinition = {
  id: 'lumen-crm',
  mainImage: '/portfolio/portfolio-lumen-crm.jpg',
  portfolioCategory: 'websites',
  copy: withRelated({
    uk: {
      breadcrumbLabel: 'Lumen CRM',
      seoTitle: 'Кейс Lumen CRM: адмін-кабінет продуктів і запитів',
      heroTitle: 'Lumen CRM — кабінет студії: продукти, запити, ліди',
      heroLead:
        'Кастомна CRM для студії: каталог продуктів, вхідні запити, нові ліди, медіатека та ролі команди. Світлий адмін-дашборд із графіком звернень і швидкими діями «додати продукт / нові запити».',
      visitSite: 'Деталі проєкту',
      stats: [
        { value: '↑', label: 'продукти + категорії' },
        { value: '1', label: 'черга запитів і лідів' },
        { value: '↑', label: 'медіатека в кабінеті' },
        { value: '1', label: 'ролі доступу' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання Lumen CRM',
        lead:
          'Студії потрібен був свій адмін-кабінет замість таблиць: продукти, звернення з форм і медіа — в одному місці з правами для команди.',
        items: [
          'Каталог продуктів і категорій з публікацією',
          'Запити з сайту в єдиній черзі з пріоритетом',
          'Швидкий огляд метрик на дашборді',
          'Ролі: хто керує каталогом, хто лише обробляє ліди',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Що зібрали',
        lead:
          'Адмін-панель з сайдбаром, картками метрик, графіком запитів у часі та списком останніх звернень — під щоденну роботу менеджера.',
        items: [
          'Dashboard з продуктами, категоріями, запитами',
          'Список recent inquiries і статуси follow-up',
          'Медіа та налаштування в одному меню',
          'Кнопки швидких дій у шапці кабінету',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Команда веде каталог і заявки в одному світлому кабінеті: менше таблиць, зрозумілі метрики й швидша відповідь на нові ліди.',
      },
    },
    en: {
      breadcrumbLabel: 'Lumen CRM',
      seoTitle: 'Lumen CRM case: product & inquiry admin cabinet',
      heroTitle: 'Lumen CRM — studio cabinet: products, inquiries, leads',
      heroLead:
        'A custom CRM for a studio: product catalog, inbound inquiries, new leads, media library and team roles. A light admin dashboard with inquiry charts and quick actions.',
      visitSite: 'Project details',
      stats: [
        { value: '↑', label: 'products + categories' },
        { value: '1', label: 'inquiry & lead queue' },
        { value: '↑', label: 'media in the cabinet' },
        { value: '1', label: 'access roles' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'The brief',
        lead:
          'The studio needed its own admin CRM instead of spreadsheets: products, form inquiries and media in one place with team permissions.',
        items: [
          'Product catalog with publish states',
          'Website inquiries in one prioritized queue',
          'Dashboard metrics at a glance',
          'Roles for catalog vs lead handling',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'What we built',
        lead:
          'An admin panel with sidebar, metric cards, inquiries-over-time chart and a recent inquiries list for daily manager work.',
        items: [
          'Dashboard for products, categories, inquiries',
          'Recent inquiries with follow-up status',
          'Media and settings in one menu',
          'Quick actions in the cabinet header',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Outcome',
        text:
          'The team runs catalog and leads in one light cabinet: fewer spreadsheets, clear metrics and faster replies to new inquiries.',
      },
    },
    pl: {
      breadcrumbLabel: 'Lumen CRM',
      seoTitle: 'Case Lumen CRM: panel produktów i zapytań',
      heroTitle: 'Lumen CRM — panel studia: produkty, zapytania, leady',
      heroLead:
        'Dedykowany CRM dla studia: katalog produktów, zapytania, leady, media i role zespołu. Jasny dashboard z wykresem zapytań i szybkimi akcjami.',
      visitSite: 'Szczegóły projektu',
      stats: [
        { value: '↑', label: 'produkty + kategorie' },
        { value: '1', label: 'kolejka zapytań' },
        { value: '↑', label: 'media w panelu' },
        { value: '1', label: 'role dostępu' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Brief',
        lead:
          'Studio potrzebowało własnego panelu zamiast arkuszy: produkty, formularze i media w jednym miejscu.',
        items: [
          'Katalog produktów z publikacją',
          'Zapytania z priorytetem',
          'Metryki na dashboardzie',
          'Role katalog vs leady',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Co zbudowaliśmy',
        lead:
          'Panel admina z sidebarrem, kartami metryk, wykresem zapytań i listą recent inquiries.',
        items: [
          'Dashboard produktów i zapytań',
          'Lista recent inquiries',
          'Media i ustawienia w menu',
          'Szybkie akcje w nagłówku',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Efekt',
        text:
          'Zespół prowadzi katalog i leady w jednym jasnym panelu — mniej arkuszy i szybsza odpowiedź na nowe zapytania.',
      },
    },
    ru: {
      breadcrumbLabel: 'Lumen CRM',
      seoTitle: 'Кейс Lumen CRM: админ-кабинет продуктов и запросов',
      heroTitle: 'Lumen CRM — кабинет студии: продукты, запросы, лиды',
      heroLead:
        'Кастомная CRM для студии: каталог продуктов, входящие запросы, лиды, медиатека и роли команды. Светлый админ-дашборд с графиком обращений и быстрыми действиями.',
      visitSite: 'Детали проекта',
      stats: [
        { value: '↑', label: 'продукты + категории' },
        { value: '1', label: 'очередь запросов' },
        { value: '↑', label: 'медиатека' },
        { value: '1', label: 'роли доступа' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача',
        lead:
          'Студии нужен был свой админ-кабинет вместо таблиц: продукты, заявки с форм и медиа — в одном месте.',
        items: [
          'Каталог продуктов с публикацией',
          'Запросы в единой очереди',
          'Метрики на дашборде',
          'Роли каталог vs лиды',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Что сделали',
        lead:
          'Админ-панель с сайдбаром, карточками метрик, графиком запросов и списком последних обращений.',
        items: [
          'Dashboard продуктов и запросов',
          'Recent inquiries со статусами',
          'Медиа и настройки в меню',
          'Быстрые действия в шапке',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Команда ведёт каталог и заявки в одном светлом кабинете: меньше таблиц и быстрее ответ на новые лиды.',
      },
    },
  }),
};

const adfocusCrm: CaseStudyDefinition = {
  id: 'adfocus-crm',
  mainImage: '/portfolio/portfolio-adfocus-crm.jpg',
  portfolioCategory: 'websites',
  copy: withRelated({
    uk: {
      breadcrumbLabel: 'AdFocus CRM',
      seoTitle: 'Кейс AdFocus CRM: фарм + CRM на FastAPI',
      heroTitle: 'AdFocus CRM — фарм-кабінет і CRM з ролями',
      heroLead:
        'Система на FastAPI + HTMX: окремі зони для фарму й CRM, ролі (суперадмін, адмін, менеджер, фармер), JSON API та масштабування з SQLite до PostgreSQL.',
      visitSite: 'Деталі проєкту',
      stats: [
        { value: '4', label: 'ролі доступу' },
        { value: '2', label: 'модулі: фарм + CRM' },
        { value: '↑', label: 'FastAPI + HTMX UI' },
        { value: '1', label: 'API + web в одному стеку' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання AdFocus',
        lead:
          'Потрібен був внутрішній кабінет, де фарм-операції й робота менеджерів CRM не змішуються, але живуть на спільній базі з чіткими правами.',
        items: [
          'Розділити фарм і CRM без двох окремих продуктів',
          'Ролі й адмінка користувачів',
          'Швидкий server-rendered UI без важкого SPA',
          'Готовність до Postgres у проді',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Архітектура',
        lead:
          'Шари web / api / services / repositories / models, Jinja2+HTMX інтерфейс, Alembic-міграції та seed для швидкого старту.',
        items: [
          'Модулі farm, crm, admin',
          'REST API v1 паралельно з HTML',
          'Ролі: superadmin, admin, manager, farmer',
          'Docker і DATABASE_URL для Postgres',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Єдина система з чіткими ролями: менеджери працюють у CRM, фармери — у своєму модулі, адміни керують доступом без плутанини.',
      },
    },
    en: {
      breadcrumbLabel: 'AdFocus CRM',
      seoTitle: 'AdFocus CRM case: farm + CRM on FastAPI',
      heroTitle: 'AdFocus CRM — farm desk and CRM with roles',
      heroLead:
        'FastAPI + HTMX system: separate farm and CRM zones, roles, JSON API, and a path from SQLite to PostgreSQL.',
      visitSite: 'Project details',
      stats: [
        { value: '4', label: 'access roles' },
        { value: '2', label: 'modules: farm + CRM' },
        { value: '↑', label: 'FastAPI + HTMX UI' },
        { value: '1', label: 'API + web stack' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'The brief',
        lead:
          'An internal cabinet where farm ops and CRM managers share one database but not one messy UI — with clear permissions.',
        items: [
          'Split farm and CRM without two products',
          'User admin and roles',
          'Fast server-rendered UI',
          'Postgres-ready for production',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Architecture',
        lead:
          'Layered web / api / services / repositories / models, Jinja2+HTMX UI, Alembic migrations, and seed data.',
        items: [
          'farm, crm, admin modules',
          'REST API v1 alongside HTML',
          'Roles: superadmin → farmer',
          'Docker + DATABASE_URL',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Outcome',
        text:
          'One system with clear roles: managers in CRM, farmers in their module, admins controlling access.',
      },
    },
    pl: {
      breadcrumbLabel: 'AdFocus CRM',
      seoTitle: 'Case AdFocus CRM: farm + CRM na FastAPI',
      heroTitle: 'AdFocus CRM — panel farm i CRM z rolami',
      heroLead:
        'System FastAPI + HTMX: osobne strefy farm i CRM, role, JSON API oraz ścieżka SQLite → PostgreSQL.',
      visitSite: 'Szczegóły projektu',
      stats: [
        { value: '4', label: 'role dostępu' },
        { value: '2', label: 'moduły: farm + CRM' },
        { value: '↑', label: 'FastAPI + HTMX' },
        { value: '1', label: 'API + web' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Brief',
        lead: 'Wewnętrzny panel, w którym farm i CRM dzielą bazę, ale nie mieszają UI — z jasnymi uprawnieniami.',
        items: [
          'Rozdzielić farm i CRM',
          'Role i admin użytkowników',
          'Szybki UI bez ciężkiego SPA',
          'Gotowość na Postgres',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Architektura',
        lead: 'Warstwy web/api/services, Jinja2+HTMX, migracje Alembic i seed.',
        items: [
          'Moduły farm, crm, admin',
          'REST API v1 + HTML',
          'Role od superadmin do farmer',
          'Docker i DATABASE_URL',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Efekt',
        text: 'Jeden system z rolami: managerowie w CRM, farmerzy w swoim module, admini kontrolują dostęp.',
      },
    },
    ru: {
      breadcrumbLabel: 'AdFocus CRM',
      seoTitle: 'Кейс AdFocus CRM: фарм + CRM на FastAPI',
      heroTitle: 'AdFocus CRM — фарм-кабинет и CRM с ролями',
      heroLead:
        'Система на FastAPI + HTMX: зоны фарма и CRM, роли, JSON API и путь от SQLite к PostgreSQL.',
      visitSite: 'Детали проекта',
      stats: [
        { value: '4', label: 'роли доступа' },
        { value: '2', label: 'модули: фарм + CRM' },
        { value: '↑', label: 'FastAPI + HTMX' },
        { value: '1', label: 'API + web' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача',
        lead: 'Внутренний кабинет, где фарм и CRM на общей базе, но с разными зонами и правами.',
        items: [
          'Разделить фарм и CRM',
          'Роли и админка пользователей',
          'Быстрый server-rendered UI',
          'Готовность к Postgres',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Архитектура',
        lead: 'Слои web/api/services, Jinja2+HTMX, Alembic и seed.',
        items: [
          'Модули farm, crm, admin',
          'REST API v1 + HTML',
          'Роли superadmin → farmer',
          'Docker и DATABASE_URL',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text: 'Единая система с ролями: менеджеры в CRM, фармеры в своём модуле, админы управляют доступом.',
      },
    },
  }),
};

const elfDuckCrm: CaseStudyDefinition = {
  id: 'elf-duck-crm',
  mainImage: '/portfolio/portfolio-elf-duck-crm.jpg',
  portfolioCategory: 'websites',
  copy: withRelated({
    uk: {
      breadcrumbLabel: 'Elf Duck CRM',
      seoTitle: 'Кейс Elf Duck CRM: клієнти, замовлення, ліди',
      heroTitle: 'Elf Duck CRM — клієнти, замовлення, ліди й маркетинг',
      heroLead:
        'Повноцінна CRM для управління клієнтами, замовленнями, лідами, джерелами трафіку, рефералами та пуш-розсилками. Дашборд зі статистикою й REST API з Swagger.',
      visitSite: 'Деталі проєкту',
      stats: [
        { value: '↑', label: 'клієнти + замовлення + ліди' },
        { value: '1', label: 'дашборд зі статистикою' },
        { value: '↑', label: 'реферали та трафік' },
        { value: '1', label: 'REST API + Swagger' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання Elf Duck',
        lead:
          'Бізнесу потрібна була легка CRM «під ключ»: бачити клієнтів і замовлення, вести ліди, розуміти звідки трафік і запускати розсилки — без громіздкого SaaS.',
        items: [
          'Єдиний дашборд по ключових метриках',
          'Картки клієнтів із історією замовлень',
          'Ліди, трафік і реферальна програма',
          'API для інтеграцій і мобільна адаптація',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Що всередині',
        lead:
          'Flask-додаток із модулями auth, dashboard, clients, orders, leads, traffic, referrals, notifications і повним REST API.',
        items: [
          'Авторизація та захищений кабінет',
          'CRUD клієнтів і замовлень',
          'Ліди, джерела трафіку, реферали',
          'Пуш-розсилки та Swagger-документація',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Команда веде клієнтів і ліди в одному світлому кабінеті: від заявки до замовлення й повторних продажів через рефералів і розсилки.',
      },
    },
    en: {
      breadcrumbLabel: 'Elf Duck CRM',
      seoTitle: 'Elf Duck CRM case: clients, orders, leads',
      heroTitle: 'Elf Duck CRM — clients, orders, leads & marketing',
      heroLead:
        'A full CRM for clients, orders, leads, traffic sources, referrals, and push campaigns — with a stats dashboard and REST API + Swagger.',
      visitSite: 'Project details',
      stats: [
        { value: '↑', label: 'clients + orders + leads' },
        { value: '1', label: 'stats dashboard' },
        { value: '↑', label: 'referrals & traffic' },
        { value: '1', label: 'REST API + Swagger' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'The brief',
        lead:
          'The business needed a lightweight turnkey CRM: see clients and orders, manage leads, understand traffic, and run campaigns — without a heavy SaaS.',
        items: [
          'One dashboard for key metrics',
          'Client cards with order history',
          'Leads, traffic, and referral program',
          'API for integrations and mobile layout',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Inside the product',
        lead:
          'Flask app with auth, dashboard, clients, orders, leads, traffic, referrals, notifications, and a full REST API.',
        items: [
          'Auth and protected cabinet',
          'Client & order CRUD',
          'Leads, traffic, referrals',
          'Push campaigns + Swagger',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Outcome',
        text:
          'The team runs clients and leads in one light cabinet — from inquiry to order and repeat sales via referrals and campaigns.',
      },
    },
    pl: {
      breadcrumbLabel: 'Elf Duck CRM',
      seoTitle: 'Case Elf Duck CRM: klienci, zamówienia, leady',
      heroTitle: 'Elf Duck CRM — klienci, zamówienia, leady i marketing',
      heroLead:
        'Pełny CRM: klienci, zamówienia, leady, źródła ruchu, referral i push — z dashboardem i REST API + Swagger.',
      visitSite: 'Szczegóły projektu',
      stats: [
        { value: '↑', label: 'klienci + zamówienia + leady' },
        { value: '1', label: 'dashboard' },
        { value: '↑', label: 'referral i ruch' },
        { value: '1', label: 'REST API + Swagger' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Brief',
        lead: 'Lekki CRM pod klucz zamiast ciężkiego SaaS — klienci, leady, ruch i kampanie w jednym miejscu.',
        items: [
          'Dashboard kluczowych metryk',
          'Karty klientów z historią',
          'Leady, ruch, program partnerski',
          'API i layout mobilny',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'W środku',
        lead: 'Aplikacja Flask z modułami auth, dashboard, clients, orders, leads, traffic, referrals, notifications.',
        items: [
          'Logowanie i chroniony panel',
          'CRUD klientów i zamówień',
          'Leady, ruch, referral',
          'Push + Swagger',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Efekt',
        text: 'Zespół prowadzi klientów i leady w jednym jasnym panelu — od zgłoszenia do zamówienia i powtórnej sprzedaży.',
      },
    },
    ru: {
      breadcrumbLabel: 'Elf Duck CRM',
      seoTitle: 'Кейс Elf Duck CRM: клиенты, заказы, лиды',
      heroTitle: 'Elf Duck CRM — клиенты, заказы, лиды и маркетинг',
      heroLead:
        'Полноценная CRM: клиенты, заказы, лиды, трафик, рефералы и пуш-рассылки — с дашбордом и REST API + Swagger.',
      visitSite: 'Детали проекта',
      stats: [
        { value: '↑', label: 'клиенты + заказы + лиды' },
        { value: '1', label: 'дашборд' },
        { value: '↑', label: 'рефералы и трафик' },
        { value: '1', label: 'REST API + Swagger' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача',
        lead: 'Лёгкая CRM под ключ вместо тяжёлого SaaS: клиенты, лиды, трафик и рассылки в одном кабинете.',
        items: [
          'Дашборд ключевых метрик',
          'Карточки клиентов с историей',
          'Лиды, трафик, рефералы',
          'API и мобильная вёрстка',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Что внутри',
        lead: 'Flask-приложение с модулями auth, dashboard, clients, orders, leads, traffic, referrals, notifications.',
        items: [
          'Авторизация и кабинет',
          'CRUD клиентов и заказов',
          'Лиды, трафик, рефералы',
          'Пуши + Swagger',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text: 'Команда ведёт клиентов и лиды в одном светлом кабинете — от заявки до заказа и повторных продаж.',
      },
    },
  }),
};

export const CRM_CASE_STUDIES: Record<string, CaseStudyDefinition> = {
  [lumenCrm.id]: lumenCrm,
  [adfocusCrm.id]: adfocusCrm,
  [elfDuckCrm.id]: elfDuckCrm,
};
