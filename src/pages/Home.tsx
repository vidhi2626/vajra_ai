import React, { useState } from 'react';
import { SEO } from '../components/common/SEO';
import { HeroSection } from '../components/home/HeroSection';
import { KeyFeaturesSection } from '../components/home/KeyFeaturesSection';
import { HowItWorksPreview } from '../components/home/HowItWorksPreview';
import { HomePricingSection } from '../components/home/HomePricingSection';
import { FinalCTASection } from '../components/home/FinalCTASection';
import { DemoModal } from '../components/home/DemoModal';

export const Home: React.FC = () => {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <div className="bg-white min-h-screen">
      <SEO
        title="Turn Customer Visits into 5-Star Google Reviews with AI"
        description="VAJRA AI automates customer review collection right at the point of experience. Smart QR codes, AI-assisted review drafting, and 1-tap Google Maps redirection."
        canonicalPath="/"
        schema={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://vajra.ai/#organization",
              "name": "VAJRA AI",
              "url": "https://vajra.ai",
              "logo": "https://vajra.ai/assets/images/demo-poster.svg",
              "description": "Intelligent review collection, smart tabletop QR stands, and AI review assistance platform."
            },
            {
              "@type": "WebSite",
              "@id": "https://vajra.ai/#website",
              "url": "https://vajra.ai",
              "name": "VAJRA AI",
              "publisher": { "@id": "https://vajra.ai/#organization" }
            },
            {
              "@type": "SoftwareApplication",
              "name": "VAJRA AI Review Assistant",
              "applicationCategory": "BusinessApplication",
              "operatingSystem": "Web, iOS, Android",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
              }
            }
          ]
        }}
      />

      {/* Hero Section */}
      <HeroSection onWatchDemo={() => setDemoOpen(true)} />

      {/* Key Features */}
      <KeyFeaturesSection />

      {/* How It Works Preview */}
      <HowItWorksPreview />

      {/* Pricing Plans Section */}
      <HomePricingSection />

      {/* Final CTA */}
      <FinalCTASection />

      {/* Interactive Watch Demo Walkthrough Modal */}
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
};
