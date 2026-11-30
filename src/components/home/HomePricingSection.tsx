import React, { useState } from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import { Check, ArrowRight } from 'lucide-react';

export const HomePricingSection: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'halfYearly'>('monthly');

  const plans = [
    {
      name: 'Free Trial / Pilot',
      badge: 'Evaluation Tier',
      priceMonthly: '$0',
      priceHalfYearly: '$0',
      period: '14-Day Free Trial',
      description: 'Ideal for evaluating QR code review collection in a single location.',
      buttonText: 'Start Free 14-Day Trial',
      buttonVariant: 'secondary' as const,
      popular: false,
      features: [
        '1 Location / Storefront setup',
        'Up to [100 Scans / mo placeholder]',
        'Standard QR code vector design',
        'AI review drafting assistant',
        'Google Review 1-tap redirection',
        'Basic weekly email summary',
      ],
    },
    {
      name: 'Growth & Professional',
      badge: 'Most Popular',
      priceMonthly: '$49',
      priceHalfYearly: '$39',
      period: '/ month [Editable placeholder]',
      description: 'Complete reputation automation for busy restaurants, clinics, and retail.',
      buttonText: 'Get Started with Growth',
      buttonVariant: 'primary' as const,
      popular: true,
      features: [
        'Up to [3 Locations placeholder]',
        'Unlimited QR scans & feedback',
        'Custom branded standee designs',
        'AI review draft personalization',
        'Private sub-4 star feedback shield',
        'Unified multi-channel inbox',
        '1-Click AI response copilot',
        'Real-time SMS & email alerts',
      ],
    },
    {
      name: 'Multi-Location Enterprise',
      badge: 'Scale & Franchises',
      priceMonthly: 'Custom',
      priceHalfYearly: 'Custom',
      period: 'Custom Quote [Placeholder]',
      description: 'For franchise networks, multi-regional operators, and large hospitality groups.',
      buttonText: 'Contact Enterprise Sales',
      buttonVariant: 'secondary' as const,
      popular: false,
      features: [
        'Unlimited Storefronts & Franchises',
        'Dedicated acrylic/NFC standee proofs',
        'Custom domain review URLs',
        'POS & CRM API integration',
        'Granular staff & table attribution',
        'Dedicated account manager',
        'Custom SLA & enterprise invoicing',
      ],
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-brand-offwhite border-y border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="TRANSPARENT PRICING"
          title="Predictable Plans for Every Stage of Growth"
          subtitle="Start with our 14-day risk-free trial. Upgrade, downgrade, or switch billing terms anytime with zero hidden fees."
          align="center"
          size="md"
        />

        {/* Billing Cycle Toggle */}
        <div className="mt-8 sm:mt-10 flex items-center justify-center">
          <div className="inline-flex items-center gap-1.5 p-1 rounded-2xl bg-white border border-brand-border shadow-xs">
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${
                billingCycle === 'monthly'
                  ? 'bg-brand-emerald text-white shadow-xs'
                  : 'text-brand-charcoal hover:text-brand-emerald'
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('halfYearly')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all duration-200 active:scale-[0.98] ${
                billingCycle === 'halfYearly'
                  ? 'bg-brand-emerald text-white shadow-xs'
                  : 'text-brand-charcoal hover:text-brand-emerald'
              }`}
            >
              <span>Half-Yearly Billing</span>
              <span className="text-[10px] font-bold text-brand-emerald bg-brand-emerald-light px-2 py-0.5 rounded-full">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`pricing-card-interactive rounded-3xl p-6 sm:p-8 flex flex-col relative ${
                plan.popular
                  ? 'bg-white border-2 border-brand-emerald shadow-popular-base ring-1 ring-brand-emerald/20 hover:shadow-card-emboss-popular hover:border-brand-emerald hover:ring-2 hover:ring-brand-emerald/30 z-10'
                  : 'bg-white border border-brand-border shadow-subtle hover:border-brand-emerald/40 hover:shadow-card-emboss z-0'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-brand-emerald text-white text-[11px] font-bold rounded-full uppercase tracking-wider shadow-sm">
                  {plan.badge}
                </div>
              )}

              <div className="pb-6 border-b border-brand-border">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-brand-charcoal">{plan.name}</h3>
                  {!plan.popular && (
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-brand-offwhite text-brand-grey border border-brand-border">
                      {plan.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-brand-grey min-h-[36px]">{plan.description}</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl sm:text-4xl font-extrabold text-brand-charcoal">
                    {billingCycle === 'monthly' ? plan.priceMonthly : plan.priceHalfYearly}
                  </span>
                  <span className="text-xs text-brand-grey font-medium">{plan.period}</span>
                </div>
              </div>

              <div className="py-6 space-y-3 flex-1">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-charcoal block">
                  Included Features:
                </span>
                <ul className="space-y-2.5">
                  {plan.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs text-brand-charcoal">
                      <Check className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 mt-auto">
                <Button
                  to="/contact-us"
                  variant={plan.buttonVariant}
                  size="md"
                  fullWidth
                  iconRight={<ArrowRight className="w-4 h-4" />}
                >
                  {plan.buttonText}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA to Full Pricing Page */}
        <div className="mt-12 text-center">
          <Button
            to="/pricing"
            variant="secondary"
            size="md"
            iconRight={<ArrowRight className="w-4 h-4" />}
          >
            View All Pricing Plans & FAQs
          </Button>
        </div>
      </div>
    </section>
  );
};
