import React from 'react';
import { SEO } from '../components/common/SEO';
import { PageContainer } from '../components/common/PageContainer';
import { SectionHeading } from '../components/common/SectionHeading';
import { Target, Sparkles } from 'lucide-react';

export const AboutUs: React.FC = () => {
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
      <PageContainer
        paddingY="md"
        breadcrumbs={[{ label: 'About Us' }]}
      >
        <SectionHeading
          badge="OUR MISSION & ETHOS"
          title="Reliable Automation for Better Customer Reviews"
          subtitle="Learn about the team, technology, and core principles powering the VAJRA AI customer review and reputation platform."
          align="center"
          size="md"
        />

        {/* Company Introduction & Story */}
        <div className="mt-14 max-w-4xl mx-auto space-y-8">
          <div className="p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl bg-brand-offwhite border border-brand-border shadow-subtle">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald bg-brand-emerald-light px-3 py-1 rounded-full border border-brand-emerald/20">
              OUR STORY
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-brand-charcoal mt-3">
              Born from a Simple Frustration: Why Is Leaving a Great Review So Hard?
            </h3>
            <div className="mt-4 space-y-4 text-sm text-brand-grey leading-relaxed">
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

          {/* Mission & Vision Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-7 rounded-2xl border border-brand-border bg-white shadow-subtle">
              <div className="w-10 h-10 rounded-xl bg-brand-emerald-light flex items-center justify-center text-brand-emerald mb-3.5">
                <Target className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-brand-charcoal mb-2">Our Mission</h4>
              <p className="text-xs sm:text-sm text-brand-grey leading-relaxed">
                To empower local and enterprise businesses with frictionless reputation infrastructure, ensuring authentic customer experiences translate directly into deserving online recognition and organic business growth.
              </p>
            </div>

            <div className="p-7 rounded-2xl border border-brand-border bg-white shadow-subtle">
              <div className="w-10 h-10 rounded-xl bg-brand-emerald-light flex items-center justify-center text-brand-emerald mb-3.5">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-brand-charcoal mb-2">Our Vision</h4>
              <p className="text-xs sm:text-sm text-brand-grey leading-relaxed">
                To build the world’s most trusted physical-to-digital reputation bridge, where customer feedback is effortless, private dispute recovery is instantaneous, and online ratings are transparent and verifiable.
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </div>
  );
};
