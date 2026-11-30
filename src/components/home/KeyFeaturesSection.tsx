import React, { useState } from 'react';
import { SectionHeading } from '../common/SectionHeading';
import {
  Sparkles,
  QrCode,
  MapPin,
  Inbox,
  BarChart3,
  Palette,
  HeartHandshake,
  ChevronDown,
} from 'lucide-react';

export const KeyFeaturesSection: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleFeature = (index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  const features = [
    {
      icon: <Sparkles className="w-5 h-5 text-brand-emerald" />,
      badge: 'Core Engine',
      title: 'AI-Powered Review Generation',
      description:
        'Eliminate review fatigue. When guests scan the QR code, VAJRA AI prompts them for quick highlights and instantly drafts an authentic, articulate review in seconds.',
    },
    {
      icon: <QrCode className="w-5 h-5 text-brand-emerald" />,
      badge: 'Touchpoints',
      title: 'QR-Based Review Collection',
      description:
        'Capture feedback when customer satisfaction peaks. Deploy custom QR stands on tables, counter displays, checkout receipts, or NFC tap cards with zero app friction.',
    },
    {
      icon: <MapPin className="w-5 h-5 text-brand-emerald" />,
      badge: 'Conversion',
      title: 'Google Review Redirection',
      description:
        'Seamless 1-tap deep links automatically open the native Google Maps review dialog on iOS and Android, maximizing completion rates for 5-star submissions.',
    },
    {
      icon: <Inbox className="w-5 h-5 text-brand-emerald" />,
      badge: 'Unified Inbox',
      title: 'Centralized Review Management',
      description:
        'Monitor, filter, and respond to all reviews across multiple storefronts from a single hub. Auto-draft personalized, courteous replies with 1-click approvals.',
    },
    {
      icon: <BarChart3 className="w-5 h-5 text-brand-emerald" />,
      badge: 'Intelligence',
      title: 'Business & Sentiment Analytics',
      description:
        'Understand exactly what customers value. Track sentiment trajectories, recurring keyword praise, peak feedback hours, and server or table performance attribution.',
    },
    {
      icon: <Palette className="w-5 h-5 text-brand-emerald" />,
      badge: 'Branding',
      title: 'Custom Branded QR Designs',
      description:
        'Stand out with premium, print-ready QR codes tailored with your brand colors, embedded company logo, custom framing, and dynamic redirect capabilities.',
    },
    {
      icon: <HeartHandshake className="w-5 h-5 text-brand-emerald" />,
      badge: 'Dispute Recovery',
      title: 'Customer Engagement & Private Recovery',
      description:
        'Intercept dissatisfied customers before they vent publicly. Private feedback channels send immediate alerts to management for rapid in-house dispute resolution.',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-brand-offwhite border-y border-brand-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="PRODUCT CAPABILITIES"
          title="Everything You Need to Dominate Local Reputation"
          subtitle="A complete end-to-end suite engineered to accelerate review velocity, shield your star rating, and unlock actionable customer feedback insights."
          align="center"
          size="md"
        />

        {/* 7 Compact Expandable/Collapsible Feature List */}
        <div className="mt-10 sm:mt-12 space-y-3">
          {features.map((feature, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden bg-white shadow-xs ${
                  isExpanded
                    ? 'border-brand-emerald/50 shadow-subtle ring-1 ring-brand-emerald/20'
                    : 'border-brand-border hover:border-brand-emerald/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFeature(idx)}
                  aria-expanded={isExpanded}
                  aria-controls={`feature-desc-${idx}`}
                  id={`feature-header-${idx}`}
                  className="w-full py-4 px-4 sm:px-6 flex items-center justify-between text-left gap-3.5 transition-colors hover:bg-brand-offwhite/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald"
                >
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand-emerald-light flex items-center justify-center shrink-0">
                      {feature.icon}
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 min-w-0">
                      <span className="text-sm sm:text-base font-bold text-brand-charcoal truncate">
                        {feature.title}
                      </span>
                      <span className="inline-block w-fit text-[10px] font-semibold text-brand-emerald bg-brand-emerald-light px-2 py-0.5 rounded-full border border-brand-emerald/20">
                        {feature.badge}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-brand-offwhite border border-brand-border flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isExpanded
                        ? 'rotate-180 text-brand-emerald border-brand-emerald/40'
                        : 'text-brand-grey'
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isExpanded && (
                  <div
                    id={`feature-desc-${idx}`}
                    role="region"
                    aria-labelledby={`feature-header-${idx}`}
                    className="px-4 sm:px-6 pb-5 pt-2 border-t border-brand-border/60 text-xs sm:text-sm text-brand-grey leading-relaxed bg-brand-offwhite/40 animate-fade-in"
                  >
                    <p className="text-brand-charcoal">{feature.description}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
