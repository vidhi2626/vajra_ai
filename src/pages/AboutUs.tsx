import React from 'react';
import { SEO } from '../components/common/SEO';
import { PageContainer } from '../components/common/PageContainer';
import { SectionHeading } from '../components/common/SectionHeading';
import { Target, Sparkles, QrCode, MessageSquareText, ShieldCheck } from 'lucide-react';

export const AboutUs: React.FC = () => {
  const pillars = [
    {
      icon: <QrCode className="w-5 h-5 text-brand-emerald" />,
      title: 'Zero-Friction Touchpoints',
      description: 'Customers scan a smart QR standee right at the counter or table with no app downloads or signups.',
    },
    {
      icon: <MessageSquareText className="w-5 h-5 text-brand-emerald" />,
      title: 'AI-Assisted Expression',
      description: 'Privacy-first review drafting helps guests express genuine experiences clearly in under 30 seconds.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-brand-emerald" />,
      title: 'Transparent Reputation Bridge',
      description: 'Connects happy customers directly to Google Maps while helping businesses resolve concerns privately.',
    },
  ];

  return (
    <div className="bg-white">
      <SEO
        title="About Us: Mission, Values & Platform Architecture - VAJRA AI"
        description="Learn how VAJRA AI bridges the gap between satisfied patrons and genuine Google reviews through smart QR codes, ethical AI assistance, and private dispute resolution."
        canonicalPath="/about-us"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About VAJRA AI',
          description: 'Mission, values, and engineering behind the VAJRA AI customer review platform.',
        }}
      />
      <PageContainer paddingY="md">
        <SectionHeading
          badge="OUR MISSION & ETHOS"
          title="Reliable Automation for Better Customer Reviews"
          subtitle="Learn about the story, technology, and core principles powering the VAJRA AI customer review and reputation platform."
          align="center"
          size="md"
        />

        {/* Full-Width Story & Core Principles Layout */}
        <div className="mt-12 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left: Our Story */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 rounded-3xl bg-brand-offwhite border border-brand-border shadow-subtle flex flex-col justify-center">
              <div>
                <span className="inline-flex text-xs font-bold uppercase tracking-wider text-brand-emerald bg-brand-emerald-light px-3 py-1 rounded-full border border-brand-emerald/20">
                  OUR STORY
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-brand-charcoal mt-3.5 leading-snug">
                  Born from a Simple Frustration: Why Is Leaving a Great Review So Hard?
                </h3>
                <div className="mt-4 space-y-4 text-sm sm:text-base text-brand-grey leading-relaxed">
                  <p>
                    Every day, millions of people visit outstanding restaurants, clinics, repair shops, and boutique stores. They leave with a smile, genuinely wanting to support the business. Yet, fewer than 2% ever leave a review on Google Maps. Why? Because typing out paragraphs on a mobile screen while rushing to their next appointment feels like homework.
                  </p>
                  <p>
                    At the same time, business owners were left vulnerable. A single isolated bad experience would result in an immediate 1-star public complaint, while hundreds of delighted patrons remained silent.
                  </p>
                  <p>
                    VAJRA AI was founded to solve this disconnect. By pairing high-quality physical QR touchpoints with an intelligent, privacy-first review drafting assistant, we transformed review collection from a forgotten chore into a seamless 30-second delight.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Platform Pillars */}
            <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl border border-brand-border bg-white shadow-subtle flex flex-col justify-between gap-6">
              <div>
                <span className="inline-flex text-xs font-bold uppercase tracking-wider text-brand-emerald bg-brand-emerald-light px-3 py-1 rounded-full border border-brand-emerald/20">
                  HOW WE HELP
                </span>
                <h3 className="text-xl font-bold text-brand-charcoal mt-3.5">
                  Built Around Real Customer Behavior
                </h3>
                <p className="text-xs sm:text-sm text-brand-grey mt-1.5 leading-relaxed">
                  Designed so both guests and local business owners benefit without technical complexity.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-3.5 sm:gap-4">
                {pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-brand-offwhite/80 border border-brand-border/80 hover:border-brand-emerald/30 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-emerald-light flex items-center justify-center shrink-0">
                      {pillar.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-brand-charcoal">{pillar.title}</h4>
                      <p className="text-xs text-brand-grey leading-relaxed mt-1">{pillar.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Full-Width Mission & Vision Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <div className="p-7 sm:p-9 rounded-3xl border border-brand-border bg-white shadow-subtle hover:shadow-card hover:border-brand-emerald/40 transition-all duration-200 flex flex-col">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-11 h-11 rounded-xl bg-brand-emerald-light flex items-center justify-center text-brand-emerald shrink-0">
                  <Target className="w-5 h-5" />
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-brand-charcoal">Our Mission</h4>
              </div>
              <p className="text-sm text-brand-grey leading-relaxed">
                To empower local and enterprise businesses with frictionless reputation infrastructure, ensuring authentic customer experiences translate directly into deserving online recognition and organic business growth.
              </p>
            </div>

            <div className="p-7 sm:p-9 rounded-3xl border border-brand-border bg-white shadow-subtle hover:shadow-card hover:border-brand-emerald/40 transition-all duration-200 flex flex-col">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-11 h-11 rounded-xl bg-brand-emerald-light flex items-center justify-center text-brand-emerald shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-brand-charcoal">Our Vision</h4>
              </div>
              <p className="text-sm text-brand-grey leading-relaxed">
                To build the world’s most trusted physical-to-digital reputation bridge, where customer feedback is effortless, private dispute recovery is instantaneous, and online ratings are transparent and verifiable.
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </div>
  );
};
