import Image from 'next/image';
import Link from 'next/link';
import type { Language } from '@/components/translations';
import { SITE_INNER_WIDE, SITE_PX } from '@/lib/siteLayout';
import { RADIUS_PILL, RADIUS_SHELL, SITE_SECTION_Y } from '@/lib/siteUi';
import {
  getWebsiteServiceCaseStories,
  websiteCaseStoriesHeading,
} from '@/lib/websiteServiceCaseStories';

const labels: Record<'uk' | 'ru' | 'pl', { task: string; solution: string; result: string; open: string }> = {
  uk: { task: 'Задача', solution: 'Рішення', result: 'Результат', open: 'Відкрити кейс' },
  ru: { task: 'Задача', solution: 'Решение', result: 'Результат', open: 'Открыть кейс' },
  pl: { task: 'Zadanie', solution: 'Rozwiązanie', result: 'Efekt', open: 'Otwórz case' },
};

export default function ServiceWebsiteCaseStories({
  lang,
  cards,
}: {
  lang: Language;
  cards: Array<{ id: string; image: string; title: string }>;
}) {
  const stories = getWebsiteServiceCaseStories(lang, cards);
  if (stories.length === 0) return null;
  const heading = websiteCaseStoriesHeading(lang);
  const copy = labels[lang as 'uk' | 'ru' | 'pl'] ?? labels.uk;

  return (
    <section id="service-portfolio" className={`bg-white ${SITE_SECTION_Y} ${SITE_PX}`}>
      <div className={SITE_INNER_WIDE}>
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 lg:mb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h2
            className="max-w-[16ch] text-[clamp(2rem,5vw,3.5rem)] font-black leading-[1.02] tracking-tight text-neutral-900"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {heading.title}
          </h2>
          <p
            className="max-w-lg text-sm leading-relaxed text-neutral-600 sm:text-base md:text-lg lg:text-right"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            {heading.lead}
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          {stories.map((story) => (
            <article
              key={story.id}
              className={`overflow-hidden ${RADIUS_SHELL} border border-neutral-200/80 bg-neutral-50`}
            >
              <Link href={`/${lang}/portfolio/${story.id}`} className="block">
                <div className="relative aspect-[16/10] bg-neutral-200">
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 45vw"
                  />
                </div>
              </Link>
              <div className="space-y-3 p-6 md:p-7" style={{ fontFamily: 'var(--font-sans)' }}>
                <h3
                  className="text-[clamp(1.25rem,2.4vw,1.65rem)] font-black leading-[1.12] tracking-tight text-neutral-900"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {story.title}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-600 md:text-base">
                  <span className="font-semibold text-neutral-900">{copy.task}: </span>
                  {story.task}
                </p>
                <p className="text-sm leading-relaxed text-neutral-600 md:text-base">
                  <span className="font-semibold text-neutral-900">{copy.solution}: </span>
                  {story.solution}
                </p>
                <p className="text-sm leading-relaxed text-neutral-600 md:text-base">
                  <span className="font-semibold text-neutral-900">{copy.result}: </span>
                  {story.result}
                </p>
                <Link
                  href={`/${lang}/portfolio/${story.id}`}
                  className={`inline-flex ${RADIUS_PILL} border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-900 transition hover:border-neutral-300`}
                >
                  {copy.open}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
