import React from 'react';
import { SEO } from '../components/common/SEO';
import { PageContainer } from '../components/common/PageContainer';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import { Lock, ArrowRight, FileText } from 'lucide-react';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="bg-white">
      <SEO
        title="Privacy Policy & Data Protection - VAJRA AI"
        description="Learn how VAJRA AI safeguards business and patron data. Strict GDPR, CCPA, and privacy-first engineering standards with zero data selling."
        canonicalPath="/privacy-policy"
      />
      <PageContainer
        paddingY="md"
        size="md"
      >
        <SectionHeading
          badge="DATA INTEGRITY & SECURITY"
          title="Privacy Policy & Data Protection"
          subtitle="Last updated: November 2026. Learn how VAJRA AI collects, processes, and safeguards business subscriber information and customer review feedback."
          align="left"
          size="md"
        />

        {/* Core Privacy Guarantee Notice */}
        <div className="mt-8 p-4 rounded-xl bg-brand-emerald-light/60 border border-brand-emerald/30 flex items-start gap-3">
          <Lock className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-brand-charcoal font-medium leading-relaxed">
            Privacy Guarantee: We do not sell customer data. Feedback collected through our review assistant is never used to train public foundation models or shared with unapproved third parties.
          </p>
        </div>

        {/* Detailed Policy Content */}
        <div className="mt-8 bg-white border border-brand-border rounded-2xl p-5 sm:p-8 lg:p-10 shadow-subtle space-y-8 text-sm text-brand-charcoal leading-relaxed">
          {/* 1. Information Collected */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">1.</span> Information We Collect
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              We collect information in two operational contexts:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-brand-grey">
              <li>
                <strong>Business Subscriber Information:</strong> When an account is created, we collect business name, location address, contact name, email, billing details, and Google Business Profile links.
              </li>
              <li>
                <strong>Customer Review Telemetry:</strong> When end-customers scan an on-site QR code, we log scan timestamps, designated table/counter tags, selected sentiment rating, and feedback text submitted for review drafting. We do not require customer app downloads or personal profile signups.
              </li>
            </ul>
          </section>

          {/* 2. How Information is Used */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">2.</span> How We Use Collected Information
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              We use collected information solely to:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs text-brand-grey">
              <li>Generate and customize QR standee files and review landing pages.</li>
              <li>Power the AI review drafting assistant using on-demand generative models.</li>
              <li>Facilitate direct deep-linking to your Google Business Profile review destination.</li>
              <li>Notify business owners of real-time reviews or private feedback submissions.</li>
              <li>Provide aggregate analytics on scan volume and customer sentiment trends.</li>
            </ul>
          </section>

          {/* 3. Data Storage & Architecture */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">3.</span> Data Storage & Retention
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              Subscriber data is stored in isolated multi-tenant databases hosted on enterprise cloud infrastructure located in secure data centers. Temporary review drafts are stored only for the duration necessary to provide the drafting session and populate the merchant inbox. Subscribers may request complete deletion of past customer logs at any time.
            </p>
          </section>

          {/* 4. Data Protection & Security Controls */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">4.</span> Data Protection & Encryption
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              We implement industry-standard technical safeguards to protect information against unauthorized disclosure, alteration, or destruction:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs text-brand-grey">
              <li>All web traffic is encrypted in transit using Transport Layer Security (TLS 1.3).</li>
              <li>Databases and backups are encrypted at rest using 256-bit Advanced Encryption Standard (AES-256).</li>
              <li>Access controls follow least-privilege principles with multi-factor authentication (MFA) required for operational administration.</li>
            </ul>
          </section>

          {/* 5. Third-Party Services & Google Integration */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">5.</span> Third-Party Services & Google Integration
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              Our platform integrates with third-party service providers, including cloud hosting services provided by Oracle Cloud Infrastructure (OCI) and payment processing services provided by Razorpay. When you connect your Google Business Profile, VAJRA AI accesses publicly available business identification data to generate direct review URLs in accordance with the Google API Services User Data Policy.
            </p>
          </section>

          {/* 6. Cookies & Local Browser Storage */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">6.</span> Cookies & Local Storage
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              The merchant management portal uses essential session cookies for user authentication and security. The end-customer mobile scanning interface does not use tracking or advertising cookies.
            </p>
          </section>

          {/* 7. User Rights (GDPR & CCPA) */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">7.</span> Your Privacy Rights
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              Depending on your jurisdiction, you possess the right to:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs text-brand-grey">
              <li>Request access to the personal data we maintain about you.</li>
              <li>Request correction of inaccurate or incomplete records.</li>
              <li>Request the permanent deletion of your account and associated feedback history.</li>
              <li>Opt out of marketing communications at any time.</li>
            </ul>
          </section>

          {/* 8. Contact Information */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">8.</span> Privacy Office Contact
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              If you have any questions, data requests, or privacy concerns, please contact our privacy compliance desk:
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
              <span>Review our terms of use</span>
            </div>
            <div className="flex items-center gap-3">
              <Button to="/terms-and-conditions" variant="outline" size="sm">
                Terms & Conditions
              </Button>
              <Button to="/contact-us" variant="primary" size="sm" iconRight={<ArrowRight className="w-3.5 h-3.5" />}>
                Contact Privacy Desk
              </Button>
            </div>
          </div>
        </div>
      </PageContainer>
    </div>
  );
};
