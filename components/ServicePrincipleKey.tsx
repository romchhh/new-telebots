import { RADIUS_CARD } from '@/lib/siteUi';

const KEY_VARIANTS = ['pink', 'dark', 'light'] as const;

export default function ServicePrincipleKey({ number }: { number: number }) {
  const variant = KEY_VARIANTS[(number - 1) % KEY_VARIANTS.length];
  const styles = {
    pink: 'bg-brand-light text-neutral-900 shadow-[0_5px_0_var(--brand),0_8px_20px_rgba(244,114,182,0.35)]',
    dark: 'bg-neutral-900 text-white shadow-[0_5px_0_#1a1a1a,0_8px_20px_rgba(0,0,0,0.2)]',
    light:
      'bg-white text-neutral-900 border border-neutral-200 shadow-[0_5px_0_#d4d4d4,0_8px_16px_rgba(0,0,0,0.08)]',
  };

  return (
    <span
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center ${RADIUS_CARD} text-base font-bold sm:h-14 sm:w-14 sm:text-2xl ${styles[variant]}`}
      aria-hidden
    >
      {number}
    </span>
  );
}
