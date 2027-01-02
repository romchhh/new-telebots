'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { translations, Language } from './translations';
import OrderModal from './OrderModal';
import OrderCtaPill from '@/components/OrderCtaPill';
import SiteCtaBand from '@/components/SiteCtaBand';
import SuccessMessage from './SuccessMessage';
import FullBleedHeroImage from '@/components/FullBleedHeroImage';
import Breadcrumbs from '@/components/Breadcrumbs';
import ServiceHomeCard from '@/components/ServiceHomeCard';
import ServicePrincipleKey from '@/components/ServicePrincipleKey';
import ServiceSplitSection from '@/components/ServiceSplitSection';
import PortfolioShowcaseScroller, {
  PortfolioShowcaseHeading,
} from '@/components/PortfolioShowcaseScroller';
import { sendToTelegram } from '@/lib/telegram';
import { SITE_INNER_WIDE, SITE_PX } from '@/lib/siteLayout';
import { RADIUS_PILL, RADIUS_SHELL, SITE_SECTION_Y } from '@/lib/siteUi';
import { getCaseStudy, getCaseStudyCopy } from '@/lib/caseStudies';
import { getPortfolioCards } from '@/lib/portfolioCards';
import { getCaseData } from '@/lib/portfolioCases';
import CaseGallerySection from '@/components/CaseGallerySection';
import { CASE_GALLERY } from '@/lib/caseGallery';
import { BREADCRUMB_HOME } from '@/lib/breadcrumbLabels';

interface CasePageProps {
  caseId: string;
}

const display = { fontFamily: 'var(--font-display)' };
const sans = { fontFamily: 'var(--font-sans)' };
const montserrat = { fontFamily: 'var(--font-montserrat)' };

function copy(lang: Language, uk: string, en: string, pl: string, ru: string) {
  if (lang === 'en') return en;
  if (lang === 'pl') return pl;
  if (lang === 'ru') return ru;
  return uk;
}

function splitHighlightPhrases(highlights?: string, tags?: string[]) {
  const fromHighlights = (highlights || '')
    .split(/\s*[·•|,]\s*/)
    .map((item) => item.trim())
    .filter(Boolean);
  return [...fromHighlights, ...(tags || [])].filter(
    (item, index, list) => list.findIndex((other) => other.toLowerCase() === item.toLowerCase()) === index
  );
}

function caseChallengeHeading(lang: Language, projectName: string) {
  return copy(
    lang,
    `Завдання проєкту ${projectName}`,
    `Project challenge: ${projectName}`,
    `Wyzwanie projektu ${projectName}`,
    `Задача проекта ${projectName}`,
  );
}

function caseSolutionHeading(lang: Language, projectName: string) {
  return copy(
    lang,
    `Розробка рішення для ${projectName}`,
    `Solution built for ${projectName}`,
    `Rozwiązanie dla ${projectName}`,
    `Решение для ${projectName}`,
  );
}

