'use client';

import Link from 'next/link';
import PricingPlansGrid from '@/components/PricingPlansGrid';
import { useHomeModal } from '@/components/HomeModalProvider';
import { SITE_INNER_WIDE, SITE_PX } from '@/lib/siteLayout';
import { SERVICE_SECTION_Y, SITE_SECTION_Y, TYPE_DISPLAY_H2 } from '@/lib/siteUi';

type Plan = {
  name: string;
  price: string;
  popular?: boolean;
  description: string;
  features: string[];
  forWhom?: string;
};

type PricingData = {
  categoryLabel: string;
  title: string;
  subtitle: string;
  popularBadge: string;
  featuresLabel?: string;
  forWhomLabel?: string;
  contactNote: string;
  contactLink: string;
  contactSuffix: string;
  plans: Plan[];
};

interface PricingTableProps {
  pricing: PricingData;
  lang: string;
  onContactClick?: () => void;
  hideCategoryLabel?: boolean;
  embedded?: boolean;
  centerHeader?: boolean;
  homeStyle?: boolean;
}

export default function PricingTable({
  pricing,
  lang,
  onContactClick,
  hideCategoryLabel,
  embedded,
  centerHeader,
  homeStyle,
}: PricingTableProps) {
  const openFromShell = useHomeModal();
  const openModal = onContactClick ?? openFromShell;
  const sectionPad = embedded
    ? 'py-8 sm:py-10 px-0'
    : homeStyle
      ? `${SITE_SECTION_Y} ${SITE_PX}`
      : centerHeader
        ? `${SERVICE_SECTION_Y} ${SITE_PX}`
        : `py-10 sm:py-12 md:py-14 ${SITE_PX}`;

  return (
    <section className={`${sectionPad} bg-white`}>
      <div className={homeStyle ? SITE_INNER_WIDE : 'mx-auto w-full'}>
        <div
          className={`mb-8 sm:mb-10 ${
            homeStyle
              ? 'flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12'
              : centerHeader
                ? 'text-center'
                : ''
          }`}
        >
          {!hideCategoryLabel && (
            <div className="mb-4 flex items-center gap-4">
              <span className="text-xs font-black uppercase tracking-[0.3em] text-black">
                {pricing.categoryLabel}
              </span>
            </div>
          )}
          <div className={homeStyle ? 'max-w-[22ch] sm:max-w-[26ch]' : centerHeader ? 'mx-auto max-w-4xl' : ''}>
            <h2
              className={`text-neutral-900 ${
                homeStyle
                  ? 'text-balance text-[clamp(2rem,5vw,3.5rem)] font-black leading-[1.02] tracking-tight'
                  : `mb-4 ${TYPE_DISPLAY_H2}`
              }`}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {pricing.title}
            </h2>
          </div>
          <p
            className={`${
              homeStyle
                ? 'max-w-lg text-sm leading-relaxed text-neutral-600 sm:text-base md:text-lg lg:text-right'
                : `max-w-2xl text-lg text-gray-600 ${centerHeader ? 'mx-auto text-center' : ''}`
            }`}
          >
            {pricing.subtitle}
          </p>
        </div>

        <PricingPlansGrid
          plans={pricing.plans}
          popularLabel={pricing.popularBadge}
          appearance={homeStyle ? 'home' : 'default'}
        />

        <div className={`mt-10 sm:mt-12 ${homeStyle ? 'text-left' : 'text-center'}`}>
          <p className="text-base text-gray-600">
            {pricing.contactNote}{' '}
            {openModal ? (
              <button
                type="button"
                onClick={openModal}
                className="cursor-pointer font-semibold text-black underline hover:no-underline"
              >
                {pricing.contactLink}
              </button>
            ) : (
              <Link
                href={`/${lang}/contact`}
                className="font-semibold text-black underline hover:no-underline"
              >
                {pricing.contactLink}
              </Link>
            )}{' '}
            {pricing.contactSuffix}
          </p>
        </div>
      </div>
    </section>
  );
}
