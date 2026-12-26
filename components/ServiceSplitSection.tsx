import type { ReactNode } from 'react';
import { SITE_INNER_WIDE, SITE_PX } from '@/lib/siteLayout';
import { SITE_SECTION_Y } from '@/lib/siteUi';

const display = { fontFamily: 'var(--font-display)' } as const;
const sans = { fontFamily: 'var(--font-sans)' } as const;

export default function ServiceSplitSection({
  id,
  eyebrow,
  title,
  children,
  className = '',
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative bg-white ${SITE_SECTION_Y} ${SITE_PX} ${className}`}>
      <div
        className={`grid gap-10 lg:grid-cols-[minmax(0,34%)_minmax(0,66%)] lg:items-start lg:gap-10 xl:grid-cols-[minmax(0,32%)_minmax(0,68%)] xl:gap-14 ${SITE_INNER_WIDE}`}
      >
        <div className="lg:sticky lg:top-28 lg:max-w-md lg:self-start xl:max-w-lg">
          {eyebrow ? (
            <p className="mb-4 text-sm font-normal lowercase text-neutral-400 sm:text-base" style={sans}>
              {eyebrow}
            </p>
          ) : null}
          <h2
            className="text-[clamp(2rem,6vw,3.5rem)] font-black leading-[1.08] tracking-tight text-neutral-900"
            style={display}
          >
            {title}
          </h2>
        </div>
        <div className="w-full min-w-0">{children}</div>
      </div>
    </section>
  );
}
