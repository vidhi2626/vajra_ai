import React from 'react';
import {
  Sparkles,
  QrCode,
  MapPin,
  BarChart3,
  Palette,
  HeartHandshake,
} from 'lucide-react';

export const KeyFeaturesSection: React.FC = () => {
  const features = [
    {
      icon: Sparkles,
      badge: 'Core Engine',
      title: 'AI-Powered Review Generation',
      description:
        'Eliminate review fatigue. When guests scan the QR code, VAJRA AI prompts them for quick highlights and instantly drafts an authentic, articulate review in seconds.',
    },
    {
      icon: QrCode,
      badge: 'Touchpoints',
      title: 'QR-Based Review Collection',
      description:
        'Capture feedback when customer satisfaction peaks. Deploy custom QR stands on tables, counter displays, checkout receipts, or NFC tap cards with zero app friction.',
    },
    {
      icon: MapPin,
      badge: 'Conversion',
      title: 'Google Review Redirection',
      description:
        'Seamless 1-tap deep links automatically open the native Google Maps review dialog on iOS and Android, maximizing completion rates for 5-star submissions.',
    },
    {
      icon: BarChart3,
      badge: 'Intelligence',
      title: 'Business & Sentiment Analytics',
      description:
        'Understand exactly what customers value. Track sentiment trajectories, recurring keyword praise, peak feedback hours, and server or table performance attribution.',
    },
    {
      icon: Palette,
      badge: 'Branding',
      title: 'Custom Branded QR Designs',
      description:
        'Stand out with premium, print-ready QR codes tailored with your brand colors, embedded company logo, custom framing, and dynamic redirect capabilities.',
    },
    {
      icon: HeartHandshake,
      badge: 'Dispute Recovery',
      title: 'Customer Engagement & Private Recovery',
      description:
        'Intercept dissatisfied customers before they vent publicly. Private feedback channels send immediate alerts to management for rapid in-house dispute resolution.',
    },
  ];

  return (
    <section className="py-16 sm:py-22 bg-brand-offwhite border-y border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-brand-emerald bg-brand-emerald-light border border-brand-emerald/20 mb-3 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-pulse" />
            <span>PRODUCT CAPABILITIES</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-brand-charcoal leading-snug">
            Everything You Need to{' '}
            <span className="text-brand-emerald">Dominate Local Reputation</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-brand-grey leading-relaxed">
            A complete end-to-end suite engineered to accelerate review velocity, shield your star rating, and unlock actionable customer feedback insights.
          </p>
        </div>

        {/* 6 Styled Feature Cards Grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {features.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-brand-border bg-white p-6 shadow-subtle hover:shadow-card-hover hover:border-brand-emerald/40 hover:-translate-y-0.5 transition-all duration-200 flex flex-col"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="w-11 h-11 rounded-xl bg-brand-emerald-light text-brand-emerald flex items-center justify-center shrink-0 group-hover:bg-brand-emerald group-hover:text-white transition-colors duration-200">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-brand-emerald bg-brand-emerald-soft px-2.5 py-1 rounded-full border border-brand-emerald/20">
                    {feature.badge}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-brand-charcoal mt-4 mb-2 leading-snug">
                  {feature.title}
                </h3>

                <p className="text-xs sm:text-sm text-brand-grey leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