export default function CasePage({ caseId }: CasePageProps) {
  const params = useParams();
  const langParam = params?.lang as string;
  const validLang = (['uk', 'en', 'pl', 'ru'].includes(langParam) ? langParam : 'uk') as Language;
  const t = translations[validLang];
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const caseData = getCaseData(validLang, caseId);
  const study = getCaseStudy(caseId);
  const studyCopy = getCaseStudyCopy(caseId, validLang);

  if (!caseData && !study) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="mb-4 text-2xl font-bold text-gray-900">
            {copy(validLang, 'Кейс не знайдено', 'Case not found', 'Przypadek nie znaleziony', 'Кейс не найден')}
          </h1>
          <Link href={`/${validLang}/portfolio`} className="text-brand hover:underline">
            {copy(validLang, 'Повернутися до кейсів', 'Back to cases', 'Powrót do realizacji', 'Вернуться к кейсам')}
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (data: {
    name: string;
    phone: string;
    request: string;
    formStartedAt?: number;
    hp_field_xb7?: string;
  }) => {
    const success = await sendToTelegram({
      name: data.name,
      phone: data.phone,
      request: data.request,
      caseId,
      formStartedAt: data.formStartedAt,
      hp_field_xb7: data.hp_field_xb7,
    });
    if (success) {
      setIsModalOpen(false);
      setIsSuccessOpen(true);
    } else {
      alert(
        copy(
          validLang,
          "Помилка відправки. Спробуйте ще раз або зв'яжіться з нами безпосередньо.",
          'Sending failed. Please try again or contact us directly.',
          'Błąd wysyłki. Spróbuj ponownie lub skontaktuj się z nami.',
          'Ошибка отправки. Попробуйте ещё раз или свяжитесь с нами напрямую.'
        )
      );
    }
  };

  const liveUrl = study?.liveUrl || caseData?.liveUrl;
  const mainImage = study?.mainImage || caseData?.mainImage || '/other/about-hero.png';
  const relatedLimitIds = new Set(['cosmy', 'flixmarket', 'lumen-crm', 'elf-duck-crm']);
  const relatedAll = getPortfolioCards(validLang)
    .filter((c) => c.id !== caseId)
    .sort((a, b) => {
      if (a.category === b.category) return 0;
      return a.category === 'websites' ? -1 : 1;
    });
  const related = relatedLimitIds.has(caseId)
    ? caseId === 'lumen-crm' || caseId === 'elf-duck-crm'
      ? relatedAll.filter((c) => c.id.endsWith('-crm')).slice(0, 4)
      : relatedAll
          .filter((c) => c.category === (study?.portfolioCategory || 'chatbots'))
          .slice(0, 4)
    : relatedAll;
  const sibling = study?.siblingCaseId
    ? getPortfolioCards(validLang).find((c) => c.id === study.siblingCaseId)
    : undefined;

  const title = studyCopy?.heroTitle || caseData?.title || caseId;
  const portfolioCard = getPortfolioCards(validLang).find((card) => card.id === caseId);
  const overview =
    studyCopy?.heroLead ||
    caseData?.description ||
    portfolioCard?.subtitle ||
    caseData?.subtitle ||
    '';
  // «Бренд — що це за проєкт»: бренд крупно, пояснення окремим рядком (текст H1 не змінюється)
  const [titleBrand, ...titleRest] = title.split(' — ');
  const titleKind = titleRest.join(' — ');
  const highlightPhrases = splitHighlightPhrases(portfolioCard?.highlights, portfolioCard?.tags);
  const gallery = CASE_GALLERY[caseId];
  // Великою цифрою показуємо лише справжні метрики; «1» та «↑» — це пункти, а не цифри
  const metrics = (studyCopy?.stats ?? []).filter((stat) => !['1', '↑'].includes(stat.value));
  const features = (studyCopy?.stats ?? []).filter((stat) => ['1', '↑'].includes(stat.value));
  const crumb = studyCopy?.breadcrumbLabel || caseData?.title || caseId;
  const visitLabel =
    studyCopy?.visitSite ||
    copy(validLang, 'Переглянути проєкт', 'Visit site', 'Zobacz projekt', 'Смотреть проект');
  const discussLabel = copy(
    validLang,
    'Обговорити проєкт',
    'Discuss a project',
    'Omówić projekt',
    'Обсудить проект'
  );

  return (
    <div className="min-h-screen bg-white">
      <section className="relative min-h-[100svh] overflow-hidden rounded-b-[28px] bg-black">
        <FullBleedHeroImage src={mainImage} alt={title} />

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
                {titleBrand}
                {titleKind ? (
                  <>
                    <span className="sr-only"> — </span>
                    <span className="mt-3 block max-w-2xl text-xl font-semibold normal-case leading-snug tracking-normal sm:text-2xl md:text-3xl">
                      {titleKind}
                    </span>
                  </>
                ) : null}
              </h1>
              {overview ? (
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg" style={sans}>
                  {overview}
                </p>
              ) : null}
            </div>
          </div>

          <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:justify-end sm:gap-4">
            {liveUrl ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`group inline-flex min-h-[3.25rem] items-center justify-between gap-3 ${RADIUS_PILL} border border-white/75 bg-transparent py-2 pl-5 pr-1.5 text-white transition-colors hover:bg-white/10 sm:min-w-[14rem]`}
                style={sans}
              >
                <span className="text-sm font-bold sm:text-base">{visitLabel}</span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white text-white sm:h-11 sm:w-11">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.25" aria-hidden>
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
              </a>
            ) : null}
            <OrderCtaPill
              size="hero"
              label={discussLabel}
              onClick={() => setIsModalOpen(true)}
              className="w-full max-w-full sm:w-auto"
            />
          </div>
        </div>
      </section>

      <div className={`bg-white pt-8 ${SITE_PX}`}>
        <div className={SITE_INNER_WIDE}>
          <Breadcrumbs
            variant="inline"
            items={[
              { name: BREADCRUMB_HOME[validLang], href: `/${validLang}` },
              { name: t.nav.portfolio, href: `/${validLang}/portfolio` },
              { name: crumb },
            ]}
          />
          {highlightPhrases.length ? (
            <ul className="mt-6 flex max-w-3xl flex-wrap gap-2">
              {highlightPhrases.map((item) => (
                <li
                  key={item}
                  className={`${RADIUS_PILL} border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-sm font-semibold text-neutral-900`}
                >
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>

      {metrics.length || features.length ? (
        <section className={`bg-white ${SITE_SECTION_Y} ${SITE_PX}`}>
          <div className={`flex flex-col gap-4 ${SITE_INNER_WIDE}`}>
            {metrics.length ? (
              <dl className="flex flex-col gap-4 sm:flex-row">
                {metrics.map((stat) => (
                  <div
                    key={`${stat.value}-${stat.label}`}
                    className={`flex flex-1 flex-col ${RADIUS_SHELL} border border-neutral-200/80 bg-neutral-50 p-6 sm:p-7`}
                  >
                    <dt className="order-2 mt-3 text-sm leading-snug text-neutral-500 sm:text-base" style={sans}>
                      {stat.label}
                    </dt>
                    <dd
                      className="text-[clamp(2rem,5vw,3.25rem)] font-black leading-none tracking-tight text-neutral-900"
                      style={display}
                    >
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {features.length ? (
              <ul className="grid gap-4 sm:grid-cols-2 [&>li:last-child:nth-child(odd)]:sm:col-span-2">
                {features.map((stat, index) => (
                  <li
                    key={stat.label}
                    className={`flex items-center gap-4 ${RADIUS_SHELL} border border-neutral-200/80 bg-neutral-50 p-5 sm:p-6`}
                  >
                    <ServicePrincipleKey number={index + 1} />
                    <p className="text-base font-semibold leading-snug text-neutral-900 first-letter:uppercase sm:text-lg" style={sans}>
                      {stat.label}
                    </p>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      ) : null}

      {studyCopy?.challenge ? (
        <ServiceSplitSection eyebrow={studyCopy.challenge.eyebrow} title={caseChallengeHeading(validLang, crumb)}>
          <p className="mb-6 text-lg leading-relaxed text-neutral-600 md:text-xl" style={sans}>
            {studyCopy.challenge.lead}
          </p>
          <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-6">
            {studyCopy.challenge.items.map((item, i) => (
              <ServiceHomeCard key={item} number={i + 1} body={item} />
            ))}
          </div>
        </ServiceSplitSection>
      ) : null}

      {studyCopy?.technologies ? (
        <ServiceSplitSection eyebrow={studyCopy.technologies.eyebrow} title={studyCopy.technologies.title}>
          <p className="mb-6 text-lg leading-relaxed text-neutral-600 md:text-xl" style={sans}>
            {studyCopy.technologies.lead}
          </p>
          <ul className="flex flex-col gap-3 sm:gap-4">
            {studyCopy.technologies.items.map((item, i) => (
              <li
                key={item}
                className={`flex items-start gap-4 ${RADIUS_SHELL} border border-neutral-200/80 bg-white p-5 sm:items-center sm:gap-5 sm:p-6`}
              >
                <span className="mt-0.5 text-sm font-semibold tabular-nums text-neutral-400 sm:mt-0" style={sans}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-base leading-relaxed text-neutral-700 sm:text-lg" style={sans}>
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </ServiceSplitSection>
      ) : null}

      {studyCopy?.solution ? (
        <ServiceSplitSection eyebrow={studyCopy.solution.eyebrow} title={caseSolutionHeading(validLang, crumb)}>
          <p className="mb-6 text-lg leading-relaxed text-neutral-600 md:text-xl" style={sans}>
            {studyCopy.solution.lead}
          </p>
          <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-6">
            {studyCopy.solution.items.map((item, i) => (
              <ServiceHomeCard key={item} number={i + 1} body={item} />
            ))}
          </div>
        </ServiceSplitSection>
      ) : null}

      <section className={`bg-white py-6 sm:py-8 md:py-10 ${SITE_PX}`}>
        <div className={SITE_INNER_WIDE}>
          <div className={`overflow-hidden ${RADIUS_SHELL} bg-neutral-100`}>
            <Image
              src={mainImage}
              alt={title}
              width={1600}
              height={1000}
              className="h-auto w-full"
              sizes="100vw"
              quality={85}
            />
          </div>
        </div>
      </section>

      {gallery ? <CaseGallerySection lang={validLang} name={crumb} gallery={gallery} /> : null}

      {studyCopy?.outcome ? (
        <ServiceSplitSection eyebrow={studyCopy.outcome.eyebrow} title={studyCopy.outcome.title}>
          <p className="text-lg leading-relaxed text-neutral-600 md:text-xl" style={sans}>
            {studyCopy.outcome.text}
          </p>
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-8 inline-flex ${RADIUS_PILL} border-2 border-neutral-900 px-6 py-3.5 text-sm font-bold uppercase tracking-[0.06em] text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white`}
              style={sans}
            >
              {visitLabel}
            </a>
          ) : null}
          {sibling ? (
            <p className="mt-6 text-base text-neutral-600" style={sans}>
              {copy(
                validLang,
                caseId === 'flixmarket'
                  ? 'Окремий продукт того ж бренду — сайт-каталог:'
                  : 'Окремий продукт того ж бренду — Telegram-бот:',
                caseId === 'flixmarket'
                  ? 'A separate product from the same brand — the catalog site:'
                  : 'A separate product from the same brand — the Telegram bot:',
                caseId === 'flixmarket'
                  ? 'Osobny produkt tej samej marki — strona-katalog:'
                  : 'Osobny produkt tej samej marki — bot Telegram:',
                caseId === 'flixmarket'
                  ? 'Отдельный продукт того же бренда — сайт-каталог:'
                  : 'Отдельный продукт того же бренда — Telegram-бот:'
              )}{' '}
              <Link
                href={`/${validLang}/portfolio/${sibling.id}`}
                className="font-semibold text-neutral-900 underline-offset-4 hover:underline"
              >
                {sibling.title}
              </Link>
            </p>
          ) : null}
        </ServiceSplitSection>
      ) : null}

      {related.length > 0 ? (
        <PortfolioShowcaseScroller
          lang={validLang}
          cards={related}
          sectionId="related-cases"
          headingId="related-cases-heading"
          heading={
            <PortfolioShowcaseHeading
              line1={
                studyCopy?.relatedTitle ||
                copy(validLang, 'Інші кейси', 'Other cases', 'Inne realizacje', 'Другие кейсы')
              }
            />
          }
          viewAllHref={`/${validLang}/portfolio`}
          viewAllLabel={
            studyCopy?.relatedCta ||
            t.portfolio.viewPortfolio ||
            copy(validLang, 'Усі кейси', 'All cases', 'Wszystkie case’y', 'Все кейсы')
          }
          scrollPrevLabel={t.portfolio.homeScrollPrev ?? 'Previous'}
          scrollNextLabel={t.portfolio.homeScrollNext ?? 'Next'}
          categoryCopy={{
            filterWebsites: t.portfolio.filterWebsites,
            filterChatbots: t.portfolio.filterChatbots,
          }}
        />
      ) : null}

      <SiteCtaBand
        title={t.about.homeCta.title}
        text={t.about.homeCta.text}
        contactLabel={t.about.homeCta.contactLabel}
        pricingLabel={t.about.homeCta.pricingLabel}
        portfolioLabel={t.about.homeCta.portfolioLabel}
        pricingHref={`/${validLang}/pricing`}
        portfolioHref={`/${validLang}/portfolio`}
        onContactClick={() => setIsModalOpen(true)}
        className="pt-10 md:pt-12"
      />

      <OrderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        serviceName={title}
        t={t}
        onSubmit={handleSubmit}
      />
      <SuccessMessage
        isOpen={isSuccessOpen}
        onClose={() => setIsSuccessOpen(false)}
        message={t.modal.success}
      />
    </div>
  );
}
