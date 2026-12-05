import React, { useState } from 'react';
import { SEO } from '../components/common/SEO';
import { PageContainer } from '../components/common/PageContainer';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import { PricingCards } from '../components/pricing/PricingCards';
import {
  ChevronDown,
  ArrowRight,
} from 'lucide-react';

export const Pricing: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const pricingFaqs = [
    {
      question: 'How does annual billing work for VAJRA AI plans?',
      answer:
        'All VAJRA AI plans—Starter (₹999/year), Growth (₹1,699/year), and Business Pro (₹2,199/year)—are billed annually and include your chosen physical QR standee package, unlimited AI-powered reviews, and customer support.',
    },
    {
      question: 'How do the standee options in each plan work?',
      answer:
        'Each plan offers multiple standee material options separated by "OR" so you can choose the one package that best fits your counter or storefront. In addition, the Business Pro Plan includes Up to 5 Table Acrylic QR Standees.',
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
        title="Annual Pricing Plans (Starter, Growth & Business Pro) - VAJRA AI"
        description="Transparent annual pricing for VAJRA AI. Compare Starter (₹999/year), Growth (₹1,699/year), and Business Pro (₹2,199/year) plans with QR standees and unlimited AI-powered reviews."
        canonicalPath="/pricing"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'VAJRA AI Review Management Platform',
          description: 'AI-powered on-site customer review collection and reputation management software.',
          offers: [
            {
              '@type': 'Offer',
              name: 'Starter Plan',
              price: '999',
              priceCurrency: 'INR',
              availability: 'https://schema.org/InStock',
            },
            {
              '@type': 'Offer',
              name: 'Growth Plan',
              price: '1699',
              priceCurrency: 'INR',
              availability: 'https://schema.org/InStock',
            },
            {
              '@type': 'Offer',
              name: 'Business Pro Plan',
              price: '2199',
              priceCurrency: 'INR',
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
          badge="PREDICTABLE ANNUAL INVESTMENT"
          title="Simple, Transparent SaaS Pricing"
          subtitle="Select the annual plan that fits your business scale—complete with physical QR standees, unlimited AI-powered reviews, and multi-language support."
          align="center"
          size="md"
        />

        {/* Pricing Cards Grid */}
        <PricingCards />

        {/* Pricing FAQs Accordion */}
        <div className="mt-20 max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-brand-charcoal">
              Pricing & Subscription FAQs
            </h3>
            <p className="text-xs sm:text-sm text-brand-grey mt-1">
              Common questions regarding annual pricing, standee packages, and compliance.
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
