import Image from 'next/image';

import type { CaseGallery } from '@/lib/caseGallery';
import type { Language } from '@/components/translations';
import { SITE_INNER_WIDE, SITE_PX } from '@/lib/siteLayout';
import { RADIUS_SHELL, SITE_SECTION_Y } from '@/lib/siteUi';

const COPY: Record<Language, { title: string; desktop: string; mobile: string; onPhone: string }> = {
  uk: { title: 'Проєкт на екранах', desktop: 'екран на комп’ютері', mobile: 'екран на телефоні', onPhone: 'На телефоні' },
  en: { title: 'The project on screen', desktop: 'desktop screen', mobile: 'mobile screen', onPhone: 'On a phone' },
  pl: { title: 'Projekt na ekranach', desktop: 'widok na komputerze', mobile: 'widok na telefonie', onPhone: 'Na telefonie' },
  ru: { title: 'Проект на экранах', desktop: 'экран на компьютере', mobile: 'экран на телефоне', onPhone: 'На телефоне' },
};

export default function CaseGallerySection({
  lang,
  name,
  gallery,
}: {
  lang: Language;
  name: string;
  gallery: CaseGallery;
}) {
  const text = COPY[lang];
  const { desktop, mobile } = gallery;

  return (
    <section className={`bg-white ${SITE_SECTION_Y} ${SITE_PX}`} aria-labelledby="case-gallery-heading">
      <div className={SITE_INNER_WIDE}>
        <h2
          id="case-gallery-heading"
          className="text-3xl font-black uppercase leading-none tracking-tight text-neutral-900 sm:text-4xl md:text-5xl"
          style={{ fontFamily: 'var(--font-montserrat)' }}
        >
          {text.title}
        </h2>

        <div className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-2">
          {desktop.map((src, index) => (
            <div
              key={src}
              className={`overflow-hidden ${RADIUS_SHELL} border border-neutral-200/80 bg-neutral-100 ${
                // непарна кількість — перший кадр на всю ширину, щоб не лишалось «дірки»
                desktop.length % 2 === 1 && index === 0 ? 'md:col-span-2' : ''
              }`}
            >
              <Image
                src={src}
                alt={`${name} — ${text.desktop} ${index + 1}`}
                width={1440}
                height={900}
                className="h-auto w-full"
                sizes={desktop.length % 2 === 1 && index === 0 ? '100vw' : '(min-width: 768px) 50vw, 100vw'}
              />
            </div>
          ))}
        </div>

        {mobile.length ? (
          <>
            <h3
              className="mt-10 text-xl font-bold text-neutral-900 sm:text-2xl"
              style={{ fontFamily: 'var(--font-montserrat)' }}
            >
              {text.onPhone}
            </h3>
            <div className="mt-5 flex flex-wrap justify-center gap-3 sm:gap-6">
              {mobile.map((src, index) => (
                <div
                  key={src}
                  className="w-[calc(50%-0.375rem)] max-w-[17rem] overflow-hidden rounded-[22px] border-[6px] border-neutral-900 bg-neutral-900 sm:rounded-[32px] sm:border-8"
                >
                  <Image
                    src={src}
                    alt={`${name} — ${text.mobile} ${index + 1}`}
                    width={585}
                    height={1266}
                    className="h-auto w-full rounded-[16px] sm:rounded-[24px]"
                    sizes="(min-width: 640px) 272px, 50vw"
                  />
                </div>
              ))}
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
