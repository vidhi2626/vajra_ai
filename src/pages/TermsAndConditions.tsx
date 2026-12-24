import React from 'react';
import { SEO } from '../components/common/SEO';
import { PageContainer } from '../components/common/PageContainer';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import { FileText, ShieldAlert, ArrowRight } from 'lucide-react';

export const TermsAndConditions: React.FC = () => {
  return (
    <div className="bg-white">
      <SEO
        title="Terms and Conditions of Service - VAJRA AI"
        description="Review the terms and conditions governing the use of the VAJRA AI review management platform, hardware, and Google integration services."
        canonicalPath="/terms-and-conditions"
      />
      <PageContainer
        paddingY="md"
        size="md"
      >
        <SectionHeading
          badge="LEGAL & REGULATORY GOVERNANCE"
          title="Terms and Conditions of Service"
          subtitle="Effective Date: November 2026. Please read these Terms and Conditions thoroughly before accessing or utilizing the VAJRA AI review platform."
          align="left"
          size="md"
        />

        {/* Legal Disclaimer Box */}
        <div className="mt-8 p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong className="block font-bold mb-0.5">Service Terms &amp; Scope</strong>
            The terms outlined herein represent operational terms for the VAJRA AI software platform. Specific master service agreements (MSAs) and enterprise service level agreements (SLAs) take precedence over general web terms.
          </div>
        </div>

        {/* Legal Text Body */}
        <div className="mt-8 bg-white border border-brand-border rounded-2xl p-5 sm:p-8 lg:p-10 shadow-subtle space-y-8 text-sm text-brand-charcoal leading-relaxed">
          {/* 1. Introduction */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">1.</span> Introduction
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              These Terms and Conditions (&ldquo;Terms&rdquo;) govern the relationship between <strong className="text-brand-charcoal">KACHA TUSHAR PANKAJBHAI</strong> (Individual, operating under <strong className="text-brand-charcoal">VAJRA Techworks</strong> / <strong className="text-brand-charcoal">VAJRA TECH</strong> and product <strong className="text-brand-charcoal">VAJRA AI</strong>; &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) and any individual, merchant, or business subscriber (&ldquo;Customer&rdquo;, &ldquo;User&rdquo;, or &ldquo;you&rdquo;) who accesses our web platform, digital business cards, QR/NFC engagement tools, AI review drafting APIs, or related services (collectively, the &ldquo;Service&rdquo;).
            </p>
          </section>

          {/* 2. Acceptance of Terms */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">2.</span> Acceptance of Terms
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              By creating an account, ordering physical QR hardware, or deploying our software, you agree that you have read, understood, and accept these Terms in full. If you are entering into these Terms on behalf of a company or entity, you warrant that you hold the legal authority to bind such entity.
            </p>
          </section>

          {/* 3. Account Responsibilities */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">3.</span> Account Responsibilities & Security
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify VAJRA AI immediately of any unauthorized access or security breach. VAJRA AI will not be liable for any loss resulting from unauthorized use of your credentials.
            </p>
          </section>

          {/* 4. Product Usage & Review Integrity */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">4.</span> Permitted Product Usage & Review Policy Compliance
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              VAJRA AI provides an AI-assisted customer drafting and deep-linking system. You agree to adhere to all applicable consumer protection guidelines, Federal Trade Commission (FTC) review disclosures, and Google Business Profile review policies. Specifically:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs text-brand-grey">
              <li>You shall not use the Service to generate false, deceptive, or non-genuine customer reviews.</li>
              <li>You shall not offer prohibited monetary incentives or gifts conditioned specifically on positive star ratings.</li>
              <li>You acknowledge that final review publishing on Google Maps is completed by the customer in their own discretion.</li>
            </ul>
          </section>

          {/* 5. Payments, Subscriptions & Renewals */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">5.</span> Payments, Subscriptions & Renewals
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              Subscription fees for VAJRA AI plans (Starter at ₹999/year, Growth at ₹1,699/year, and Business Pro at ₹2,199/year) are billed on an annual (12-month) basis as specified during checkout. Physical QR/NFC standees or custom hardware orders, when requested, are billed upon order confirmation.
            </p>
          </section>

          {/* 6. Intellectual Property */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">6.</span> Intellectual Property Rights
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              VAJRA AI and its licensors retain all ownership, copyrights, trademarks, and patents in connection with the software platform, proprietary AI algorithms, and standee designs. Customers retain full ownership of their pre-existing trademarks, logos, and business names uploaded for standee customization.
            </p>
          </section>

          {/* 7. Limitations of Liability */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">7.</span> Limitations of Liability & Warranty Disclaimer
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              The Service is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. VAJRA AI does not warrant that the Service will be uninterrupted or error-free, nor do we guarantee specific review volume increases or Google search ranking outcomes. To the maximum extent permitted by law, VAJRA AI shall not be liable for any indirect, incidental, or consequential damages.
            </p>
          </section>

          {/* 8. Termination */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">8.</span> Termination of Service
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              You may terminate your subscription at any time via your account portal. VAJRA AI reserves the right to suspend or terminate accounts that breach these Terms, violate third-party review guidelines, or engage in abusive or unlawful conduct.
            </p>
          </section>

          {/* 9. Contact Information */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">9.</span> Legal Inquiries & Contact Information
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              For any questions regarding these Terms and Conditions or contractual master agreements, please contact:
            </p>
            <div className="p-4 rounded-xl bg-brand-offwhite text-xs text-brand-charcoal space-y-1">
              <div><strong>VAJRA Techworks (VAJRA TECH) — Legal Merchant &amp; Grievance Contact: KACHA TUSHAR PANKAJBHAI (Individual)</strong></div>
              <div>Location: Rajkot, Gujarat, India – 360002</div>
              <div>Email: <a href="mailto:vajra.techworks@gmail.com" className="text-brand-emerald underline font-medium">vajra.techworks@gmail.com</a></div>
              <div>Operating Hours: Monday–Saturday, 9 AM–6 PM IST</div>
            </div>
          </section>

          {/* Footer Bar */}
          <div className="pt-6 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-brand-grey">
              <FileText className="w-4 h-4 text-brand-emerald" />
              <span>Have privacy-specific questions?</span>
            </div>
            <div className="flex items-center gap-3">
              <Button to="/privacy-policy" variant="outline" size="sm">
                View Privacy Policy
              </Button>
              <Button to="/contact-us" variant="primary" size="sm" iconRight={<ArrowRight className="w-3.5 h-3.5" />}>
                Contact Legal Desk
              </Button>
            </div>
          </div>
        </div>
      </PageContainer>
    </div>
  );
};
