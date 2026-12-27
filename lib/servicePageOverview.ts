import type { Language } from '@/components/translations';
import type { ServiceId } from '@/app/[lang]/services/[serviceId]/metadata';

const OVERVIEW: Record<Language, Record<ServiceId, string>> = {
  uk: {
    chatbots:
      'Розробка чат-ботів для бізнесу в Telegram: заявки, запис клієнтів, оплата. Замовити телеграм-бота можна від $100.',
    websites:
      'Створення сайтів під ключ: лендинги, корпоративні сайти та магазини. Замовити сайт можна від $150, термін залежить від обсягу. Деталі про [лендинг](/uk/solutions/landing-pages) і [інтернет-магазин](/uk/solutions/online-stores) — на окремих сторінках.',
    design:
      'Дизайн сайту та інтерфейсу у Figma, розробка логотипу. Замовити логотип можна від $150.',
    apps: 'Розробка мобільних додатків для бізнесу: від MVP до повного продукту.',
    crm: 'Розробка CRM для бізнесу: система на замовлення під процес компанії, з вашими модулями, ролями й інтеграціями.',
  },
  ru: {
    chatbots:
      'Здесь можно заказать чат-бота под ваш процесс: прием заявок, запись клиентов или оплату в Telegram. Разработка бота стоит от $100. Чтобы заказать телеграм бота, смотрите [цены](/ru/pricing); готовое решение можно взять в каталоге [чат-боты купить](/ru/solutions/chatbots-buy).',
    websites:
      'Создание сайтов под ключ: лендинги, корпоративные сайты и магазины. Заказать сайт можно от $150, срок зависит от объема. Подробнее про [лендинг](/ru/solutions/landing-pages) и [интернет-магазин](/ru/solutions/online-stores) — на отдельных страницах.',
    design:
      'Дизайн сайта и интерфейса в Figma, разработка логотипа. Заказать логотип можно от $150.',
    apps: 'Разработка мобильных приложений для бизнеса: от MVP до полного продукта.',
    crm: 'Разработка CRM для бизнеса: система под заказ, со своими модулями, ролями и интеграциями под процесс компании.',
  },
  en: {
    chatbots:
      'You can buy a Telegram bot built around your process, from lead capture to payments. Prices start at $100.',
    websites:
      'Turnkey websites: landings, company sites, and stores. A site starts at $150; the timeline depends on scope.',
    design: 'Website and interface design in Figma, plus logo design. A logo starts at $150.',
    apps: 'Mobile app development for business: from an MVP to a full product.',
    crm: 'Custom CRM development for business: modules, roles, and integrations around your process.',
  },
  pl: {
    chatbots:
      'Tworzymy chatboty dla biznesu w Telegramie: zapytania, rezerwacje i płatności. Prosty bot startuje od $100.',
    websites:
      'Strony pod klucz: landing page, strony firmowe i sklepy. Zamówienie strony zaczyna się od $150, termin zależy od zakresu.',
    design: 'Design strony i interfejsu w Figma oraz projekt logo. Logo startuje od $150.',
    apps: 'Tworzenie aplikacji mobilnych dla biznesu: od MVP do pełnego produktu.',
    crm: 'Tworzenie CRM dla biznesu: system na zamówienie, z modułami, rolami i integracjami pod proces firmy.',
  },
};

export function getServicePageOverview(lang: Language, serviceId: ServiceId): string {
  return OVERVIEW[lang][serviceId];
}
