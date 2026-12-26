'use client';

import { RADIUS_PILL, RADIUS_SHELL } from '@/lib/siteUi';

export type PricingPlanCard = {
  name: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
};

const headingStyle = { fontFamily: 'var(--font-display)' };

interface PricingPlansGridProps {
  plans: PricingPlanCard[];
  popularLabel?: string;
  className?: string;
  appearance?: 'default' | 'home';
}

/** Три колонки тарифів — як у блозі /uk/blog/skilky-koshtuye-sayt */
export default function PricingPlansGrid({
  plans,
  popularLabel = 'Popular',
  className = '',
  appearance = 'default',
}: PricingPlansGridProps) {
  const isHome = appearance === 'home';

  return (
    <div className={`grid gap-4 sm:grid-cols-1 md:grid-cols-3 md:gap-5 lg:gap-6 ${className}`}>
      {plans.map((plan) => (
        <div
          key={plan.name}
          className={`relative ${isHome ? `${RADIUS_SHELL} p-6 sm:p-7 md:p-8` : 'rounded-2xl p-6 md:p-7'} border ${
            plan.popular
              ? 'border-black bg-black text-white shadow-lg'
              : isHome
                ? 'border-neutral-200/80 bg-neutral-50'
                : 'border-gray-200 bg-white'
          }`}
        >
          {plan.popular && (
            <span
              className={`absolute -top-3 left-1/2 -translate-x-1/2 ${RADIUS_PILL} bg-brand px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-neutral-900`}
            >
              {popularLabel}
            </span>
          )}
          <h3
            className={`text-sm font-bold uppercase tracking-[0.15em] ${
              plan.popular ? 'text-gray-300' : 'text-gray-500'
            }`}
          >
            {plan.name}
          </h3>
          <p
            className={`mt-2 font-black ${isHome ? 'text-[clamp(1.75rem,3vw,2.35rem)]' : 'text-3xl'} ${
              plan.popular ? 'text-white' : 'text-black'
            }`}
            style={headingStyle}
          >
            {plan.price}
          </p>
          <p
            className={`mt-3 text-sm leading-relaxed ${plan.popular ? 'text-gray-300' : 'text-gray-600'}`}
          >
            {plan.description}
          </p>
          <ul className={`mt-5 space-y-2 text-sm ${plan.popular ? 'text-gray-200' : 'text-gray-700'}`}>
            {plan.features.map((f, fi) => (
              <li key={fi} className="flex gap-2">
                <span aria-hidden>—</span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
