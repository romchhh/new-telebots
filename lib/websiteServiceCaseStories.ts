import type { Language } from '@/components/translations';

export type WebsiteCaseStory = {
  id: string;
  image: string;
  title: string;
  task: string;
  solution: string;
  result: string;
};

const COPY: Record<'uk' | 'ru' | 'pl', Record<string, Omit<WebsiteCaseStory, 'id' | 'image' | 'title'>>> = {
  uk: {
    'flavus-capital': {
      task: 'Агенції в ОАЕ потрібен був сайт, який одразу пояснює buy / sell / rent і веде до консультації.',
      solution: 'Зібрали лендинг на Next.js: Health Check об’єкта, картки послуг, WhatsApp і форма запиту з першого екрана.',
      result: 'Відвідувач бачить послуги Flavus Capital і може одразу написати або залишити запит.',
    },
    'emaro-autocare': {
      task: 'Мобільному детейлінгу у Варшаві треба було показати послуги, ціни й фото «до/після» без дзвінків «скиньте прайс».',
      solution: 'Сайт із галереєю, прайсом і формою заявки. Клієнт обирає пакет і залишає контакти з телефону.',
      result: 'Заявка приходить із обраною послугою; сторінки відкриваються українською та польською.',
    },
    'flix-market': {
      task: 'Частина клієнтів хотіла купувати підписки не лише в Telegram-боті, а на сайті з каталогом і кабінетом.',
      solution: 'Каталог Netflix / TV / AI, оплата Monobank і кабінет із доступом після оплати. Бот лишився окремим каналом.',
      result: 'Шлях «обрав → оплатив → зайшов у кабінет» займає кілька хвилин; сайт і бот не змішані в один продукт.',
    },
    'filo-estate': {
      task: 'Агентству в Анталії потрібен каталог новобудов із фільтрами й заявками, зручний з телефону.',
      solution: 'Сайт на Next.js: об’єкти, райони, інвестиційні картки й форма ліда.',
      result: 'Покупець фільтрує каталог і залишає заявку без дзвінка «надішліть PDF».',
    },
  },
  ru: {
    'flavus-capital': {
      task: 'Агентству в ОАЭ нужен был сайт, который сразу объясняет buy / sell / rent и ведёт к консультации.',
      solution: 'Собрали лендинг на Next.js: Health Check объекта, карточки услуг, WhatsApp и форма с первого экрана.',
      result: 'Посетитель видит услуги Flavus Capital и может сразу написать или оставить запрос.',
    },
    'emaro-autocare': {
      task: 'Мобильному детейлингу в Варшаве нужно было показать услуги, цены и фото «до/после» без звонков «пришлите прайс».',
      solution: 'Сайт с галереей, прайсом и формой заявки. Клиент выбирает пакет и оставляет контакты с телефона.',
      result: 'Заявка приходит с выбранной услугой; страницы открываются на украинском и польском.',
    },
    'flix-market': {
      task: 'Часть клиентов хотела покупать подписки не только в Telegram-боте, но и на сайте с каталогом и кабинетом.',
      solution: 'Каталог Netflix / TV / AI, оплата Monobank и кабинет с доступом после оплаты. Бот остался отдельным каналом.',
      result: 'Путь «выбрал → оплатил → зашёл в кабинет» занимает несколько минут; сайт и бот не смешаны в один продукт.',
    },
    'filo-estate': {
      task: 'Агентству в Анталье нужен каталог новостроек с фильтрами и заявками, удобный с телефона.',
      solution: 'Сайт на Next.js: объекты, районы, инвестиционные карточки и форма лида.',
      result: 'Покупатель фильтрует каталог и оставляет заявку без звонка «пришлите PDF».',
    },
  },
  pl: {
    'emaro-autocare': {
      task: 'Mobilny detailing w Warszawie potrzebował strony z usługami, cenami i zdjęciami przed/po — bez telefonów „proszę o cennik”.',
      solution: 'Strona z galerią, cennikiem i formularzem. Klient wybiera pakiet i zostawia kontakt z telefonu.',
      result: 'Zapytanie przychodzi z wybraną usługą; strony działają po polsku i ukraińsku.',
    },
    'nieznany-piekarz': {
      task: 'Pracowni cukierniczej w Polsce potrzebna była platforma zapisów na warsztaty: terminy, lokalizacje i płatność online.',
      solution: 'Strona PL/EN z mapą lokalizacji, zapisem i płatnością Przelewy24 oraz alertami w Telegramie.',
      result: 'Uczestnik wybiera warsztat, płaci online i dostaje potwierdzenie bez ręcznej listy w arkuszu.',
    },
    'flix-market': {
      task: 'Część klientów chciała kupować subskrypcje nie tylko w bocie Telegram, ale też na stronie z katalogiem i kontem.',
      solution: 'Katalog Netflix / TV / AI, płatność Monobank i panel z dostępem po płatności. Bot został osobnym kanałem.',
      result: 'Ścieżka „wybierz → zapłać → wejdź do panelu” trwa kilka minut; strona i bot to dwa produkty.',
    },
    'flavus-capital': {
      task: 'Agencja w ZEA potrzebowała strony, która od razu tłumaczy buy / sell / rent i prowadzi do konsultacji.',
      solution: 'Landing na Next.js: Health Check nieruchomości, karty usług, WhatsApp i formularz z pierwszego ekranu.',
      result: 'Odwiedzający widzi ofertę Flavus Capital i może od razu napisać albo zostawić zapytanie.',
    },
  },
};

export function getWebsiteServiceCaseStories(
  lang: Language,
  cards: Array<{ id: string; image: string; title: string }>
): WebsiteCaseStory[] {
  if (lang !== 'uk' && lang !== 'ru' && lang !== 'pl') return [];
  const copy = COPY[lang];
  return cards
    .map((card) => {
      const story = copy[card.id];
      if (!story) return null;
      return { id: card.id, image: card.image, title: card.title, ...story };
    })
    .filter((item): item is WebsiteCaseStory => Boolean(item));
}

export function websiteCaseStoriesHeading(lang: Language): { title: string; lead: string } {
  if (lang === 'pl') {
    return {
      title: 'Cztery realizacje stron',
      lead: 'Zadanie, co zrobiliśmy i jaki był efekt. W zestawie m.in. detailing w Warszawie i zapisy na warsztaty w Polsce.',
    };
  }
  if (lang === 'ru') {
    return {
      title: 'Четыре кейса сайтов',
      lead: 'Задача, решение и результат. Скриншот ведёт на страницу кейса.',
    };
  }
  return {
    title: 'Чотири кейси сайтів',
    lead: 'Задача, рішення і результат. Скріншот веде на сторінку кейса.',
  };
}
