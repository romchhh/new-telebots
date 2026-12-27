import type { Language } from '@/components/translations';
import type { ServiceId } from '@/app/[lang]/services/[serviceId]/metadata';

type PhotoStripCopy = {
  title: string;
  lead: string;
  alts: [string, string, string];
  featureAlt: string;
  wideAlt: string;
};

const COPY: Record<Language, Record<ServiceId, PhotoStripCopy>> = {
  uk: {
    websites: {
      title: 'Як виглядає робота над сайтом',
      lead: 'Макет, верстка й живі екрани — від першого ескізу до сторінки, яку клієнт відкриває з телефону.',
      alts: [
        'Інтерфейс і структура сайту для бізнесу',
        'Робоче місце під час розробки сайту',
        'Мобільна версія сайту TeleBots',
      ],
      featureAlt: 'Ноутбук із макетом сайту на робочому столі',
      wideAlt: 'Процес розробки веб-проєкту TeleBots',
    },
    chatbots: {
      title: 'Як виглядає робота над ботом',
      lead: 'Сценарії в месенджері, оплата й CRM — те, що клієнт бачить у чаті, а ви в замовленнях.',
      alts: [
        'Telegram-бот і сценарії для бізнесу',
        'Мобільний інтерфейс чат-бота',
        'Демонстрація бота на телефоні',
      ],
      featureAlt: 'Ноутбук і телефон під час розробки чат-бота',
      wideAlt: 'Розробка Telegram-бота TeleBots',
    },
    design: {
      title: 'Екрани з реальних проєктів',
      lead: 'Інтерфейси, які ми проєктували й верстали: детейлінг у Варшаві, клінінг, сайт психологині та клініка Denté.',
      alts: [
        'Сайт Royal Glow — послуги, ціни й заявка',
        'Сайт психологині Анастасії Завадської',
        'Сайт стоматологічної клініки Denté',
      ],
      featureAlt: 'Сайт EMARO Auto Care — мобільний детейлінг у Варшаві',
      wideAlt: 'Сайт Royal Glow після дизайну й верстки TeleBots',
    },
    apps: {
      title: 'Як виглядає робота над додатком',
      lead: 'Екрани телефону, пуші й збірки — від прототипу в Figma до релізу в App Store і Google Play.',
      alts: [
        'Мобільний додаток на екрані телефону',
        'Робоче місце під час розробки додатку',
        'Інтерфейс додатку на мобільному пристрої',
      ],
      featureAlt: 'Ноутбук і телефон під час розробки мобільного додатку',
      wideAlt: 'Розробка мобільного додатку TeleBots',
    },
    crm: {
      title: 'Як виглядає робота над CRM',
      lead: 'Воронка, картки клієнтів і ролі — від брифу процесу до кабінету, де команда не губить ліди між чатами.',
      alts: [
        'CRM-кабінет: воронка та клієнти',
        'Робоче місце під час розробки CRM',
        'Дашборд CRM на екрані',
      ],
      featureAlt: 'Ноутбук з інтерфейсом CRM на робочому столі',
      wideAlt: 'Розробка CRM-системи TeleBots',
    },
  },
  en: {
    websites: {
      title: 'What the build looks like',
      lead: 'From structure and layout to screens clients open on a phone — not a deck of mockups that never ship.',
      alts: [
        'Business website interface and structure',
        'Workspace during website development',
        'Mobile website screens from TeleBots',
      ],
      featureAlt: 'Laptop with a website layout on a desk',
      wideAlt: 'TeleBots website development process',
    },
    chatbots: {
      title: 'What the bot build looks like',
      lead: 'Messenger flows, payments and CRM — what the client sees in chat and what your team sees in orders.',
      alts: [
        'Telegram bot and business scenarios',
        'Mobile chatbot interface',
        'Bot demo on a phone',
      ],
      featureAlt: 'Laptop and phone during chatbot development',
      wideAlt: 'TeleBots Telegram bot development',
    },
    design: {
      title: 'Screens from shipped projects',
      lead: 'Interfaces we designed and built: Warsaw detailing, cleaning, a psychologist site and Denté clinic.',
      alts: [
        'Royal Glow site — services, pricing and booking',
        'Psychologist Anastasiia Zavadska website',
        'Denté dental clinic website',
      ],
      featureAlt: 'EMARO Auto Care site — mobile detailing in Warsaw',
      wideAlt: 'Royal Glow site after TeleBots design and build',
    },
    apps: {
      title: 'What the app build looks like',
      lead: 'Phone screens, push and builds — from a Figma prototype to App Store and Google Play release.',
      alts: [
        'Mobile app on a phone screen',
        'Workspace during app development',
        'App interface on a mobile device',
      ],
      featureAlt: 'Laptop and phone during mobile app development',
      wideAlt: 'TeleBots mobile app development',
    },
    crm: {
      title: 'What the CRM build looks like',
      lead: 'Pipeline, client cards and roles — from process brief to a workspace where leads do not get lost in chats.',
      alts: [
        'CRM workspace: pipeline and clients',
        'Workspace during CRM development',
        'CRM dashboard on screen',
      ],
      featureAlt: 'Laptop with CRM interface on a desk',
      wideAlt: 'TeleBots CRM development',
    },
  },
  pl: {
    websites: {
      title: 'Jak wygląda praca nad stroną',
      lead: 'Od struktury i layoutu po ekrany, które klient otwiera w telefonie — nie prezentacja makiet „na później”.',
      alts: [
        'Interfejs i struktura strony dla biznesu',
        'Stanowisko podczas tworzenia strony',
        'Mobilna wersja strony TeleBots',
      ],
      featureAlt: 'Laptop z makietą strony na biurku',
      wideAlt: 'Proces tworzenia strony TeleBots',
    },
    chatbots: {
      title: 'Jak wygląda praca nad botem',
      lead: 'Scenariusze w komunikatorze, płatności i CRM — to, co klient widzi na czacie, a Ty w zamówieniach.',
      alts: [
        'Bot Telegram i scenariusze biznesowe',
        'Mobilny interfejs chatbota',
        'Demo bota na telefonie',
      ],
      featureAlt: 'Laptop i telefon podczas tworzenia chatbota',
      wideAlt: 'Tworzenie bota Telegram TeleBots',
    },
    design: {
      title: 'Ekrany z prawdziwych realizacji',
      lead: 'Interfejsy, które zaprojektowaliśmy i wdrożyliśmy: detailing w Warszawie, sprzątanie, strona psycholożki i klinika Denté.',
      alts: [
        'Strona Royal Glow — usługi, ceny i rezerwacja',
        'Strona psycholożki Anastasii Zavadskiej',
        'Strona kliniki stomatologicznej Denté',
      ],
      featureAlt: 'Strona EMARO Auto Care — mobilny detailing w Warszawie',
      wideAlt: 'Strona Royal Glow po designie i wdrożeniu TeleBots',
    },
    apps: {
      title: 'Jak wygląda praca nad aplikacją',
      lead: 'Ekrany telefonu, push i wersje produkcyjne — od prototypu w Figma do publikacji w App Store i Google Play.',
      alts: [
        'Aplikacja mobilna na ekranie telefonu',
        'Stanowisko podczas tworzenia aplikacji',
        'Interfejs aplikacji na urządzeniu mobilnym',
      ],
      featureAlt: 'Laptop i telefon podczas tworzenia aplikacji mobilnej',
      wideAlt: 'Tworzenie aplikacji mobilnej TeleBots',
    },
    crm: {
      title: 'Jak wygląda praca nad CRM',
      lead: 'Lejek, karty klientów i role — od briefu procesu do panelu, w którym zespół nie gubi zapytań w czatach.',
      alts: [
        'Panel CRM: lejek i klienci',
        'Stanowisko podczas tworzenia CRM',
        'Dashboard CRM na ekranie',
      ],
      featureAlt: 'Laptop z interfejsem CRM na biurku',
      wideAlt: 'Tworzenie systemu CRM TeleBots',
    },
  },
  ru: {
    websites: {
      title: 'Как выглядит работа над сайтом',
      lead: 'От структуры и вёрстки до экранов, которые клиент открывает с телефона — не презентация макетов «на потом».',
      alts: [
        'Интерфейс и структура сайта для бизнеса',
        'Рабочее место во время разработки сайта',
        'Мобильная версия сайта TeleBots',
      ],
      featureAlt: 'Ноутбук с макетом сайта на рабочем столе',
      wideAlt: 'Процесс разработки сайта TeleBots',
    },
    chatbots: {
      title: 'Как выглядит работа над ботом',
      lead: 'Сценарии в мессенджере, оплата и CRM — то, что клиент видит в чате, а вы в заказах.',
      alts: [
        'Telegram-бот и сценарии для бизнеса',
        'Мобильный интерфейс чат-бота',
        'Демо бота на телефоне',
      ],
      featureAlt: 'Ноутбук и телефон во время разработки чат-бота',
      wideAlt: 'Разработка Telegram-бота TeleBots',
    },
    design: {
      title: 'Экраны из реальных проектов',
      lead: 'Интерфейсы, которые мы проектировали и верстали: детейлинг в Варшаве, клининг, сайт психолога и клиника Denté.',
      alts: [
        'Сайт Royal Glow — услуги, цены и заявка',
        'Сайт психолога Анастасии Завадской',
        'Сайт стоматологической клиники Denté',
      ],
      featureAlt: 'Сайт EMARO Auto Care — мобильный детейлинг в Варшаве',
      wideAlt: 'Сайт Royal Glow после дизайна и вёрстки TeleBots',
    },
    apps: {
      title: 'Как выглядит работа над приложением',
      lead: 'Экраны телефона, пуши и сборки — от прототипа в Figma до релиза в App Store и Google Play.',
      alts: [
        'Мобильное приложение на экране телефона',
        'Рабочее место во время разработки приложения',
        'Интерфейс приложения на мобильном устройстве',
      ],
      featureAlt: 'Ноутбук и телефон во время разработки мобильного приложения',
      wideAlt: 'Разработка мобильного приложения TeleBots',
    },
    crm: {
      title: 'Как выглядит работа над CRM',
      lead: 'Воронка, карточки клиентов и роли — от брифа процесса до кабинета, где команда не теряет лиды между чатами.',
      alts: [
        'CRM-кабинет: воронка и клиенты',
        'Рабочее место во время разработки CRM',
        'Дашборд CRM на экране',
      ],
      featureAlt: 'Ноутбук с интерфейсом CRM на рабочем столе',
      wideAlt: 'Разработка CRM-системы TeleBots',
    },
  },
};

export function getServicePagePhotoCopy(lang: Language, serviceId: ServiceId): PhotoStripCopy {
  return COPY[lang][serviceId];
}
