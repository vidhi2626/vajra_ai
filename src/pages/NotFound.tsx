import React from 'react';
import { SEO } from '../components/common/SEO';
import { PageContainer } from '../components/common/PageContainer';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import { Home, ArrowRight, Compass } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="bg-white">
      <SEO
        title="404 Page Not Found - VAJRA AI"
        description="The requested page could not be found on VAJRA AI. Please navigate back to our homepage or explore our platform features."
        noindex={true}
      />
      <PageContainer paddingY="lg" size="sm">
        <div className="text-center py-8">
          <div className="w-16 h-16 rounded-2xl bg-brand-emerald-light border border-brand-emerald/20 flex items-center justify-center text-brand-emerald mx-auto mb-6 shadow-xs">
            <Compass className="w-8 h-8 animate-spin-slow" />
          </div>

          <SectionHeading
            badge="ERROR 404 — ROUTE NOT FOUND"
            title="Page Does Not Exist"
            subtitle="The URL you accessed could not be located on the VAJRA AI platform. It may have moved or been typed incorrectly."
            align="center"
            size="md"
          />

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button to="/" variant="primary" size="md" iconLeft={<Home className="w-4 h-4" />}>
              Return to Homepage
            </Button>
            <Button to="/contact-us" variant="secondary" size="md" iconRight={<ArrowRight className="w-4 h-4" />}>
              Contact Support
            </Button>
          </div>

          <div className="mt-12 p-6 rounded-2xl bg-brand-offwhite border border-brand-border text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-charcoal mb-3">
              Explore Popular Pages:
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <Button to="/how-it-works" variant="ghost" size="sm">
                How It Works
              </Button>
              <Button to="/why-choose-us" variant="ghost" size="sm">
                Why Choose Us
              </Button>
              <Button to="/pricing" variant="ghost" size="sm">
                Pricing Plans
              </Button>
              <Button to="/faq" variant="ghost" size="sm">
                Platform FAQ
              </Button>
            </div>
          </div>
        </div>
      </PageContainer>
    </div>
  );
};
