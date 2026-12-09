import React from 'react';
import { Button } from '../common/Button';
import { QrCode, Sparkles, MapPin, BarChart3, ArrowRight } from 'lucide-react';

export const HowItWorksPreview: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Scan Branded QR Stand',
      icon: <QrCode className="w-5 h-5 text-brand-emerald" />,
      description:
        'Customer points their standard phone camera at your smart tabletop or counter stand. The lightweight web interface launches instantly without app downloads.',
    },
    {
      num: '02',
      title: 'AI Drafts the Review',
      icon: <Sparkles className="w-5 h-5 text-brand-emerald" />,
      description:
        'The customer selects their experience rating and key highlights. In under 5 seconds, VAJRA AI synthesizes a genuine, articulate review draft ready for review.',
    },
    {
      num: '03',
      title: '1-Tap Google Redirection',
      icon: <MapPin className="w-5 h-5 text-brand-emerald" />,
      description:
        'Satisfied customers are redirected straight into the native Google Maps review publisher. Critical feedback stays private for instant managerial resolution.',
    },
    {
      num: '04',
      title: 'Automated Response & Insights',
      icon: <BarChart3 className="w-5 h-5 text-brand-emerald" />,
      description:
        'Your reputation dashboard logs the review in real time, generates a brand-tailored response draft, and updates your staff & sentiment performance reports.',
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-brand-charcoal leading-snug">
            How VAJRA AI Collects{' '}
            <span className="text-brand-emerald">Better Customer Reviews</span>{' '}
            in 4 Steps
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-brand-grey max-w-2xl mx-auto leading-relaxed">
            Designed with zero friction for your guests, and zero administrative headaches for your team.
          </p>
        </div>

        {/* 4 Interactive Process Steps */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 relative">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl border border-brand-border bg-white p-6 sm:p-7 shadow-subtle hover:shadow-card hover:border-brand-emerald/40 transition-all duration-200 flex flex-col"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-brand-emerald-light flex items-center justify-center">
                  {step.icon}
                </div>
                <span className="text-2xl font-black text-brand-emerald/30 font-mono">
                  {step.num}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-brand-charcoal mb-2">
                {step.title}
              </h3>

              <p className="text-xs sm:text-sm text-brand-grey leading-relaxed mt-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Navigation Button to /how-it-works */}
        <div className="mt-14 text-center">
          <Button
            to="/how-it-works"
            variant="primary"
            size="md"
            iconRight={<ArrowRight className="w-4 h-4" />}
          >
            Explore Detailed Workflow & Architecture
          </Button>
        </div>
      </div>
    </section>
  );
};
