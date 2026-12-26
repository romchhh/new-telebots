import Link from 'next/link';
import Image from 'next/image';
import OrderCtaPill from '@/components/OrderCtaPill';
import StructuredData from '@/components/StructuredData';
import { translations, type Language } from '@/components/translations';
import { WHATSAPP_HREF, legal } from '@/lib/legal';
import { SITE_PX, SITE_CONTAINER, SITE_INNER_WIDE } from '@/lib/siteLayout';
import AboutHeadline from '@/components/AboutHeadline';
import AboutServiceTeasers from '@/components/AboutServiceTeasers';
import AboutInfoCards from '@/components/AboutInfoCards';
import SiteCtaBand from '@/components/SiteCtaBand';
import FaqAccordion from '@/components/FaqAccordion';
import { FaTelegramPlane, FaWhatsapp } from 'react-icons/fa';
import { BREADCRUMB_HOME } from '@/lib/breadcrumbLabels';

export default function AboutPageClient({ lang }: { lang: Language }) {
  const t = translations[lang];

  const howToSteps = [
    { name: t.about.process.step1.split('.')[0], text: t.about.process.step1 },
    { name: t.about.process.step2.split('.')[0], text: t.about.process.step2 },
    { name: t.about.process.step3.split('.')[0], text: t.about.process.step3 },
    { name: t.about.process.step4.split('.')[0], text: t.about.process.step4 },
    { name: t.about.process.step5.split('.')[0], text: t.about.process.step5 },
  ];

  return (
    <>
      <StructuredData type="organization" lang={lang} />
      <StructuredData type="localBusiness" lang={lang} />
      <StructuredData
        type="breadcrumb"
        lang={lang}
        breadcrumbs={[
          { name: BREADCRUMB_HOME[lang], url: `/${lang}` },
          { name: t.about.pageTitle, url: `/${lang}/about` },
        ]}
      />
      <StructuredData
        type="howTo"
        lang={lang}
        howToSteps={howToSteps}
      />
      {t.about.faq?.items && t.about.faq.items.length > 0 && (
        <StructuredData type="faq" lang={lang} faqs={t.about.faq.items} />
      )}
        <main id="main-content">
      {/* Hero з фото та цитатою */}
      <div className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center overflow-hidden -mt-16 pt-16">
        <div className="absolute inset-0">
          <Image
            src="/other/about-hero-macbook.jpg"
            alt="TeleBots — робоче місце команди розробки"
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.28]"
          style={{
            backgroundImage: `
              linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px),
              linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
          }}
          aria-hidden
        />
        <div className="pointer-events-none absolute -right-20 top-1/3 h-[min(65vw,520px)] w-[min(65vw,520px)] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.12)_0%,transparent_70%)] blur-3xl" aria-hidden />
        <div className={`relative z-10 py-24 md:py-32 ${SITE_CONTAINER}`}>
          <div className="mx-auto max-w-5xl">
            <blockquote>
              <p className="text-2xl md:text-3xl lg:text-4xl font-black leading-relaxed italic text-white drop-shadow-lg">
                <span className="text-5xl md:text-7xl lg:text-8xl text-white/40 font-black leading-none" style={{ fontFamily: 'serif' }}>&ldquo;</span>
                {t.about.quote}
                <span className="text-5xl md:text-7xl lg:text-8xl text-white/40 font-black leading-none" style={{ fontFamily: 'serif' }}>&rdquo;</span>
              </p>
            </blockquote>
          </div>
        </div>
      </div>

      {/* Основний блок під цитатою */}
      <section className={`bg-white py-12 md:py-16 lg:py-20 ${SITE_PX}`}>
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-12 min-w-0 md:mb-16 lg:mb-20">
            <div className="flex flex-col gap-10 md:flex-row md:items-stretch md:justify-between md:gap-8 lg:gap-10 xl:gap-12">
              <div className="min-w-0 w-full flex-1 md:min-w-0 md:pr-4 lg:pr-8 xl:pr-10">
                <AboutHeadline headline={t.about.headline} />
              </div>
              <AboutServiceTeasers t={t} lang={lang} />
            </div>
          </div>
        </div>
      </section>

      {/* CEO / засновник */}
      <section className={`border-t border-gray-100 bg-white pb-16 md:pb-24 ${SITE_PX}`} aria-labelledby="about-founder-name">
        <div className={`${SITE_INNER_WIDE}`}>
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-2xl bg-zinc-100 md:mx-0 md:max-w-none">
              <Image
                src="/other/roman-fedoniuk.webp"
                alt={t.about.founder.imageAlt}
                fill
                className="object-cover object-[center_25%]"
                sizes="(max-width: 768px) 90vw, 40vw"
                quality={82}
              />
            </div>
            <div className="max-w-xl">
              <p className="mb-3 text-sm font-semibold tracking-wide text-gray-500">
                {t.about.founder.role}
              </p>
              <h2
                id="about-founder-name"
                className="mb-5 text-3xl font-black tracking-tight text-black md:text-4xl lg:text-5xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {t.about.founder.name}
              </h2>
              <p className="text-lg leading-relaxed text-gray-700 md:text-xl md:leading-[1.65]">
                {t.about.founder.bio}
              </p>
              <p className="mt-5 text-base leading-relaxed text-gray-600">
                {lang === 'en'
                  ? 'TeleBots is run by Roman Fedoniuk as a sole proprietorship. The team covers development, UI/UX and launch — without a separate design vendor in the middle.'
                  : lang === 'pl'
                    ? 'TeleBots prowadzi Roman Fedoniuk jako jednoosobowa działalność. W zespole są development i UI/UX — od briefu do startu, bez osobnej agencji „w środku”.'
                    : lang === 'ru'
                      ? 'TeleBots ведёт Роман Федонюк как ФОП. В команде разработка и UI/UX — от брифа до запуска, без отдельного подрядчика посередине.'
                      : 'TeleBots веде Роман Федонюк як ФОП. У команді розробка і UI/UX — від брифу до запуску, без окремого підрядника посередині.'}
              </p>
              <div className="mt-8">
                <OrderCtaPill size="sm" label={t.modal.title} className="w-full sm:w-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Фото + сітка — як на головній (AboutSection): на фото stats.cta, ourWorkDesc у першій колонці */}
      <section className={`relative bg-white pb-20 md:pb-28 lg:pb-36 ${SITE_PX}`}>
        <div className={SITE_INNER_WIDE}>
          <div className="relative mb-6 overflow-hidden rounded-2xl md:mb-20">
            <div className="relative h-[200px] w-full sm:h-[220px] md:h-[240px] lg:h-[260px]">
              <Image
                src="/other/about-hero.png"
                alt="Команда TeleBots: робочий процес розробки сайтів і Telegram-ботів"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 90vw"
                priority
              />
              <div
                className="pointer-events-none absolute inset-0 w-full"
                style={{
                  background:
                    'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.25) 100%)',
                }}
                aria-hidden
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 py-4 md:gap-5 md:px-10">
                <p
                  className="max-w-3xl text-center text-sm font-semibold leading-snug tracking-[0.01em] text-white sm:text-base md:max-w-4xl md:text-lg md:font-bold lg:text-xl"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    textShadow: '0 2px 16px rgba(0,0,0,0.4), 0 1px 3px rgba(0,0,0,0.3)',
                  }}
                >
                  {t.about.photoMessage}
                </p>
                <div className="hidden w-full max-w-sm md:block">
                  <OrderCtaPill
                    size="sm"
                    label={t.modal.title}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mb-16 flex justify-center md:hidden">
            <OrderCtaPill
              size="md"
              label={t.modal.title}
              elevated
              className="w-full max-w-md"
            />
          </div>

          <AboutInfoCards copy={t.about.whyUs} lang={lang} contactHref={`/${lang}/contact`} />
          <p className="mt-6 text-base text-gray-600 md:text-lg">
            {lang === 'en' ? 'See the work behind the 200+ projects: ' : lang === 'pl' ? 'Zobacz realizacje stojące za 200+ projektami: ' : lang === 'ru' ? 'Смотрите работы за цифрой 200+: ' : 'Дивіться роботи за цифрою 200+: '}
            <Link href={`/${lang}/portfolio`} className="font-semibold text-black underline-offset-4 hover:underline">
              {t.nav.portfolio}
            </Link>
            {lang === 'uk' ? (
              <>
                {' · '}
                <Link href="/uk/blog" className="font-semibold text-black underline-offset-4 hover:underline">
                  блог
                </Link>
              </>
            ) : null}
          </p>
        </div>
      </section>

      <section className={`border-t border-gray-100 bg-white py-12 md:py-16 ${SITE_PX}`}>
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-sm font-bold uppercase tracking-[0.3em] text-black">
            {lang === 'en' ? 'Company details' : lang === 'pl' ? 'Dane firmy' : lang === 'ru' ? 'Реквизиты' : 'Реквізити'}
          </h2>
          <dl className="grid gap-4 text-base text-gray-700 md:grid-cols-2 md:text-lg">
            <div>
              <dt className="text-sm uppercase tracking-wider text-gray-500">
                {lang === 'pl' ? 'Wykonawca' : lang === 'en' ? 'Provider' : 'Виконавець'}
              </dt>
              <dd className="mt-1 font-semibold text-black">{legal.companyName}</dd>
            </div>
            <div>
              <dt className="text-sm uppercase tracking-wider text-gray-500">ЄДРПОУ</dt>
              <dd className="mt-1 font-semibold text-black">{legal.edrpou}</dd>
            </div>
            <div>
              <dt className="text-sm uppercase tracking-wider text-gray-500">
                {lang === 'pl' ? 'Adres' : lang === 'en' ? 'Address' : 'Адреса'}
              </dt>
              <dd className="mt-1">{lang === 'pl' ? 'Warszawa, Polska · adres prawny: Kijów, Ukraina' : legal.legalAddress}</dd>
            </div>
            <div>
              <dt className="text-sm uppercase tracking-wider text-gray-500">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${legal.email}`} className="font-semibold text-black hover:underline">
                  {legal.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>
      
      <section className={`bg-gray-50 py-12 md:py-16 lg:py-20 ${SITE_PX}`}>
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 md:mb-12">
            <p className="max-w-3xl text-2xl font-normal leading-[1.6] text-gray-800 md:text-3xl lg:text-4xl">
              {t.about.pageIntro}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20">
            <div>
              <h2 className="text-sm font-bold text-black tracking-[0.3em] uppercase mb-8">
                {t.about.weDevelop}
              </h2>
              <ul className="space-y-4">
                {[
                  t.about.weDevelopServices.telegramBots,
                  t.about.weDevelopServices.chatbots,
                  t.about.weDevelopServices.websites,
                  t.about.weDevelopServices.parsers,
                  t.about.weDevelopServices.funnels,
                  t.about.weDevelopServices.leadGen,
                  t.about.weDevelopServices.ecommerce,
                  t.about.weDevelopServices.ai,
                  t.about.weDevelopServices.design,
                ].map((text, i) => (
                  <li key={i} className="flex gap-3 text-gray-700 text-lg md:text-xl leading-[1.7]">
                    <span className="text-black font-bold mt-1">—</span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-bold text-black tracking-[0.3em] uppercase mb-8">
                {t.about.whyChoose}
              </h2>
              <ul className="space-y-4">
                {[
                  t.about.advantages.experience,
                  t.about.advantages.designer,
                  t.about.advantages.crm,
                  t.about.advantages.stores,
                  t.about.advantages.payments,
                  t.about.advantages.speed,
                  t.about.advantages.individual,
                ].map((text, i) => (
                  <li key={i} className="flex gap-3 text-gray-700 text-lg md:text-xl leading-[1.7]">
                    <span className="text-black font-bold mt-1">—</span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={`bg-white pb-16 pt-12 md:pb-20 md:pt-16 ${SITE_PX}`}>
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-12 lg:mb-16">
            <h2 className="mb-8 text-sm font-bold uppercase tracking-[0.3em] text-black">
              {t.about.howItWorks}
            </h2>
            <div className="space-y-6">
              {[
                t.about.process.step1,
                t.about.process.step2,
                t.about.process.step3,
                t.about.process.step4,
                t.about.process.step5,
              ].map((step, i) => (
                <div key={i} className="flex gap-6 items-start group">
                  <span className="flex-shrink-0 w-12 h-12 rounded-full bg-black text-white flex items-center justify-center text-base font-bold">
                    {i + 1}
                  </span>
                  <p className="text-gray-700 text-lg md:text-xl leading-[1.75] pt-1.5 group-hover:text-black transition-colors">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Секція Що ми робимо? */}
          <div className="mb-12 lg:mb-16">
            <h2 className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-black">
              {t.about.services}
            </h2>
            <p className="mb-8 max-w-2xl text-xl leading-[1.7] text-gray-600 md:text-2xl">
              {t.about.servicesDesc}
            </p>
            <div className="mb-12 grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
              <Link href={`/${lang}/services/websites`} className="group block rounded-2xl bg-gray-50 p-6 transition-colors hover:bg-gray-100 md:p-8">
                <h3 className="mb-4 text-xl font-semibold text-black group-hover:text-gray-800">
                  {t.services.websites}
                </h3>
                <p className="mb-6 line-clamp-3 text-lg leading-[1.65] text-gray-600">
                  {t.services.websitesDesc}
                </p>
                <span className="inline-flex items-center gap-2 text-base font-medium uppercase tracking-wider text-black">
                  {t.services.learnMore}
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
              <Link href={`/${lang}/services/chatbots`} className="group block rounded-2xl bg-gray-50 p-6 transition-colors hover:bg-gray-100 md:p-8">
                <h3 className="mb-4 text-xl font-semibold text-black group-hover:text-gray-800">
                  {t.services.chatbots}
                </h3>
                <p className="mb-6 line-clamp-3 text-lg leading-[1.65] text-gray-600">
                  {t.services.chatbotsDesc}
                </p>
                <span className="inline-flex items-center gap-2 text-base font-medium uppercase tracking-wider text-black">
                  {t.services.learnMore}
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
              <Link href={`/${lang}/services/apps`} className="group block rounded-2xl bg-gray-50 p-6 transition-colors hover:bg-gray-100 md:p-8">
                <h3 className="mb-4 text-xl font-semibold text-black group-hover:text-gray-800">
                  {t.services.appsPage.title}
                </h3>
                <p className="mb-6 line-clamp-3 text-lg leading-[1.65] text-gray-600">
                  {t.services.appsPage.subtitle}
                </p>
                <span className="inline-flex items-center gap-2 text-base font-medium uppercase tracking-wider text-black">
                  {t.services.learnMore}
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
              <Link href={`/${lang}/services/design`} className="group block rounded-2xl bg-gray-50 p-6 transition-colors hover:bg-gray-100 md:p-8">
                <h3 className="mb-4 text-xl font-semibold text-black group-hover:text-gray-800">
                  {t.services.designService}
                </h3>
                <p className="mb-6 line-clamp-3 text-lg leading-[1.65] text-gray-600">
                  {t.services.designServiceDesc}
                </p>
                <span className="inline-flex items-center gap-2 text-base font-medium uppercase tracking-wider text-black">
                  {t.services.learnMore}
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
              <Link href={`/${lang}/solutions/data-parsers`} className="group block rounded-2xl bg-gray-50 p-6 transition-colors hover:bg-gray-100 md:p-8">
                <h3 className="mb-4 text-xl font-semibold text-black group-hover:text-gray-800">
                  {t.services.parsers}
                </h3>
                <p className="mb-6 line-clamp-3 text-lg leading-[1.65] text-gray-600">
                  {t.services.parsersDesc}
                </p>
                <span className="inline-flex items-center gap-2 text-base font-medium uppercase tracking-wider text-black">
                  {t.services.learnMore}
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </div>
            <Link
              href={`/${lang}/services`}
              className="inline-flex items-center justify-center bg-black text-white px-10 py-5 hover:bg-gray-800 transition-colors rounded-full font-medium text-base md:text-lg"
            >
              {t.services.mainTitle}
            </Link>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 pt-20 sm:flex-row sm:gap-6">
            <Link
              href={`/${lang}/contact`}
              className="inline-flex items-center justify-center bg-black text-white px-10 py-5 hover:bg-gray-800 transition-colors rounded-full font-medium text-base md:text-lg uppercase tracking-wider w-full sm:w-auto"
            >
              {t.about.getInTouch}
            </Link>
            <a
              href="https://t.me/telebotsnowayrm"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-black text-white px-10 py-5 hover:bg-gray-800 transition-colors rounded-full font-medium text-base md:text-lg uppercase tracking-wider w-full sm:w-auto"
            >
              <FaTelegramPlane className="w-6 h-6 flex-shrink-0" aria-hidden />
              {t.contact.telegram}
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-black text-white px-10 py-5 hover:bg-gray-800 transition-colors rounded-full font-medium text-base md:text-lg uppercase tracking-wider w-full sm:w-auto"
            >
              <FaWhatsapp className="w-6 h-6 flex-shrink-0" aria-hidden />
              {t.contact.whatsapp}
            </a>
          </div>
        </div>
      </section>

      <SiteCtaBand
        title={t.about.homeCta.title}
        text={t.about.homeCta.text}
        contactLabel={t.about.homeCta.contactLabel}
        pricingLabel={t.about.homeCta.pricingLabel}
        portfolioLabel={t.about.homeCta.portfolioLabel}
        pricingHref={`/${lang}/pricing`}
        portfolioHref={`/${lang}/portfolio`}
      />

      {(t.about.faq?.items?.length ?? 0) > 0 ? (
        <FaqAccordion
          title={t.about.faq?.title || 'Часті запитання'}
          items={t.about.faq!.items}
          sectionClassName={SITE_PX}
        />
      ) : null}
        </main>
    </>
  );
}

