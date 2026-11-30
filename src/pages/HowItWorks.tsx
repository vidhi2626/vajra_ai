import React from 'react';
import { SEO } from '../components/common/SEO';
import { PageContainer } from '../components/common/PageContainer';
import { Button } from '../components/common/Button';
import { SmartphonePlayer } from '../components/demo/SmartphonePlayer';
import { ArrowRight } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  return (
    <div className="bg-white">
      <SEO
        title="How It Works: End-to-End QR & AI Review Workflow"
        description="Explore the VAJRA AI review collection workflow: on-site placement, frictionless smartphone scanning, AI review drafting, and Google redirection."
        canonicalPath="/how-it-works"
        schema={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          "name": "How to Collect Customer Google Reviews with VAJRA AI",
          "description": "Step-by-step process of collecting verified customer reviews on-site using AI-assisted QR touchpoints.",
          "step": [
            { "@type": "HowToStep", "name": "Create Custom QR Code", "text": "Configure standee branding and connect verified Google Business Profile link in your dashboard." },
            { "@type": "HowToStep", "name": "Place QR Standee", "text": "Position acrylic or PVC standees on dining tables, reception counters, or checkout registers." },
            { "@type": "HowToStep", "name": "Scan with Phone", "text": "Customer scans the standee with their native phone camera; web portal launches in under 1 second." },
            { "@type": "HowToStep", "name": "Select Rating & Tags", "text": "Customer taps star rating and highlights like fast service or favorite dishes." },
            { "@type": "HowToStep", "name": "AI Drafts Review", "text": "VAJRA AI synthesizes genuine customer impressions into an articulate draft." },
            { "@type": "HowToStep", "name": "Post to Google Maps", "text": "1-tap deep link redirects directly into Google Maps review publisher." },
            { "@type": "HowToStep", "name": "Track Insights & Reply", "text": "Owner dashboard records scans and prepares 1-click AI response drafts." }
          ]
        }}
      />
      <PageContainer
        paddingY="md"
        breadcrumbs={[{ label: 'How It Works' }]}
      >
        {/* Dedicated Mobile Product Demonstration Section */}
        <div className="rounded-3xl border border-brand-border bg-brand-offwhite p-6 sm:p-10 shadow-elevated">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald bg-brand-emerald-light px-3 py-1 rounded-full border border-brand-emerald/20">
              SMARTPHONE DEMONSTRATION
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-brand-charcoal mt-2.5">
              Experience the 18-Second Mobile Customer Journey
            </h1>
            <p className="text-sm text-brand-grey mt-2 max-w-xl mx-auto">
              Follow the realistic smartphone walkthrough below: scan the table QR code, pick 5 stars, select highlights, watch VAJRA AI compose an articulate review draft, and redirect directly into Google Maps.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center py-2">
            <SmartphonePlayer
              autoplay={true}
              hideControls={true}
              hideModeSwitcher={true}
              compact={true}
            />
          </div>
        </div>

        {/* CTA Bar */}
        <div className="mt-16 sm:mt-20 p-8 rounded-2xl bg-brand-offwhite border border-brand-border text-center">
          <h3 className="text-xl font-bold text-brand-charcoal">
            Ready to implement this workflow in your business?
          </h3>
          <p className="mt-2 text-sm text-brand-grey max-w-xl mx-auto">
            Get personalized onboarding and custom standee proofs within 24 hours.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button to="/contact-us" variant="primary" size="md" iconRight={<ArrowRight className="w-4 h-4" />}>
              Get Started with VAJRA AI
            </Button>
            <Button to="/pricing" variant="secondary" size="md">
              View Plans & Options
            </Button>
          </div>
        </div>
      </PageContainer>
    </div>
  );
};
