import React from 'react';
import { SEO } from '../components/common/SEO';
import { PageContainer } from '../components/common/PageContainer';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import { RefreshCcw, ArrowRight, FileText } from 'lucide-react';

export const RefundPolicy: React.FC = () => {
  return (
    <div className="bg-white">
      <SEO
        title="Refund & Cancellation Policy - VAJRA AI"
        description="Understand our refund terms, 14-day free trial trial policies, SaaS cancellation guidelines, and physical hardware order guarantees."
        canonicalPath="/refund-policy"
      />
      <PageContainer
        paddingY="md"
        size="md"
      >
        <SectionHeading
          badge="TRANSPARENCY & BILLING"
          title="Refund & Cancellation Policy: Terms & Eligibility"
          subtitle="Last updated: November 2026. Review our subscription terms, cancellation procedures, and refund request guidelines."
          align="left"
          size="md"
        />

        {/* Policy Notice Box */}
        <div className="mt-8 p-4 rounded-xl bg-brand-offwhite border border-brand-border text-xs text-brand-charcoal flex items-start gap-3">
          <RefreshCcw className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong className="block font-bold mb-0.5">Standard Billing &amp; Refund Guidelines</strong>
            The guidelines below outline standard procedures for SaaS subscriptions, free trial periods, and physical hardware standee orders. Specific terms in signed enterprise agreements supersede standard terms.
          </div>
        </div>

        {/* Detailed Policy Text */}
        <div className="mt-8 bg-white border border-brand-border rounded-2xl p-5 sm:p-8 lg:p-10 shadow-subtle space-y-8 text-sm text-brand-charcoal leading-relaxed">
          {/* 1. Refund Eligibility */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">1.</span> Refund Eligibility Criteria
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              We strive to ensure every merchant experiences measurable value with VAJRA AI. Our refund eligibility terms include:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-brand-grey">
              <li>
                <strong>Free Trial Window:</strong> Our 14-day free trial tier incurs no charges. If you decide not to continue, cancel anytime before the trial concludes with zero cost.
              </li>
              <li>
                <strong>Annual SaaS Subscriptions:</strong> Refund requests for annual (12-month) SaaS subscriptions (Starter, Growth, or Business Pro) submitted within the first 7 days of initial activation are eligible for a full refund if technical issues prevented platform usage and remain unresolved by our support team.
              </li>
              <li>
                <strong>Custom Onboarding &amp; Add-On Services:</strong> If requested within 14 days of billing, eligible unused service periods may be reviewed on a pro-rata basis minus any physical QR/NFC standee or sticker fulfillment costs already incurred.
              </li>
              <li>
                <strong>Physical Standees & Stickers:</strong> Custom-printed physical materials (acrylic, PVC, or custom stickers) that have entered production or shipped are non-refundable unless damaged or defective upon arrival.
              </li>
            </ul>
          </section>

          {/* 2. Refund Request Process */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">2.</span> How to Request a Refund
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              To submit a formal refund request:
            </p>
            <ol className="list-decimal pl-5 space-y-1 text-xs text-brand-grey">
              <li>Send an email from your registered account email to <a href="mailto:vajra.techworks@gmail.com" className="text-brand-emerald underline font-medium">vajra.techworks@gmail.com</a>.</li>
              <li>Include your Account ID, registered business name, and the invoice number.</li>
              <li>Briefly describe the reason for your refund request to assist our engineering and support teams.</li>
            </ol>
          </section>

          {/* 3. Subscription Cancellations */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">3.</span> Subscription Cancellations
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              You can cancel your active subscription at any time directly through your merchant account settings. Upon cancellation, your access will remain active until the end of your current paid billing period, and no further automatic renewals will occur.
            </p>
          </section>

          {/* 4. Payment Issues & Billing Inquiries */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">4.</span> Billing Discrepancies & Payment Disputes
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              If you notice an unexpected charge or duplicate invoice, please contact our billing support desk directly before initiating a bank chargeback. We review and resolve verified billing errors within 2 business days via immediate credit or direct reversal.
            </p>
          </section>

          {/* 5. Processing Timelines */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">5.</span> Refund Processing Timelines
            </h3>
            <p className="text-brand-grey text-xs sm:text-sm">
              Approved refunds are processed immediately by our billing desk and credited back to the original method of payment. Financial institutions typically take 5 to 10 business days to reflect the credit on your bank or card statement.
            </p>
          </section>

          {/* 6. Contact Information */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
              <span className="text-brand-emerald">6.</span> Billing Desk Contact
            </h3>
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
              <span>Questions regarding our plans?</span>
            </div>
            <div className="flex items-center gap-3">
              <Button to="/pricing" variant="outline" size="sm">
                View Pricing Plans
              </Button>
              <Button to="/contact-us" variant="primary" size="sm" iconRight={<ArrowRight className="w-3.5 h-3.5" />}>
                Contact Billing Team
              </Button>
            </div>
          </div>
        </div>
      </PageContainer>
    </div>
  );
};
