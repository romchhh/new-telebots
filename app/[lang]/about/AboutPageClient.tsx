import Image from 'next/image';
import Link from 'next/link';
import AboutInfoCards from '@/components/AboutInfoCards';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContactFormSection from '@/components/ContactFormSection';
import FaqAccordion from '@/components/FaqAccordion';
import FullBleedHeroImage from '@/components/FullBleedHeroImage';
import OrderCtaPill from '@/components/OrderCtaPill';
import PageHeroOverview from '@/components/PageHeroOverview';
import PortfolioShowcaseScroller from '@/components/PortfolioShowcaseScroller';
import ServiceHomeCard from '@/components/ServiceHomeCard';
import ServicePrincipleKey from '@/components/ServicePrincipleKey';
import ServiceSplitSection from '@/components/ServiceSplitSection';
import SiteCtaBand from '@/components/SiteCtaBand';
import StructuredData from '@/components/StructuredData';
import { translations, type Language } from '@/components/translations';
import { BREADCRUMB_HOME } from '@/lib/breadcrumbLabels';
import { legal } from '@/lib/legal';
import { getPortfolioCards } from '@/lib/portfolioCards';
import { SITE_INNER_WIDE, SITE_PX } from '@/lib/siteLayout';
import { RADIUS_PILL, RADIUS_SHELL, SITE_SECTION_Y } from '@/lib/siteUi';

const display = { fontFamily: 'var(--font-display)' };
const sans = { fontFamily: 'var(--font-sans)' };
const montserrat = { fontFamily: 'var(--font-montserrat)' };
const cardGrid = 'grid w-full min-w-0 grid-cols-2 gap-3 sm:gap-5 lg:gap-6';

const HERO_IMAGE = '/other/about-hero-macbook.jpg';
const GALLERY = [
  '/other/about-hero-macbook.jpg',
  '/other/about-hero.png',
  '/other/workspace-laptop-phone.jpg',
] as const;
const SHOWCASE_IDS = ['flixmarket', 'flix-market', 'tradeground-bot', 'cosmy', 'lumen-crm', 'royal-glow'];

function copy(lang: Language, uk: string, en: string, pl: string, ru: string) {
  if (lang === 'en') return en;
  if (lang === 'pl') return pl;
  if (lang === 'ru') return ru;
  return uk;
}

function splitStep(step: string) {
  const [title, ...rest] = step.split('.');
  const body = rest.join('.').trim();
  return { title: title.trim(), body: body || step };
}

