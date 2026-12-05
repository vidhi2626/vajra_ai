import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import { ArrowRight } from 'lucide-react';
import { PricingCards } from '../pricing/PricingCards';

export const HomePricingSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-brand-offwhite border-y border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="TRANSPARENT PRICING"
          title="Predictable Plans for Every Stage of Growth"
          subtitle="Simple annual plans with physical QR standees, unlimited AI-powered reviews, and multi-language support included."
          align="center"
          size="md"
        />

        {/* Pricing Cards Grid */}
        <PricingCards />

        {/* CTA to Full Pricing Page */}
        <div className="mt-12 text-center">
          <Button
            to="/pricing"
            variant="secondary"
            size="md"
            iconRight={<ArrowRight className="w-4 h-4" />}
          >
            View All Pricing Plans & FAQs
          </Button>
        </div>
      </div>
    </section>
  );
};
