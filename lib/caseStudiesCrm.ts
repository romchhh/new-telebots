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

const lumenCrm: CaseStudyDefinition = {
  id: 'lumen-crm',
  mainImage: '/portfolio/portfolio-lumen-crm.jpg',
  portfolioCategory: 'websites',
  copy: withRelated({
    uk: {
      breadcrumbLabel: 'Lumen CRM',
      seoTitle: 'Кейс Lumen CRM: кастомна CRM під студію',
      heroTitle: 'Lumen CRM — CRM для студії: каталог і заявки з сайту',
      heroLead:
        'Адмін-система, зроблена під процес однієї студії: каталог продуктів, черга заявок із сайту з нагадуваннями, медіатека та окремі права для тих, хто веде каталог і хто відповідає клієнтам.',
      visitSite: 'Деталі проєкту',
      stats: [
        { value: '1', label: 'компанія — власне технічне завдання' },
        { value: '↑', label: 'каталог + запити в одному кабінеті' },
        { value: '↑', label: 'розділені ролі доступу' },
        { value: '↑', label: 'менше таблиць і ручної рутини' },
      ],
      challenge: {
        eyebrow: '/ CUSTOM BRIEF',
        title: 'Кастомні вимоги студії',
        lead:
          'Готові CRM не закривали їхній сценарій: потрібен був кабінет «під ключ» саме для цієї компанії — з їхніми сутностями й правами.',
        items: [
          'Каталог продуктів і категорій з публікацією — не універсальні «угоди»',
          'Запити з контактних форм у пріоритетній черзі з follow-up',
          'Медіатека поруч із продуктами, без окремого сервісу',
          'Різні ролі: хто править каталог, хто лише відповідає на ліди',
          'Світлий дашборд метрик для власника без зайвих модулів SaaS',
        ],
      },
      solution: {
        eyebrow: '/ BUILD',
        title: 'Що зробили під ці вимоги',
        lead:
          'Зібрали адмін-CRM з нуля під структуру студії: сайдбар, картки метрик, графік запитів і список recent inquiries.',
        items: [
          'Модулі Products / Categories / Inquiries / Media / Settings',
          'Швидкі дії в шапці: додати продукт, нові запити',
          'Статуси follow-up і мітки New у черзі',
          'Окремі права доступу до каталогу та заявок',
        ],
      },
      outcome: {
        eyebrow: '/ ADVANTAGE',
        title: 'Переваги для компанії',
        text:
          'Процес студії живе в системі 1:1: швидша відповідь на ліди, каталог і медіа в одному місці, без абонплати за непотрібні модулі й без підгонки під чужий SaaS. Код і дані — у власності клієнта.',
      },
    },
    en: {
      breadcrumbLabel: 'Lumen CRM',
      seoTitle: 'Lumen CRM case: custom CRM for one studio',
      heroTitle: 'Lumen CRM — CRM for a studio: catalogue and website enquiries',
      heroLead:
        'An admin system built around one studio’s process: a product catalogue, a queue of website enquiries with follow-ups, a media library, and separate rights for catalogue editors and lead managers.',
      visitSite: 'Project details',
      stats: [
        { value: '1', label: 'company — one custom brief' },
        { value: '↑', label: 'catalog + inquiries together' },
        { value: '↑', label: 'split access roles' },
        { value: '↑', label: 'fewer spreadsheets' },
      ],
      challenge: {
        eyebrow: '/ CUSTOM BRIEF',
        title: 'Custom requirements',
        lead:
          'Off-the-shelf CRMs did not fit: they needed a cabinet built around their entities and permissions.',
        items: [
          'Product & category catalog with publish states — not generic “deals”',
          'Contact-form inquiries in a prioritized follow-up queue',
          'Media library next to products',
          'Roles: catalog editors vs lead handlers only',
          'Owner dashboard without unused SaaS modules',
        ],
      },
      solution: {
        eyebrow: '/ BUILD',
        title: 'Built to those requirements',
        lead:
          'Admin CRM from scratch for the studio structure: sidebar, metric cards, inquiry chart, recent inquiries.',
        items: [
          'Products / Categories / Inquiries / Media / Settings',
          'Header quick actions: add product, new inquiries',
          'Follow-up statuses and New labels',
          'ACL splitting catalog vs leads access',
        ],
      },
      outcome: {
        eyebrow: '/ ADVANTAGE',
        title: 'Advantages for the company',
        text:
          'Their process maps 1:1: faster lead replies, catalog and media in one place, no fee for unused modules, no forcing a foreign SaaS. Code and data stay with the client.',
      },
    },
    pl: {
      breadcrumbLabel: 'Lumen CRM',
      seoTitle: 'Dedykowany system CRM dla studia — Lumen',
      heroTitle: 'Lumen CRM — CRM dla studia: katalog i zapytania ze strony',
      heroLead:
        'System zbudowany pod proces jednego studia: katalog produktów, kolejka zapytań ze strony z przypomnieniami, biblioteka mediów i osobne uprawnienia dla katalogu i obsługi zapytań.',
      visitSite: 'Szczegóły projektu',
      stats: [
        { value: '1', label: 'firma — jeden brief' },
        { value: '↑', label: 'katalog + zapytania' },
        { value: '↑', label: 'rozdzielone role' },
        { value: '↑', label: 'mniej arkuszy' },
      ],
      challenge: {
        eyebrow: '/ CUSTOM BRIEF',
        title: 'Indywidualne wymagania',
        lead: 'Gotowe CRM nie pasowały — potrzebny był panel dopasowany do ich danych i uprawnień.',
        items: [
          'Katalog produktów z publikacją',
          'Zapytania z formularzy w kolejce do kontaktu',
          'Media obok produktów',
          'Role: katalog albo tylko zapytania',
          'Dashboard właściciela bez zbędnych modułów',
        ],
      },
      solution: {
        eyebrow: '/ BUILD',
        title: 'Co zbudowaliśmy',
        lead: 'Panel CRM od zera, dopasowany do struktury studia.',
        items: [
          'Products / Categories / Inquiries / Media / Settings',
          'Szybkie akcje w nagłówku',
          'Statusy kontaktu i oznaczenia nowych zapytań',
          'Uprawnienia: katalog i zapytania osobno',
        ],
      },
      outcome: {
        eyebrow: '/ ADVANTAGE',
        title: 'Korzyści dla firmy',
        text:
          'Proces studia 1:1 w systemie: szybsza odpowiedź na zapytania, katalog i media w jednym miejscu, bez abonamentu za zbędne moduły. Kod i dane u klienta.',
      },
    },
    ru: {
      breadcrumbLabel: 'Lumen CRM',
      seoTitle: 'Кейс Lumen CRM: кастомная CRM под студию',
      heroTitle: 'Lumen CRM — CRM для студии: каталог и заявки с сайта',
      heroLead:
        'Админ-система под процесс одной студии: каталог продуктов, очередь заявок с сайта с напоминаниями, медиатека и отдельные права для тех, кто ведёт каталог и кто отвечает клиентам.',
      visitSite: 'Детали проекта',
      stats: [
        { value: '1', label: 'компания — одно ТЗ' },
        { value: '↑', label: 'каталог + запросы' },
        { value: '↑', label: 'раздельные роли' },
        { value: '↑', label: 'меньше таблиц' },
      ],
      challenge: {
        eyebrow: '/ CUSTOM BRIEF',
        title: 'Кастомные требования',
        lead: 'Готовые CRM не закрывали сценарий — нужен кабинет под их сущности и права.',
        items: [
          'Каталог продуктов с публикацией',
          'Запросы с форм в приоритетной очереди',
          'Медиатека рядом с продуктами',
          'Роли: каталог vs только лиды',
          'Дашборд владельца без лишних модулей',
        ],
      },
      solution: {
        eyebrow: '/ BUILD',
        title: 'Что сделали под ТЗ',
        lead: 'Админ-CRM с нуля под структуру студии.',
        items: [
          'Products / Categories / Inquiries / Media / Settings',
          'Быстрые действия в шапке',
          'Статусы follow-up и метки New',
          'ACL каталог vs лиды',
        ],
      },
      outcome: {
        eyebrow: '/ ADVANTAGE',
        title: 'Преимущества для компании',
        text:
          'Процесс студии 1:1: быстрее ответ на лиды, каталог и медиа в одном месте, без абонплаты за ненужные модули. Код и данные у клиента.',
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
      seoTitle: 'Кейс AdFocus CRM: кастом фарм + CRM під компанію',
      heroTitle: 'AdFocus CRM — CRM для фарм-команди та менеджерів продажів',
      heroLead:
        'Внутрішня система однієї компанії: окремі кабінети для фарму та роботи з клієнтами, чотири ролі доступу, дашборд із профітом, активними акаунтами й банами та REST API.',
      visitSite: 'Деталі проєкту',
      stats: [
        { value: '2', label: 'зони: фарм + CRM' },
        { value: '4', label: 'кастомні ролі доступу' },
        { value: '↑', label: 'метрики під їхній процес' },
        { value: '1', label: 'API + web в одному стеку' },
      ],
      challenge: {
        eyebrow: '/ CUSTOM BRIEF',
        title: 'Кастомні вимоги компанії',
        lead:
          'Потрібна була внутрішня система саме під їхню операційку: змішати фарм і клієнтський CRM у коробці було неможливо без хаосу й витоку доступів.',
        items: [
          'Дві зони в одній БД: фарм-кабінет і CRM менеджерів — без змішування UI',
          'Ролі superadmin / admin / manager / farmer з різними екранами',
          'Кастомні метрики: профіт, активні, бани, виручка — не шаблонні «угоди»',
          'Таблиця клієнтів зі статусами, вертикалями й LTV під їхні поля',
          'Готовність до Postgres і JSON API для суміжних сервісів',
        ],
      },
      solution: {
        eyebrow: '/ BUILD',
        title: 'Що зробили під ці вимоги',
        lead:
          'FastAPI + HTMX: шари web/api/services, модулі farm / crm / admin, seed і міграції.',
        items: [
          'Окремі HTML-зони фарму й CRM на спільній моделі даних',
          'Адмінка користувачів і прав',
          'Дашборд із показниками, які потрібні команді',
          'REST API v1 паралельно з кабінетом',
        ],
      },
      outcome: {
        eyebrow: '/ ADVANTAGE',
        title: 'Переваги для компанії',
        text:
          'Операційка й продажі не заважають одне одному: чіткі ролі, свої метрики, масштабування БД без прив’язки до постачальника. Компанія володіє кодом і може додавати модулі під нові вимоги.',
      },
    },
    en: {
      breadcrumbLabel: 'AdFocus CRM',
      seoTitle: 'AdFocus CRM case: custom farm + CRM for one company',
      heroTitle: 'AdFocus CRM — CRM for a farming team and sales managers',
      heroLead:
        'An internal system for one company: separate workspaces for account farming and client work, four access roles, a dashboard with profit, active accounts and bans, and a REST API.',
      visitSite: 'Project details',
      stats: [
        { value: '2', label: 'zones: farm + CRM' },
        { value: '4', label: 'custom access roles' },
        { value: '↑', label: 'metrics for their process' },
        { value: '1', label: 'API + web stack' },
      ],
      challenge: {
        eyebrow: '/ CUSTOM BRIEF',
        title: 'Custom requirements',
        lead:
          'They needed an internal system for their ops: mixing farm and client CRM in a box would create chaos and access leaks.',
        items: [
          'Two zones, one DB: farm desk and manager CRM without mixed UI',
          'Roles superadmin / admin / manager / farmer',
          'Custom KPIs: profit, active, bans, revenue',
          'Client table with statuses, verticals, LTV fields',
          'Postgres-ready with JSON API',
        ],
      },
      solution: {
        eyebrow: '/ BUILD',
        title: 'Built to those requirements',
        lead: 'FastAPI + HTMX with farm / crm / admin modules, seed and migrations.',
        items: [
          'Separate HTML zones on shared data model',
          'User and permission admin',
          'KPI dashboard for their metrics',
          'REST API v1 alongside the cabinet',
        ],
      },
      outcome: {
        eyebrow: '/ ADVANTAGE',
        title: 'Advantages for the company',
        text:
          'Ops and sales stay separated with clear roles, own metrics, DB scale without vendor lock-in. The company owns the code and can add modules as needs grow.',
      },
    },
    pl: {
      breadcrumbLabel: 'AdFocus CRM',
      seoTitle: 'System CRM na zamówienie — AdFocus',
      heroTitle: 'AdFocus CRM — CRM dla zespołu farm i handlowców',
      heroLead:
        'Wewnętrzny system jednej firmy: osobne panele dla farmu i obsługi klientów, cztery role dostępu, pulpit z zyskiem, aktywnymi kontami i banami oraz REST API.',
      visitSite: 'Szczegóły projektu',
      stats: [
        { value: '2', label: 'strefy: farm + CRM' },
        { value: '4', label: 'własne role' },
        { value: '↑', label: 'metryki pod proces' },
        { value: '1', label: 'API + web' },
      ],
      challenge: {
        eyebrow: '/ CUSTOM BRIEF',
        title: 'Indywidualne wymagania',
        lead: 'Potrzebny był system dopasowany do ich procesów — gotowy program mieszałby farm i CRM.',
        items: [
          'Dwie strefy, jedna baza — bez mieszania UI',
          'Role superadmin → farmer',
          'Własne KPI: profit, active, bany, utarg',
          'Tabela klientów z ich polami',
          'Postgres + JSON API',
        ],
      },
      solution: {
        eyebrow: '/ BUILD',
        title: 'Co zbudowaliśmy',
        lead: 'FastAPI + HTMX, moduły farm / crm / admin.',
        items: [
          'Osobne strefy HTML na wspólnych danych',
          'Admin użytkowników',
          'Dashboard KPI',
          'REST API v1',
        ],
      },
      outcome: {
        eyebrow: '/ ADVANTAGE',
        title: 'Korzyści dla firmy',
        text:
          'Operacje i sprzedaż się nie mieszają: jasne role, własne metryki, skalowanie bez uzależnienia od dostawcy. Kod należy do firmy.',
      },
    },
    ru: {
      breadcrumbLabel: 'AdFocus CRM',
      seoTitle: 'Кейс AdFocus CRM: кастом фарм + CRM под компанию',
      heroTitle: 'AdFocus CRM — CRM для фарм-команды и менеджеров продаж',
      heroLead:
        'Внутренняя система одной компании: отдельные кабинеты для фарма и работы с клиентами, четыре роли доступа, дашборд с профитом, активными аккаунтами и банами и REST API.',
      visitSite: 'Детали проекта',
      stats: [
        { value: '2', label: 'зоны: фарм + CRM' },
        { value: '4', label: 'кастомные роли' },
        { value: '↑', label: 'метрики под процесс' },
        { value: '1', label: 'API + web' },
      ],
      challenge: {
        eyebrow: '/ CUSTOM BRIEF',
        title: 'Кастомные требования',
        lead: 'Нужна внутренняя система под их операционку — коробка смешала бы фарм и CRM.',
        items: [
          'Две зоны, одна БД — без смешения UI',
          'Роли superadmin → farmer',
          'Свои KPI: профит, активные, баны, выручка',
          'Таблица клиентов с их полями',
          'Postgres + JSON API',
        ],
      },
      solution: {
        eyebrow: '/ BUILD',
        title: 'Что сделали под ТЗ',
        lead: 'FastAPI + HTMX, модули farm / crm / admin.',
        items: [
          'Отдельные HTML-зоны на общей модели',
          'Админка пользователей',
          'Дашборд KPI',
          'REST API v1',
        ],
      },
      outcome: {
        eyebrow: '/ ADVANTAGE',
        title: 'Преимущества для компании',
        text:
          'Операционка и продажи не мешают друг другу: чёткие роли, свои метрики, масштаб без прив’язки до постачальника. Код у компании.',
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
      seoTitle: 'Кейс Elf Duck CRM: кастомна CRM продажів і маркетингу',
      heroTitle: 'Elf Duck CRM — CRM для інтернет-магазину: продажі й маркетинг',
      heroLead:
        'Власна CRM бренду: замовлення, клієнти й ліди, реферали, кешбек, промокоди та пуші. Дашборд показує виручку, середній чек, повторні покупки й динаміку кожного SKU.',
      visitSite: 'Деталі проєкту',
      stats: [
        { value: '↑', label: 'продажі та маркетинг в одній системі' },
        { value: '1', label: 'дашборд із показниками бренду' },
        { value: '↑', label: 'реферали, промо, пуші' },
        { value: '1', label: 'insights по SKU' },
      ],
      challenge: {
        eyebrow: '/ CUSTOM BRIEF',
        title: 'Кастомні вимоги бренду',
        lead:
          'Команді потрібна була своя CRM замість важкого SaaS: бачити продажі й маркетинг разом, але з полями й віджетами саме під їхній асортимент і канали.',
        items: [
          'Дашборд: виручка, замовлення, середній чек, повторні покупки, скасування',
          'Розділи Sales і Marketing: партнери, кешбек, промокоди, розіграші, пуші',
          'Картки клієнтів і замовлень з історією під їхній цикл покупки',
          'Ліди й джерела трафіку без ручного зведення в Excel',
          'ElfDuck Insights: динаміка SKU (+%/−%) для закупівель і акцій',
        ],
      },
      solution: {
        eyebrow: '/ BUILD',
        title: 'Що зробили під ці вимоги',
        lead:
          'Повний кабінет з auth, dashboard, clients, orders, leads, traffic, referrals, notifications і REST API.',
        items: [
          'Темний analytics-дашборд під їхні віджети',
          'CRUD клієнтів і замовлень',
          'Реферали, трафік, тригерні пуші',
          'Swagger API для суміжних сервісів',
        ],
      },
      outcome: {
        eyebrow: '/ ADVANTAGE',
        title: 'Переваги для компанії',
        text:
          'Продажі й маркетинг дивляться одні цифри: швидші рішення по SKU й акціях, менше ручної звірки, своя логіка рефералів і розсилок. Система росте з брендом без зайвих ліцензій коробки.',
      },
    },
    en: {
      breadcrumbLabel: 'Elf Duck CRM',
      seoTitle: 'Elf Duck CRM case: custom sales & marketing CRM',
      heroTitle: 'Elf Duck CRM — CRM for an online store: sales and marketing',
      heroLead:
        'The brand’s own CRM: orders, clients and leads, referrals, cashback, promo codes and push messages. The dashboard shows revenue, average order value, repeat purchases and the trend of each SKU.',
      visitSite: 'Project details',
      stats: [
        { value: '↑', label: 'sales + marketing in one brief' },
        { value: '1', label: 'dashboard for their KPIs' },
        { value: '↑', label: 'referrals, promos, push' },
        { value: '1', label: 'SKU insights' },
      ],
      challenge: {
        eyebrow: '/ CUSTOM BRIEF',
        title: 'Custom requirements',
        lead:
          'They needed their own CRM instead of heavy SaaS: sales and marketing together, with widgets for their assortment and channels.',
        items: [
          'Dashboard: revenue, orders, AOV, repeats, cancellations',
          'Sales & Marketing: partners, cashback, promo codes, draws, push',
          'Client and order cards for their purchase cycle',
          'Leads and traffic sources without Excel',
          'SKU insights (+%/−%) for buying and campaigns',
        ],
      },
      solution: {
        eyebrow: '/ BUILD',
        title: 'Built to those requirements',
        lead:
          'Full cabinet with auth, dashboard, clients, orders, leads, traffic, referrals, notifications and REST API.',
        items: [
          'Dark analytics dashboard for their widgets',
          'Client & order CRUD',
          'Referrals, traffic, trigger push',
          'Swagger API for adjacent services',
        ],
      },
      outcome: {
        eyebrow: '/ ADVANTAGE',
        title: 'Advantages for the company',
        text:
          'Sales and marketing share one truth: faster SKU and promo decisions, less manual reconciliation, own referral and campaign logic — growing without boxed license bloat.',
      },
    },
    pl: {
      breadcrumbLabel: 'Elf Duck CRM',
      seoTitle: 'CRM dla sprzedaży i marketingu e-commerce — Elf Duck',
      heroTitle: 'Elf Duck CRM — CRM dla sklepu internetowego: sprzedaż i marketing',
      heroLead:
        'Własny CRM marki: zamówienia, klienci i zapytania, polecenia, cashback, kody rabatowe i powiadomienia push. Pulpit pokazuje przychód, średni koszyk, ponowne zakupy i dynamikę każdego SKU.',
      visitSite: 'Szczegóły projektu',
      stats: [
        { value: '↑', label: 'sprzedaż + marketing' },
        { value: '1', label: 'dashboard KPI' },
        { value: '↑', label: 'referral, promo, push' },
        { value: '1', label: 'analizy SKU' },
      ],
      challenge: {
        eyebrow: '/ CUSTOM BRIEF',
        title: 'Indywidualne wymagania',
        lead: 'Własny CRM zamiast rozbudowanego programu w abonamencie — sprzedaż i marketing z ich widgetami.',
        items: [
          'Dashboard: utarg, zamówienia, średni koszyk, powtórne, anulacje',
          'Sprzedaż i marketing: partnerzy, cashback, kody, push',
          'Karty klientów i zamówień',
          'Zapytania i źródła ruchu bez Excela',
          'Analizy SKU dla zakupów i akcji',
        ],
      },
      solution: {
        eyebrow: '/ BUILD',
        title: 'Co zbudowaliśmy',
        lead: 'Pełny panel z dashboardem, klientami, zamówieniami, zapytaniami, programem poleceń i API.',
        items: [
          'Ciemny dashboard analityczny',
          'CRUD klientów i zamówień',
          'Referral, ruch, push',
          'Swagger API',
        ],
      },
      outcome: {
        eyebrow: '/ ADVANTAGE',
        title: 'Korzyści dla firmy',
        text:
          'Sprzedaż i marketing patrzą na te same liczby: szybsze decyzje o SKU i akcjach, mniej ręcznej pracy, własna logika referral — bez zbędnych licencji.',
      },
    },
    ru: {
      breadcrumbLabel: 'Elf Duck CRM',
      seoTitle: 'Кейс Elf Duck CRM: кастомная CRM продаж и маркетинга',
      heroTitle: 'Elf Duck CRM — CRM для интернет-магазина: продажи и маркетинг',
      heroLead:
        'Собственная CRM бренда: заказы, клиенты и лиды, рефералы, кешбэк, промокоды и пуши. Дашборд показывает выручку, средний чек, повторные покупки и динамику каждого SKU.',
      visitSite: 'Детали проекта',
      stats: [
        { value: '↑', label: 'sales + marketing' },
        { value: '1', label: 'дашборд под KPI' },
        { value: '↑', label: 'рефералы, промо, пуши' },
        { value: '1', label: 'insights по SKU' },
      ],
      challenge: {
        eyebrow: '/ CUSTOM BRIEF',
        title: 'Кастомные требования',
        lead: 'Своя CRM вместо тяжёлого SaaS: продажи и маркетинг с их виджетами.',
        items: [
          'Дашборд: выручка, заказы, средний чек, повторные, отмены',
          'Sales & Marketing: партнёры, кэшбек, промо, пуши',
          'Карточки клиентов и заказов',
          'Лиды и трафик без Excel',
          'Insights по SKU для закупок и акций',
        ],
      },
      solution: {
        eyebrow: '/ BUILD',
        title: 'Что сделали под ТЗ',
        lead: 'Полный кабинет с dashboard, клиентами, заказами, лидами, referral и API.',
        items: [
          'Тёмный analytics-дашборд',
          'CRUD клиентов и заказов',
          'Рефералы, трафик, пуши',
          'Swagger API',
        ],
      },
      outcome: {
        eyebrow: '/ ADVANTAGE',
        title: 'Преимущества для компании',
        text:
          'Продажи и маркетинг смотрят одни цифры: быстрее решения по SKU и акциям, меньше ручной сверки, своя логика рефералов — без лишних лицензий коробки.',
      },
    },
  }),
};

export const CRM_CASE_STUDIES: Record<string, CaseStudyDefinition> = {
  [lumenCrm.id]: lumenCrm,
  [adfocusCrm.id]: adfocusCrm,
  [elfDuckCrm.id]: elfDuckCrm,
};
