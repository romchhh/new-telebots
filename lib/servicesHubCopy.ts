import type { Language } from '@/components/translations';

export type ServicesHubServiceKey =
  | 'websitesPage'
  | 'chatbotsPage'
  | 'designPage'
  | 'appsPage'
  | 'crmPage';

export type ServicesHubItemCopy = {
  heading: string;
  paragraphs: string[];
  price: string;
  linkLabel: string;
};

export type ServicesHubCopy = {
  overview: string;
  items: Record<ServicesHubServiceKey, ServicesHubItemCopy>;
  faqTitle: string;
  faq: Array<{ question: string; answer: string }>;
};

const COPY: Record<Language, ServicesHubCopy> = {
  uk: {
    overview:
      'TeleBots — веб-студія, яка робить сайти, чат-ботів, дизайн, додатки та CRM для бізнесу.',
    items: {
      websitesPage: {
        heading: 'Розробка сайтів',
        paragraphs: [
          'Збираємо лендинг, сайт компанії або магазин так, щоб з телефону було видно офер, ціну і кнопку заявки.',
          'Адмінка, форми й базова аналітика входять у роботу. Окремі формати розписані на сторінках лендингу та інтернет-магазину.',
        ],
        price: 'від $150',
        linkLabel: 'розробка сайтів',
      },
      chatbotsPage: {
        heading: 'Розробка чат-ботів',
        paragraphs: [
          'Бот у Telegram приймає заявку, запис або оплату і передає готовий контакт менеджеру.',
          'Короткий сценарій можна запустити швидко; складніші гілки з CRM і каталогом оцінюємо після брифу.',
        ],
        price: 'від $100',
        linkLabel: 'розробка чат-ботів',
      },
      designPage: {
        heading: 'Дизайн сайту та логотипу',
        paragraphs: [
          'Робимо знак, правила кольору й шрифту та екрани сайту в одному файлі Figma.',
          'На виході файли для друку й верстки, щоб розробник не збирав інтерфейс на око.',
        ],
        price: 'від $150',
        linkLabel: 'дизайн сайту та логотипу',
      },
      appsPage: {
        heading: 'Розробка мобільних додатків',
        paragraphs: [
          'Збираємо MVP для iOS і Android: ключові екрани, вхід у кабінет, пуші й публікація в сторах.',
          'Далі додаємо оплату, каталог і звʼязок із сайтом або ботом, якщо це потрібно продукту.',
        ],
        price: 'від $2000',
        linkLabel: 'розробка мобільних додатків',
      },
      crmPage: {
        heading: 'Розробка CRM',
        paragraphs: [
          'Пишемо CRM під процес конкретної компанії: свої поля, ролі та дашборд, а не коробку «для всіх».',
          'Ліди з бота, сайту й пошти можуть падати у ваші поля автоматично. Код і дані лишаються у вас.',
        ],
        price: 'від $750',
        linkLabel: 'розробка CRM',
      },
    },
    faqTitle: 'Питання про послуги студії',
    faq: [
      {
        question: 'Які послуги надає веб-студія?',
        answer:
          'TeleBots робить сайти, чат-ботів, дизайн сайту та логотипу, мобільні додатки і CRM. Деталі кожної послуги — на її окремій сторінці, тут лише карта напрямів.',
      },
      {
        question: 'Скільки коштує проєкт?',
        answer:
          'Орієнтири такі: бот від $100, сайт і логотип від $150, CRM від $750, MVP додатка від $2000. Точну суму називаємо після короткого брифу.',
      },
      {
        question: 'З чого почати замовлення?',
        answer:
          'Напишіть, що треба зібрати і для кого. На консультації уточнимо формат, строк і що входить у перший реліз.',
      },
    ],
  },
  ru: {
    overview:
      'TeleBots — веб-студия, которая делает сайты, чат-ботов, дизайн, приложения и CRM для бизнеса.',
    items: {
      websitesPage: {
        heading: 'Создание сайтов',
        paragraphs: [
          'Собираем лендинг, сайт компании или магазин так, чтобы с телефона были видны оффер, цена и заявка.',
          'Админка, формы и базовая аналитика входят в работу. Отдельные форматы описаны на страницах лендинга и интернет-магазина.',
        ],
        price: 'от $150',
        linkLabel: 'создание сайтов',
      },
      chatbotsPage: {
        heading: 'Разработка чат-ботов',
        paragraphs: [
          'Бот в Telegram принимает заявку, запись или оплату и передаёт готовый контакт менеджеру.',
          'Короткий сценарий можно запустить быстро; ветки с CRM и каталогом оцениваем после брифа.',
        ],
        price: 'от $100',
        linkLabel: 'разработка чат-ботов',
      },
      designPage: {
        heading: 'Дизайн сайта и логотипа',
        paragraphs: [
          'Делаем знак, правила цвета и шрифта и экраны сайта в одном файле Figma.',
          'На выходе файлы для печати и вёрстки, чтобы разработчик не собирал интерфейс на глаз.',
        ],
        price: 'от $150',
        linkLabel: 'дизайн сайта и логотипа',
      },
      appsPage: {
        heading: 'Разработка мобильных приложений',
        paragraphs: [
          'Собираем MVP для iOS и Android: ключевые экраны, вход в кабинет, пуши и публикация в сторах.',
          'Дальше добавляем оплату, каталог и связь с сайтом или ботом, если это нужно продукту.',
        ],
        price: 'от $2000',
        linkLabel: 'разработка мобильных приложений',
      },
      crmPage: {
        heading: 'Разработка CRM',
        paragraphs: [
          'Пишем CRM под процесс конкретной компании: свои поля, роли и дашборд, а не коробку «для всех».',
          'Лиды с бота, сайта и почты могут попадать в ваши поля автоматически. Код и данные остаются у вас.',
        ],
        price: 'от $750',
        linkLabel: 'разработка CRM',
      },
    },
    faqTitle: 'Вопросы об услугах студии',
    faq: [
      {
        question: 'Какие услуги оказывает веб-студия?',
        answer:
          'TeleBots делает сайты, чат-ботов, дизайн сайта и логотипа, мобильные приложения и CRM. Детали каждой услуги — на её странице, здесь только карта направлений.',
      },
      {
        question: 'Сколько стоит проект?',
        answer:
          'Ориентиры такие: бот от $100, сайт и логотип от $150, CRM от $750, MVP приложения от $2000. Точную сумму называем после короткого брифа.',
      },
      {
        question: 'С чего начать заказ?',
        answer:
          'Напишите, что нужно собрать и для кого. На консультации уточним формат, срок и что входит в первый релиз.',
      },
    ],
  },
  en: {
    overview:
      'TeleBots is a web studio that builds websites, chatbots, design, apps, and CRM for business.',
    items: {
      websitesPage: {
        heading: 'Website development',
        paragraphs: [
          'We build a landing, a company site, or a store so a phone screen shows the offer, the price, and the enquiry.',
          'Admin, forms, and basic analytics are part of the work. Landing and store formats have their own pages.',
        ],
        price: 'from $150',
        linkLabel: 'website development',
      },
      chatbotsPage: {
        heading: 'Chatbot development',
        paragraphs: [
          'A Telegram bot takes a lead, a booking, or a payment and hands a ready contact to the manager.',
          'A short flow can go live quickly. Branches with CRM and a catalog are scoped after a brief.',
        ],
        price: 'from $100',
        linkLabel: 'chatbot development',
      },
      designPage: {
        heading: 'Website and logo design',
        paragraphs: [
          'We make the mark, colour and type rules, and site screens in one Figma file.',
          'You get files for print and build, so a developer is not guessing the layout.',
        ],
        price: 'from $150',
        linkLabel: 'website and logo design',
      },
      appsPage: {
        heading: 'Mobile app development',
        paragraphs: [
          'We ship an iOS and Android MVP: key screens, sign-in, push, and store release.',
          'Payments, a catalog, and a link to the site or bot come next if the product needs them.',
        ],
        price: 'from $2000',
        linkLabel: 'mobile app development',
      },
      crmPage: {
        heading: 'CRM development',
        paragraphs: [
          'We write a CRM around one company process: your fields, roles, and dashboard, not a boxed product.',
          'Leads from a bot, site, and email can land in your fields automatically. Code and data stay yours.',
        ],
        price: 'from $750',
        linkLabel: 'CRM development',
      },
    },
    faqTitle: 'Studio services FAQ',
    faq: [
      {
        question: 'What services does the web studio provide?',
        answer:
          'TeleBots builds websites, chatbots, website and logo design, mobile apps, and CRM. Each service has its own page; this hub is the map.',
      },
      {
        question: 'How much does a project cost?',
        answer:
          'Guides: a bot from $100, a site and a logo from $150, CRM from $750, an app MVP from $2000. The exact quote comes after a short brief.',
      },
      {
        question: 'How do we start an order?',
        answer:
          'Tell us what to build and for whom. On a call we confirm the format, the timeline, and what the first release includes.',
      },
    ],
  },
  pl: {
    overview:
      'TeleBots to studio webowe, które robi strony, chatboty, design, aplikacje i CRM dla biznesu.',
    items: {
      websitesPage: {
        heading: 'Tworzenie stron',
        paragraphs: [
          'Tworzymy landing page, stronę firmową albo sklep tak, żeby na telefonie widać było ofertę, cenę i formularz.',
          'Panel, formularze i podstawowa analityka są w zakresie. Landing page i sklep mają osobne strony.',
        ],
        price: 'od $150',
        linkLabel: 'tworzenie stron',
      },
      chatbotsPage: {
        heading: 'Tworzenie chatbotów',
        paragraphs: [
          'Bot w Telegramie przyjmuje zapytanie, rezerwację albo płatność i oddaje gotowy kontakt menedżerowi.',
          'Krótki scenariusz da się uruchomić szybko. Gałęzie z CRM i katalogiem wyceniamy po briefie.',
        ],
        price: 'od $100',
        linkLabel: 'tworzenie chatbotów',
      },
      designPage: {
        heading: 'Design strony i logo',
        paragraphs: [
          'Robimy znak, zasady koloru i fontu oraz ekrany strony w jednym pliku Figma.',
          'Na wyjściu są pliki do druku i wdrożenia, żeby deweloper nie składał interfejsu na oko.',
        ],
        price: 'od $150',
        linkLabel: 'design strony i logo',
      },
      appsPage: {
        heading: 'Tworzenie aplikacji mobilnych',
        paragraphs: [
          'Składamy MVP na iOS i Androida: kluczowe ekrany, logowanie, push i publikacja w sklepach.',
          'Płatność, katalog i połączenie ze stroną albo botem dokładamy, jeśli produkt tego potrzebuje.',
        ],
        price: 'od $2000',
        linkLabel: 'tworzenie aplikacji mobilnych',
      },
      crmPage: {
        heading: 'Tworzenie CRM',
        paragraphs: [
          'Piszemy CRM pod proces konkretnej firmy: własne pola, role i dashboard, a nie pudełko „dla wszystkich”.',
          'Zapytania z bota, strony i maila mogą wpadać w Wasze pola automatycznie. Kod i dane zostają u Was.',
        ],
        price: 'od $750',
        linkLabel: 'tworzenie CRM',
      },
    },
    faqTitle: 'Pytania o usługi studia',
    faq: [
      {
        question: 'Jakie usługi świadczy studio webowe?',
        answer:
          'TeleBots robi strony, chatboty, design strony i logo, aplikacje mobilne i CRM. Szczegóły każdej usługi są na jej stronie; tu jest tylko mapa kierunków.',
      },
      {
        question: 'Ile kosztuje projekt?',
        answer:
          'Orientacyjnie: bot od $100, strona i logo od $150, CRM od $750, MVP aplikacji od $2000. Dokładną kwotę podajemy po krótkim briefie.',
      },
      {
        question: 'Od czego zacząć zamówienie?',
        answer:
          'Napisz, co trzeba złożyć i dla kogo. Na rozmowie doprecyzujemy format, termin i zakres pierwszego wydania.',
      },
    ],
  },
};

export function getServicesHubCopy(lang: Language): ServicesHubCopy {
  return COPY[lang];
}
