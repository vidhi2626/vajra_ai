import React from 'react';
import { Button } from '../common/Button';
import {
  ArrowRight,
  Play,
} from 'lucide-react';

interface HeroSectionProps {
  onWatchDemo: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onWatchDemo }) => {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 bg-white">
      {/* Subtle background ambient gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-brand-emerald-light/30 via-transparent to-transparent pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Hero Header */}
        <div className="text-center max-w-6xl mx-auto">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-brand-emerald bg-brand-emerald-light border border-brand-emerald/20 shadow-xs mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-brand-emerald animate-pulse" />
            <span>AI-POWERED REVIEW & REPUTATION MANAGEMENT</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-charcoal leading-[1.14] break-words">
            Great Service Deserves Great Reviews.{' '}
            <span className="text-brand-emerald underline decoration-brand-emerald/30 decoration-wavy decoration-2">
              Let AI Make It Easier.
            </span>
          </h1>

          {/* Supporting Product Description */}
          <p className="mt-5 sm:mt-6 text-base sm:text-lg lg:text-xl text-brand-grey max-w-4xl mx-auto leading-relaxed">
            VAJRA AI automates customer review collection right at the point of experience. Smart QR codes, AI-assisted review drafting, and 1-tap Google redirection make leaving feedback effortless for customers while protecting your business reputation.
          </p>

          {/* Call to Actions */}
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <Button
              to="/contact-us"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto shadow-emerald hover:shadow-lg"
              iconRight={<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
            >
              Start Collecting Reviews
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={onWatchDemo}
              className="w-full sm:w-auto"
              iconLeft={<Play className="w-4 h-4 text-brand-emerald fill-brand-emerald" />}
            >
              Watch Demo Video
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
