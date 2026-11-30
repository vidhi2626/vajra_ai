import React from 'react';
import { SEO } from '../components/common/SEO';
import { PageContainer } from '../components/common/PageContainer';
import { Button } from '../components/common/Button';
import {
  QrCode,
  Sparkles,
  Languages,
  Compass,
  BarChart3,
  LayoutDashboard,
  Check,
  X,
  ArrowRight,
} from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const benefits = [
    {
      title: 'Easy QR-Based Experience',
      icon: <QrCode className="w-5 h-5 text-brand-emerald" />,
      description:
        'Customers simply scan a QR code at their table or checkout counter. No app download or login required.',
    },
    {
      title: 'AI-Powered Review Assistance',
      icon: <Sparkles className="w-5 h-5 text-brand-emerald" />,
      description:
        'Helps customers draft authentic, expressive reviews in seconds based on quick experience tags.',
    },
    {
      title: 'Multiple Language Support',
      icon: <Languages className="w-5 h-5 text-brand-emerald" />,
      description:
        'Allows customers to express their thoughts comfortably in their preferred language.',
    },
    {
      title: 'Direct Google Review Journey',
      icon: <Compass className="w-5 h-5 text-brand-emerald" />,
      description:
        'Seamlessly routes positive experiences directly to your Google Business Profile with one tap.',
    },
    {
      title: 'Customer Feedback Insights',
      icon: <BarChart3 className="w-5 h-5 text-brand-emerald" />,
      description:
        'Gain clear visibility into customer sentiment and operational trends across all your locations.',
    },
    {
      title: 'Simple Business Management',
      icon: <LayoutDashboard className="w-5 h-5 text-brand-emerald" />,
      description:
        'Manage QR stands, monitor feedback, and reply to reviews effortlessly from one clean dashboard.',
    },
  ];

  const comparisons = [
    {
      traditional: 'Customers forget to leave reviews after leaving.',
      vajra: 'Reviews collected on-site while the experience is fresh.',
    },
    {
      traditional: 'Customers find writing reviews time-consuming.',
      vajra: 'AI assists customers in drafting a review in seconds.',
    },
    {
      traditional: 'Complex forms and app downloads create friction.',
      vajra: 'Instant scan with zero apps or registration.',
    },
    {
      traditional: 'Negative feedback goes straight to public forums.',
      vajra: 'Private feedback channels let management resolve issues first.',
    },
  ];

  return (
    <div className="bg-white">
      <SEO
        title="Why Businesses Choose VAJRA AI - Authentic Google Reviews Made Simple"
        description="Turn everyday customer experiences into meaningful feedback and authentic Google reviews with VAJRA AI's simple, AI-powered QR experience."
        canonicalPath="/why-choose-us"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'Why Businesses Choose VAJRA AI',
          description: 'Key benefits and competitive advantages of VAJRA AI review automation platform.',
        }}
      />

      <PageContainer paddingY="lg" breadcrumbs={[{ label: 'Why Choose Us' }]}>
        {/* SECTION 1: HERO */}
        <section className="text-center max-w-3xl mx-auto pt-2 pb-12 sm:pb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-emerald-light border border-brand-emerald/20 text-brand-emerald text-xs font-bold uppercase tracking-wider mb-5">
            The VAJRA AI Advantage
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-charcoal tracking-tight leading-tight">
            Why Businesses Choose VAJRA AI
          </h1>
          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-brand-grey leading-relaxed">
            Turn everyday customer experiences into meaningful feedback and authentic Google reviews with a simple AI-powered QR experience.
          </p>
          <div className="mt-7 sm:mt-8 flex justify-center">
            <Button
              to="/contact-us"
              variant="primary"
              size="lg"
              className="shadow-sm hover:shadow-md transition-shadow"
              iconRight={<ArrowRight className="w-4 h-4" />}
            >
              Get Started with VAJRA AI
            </Button>
          </div>
        </section>

        {/* SECTION 2: KEY BENEFITS (Compact Cards Grid) */}
        <section className="pt-4 pb-16 sm:pb-20">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-charcoal">
              Engineered for Simplicity & Real Results
            </h2>
            <p className="mt-2 text-sm sm:text-base text-brand-grey">
              Everything your business needs to turn happy customers into vocal advocates.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="group p-6 rounded-2xl bg-white border border-brand-border shadow-subtle hover:shadow-card hover:border-brand-emerald/40 transition-all duration-200 flex flex-col"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-emerald-light flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-110">
                  {benefit.icon}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-brand-charcoal mb-2">
                  {benefit.title}
                </h3>
                <p className="text-xs sm:text-sm text-brand-grey leading-relaxed mt-auto">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: HOW VAJRA AI MAKES A DIFFERENCE (Visual Comparison) */}
        <section className="pt-4 pb-16 sm:pb-20">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="text-xs font-bold text-brand-emerald uppercase tracking-wider bg-brand-emerald-light px-3 py-1 rounded-full border border-brand-emerald/20">
              Clear Comparison
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-charcoal mt-3">
              How VAJRA AI Makes a Difference
            </h2>
            <p className="mt-2 text-sm sm:text-base text-brand-grey">
              See how our frictionless on-site flow outperforms legacy review collection methods.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Traditional Column */}
            <div className="rounded-2xl border border-red-200/80 bg-red-50/30 p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-red-200/60">
                <div className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center font-bold">
                  <X className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">Traditional Review Collection</h3>
                  <span className="text-xs text-red-700 font-medium">Slow, manual, high friction</span>
                </div>
              </div>

              <div className="space-y-3.5 pt-1">
                {comparisons.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-700">
                    <span className="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-3.5 h-3.5" />
                    </span>
                    <span className="leading-snug">{item.traditional}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* VAJRA AI Column */}
            <div className="rounded-2xl border-2 border-brand-emerald bg-white p-6 sm:p-7 space-y-4 shadow-card relative">
              <div className="absolute -top-3 right-5 px-3 py-0.5 rounded-full bg-brand-emerald text-white text-[11px] font-bold tracking-wide uppercase shadow-xs">
                The VAJRA Approach
              </div>

              <div className="flex items-center gap-2 pb-3 border-b border-brand-border">
                <div className="w-8 h-8 rounded-lg bg-brand-emerald text-white flex items-center justify-center font-bold">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-brand-charcoal">The VAJRA AI Approach</h3>
                  <span className="text-xs text-brand-emerald font-semibold">Instant, effortless, high conversion</span>
                </div>
              </div>

              <div className="space-y-3.5 pt-1">
                {comparisons.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-brand-charcoal font-medium">
                    <span className="w-5 h-5 rounded-full bg-brand-emerald-light text-brand-emerald flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span className="leading-snug">{item.vajra}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: COMPACT FINAL CALL TO ACTION */}
        <section className="pt-6 pb-10">
          <div className="rounded-2xl border border-brand-border bg-gradient-to-b from-white to-brand-offwhite p-6 sm:p-8 max-w-4xl mx-auto shadow-subtle flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="space-y-1.5 max-w-xl">
              <h2 className="text-xl sm:text-2xl font-bold text-brand-charcoal tracking-tight">
                Ready to Grow Your Online Reputation?
              </h2>
              <p className="text-xs sm:text-sm text-brand-grey leading-relaxed">
                Make it easier for customers to share genuine experiences with VAJRA AI.
              </p>
            </div>
            <div className="shrink-0 w-full sm:w-auto">
              <Button
                to="/contact-us"
                variant="primary"
                size="md"
                className="w-full sm:w-auto shadow-xs"
                iconRight={<ArrowRight className="w-4 h-4" />}
              >
                Get Started with VAJRA AI
              </Button>
            </div>
          </div>
        </section>
      </PageContainer>
    </div>
  );
};