export default function AboutPageClient({ lang }: { lang: Language }) {
  const t = translations[lang];
  const headline = t.about.headline;

  const howToSteps = [
    { name: t.about.process.step1.split('.')[0], text: t.about.process.step1 },
    { name: t.about.process.step2.split('.')[0], text: t.about.process.step2 },
    { name: t.about.process.step3.split('.')[0], text: t.about.process.step3 },
    { name: t.about.process.step4.split('.')[0], text: t.about.process.step4 },
    { name: t.about.process.step5.split('.')[0], text: t.about.process.step5 },
  ];

  const developItems = [
    t.about.weDevelopServices.telegramBots,
    t.about.weDevelopServices.chatbots,
    t.about.weDevelopServices.websites,
    t.about.weDevelopServices.parsers,
    t.about.weDevelopServices.funnels,
    t.about.weDevelopServices.leadGen,
    t.about.weDevelopServices.ecommerce,
    t.about.weDevelopServices.ai,
    t.about.weDevelopServices.design,
  ];
  const advantageItems = [
    t.about.advantages.experience,
    t.about.advantages.designer,
    t.about.advantages.crm,
    t.about.advantages.stores,
    t.about.advantages.payments,
    t.about.advantages.speed,
    t.about.advantages.individual,
  ];
  const processItems = [
    t.about.process.step1,
    t.about.process.step2,
    t.about.process.step3,
    t.about.process.step4,
    t.about.process.step5,
  ].map(splitStep);

  const serviceCards = [
    {
      href: `/${lang}/services/websites`,
      title: t.services.websites,
      body: t.services.websitesDesc,
    },
    {
      href: `/${lang}/services/chatbots`,
      title: t.services.chatbots,
      body: t.services.chatbotsDesc,
    },
    {
      href: `/${lang}/services/apps`,
      title: t.services.appsPage.title,
      body: t.services.appsPage.subtitle,
    },
    {
      href: `/${lang}/services/design`,
      title: t.services.designService,
      body: t.services.designServiceDesc,
    },
    {
      href: `/${lang}/solutions/data-parsers`,
      title: t.services.parsers,
      body: t.services.parsersDesc,
    },
  ];

  const portfolioById = new Map(getPortfolioCards(lang).map((card) => [card.id, card]));
  const showcaseCards = SHOWCASE_IDS.map((id) => portfolioById.get(id)).filter(
    (card): card is NonNullable<typeof card> => Boolean(card)
  );

  const legalCopy = {
    title: copy(lang, 'Реквізити', 'Company details', 'Dane firmy', 'Реквизиты'),
    provider: copy(lang, 'Виконавець', 'Provider', 'Wykonawca', 'Исполнитель'),
    address: copy(lang, 'Адреса', 'Address', 'Adres', 'Адрес'),
    addressValue:
      lang === 'pl' ? 'Warszawa, Polska · adres prawny: Kijów, Ukraina' : legal.legalAddress,
    teamNote: copy(
      lang,
      'TeleBots веде Роман Федонюк як ФОП. У команді розробка і UI/UX — від брифу до запуску, без окремого підрядника посередині.',
      'TeleBots is run by Roman Fedoniuk as a sole proprietorship. The team covers development, UI/UX and launch — without a separate design vendor in the middle.',
      'TeleBots prowadzi Roman Fedoniuk jako jednoosobowa działalność. W zespole są programowanie i UI/UX — od briefu do startu, bez osobnej agencji „w środku”.',
      'TeleBots ведёт Роман Федонюк как ФОП. В команде разработка и UI/UX — от брифа до запуска, без отдельного подрядчика посередине.'
    ),
    portfolioLead: copy(
      lang,
      'Дивіться роботи за цифрою 200+: ',
      'See the work behind the 200+ projects: ',
      'Zobacz realizacje stojące za 200+ projektami: ',
      'Смотрите работы за цифрой 200+: '
    ),
    blog: 'блог',
  };

  const breadcrumbs = [
    { name: BREADCRUMB_HOME[lang], url: `/${lang}` },
    { name: t.about.pageTitle, url: `/${lang}/about` },
  ];

  return (
    <>
      <StructuredData type="organization" lang={lang} />
      <StructuredData type="localBusiness" lang={lang} />
      <StructuredData type="breadcrumb" lang={lang} breadcrumbs={breadcrumbs} />
      <StructuredData type="howTo" lang={lang} howToSteps={howToSteps} />
      {t.about.faq?.items && t.about.faq.items.length > 0 ? (
        <StructuredData type="faq" lang={lang} faqs={t.about.faq.items} />
      ) : null}

      <main id="main-content">
        <section className="relative min-h-[100svh] overflow-hidden rounded-b-[28px] bg-black">
          <FullBleedHeroImage src={HERO_IMAGE} alt={headline.title} />
          <div className="absolute inset-0 z-10 bg-black/35" aria-hidden />
          <div
            className="absolute inset-0 z-10 bg-gradient-to-t from-black/92 via-black/50 to-black/10"
            aria-hidden
          />
          <div
            className="absolute inset-0 z-10 bg-gradient-to-r from-black/55 via-black/20 to-transparent md:from-black/50"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 z-[15]"
            style={{
              backgroundImage: `
                linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px),
                linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)
              `,
              backgroundSize: '48px 48px',
            }}
            aria-hidden
          />

          <div
            className={`relative z-20 grid min-h-[100svh] w-full pb-8 pt-20 sm:pb-10 sm:pt-24 lg:pt-28 ${SITE_PX}`}
            style={{ gridTemplateRows: '1fr auto' }}
          >
            <div className="flex min-h-0 flex-col justify-center">
              <div className="min-h-0 w-full max-w-[min(100%,56rem)]">
                <h1
                  className="font-black uppercase leading-[0.92] tracking-[-0.02em] text-white text-[clamp(1.85rem,7.4vw,2.65rem)] sm:text-[clamp(2.25rem,5.6vw,3.35rem)] md:text-5xl lg:text-6xl xl:text-[4.5rem] xl:leading-[0.9]"
                  style={montserrat}
                >
                  {headline.title}
                </h1>
                <p
                  className="mt-4 max-w-3xl text-sm leading-relaxed text-white/85 sm:mt-5 sm:text-base md:mt-6 md:text-lg lg:text-xl"
                  style={montserrat}
                >
                  {headline.sub}
                </p>
              </div>
            </div>

            <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:justify-end sm:gap-4">
              <Link
                href={`/${lang}/portfolio`}
                className={`group inline-flex min-h-[3.25rem] items-center justify-between gap-3 ${RADIUS_PILL} border border-white/75 bg-transparent py-2 pl-5 pr-1.5 text-white transition-colors hover:bg-white/10 sm:min-w-[14rem]`}
                style={sans}
              >
                <span className="text-sm font-bold sm:text-base">{t.nav.portfolio}</span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white text-white sm:h-11 sm:w-11">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.25" aria-hidden>
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
              </Link>
              <OrderCtaPill
                size="hero"
                label={t.about.homeCta.contactLabel}
                className="w-full max-w-full sm:w-auto"
              />
            </div>
          </div>
        </section>

        <section className={`bg-white pt-8 ${SITE_PX}`}>
          <div className={SITE_INNER_WIDE}>
            <Breadcrumbs
              variant="inline"
              items={[
                { name: BREADCRUMB_HOME[lang], href: `/${lang}` },
                { name: t.about.pageTitle },
              ]}
            />
            <PageHeroOverview text={headline.body} />
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-neutral-500 md:text-xl" style={sans}>
              {t.about.quote}
            </p>
          </div>
        </section>

        <section className={`bg-white ${SITE_SECTION_Y} ${SITE_PX}`}>
          <div className={SITE_INNER_WIDE}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-4 md:gap-5">
              {GALLERY.map((src, index) => (
                <div
                  key={src}
                  className={`relative aspect-[4/3] overflow-hidden ${RADIUS_SHELL} bg-neutral-100 ${
                    index === 1 ? 'sm:translate-y-3 md:translate-y-4' : ''
                  }`}
                >
                  <Image
                    src={src}
                    alt={headline.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 33vw"
                    quality={85}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={`bg-white ${SITE_SECTION_Y} ${SITE_PX}`}>
          <dl className={`grid grid-cols-2 gap-3 sm:gap-4 ${SITE_INNER_WIDE}`}>
            {[
              { value: t.about.whyUs.projectsValue, label: t.about.whyUs.projectsLabel },
              { value: t.about.whyUs.yearsValue, label: t.about.whyUs.yearsLabel },
            ].map((stat, index) => (
              <div
                key={`${stat.value}-${stat.label}`}
                className={`flex flex-col ${RADIUS_SHELL} border border-neutral-200/80 bg-neutral-50 p-4 sm:p-7`}
              >
                <div className="mb-3 sm:mb-5">
                  <ServicePrincipleKey number={index + 1} />
                </div>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <p
                    className="text-[clamp(1.5rem,4vw,3.25rem)] font-black leading-none tracking-tight text-neutral-900"
                    style={display}
                  >
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm leading-snug text-neutral-500 sm:text-base" style={sans}>
                    {stat.label}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={`bg-white ${SITE_SECTION_Y} ${SITE_PX}`} aria-labelledby="about-founder-name">
          <div className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-12 ${SITE_INNER_WIDE}`}>
            <div className={`relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden ${RADIUS_SHELL} bg-neutral-100 lg:mx-0 lg:max-w-none`}>
              <Image
                src="/other/roman-fedoniuk.webp"
                alt={t.about.founder.imageAlt}
                fill
                className="object-cover object-[center_25%]"
                sizes="(max-width: 1024px) 90vw, 40vw"
                quality={85}
              />
            </div>
            <div className="max-w-xl">
              <p className="mb-3 text-sm font-semibold tracking-wide text-neutral-500" style={sans}>
                {t.about.founder.role}
              </p>
              <h2
                id="about-founder-name"
                className="mb-5 text-[clamp(2rem,5vw,3.5rem)] font-black leading-[1.02] tracking-tight text-neutral-900"
                style={display}
              >
                {t.about.founder.name}
              </h2>
              <p className="text-lg leading-relaxed text-neutral-600 md:text-xl" style={sans}>
                {t.about.founder.bio}
              </p>
              <p className="mt-5 text-base leading-relaxed text-neutral-500 md:text-lg" style={sans}>
                {legalCopy.teamNote}
              </p>
              <div className="mt-8">
                <OrderCtaPill size="md" label={t.about.homeCta.contactLabel} className="w-full sm:w-auto" />
              </div>
            </div>
          </div>
        </section>

        <section className={`bg-white ${SITE_SECTION_Y} ${SITE_PX}`}>
          <div className={SITE_INNER_WIDE}>
            <AboutInfoCards copy={t.about.whyUs} lang={lang} contactHref={`/${lang}/contact`} />
            <p className="mt-6 text-base text-neutral-600 md:text-lg" style={sans}>
              {legalCopy.portfolioLead}
              <Link href={`/${lang}/portfolio`} className="font-semibold text-neutral-900 underline-offset-4 hover:underline">
                {t.nav.portfolio}
              </Link>
              {lang === 'uk' ? (
                <>
                  {' · '}
                  <Link href="/uk/blog" className="font-semibold text-neutral-900 underline-offset-4 hover:underline">
                    {legalCopy.blog}
                  </Link>
                </>
              ) : null}
            </p>
          </div>
        </section>

        <section className={`bg-white ${SITE_SECTION_Y} ${SITE_PX}`}>
          <div className={`max-w-3xl ${SITE_INNER_WIDE}`}>
            <p className="text-[clamp(1.5rem,3.4vw,2.35rem)] font-black leading-[1.15] tracking-tight text-neutral-900" style={display}>
              {t.about.pageIntro}
            </p>
            <p className="mt-5 text-base leading-relaxed text-neutral-600 md:text-lg" style={sans}>
              {t.about.photoMessage}
            </p>
          </div>
        </section>

        <ServiceSplitSection title={t.about.weDevelop}>
          <div className={cardGrid}>
            {developItems.map((item, index) => (
              <ServiceHomeCard key={item} number={index + 1} body={item} />
            ))}
          </div>
        </ServiceSplitSection>

        <ServiceSplitSection title={t.about.whyChoose}>
          <div className={cardGrid}>
            {advantageItems.map((item, index) => (
              <ServiceHomeCard key={item} number={index + 1} body={item} />
            ))}
          </div>
        </ServiceSplitSection>

        <ServiceSplitSection title={t.about.howItWorks}>
          <div className={cardGrid}>
            {processItems.map((step, index) => (
              <ServiceHomeCard key={step.title} number={index + 1} title={step.title} body={step.body} />
            ))}
          </div>
        </ServiceSplitSection>

        {showcaseCards.length > 0 ? (
          <PortfolioShowcaseScroller
            lang={lang}
            cards={showcaseCards}
            headingId="about-showcase-heading"
            heading={
              <h2
                id="about-showcase-heading"
                className="max-w-3xl text-[clamp(2rem,5vw,3.5rem)] font-black leading-[1.02] tracking-tight text-neutral-900"
                style={display}
              >
                {t.about.ourWork}
              </h2>
            }
            lead={
              <p className="max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg">
                {t.about.ourWorkDesc}
              </p>
            }
            viewAllHref={`/${lang}/portfolio`}
            viewAllLabel={t.portfolio.viewPortfolio}
            scrollPrevLabel={t.portfolio.homeScrollPrev ?? 'Previous'}
            scrollNextLabel={t.portfolio.homeScrollNext ?? 'Next'}
            categoryCopy={{
              filterWebsites: t.portfolio.filterWebsites,
              filterChatbots: t.portfolio.filterChatbots,
            }}
          />
        ) : null}

        <ServiceSplitSection title={t.about.services}>
          <p className="mb-6 text-base leading-relaxed text-neutral-600 md:text-lg" style={sans}>
            {t.about.servicesDesc}
          </p>
          <div className={cardGrid}>
            {serviceCards.map((card, index) => (
              <Link key={card.href} href={card.href} className="block h-full">
                <ServiceHomeCard number={index + 1} title={card.title} body={card.body} />
              </Link>
            ))}
          </div>
          <div className="mt-8">
            <Link
              href={`/${lang}/services`}
              className={`${RADIUS_PILL} inline-flex border border-neutral-200 bg-neutral-50 px-5 py-2.5 text-sm font-semibold text-neutral-900 transition hover:border-neutral-300`}
            >
              {t.services.mainTitle}
            </Link>
          </div>
        </ServiceSplitSection>

        <ServiceSplitSection title={legalCopy.title}>
          <dl className="grid gap-4 text-base text-neutral-700 md:grid-cols-2 md:text-lg">
            <div className={`${RADIUS_SHELL} border border-neutral-200/80 bg-neutral-50 p-5`}>
              <dt className="text-sm uppercase tracking-wider text-neutral-500">{legalCopy.provider}</dt>
              <dd className="mt-1 font-semibold text-neutral-900">{legal.companyName}</dd>
            </div>
            <div className={`${RADIUS_SHELL} border border-neutral-200/80 bg-neutral-50 p-5`}>
              <dt className="text-sm uppercase tracking-wider text-neutral-500">ЄДРПОУ</dt>
              <dd className="mt-1 font-semibold text-neutral-900">{legal.edrpou}</dd>
            </div>
            <div className={`${RADIUS_SHELL} border border-neutral-200/80 bg-neutral-50 p-5`}>
              <dt className="text-sm uppercase tracking-wider text-neutral-500">{legalCopy.address}</dt>
              <dd className="mt-1">{legalCopy.addressValue}</dd>
            </div>
            <div className={`${RADIUS_SHELL} border border-neutral-200/80 bg-neutral-50 p-5`}>
              <dt className="text-sm uppercase tracking-wider text-neutral-500">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${legal.email}`} className="font-semibold text-neutral-900 hover:underline">
                  {legal.email}
                </a>
              </dd>
            </div>
          </dl>
        </ServiceSplitSection>

        <SiteCtaBand
          title={t.about.homeCta.title}
          text={t.about.homeCta.text}
          contactLabel={t.about.homeCta.contactLabel}
          pricingLabel={t.about.homeCta.pricingLabel}
          portfolioLabel={t.about.homeCta.portfolioLabel}
          pricingHref={`/${lang}/pricing`}
          portfolioHref={`/${lang}/portfolio`}
          className="pt-10 md:pt-12"
        />

        {(t.about.faq?.items?.length ?? 0) > 0 ? (
          <FaqAccordion
            title={t.about.faq?.title || 'Часті запитання'}
            items={t.about.faq!.items}
            sectionClassName={SITE_PX}
          />
        ) : null}

        <ContactFormSection t={t} lang={lang} serviceName={headline.title} className="bg-white" />
      </main>
    </>
  );
}
