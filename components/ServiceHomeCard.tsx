import type { ReactNode } from 'react';
import ServicePrincipleKey from '@/components/ServicePrincipleKey';
import { RADIUS_SHELL } from '@/lib/siteUi';

const display = { fontFamily: 'var(--font-display)' } as const;
const sans = { fontFamily: 'var(--font-sans)' } as const;

export default function ServiceHomeCard({
  number,
  title,
  body,
  children,
  className = '',
}: {
  number: number;
  title?: string;
  body?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <article
      className={`flex h-full flex-col ${RADIUS_SHELL} border border-neutral-200/80 bg-neutral-50 p-4 sm:p-7 md:p-8 ${className}`}
    >
      <div className="mb-3 sm:mb-5">
        <ServicePrincipleKey number={number} />
      </div>
      {title ? (
        <h3
          className="text-base font-black leading-[1.15] tracking-tight text-neutral-900 sm:text-[clamp(1.35rem,2.8vw,1.85rem)]"
          style={display}
        >
          {title}
        </h3>
      ) : null}
      {body ? (
        <div
          className={
            title
              ? 'mt-2 flex-1 text-xs leading-relaxed text-neutral-500 sm:mt-3 sm:text-base md:text-[1.05rem]'
              : 'flex-1 text-sm font-semibold leading-snug tracking-tight text-neutral-900 sm:text-xl'
          }
          style={title ? sans : display}
        >
          {body}
        </div>
      ) : null}
      {children}
    </article>
  );
}
