import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import {
  Smile,
  TrendingUp,
  Award,
  LineChart,
  Users,
  ArrowRight,
} from 'lucide-react';

export const WhyChooseUsSection: React.FC = () => {
  const benefits = [
    {
      icon: <Smile className="w-5 h-5 text-brand-emerald" />,
      title: 'Make Customer Feedback Easier',
      description:
        'Remove every obstacle. Customers simply point their camera, choose their impression, and let AI draft an authentic review. Zero app installation, zero friction.',
    },
    {
      icon: <TrendingUp className="w-5 h-5 text-brand-emerald" />,
      title: 'Dramatically Improve Review Volume',
      description:
        'Asking for reviews at the exact moment of satisfaction on-site converts up to 30%+ of patrons into published Google reviews, versus less than 2% via email follow-ups.',
    },
    {
      icon: <Award className="w-5 h-5 text-brand-emerald" />,
      title: 'Dominate Local SEO & Online Reputation',
      description:
        'Google’s local ranking algorithm rewards review velocity, recency, and detailed keywords. VAJRA AI systematically propels your business to the top of Google Local Pack.',
    },
    {
      icon: <LineChart className="w-5 h-5 text-brand-emerald" />,
      title: 'Deeply Understand Customer Sentiment',
      description:
        'Turn subjective feedback into objective operational data. Discover which servers receive the highest praise, which menu items shine, and what processes need attention.',
    },
    {
      icon: <Users className="w-5 h-5 text-brand-emerald" />,
      title: 'Accelerate Business Growth & New Customers',
      description:
        '93% of prospective consumers read local Google reviews before deciding where to dine, shop, or book. A thriving 4.9-star profile reliably converts nearby searchers into loyal revenue.',
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="BUSINESS ADVANTAGE"
          title="Why Forward-Thinking Businesses Choose VAJRA AI"
          subtitle="A proven reputation engine designed to protect your hard-earned star rating and transform satisfied guests into your most effective sales team."
          align="center"
          size="md"
        />

        {/* 5 Benefits Grid */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {benefits.map((item, idx) => (
            <div
              key={idx}
              className={`rounded-2xl border border-brand-border bg-white p-6 sm:p-8 shadow-subtle hover:shadow-card hover:border-brand-emerald/40 transition-all duration-200 flex flex-col ${
                idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-brand-emerald-light flex items-center justify-center mb-5">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-brand-charcoal mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-brand-grey leading-relaxed mt-auto">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Callout Strip */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-brand-offwhite border border-brand-border flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h4 className="text-base sm:text-lg font-bold text-brand-charcoal">
              Want to see how VAJRA AI compares to traditional review tools?
            </h4>
            <p className="text-xs sm:text-sm text-brand-grey mt-1">
              Read our full architectural breakdown or speak directly with an onboarding specialist.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full md:w-auto">
            <Button
              to="/why-choose-us"
              variant="outline"
              size="md"
              className="w-full sm:w-auto text-center"
            >
              View In-Depth Comparison
            </Button>
            <Button
              to="/contact-us"
              variant="primary"
              size="md"
              iconRight={<ArrowRight className="w-4 h-4" />}
              className="w-full sm:w-auto text-center"
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
