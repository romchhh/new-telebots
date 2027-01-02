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

const flavusCapital: CaseStudyDefinition = {
  id: 'flavus-capital',
  liveUrl: 'https://flavus-capital-site.vercel.app/',
  mainImage: '/portfolio/portfolio-flavus-capital.jpg',
  portfolioCategory: 'websites',
  copy: withRelated({
    uk: {
      breadcrumbLabel: 'Flavus Capital',
      seoTitle: 'Кейс Flavus Capital: сайт агенції нерухомості в ОАЕ',
      heroTitle: 'Flavus Capital — сайт агенції нерухомості по ОАЕ',
      heroLead:
        'Преміальний лендинг для агенції в Дубаї: купівля, продаж, оренда й інвестиції. Health Check об’єкта, послуги, процес роботи та швидкий контакт через WhatsApp і форму консультації.',
      visitSite: 'Відкрити сайт',
      stats: [
        { value: '4', label: 'напрями: Buy · Sell · Rent · Invest' },
        { value: '1', label: 'Property Health Check' },
        { value: '↑', label: 'WhatsApp і Enquire з першого екрана' },
        { value: 'UAE', label: 'фокус на ринку ОАЕ' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Завдання Flavus Capital',
        lead:
          'Агенції потрібен був сайт, який одразу пояснює послуги в ОАЕ і веде власника чи покупця до консультації — без зайвих кроків і «порожньої» вітрини.',
        items: [
          'Перший екран мав показати buy / sell / rent і Health Check',
          'Послуги — окремими зрозумілими блоками: купівля, продаж, оренда, commercial',
          'Власник мав швидко зрозуміти hold / rent / sell',
          'Процес роботи — короткий і прозорий: brief → advise → execute → support',
          'Контакт: телефон, email і WhatsApp завжди під рукою',
          'Візуал — преміальний, під ринок Дубая, зручний з телефону',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Що зібрали',
        lead:
          'Сайт-вітрина з виразним першим екраном, картками послуг, блоком Health Check, процесом, about і кнопкою запису на консультацію.',
        items: [
          'Перший екран із пропозицією та двома кнопками: Speak with an advisor / Our services',
          'Картки Property Health Check і Buy · Sell · Rent · Invest',
          'Секції послуг із конкретними кроками супроводу',
          'Блок «hold, rent or sell» з порівнянними продажами й витратами',
          'How we work і About Flavus Capital',
          'Контакти: телефон ОАЕ, email і WhatsApp',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Flavus Capital отримав сайт, який презентує агенцію як преміальний сервіс в ОАЕ: відвідувач бачить послуги, розуміє наступний крок і може одразу написати в WhatsApp або залишити запит на консультацію.',
      },
    },
    en: {
      breadcrumbLabel: 'Flavus Capital',
      seoTitle: 'Flavus Capital case: UAE real estate agency website',
      heroTitle: 'Flavus Capital — real estate website across the UAE',
      heroLead:
        'A premium landing for a Dubai agency: buy, sell, rent and invest. Property Health Check, services, a clear process, and fast contact via WhatsApp and an enquiry path.',
      visitSite: 'Visit site',
      stats: [
        { value: '4', label: 'tracks: Buy · Sell · Rent · Invest' },
        { value: '1', label: 'Property Health Check' },
        { value: '↑', label: 'WhatsApp & Enquire from the first screen' },
        { value: 'UAE', label: 'UAE market focus' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'The brief',
        lead:
          'The agency needed a site that explains UAE services immediately and moves owners or buyers to a consultation — without a thin brochure feel.',
        items: [
          'The first screen had to show buy / sell / rent and Health Check',
          'Services needed clear blocks: buy, sell, rent, commercial',
          'Owners needed a fast hold / rent / sell frame',
          'The process had to stay short: brief → advise → execute → support',
          'Phone, email and WhatsApp had to stay one tap away',
          'The look had to feel premium for Dubai and work on mobile',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'What we built',
        lead:
          'A showcase site with a strong hero, service cards, Health Check, process, about, and consultation CTAs.',
        items: [
          'Hero offer with Speak with an advisor / Our services',
          'Property Health Check and Buy · Sell · Rent · Invest cards',
          'Service sections with concrete support steps',
          'Hold / rent / sell block with comps, demand and costs',
          'How we work and About Flavus Capital',
          'UAE phone, email and WhatsApp contacts',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Outcome',
        text:
          'Flavus Capital now presents as a premium UAE agency: visitors see the services, understand the next step, and can message on WhatsApp or request a consultation immediately.',
      },
    },
    pl: {
      breadcrumbLabel: 'Flavus Capital',
      seoTitle: 'Strona agencji nieruchomości w Dubaju — Flavus Capital',
      heroTitle: 'Flavus Capital — strona agencji nieruchomości w ZEA',
      heroLead:
        'Landing page premium dla agencji w Dubaju: kupno, sprzedaż, wynajem i inwestycje. Health Check, usługi, proces i szybki kontakt przez WhatsApp.',
      visitSite: 'Otwórz stronę',
      stats: [
        { value: '4', label: 'kierunki: Buy · Sell · Rent · Invest' },
        { value: '1', label: 'Property Health Check' },
        { value: '↑', label: 'WhatsApp i Enquire od pierwszego ekranu' },
        { value: 'UAE', label: 'nacisk na rynek ZEA' },
      ],
      challenge: {
        eyebrow: '/ WYZWANIE',
        title: 'Założenia',
        lead:
          'Agencja potrzebowała strony, która od razu tłumaczy usługi w ZEA i prowadzi do konsultacji.',
        items: [
          'Pierwszy ekran: buy / sell / rent i Health Check',
          'Usługi w czytelnych blokach',
          'Właściciel szybko rozumie hold / rent / sell',
          'Proces: założenia → doradztwo → realizacja → wsparcie',
          'Telefon, e-mail i WhatsApp zawsze pod ręką',
          'Wygląd premium dopasowany do Dubaju i telefonów',
        ],
      },
      solution: {
        eyebrow: '/ ROZWIĄZANIE',
        title: 'Co zbudowaliśmy',
        lead: 'Strona-wizytówka z mocnym pierwszym ekranem, usługami, Health Check, procesem i CTA.',
        items: [
          'Pierwszy ekran z przyciskami Speak with an advisor i Our services',
          'Karty Health Check i Buy · Sell · Rent · Invest',
          'Sekcje usług z krokami wsparcia',
          'Blok hold / rent / sell',
          'How we work i About',
          'Kontakt: telefon ZEA, e-mail, WhatsApp',
        ],
      },
      outcome: {
        eyebrow: '/ EFEKT',
        title: 'Efekt',
        text:
          'Flavus Capital ma stronę premium agencji w ZEA: odwiedzający widzi usługi, rozumie kolejny krok i może od razu napisać na WhatsApp lub zostawić zapytanie.',
      },
    },
    ru: {
      breadcrumbLabel: 'Flavus Capital',
      seoTitle: 'Кейс Flavus Capital: сайт агентства недвижимости в ОАЭ',
      heroTitle: 'Flavus Capital — сайт агентства недвижимости по ОАЭ',
      heroLead:
        'Премиальный лендинг для агентства в Дубае: покупка, продажа, аренда и инвестиции. Health Check объекта, услуги, процесс и быстрый контакт через WhatsApp.',
      visitSite: 'Открыть сайт',
      stats: [
        { value: '4', label: 'направления: Buy · Sell · Rent · Invest' },
        { value: '1', label: 'Property Health Check' },
        { value: '↑', label: 'WhatsApp и Enquire с первого экрана' },
        { value: 'UAE', label: 'фокус на рынке ОАЭ' },
      ],
      challenge: {
        eyebrow: '/ CHALLENGE',
        title: 'Задача Flavus Capital',
        lead:
          'Агентству нужен был сайт, который сразу объясняет услуги в ОАЭ и ведёт собственника или покупателя к консультации.',
        items: [
          'Первый экран: buy / sell / rent и Health Check',
          'Услуги отдельными понятными блоками',
          'Собственник быстро понимает hold / rent / sell',
          'Процесс: brief → advise → execute → support',
          'Телефон, email и WhatsApp всегда под рукой',
          'Премиальный визуал под Дубай и мобильные',
        ],
      },
      solution: {
        eyebrow: '/ SOLUTION',
        title: 'Что собрали',
        lead: 'Сайт-витрина с сильным hero, карточками услуг, Health Check, процессом и CTA.',
        items: [
          'Hero с Speak with an advisor / Our services',
          'Карточки Health Check и Buy · Sell · Rent · Invest',
          'Секции услуг с шагами сопровождения',
          'Блок hold / rent / sell',
          'How we work и About Flavus Capital',
          'Контакты: телефон ОАЭ, email и WhatsApp',
        ],
      },
      outcome: {
        eyebrow: '/ OUTCOME',
        title: 'Результат',
        text:
          'Flavus Capital получил сайт премиального агентства в ОАЭ: посетитель видит услуги, понимает следующий шаг и может сразу написать в WhatsApp или оставить запрос на консультацию.',
      },
    },
  }),
};

export const FLAVUS_CASE_STUDIES: Record<string, CaseStudyDefinition> = {
  [flavusCapital.id]: flavusCapital,
};
