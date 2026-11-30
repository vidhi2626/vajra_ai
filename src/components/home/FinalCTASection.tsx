import React from 'react';
import { Button } from '../common/Button';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export const FinalCTASection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-offwhite via-white to-brand-emerald-light/20 -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-brand-border bg-white p-6 sm:p-10 lg:p-16 shadow-elevated text-center relative overflow-hidden">
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-brand-emerald bg-brand-emerald-light border border-brand-emerald/20 shadow-xs mb-6">
            <Sparkles className="w-3.5 h-3.5 text-brand-emerald" />
            <span>ACCELERATE YOUR REPUTATION TODAY</span>
          </div>

          {/* Heading */}
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-brand-charcoal tracking-tight max-w-3xl mx-auto leading-tight break-words">
            Ready to Supercharge Your{' '}
            <span className="text-brand-emerald">Google Star Rating</span>?
          </h2>

          {/* Paragraph */}
          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-brand-grey max-w-2xl mx-auto leading-relaxed">
            Deploy smart tabletop and counter QR touchpoints, automate customer review drafting with AI, and capture authentic 5-star feedback before guests leave your door.
          </p>

          {/* Action Button */}
          <div className="mt-8 sm:mt-10 flex items-center justify-center">
            <Button
              to="/contact-us"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto shadow-emerald hover:shadow-lg"
              iconRight={<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
            >
              Get Started with VAJRA AI
            </Button>
          </div>

          {/* Guarantee / Security Line */}
          <div className="mt-8 pt-8 border-t border-brand-border/80 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-brand-grey">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-brand-emerald" />
              Quick 24-Hour Setup
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-brand-emerald" />
              Official Google API Compliant
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-brand-emerald" />
              Zero Lock-In Contract
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
