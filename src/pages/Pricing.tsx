import React, { useState } from 'react';
import { SEO } from '../components/common/SEO';
import { PageContainer } from '../components/common/PageContainer';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import {
  Check,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';

export const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'halfYearly'>('monthly');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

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

  const pricingFaqs = [
    {
      question: 'Is there a free trial available?',
      answer:
        'Yes. We offer a 14-day free trial tier so you can test QR standee scanning, AI review generation, and Google redirection on-site without any upfront commitments.',
    },
    {
      question: 'Can I switch between monthly and half-yearly billing?',
      answer:
        'Yes, you can upgrade, downgrade, or switch between monthly and half-yearly billing cycles at any time from your account settings. Half-yearly billing includes discounted rates.',
    },
    {
      question: 'Does VAJRA AI comply with Google review guidelines?',
      answer:
        'Yes. We strictly adhere to Google Business Profile policies. All customers are given the opportunity to review, and our intelligent routing ensures full transparency and compliance.',
    },
  ];

  return (
    <div className="bg-white">
      <SEO
        title="Pricing Plans & 14-Day Free Trial - VAJRA AI"
        description="Transparent SaaS pricing for businesses of all sizes. Choose between Starter, Growth, and Enterprise plans with QR stands, AI drafting, and Google review redirection."
        canonicalPath="/pricing"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'VAJRA AI Review Management Platform',
          description: 'AI-powered on-site customer review collection and reputation management software.',
          offers: [
            {
              '@type': 'Offer',
              name: 'Free Trial / Pilot',
              price: '0',
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
            },
            {
              '@type': 'Offer',
              name: 'Growth & Professional',
              price: '49',
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
            },
          ],
        }}
      />
      <PageContainer
        paddingY="md"
        breadcrumbs={[{ label: 'Pricing' }]}
      >
        <SectionHeading
          badge="PREDICTABLE INVESTMENT"
          title="Simple, Transparent SaaS Pricing"
          subtitle="Select the plan that fits your business scale. Start with a free 14-day trial, or contact us for customized multi-location franchise deployments."
          align="center"
          size="md"
        />

        {/* Monthly vs Half-Yearly Billing Switcher */}
        <div className="mt-8 sm:mt-10 flex items-center justify-center">
          <div className="p-1 rounded-2xl bg-brand-offwhite border border-brand-border inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-1 shadow-xs">
            <button
              type="button"
              aria-label="Monthly Billing"
              onClick={() => setBillingCycle('monthly')}
              className={`px-3.5 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${
                billingCycle === 'monthly'
                  ? 'bg-white text-brand-charcoal shadow-sm'
                  : 'text-brand-grey hover:text-brand-charcoal'
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              aria-label="Half-Yearly Billing"
              onClick={() => setBillingCycle('halfYearly')}
              className={`px-3.5 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 active:scale-[0.98] ${
                billingCycle === 'halfYearly'
                  ? 'bg-white text-brand-charcoal shadow-sm'
                  : 'text-brand-grey hover:text-brand-charcoal'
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

        {/* Pricing FAQs Accordion */}
        <div className="mt-20 max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-brand-charcoal">
              Pricing & Subscription FAQs
            </h3>
            <p className="text-xs sm:text-sm text-brand-grey mt-1">
              Common questions regarding our billing terms, pilot trials, and hardware options.
            </p>
          </div>

          <div className="space-y-3">
            {pricingFaqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-brand-border bg-white overflow-hidden shadow-xs transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full py-4 px-5 sm:px-6 flex items-center justify-between text-left gap-4 hover:bg-brand-offwhite transition-colors"
                >
                  <span className="text-sm sm:text-base font-semibold text-brand-charcoal">
                    {faq.question}
                  </span>
                  <div
                    className={`w-6 h-6 rounded-lg bg-brand-offwhite border border-brand-border flex items-center justify-center shrink-0 transition-transform ${
                      openFaq === idx ? 'rotate-180 text-brand-emerald' : 'text-brand-grey'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {openFaq === idx && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-brand-grey leading-relaxed border-t border-brand-border/60">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 p-8 rounded-3xl bg-brand-offwhite border border-brand-border text-center">
          <h3 className="text-xl font-bold text-brand-charcoal">
            Have specialized franchise or multi-region requirements?
          </h3>
          <p className="text-sm text-brand-grey mt-1.5 max-w-xl mx-auto">
            Our enterprise solutions team provides custom quotes, dedicated hardware printing, and customized onboarding.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button to="/contact-us" variant="primary" size="md" iconRight={<ArrowRight className="w-4 h-4" />}>
              Request Enterprise Consultation
            </Button>
            <Button to="/faq" variant="secondary" size="md">
              Read General FAQ
            </Button>
          </div>
        </div>
      </PageContainer>
    </div>
  );
};
