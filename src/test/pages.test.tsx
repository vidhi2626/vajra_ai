import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

// Import all 10 individual pages
import { HowItWorks } from '../pages/HowItWorks';
import { WhyChooseUs } from '../pages/WhyChooseUs';
import { Pricing } from '../pages/Pricing';
import { Customization } from '../pages/Customization';
import { AboutUs } from '../pages/AboutUs';
import { ContactUs } from '../pages/ContactUs';
import { FAQ } from '../pages/FAQ';
import { TermsAndConditions } from '../pages/TermsAndConditions';
import { PrivacyPolicy } from '../pages/PrivacyPolicy';
import { RefundPolicy } from '../pages/RefundPolicy';

describe('Phase 3: All Individual Website Pages Verification', () => {
  describe('1. How It Works Page (/how-it-works)', () => {
    it('renders the How It Works page and confirms both removed sections are absent', () => {
      render(
        <MemoryRouter>
          <HowItWorks />
        </MemoryRouter>
      );

      // Confirmed removal: Hero section with "How VAJRA AI Operates" must not be rendered
      expect(screen.queryByRole('heading', { name: /How (VRAJA|VAJRA) AI Operates/i })).not.toBeInTheDocument();
      expect(screen.queryByText(/THE COMPLETE WORKFLOW/i)).not.toBeInTheDocument();

      // Confirmed removals: Detailed Seven-Step Breakdown must not be rendered
      expect(screen.queryByRole('heading', { name: /Detailed Seven-Step Breakdown/i })).not.toBeInTheDocument();
      expect(screen.queryByText(/Business Owner Creates Custom QR Code/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/Customer Proceeds to Google Review Destination/i)).not.toBeInTheDocument();

      // Confirmed removals: QR Code Generation Process Demonstration must not be rendered
      expect(screen.queryByRole('heading', { name: /QR Code Generation Process Demonstration/i })).not.toBeInTheDocument();
      expect(screen.queryByLabelText(/Business Name:/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/Live Physical Standee Preview/i)).not.toBeInTheDocument();

      // Preserved sections: Smartphone Demonstration & CTA
      expect(screen.getByRole('heading', { name: /Experience the 18-Second Mobile Customer Journey/i })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /Ready to implement this workflow in your business\?/i })).toBeInTheDocument();

      // Simplified demo experience: No selection tabs or mode switcher
      expect(screen.queryByText(/Stage Overview/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/Interactive Simulation/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/MP4 Video Player/i)).not.toBeInTheDocument();

      // Confirmed removal: "Watch Demo Video" button removed from How It Works
      expect(screen.queryByRole('button', { name: /Watch Demo Video/i })).not.toBeInTheDocument();
    });
  });

  describe('2. Why Choose Us Page (/why-choose-us)', () => {
    it('renders 6 key benefits, visual comparison, and final CTA without hero banner or breadcrumbs', () => {
      render(
        <MemoryRouter>
          <WhyChooseUs />
        </MemoryRouter>
      );

      // Removed hero & breadcrumbs must be absent
      expect(screen.queryByRole('navigation', { name: /Breadcrumb/i })).not.toBeInTheDocument();
      expect(screen.queryByText(/The VAJRA AI Advantage/i)).not.toBeInTheDocument();
      expect(screen.queryByRole('heading', { name: /Why Businesses Choose VAJRA AI/i })).not.toBeInTheDocument();

      // Primary heading & 6 Key Benefits
      expect(screen.getByRole('heading', { name: /Engineered for Simplicity & Real Results/i })).toBeInTheDocument();

      // 6 Key Benefits
      expect(screen.getByRole('heading', { name: /Easy QR-Based Experience/i })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /AI-Powered Review Assistance/i })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /Multiple Language Support/i })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /Direct Google Review Journey/i })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /Customer Feedback Insights/i })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /Simple Business Management/i })).toBeInTheDocument();

      // Simple Visual Comparison (No complex tables)
      expect(screen.getByRole('heading', { name: /How VAJRA AI Makes a Difference/i })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /Traditional Review Collection/i })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /The VAJRA AI Approach/i })).toBeInTheDocument();

      // Final CTA only (top Hero CTA button removed)
      expect(screen.getByRole('heading', { name: /Ready to Grow Your Online Reputation\?/i })).toBeInTheDocument();
      expect(
        screen.getByText(/Make it easier for customers to share genuine experiences with VAJRA AI/i)
      ).toBeInTheDocument();
      const getStartedLinks = screen.getAllByRole('link', { name: /Get Started with VAJRA AI/i });
      expect(getStartedLinks).toHaveLength(1);
    });
  });

  describe('3. Pricing Page (/pricing)', () => {
    it('renders Starter, Growth, Business Pro annual plans, OR standee options, and FAQ accordion without comparison table', () => {
      render(
        <MemoryRouter>
          <Pricing />
        </MemoryRouter>
      );

      expect(screen.getByRole('heading', { name: /Simple, Transparent SaaS Pricing/i })).toBeInTheDocument();

      // Annual prices (no monthly billing)
      expect(screen.queryByRole('button', { name: /Monthly Billing/i })).not.toBeInTheDocument();
      expect(screen.getByText('₹999')).toBeInTheDocument();
      expect(screen.getByText('₹1,699')).toBeInTheDocument();
      expect(screen.getByText('₹2,199')).toBeInTheDocument();

      // Standee options with prominent OR separation (5 in cards)
      expect(screen.getAllByText('OR').length).toBe(5);
      expect(screen.getByText('1 PVC QR Standee')).toBeInTheDocument();
      expect(screen.getByText('2 Cardboard QR Standees')).toBeInTheDocument();
      expect(screen.getByText('2 PVC NFC QR Standees')).toBeInTheDocument();
      expect(screen.getByText('1 Acrylic QR Standee')).toBeInTheDocument();
      expect(screen.getByText('5 Cardboard QR Standees')).toBeInTheDocument();
      expect(screen.getByText('2 Acrylic NFC QR Standees')).toBeInTheDocument();
      expect(screen.getByText('5 PVC QR Standees')).toBeInTheDocument();
      expect(screen.getByText('8 Cardboard QR Standees')).toBeInTheDocument();

      // Table Acrylic QR Standees only in Business Pro
      expect(screen.getByText('Up to 5 Table Acrylic QR Standees')).toBeInTheDocument();

      // Ensure Feature Comparison table is removed
      expect(screen.queryByRole('heading', { name: /Compare Plans Side by Side/i })).not.toBeInTheDocument();
      expect(screen.queryByText(/FEATURE COMPARISON/i)).not.toBeInTheDocument();

      // Test FAQ accordion in pricing
      const faqBtn = screen.getByRole('button', { name: /How do the standee options in each plan work\?/i });
      fireEvent.click(faqBtn);
      expect(screen.getByText(/multiple standee material options separated by "OR"/i)).toBeInTheDocument();
    });
  });

  describe('4. Customization Page (/customization)', () => {
    it('renders PVC, Acrylic, Cardboard standees and switches preview modes', () => {
      render(
        <MemoryRouter>
          <Customization />
        </MemoryRouter>
      );

      expect(screen.getByRole('heading', { name: /Make VRAJA AI Your Own with Custom Branding/i })).toBeInTheDocument();
      expect(screen.getByText(/Premium Clear Acrylic Standee/i)).toBeInTheDocument();
      expect(screen.getByText(/Heavy-Duty Rigid PVC Standee/i)).toBeInTheDocument();
      expect(screen.getByText(/Eco Kraft \/ Rigid Cardboard Standee/i)).toBeInTheDocument();

      // Switch to Sticker view
      const stickerBtn = screen.getByRole('button', { name: /^Sticker$/i });
      fireEvent.click(stickerBtn);
      expect(screen.getByText(/Live Preview: STICKER/i)).toBeInTheDocument();

      // Switch to Mobile Web view
      const mobileBtn = screen.getByRole('button', { name: /^Mobile Web$/i });
      fireEvent.click(mobileBtn);
      expect(screen.getByText(/Live Preview: MOBILE/i)).toBeInTheDocument();
    });
  });

  describe('5. About Us Page (/about-us)', () => {
    it('renders company story, mission, and vision without team placeholders', () => {
      render(
        <MemoryRouter>
          <AboutUs />
        </MemoryRouter>
      );

      expect(screen.getByRole('heading', { name: /Reliable Automation for Better Customer Reviews/i })).toBeInTheDocument();
      expect(screen.getByText(/Born from a Simple Frustration/i)).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /Our Mission/i })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /Our Vision/i })).toBeInTheDocument();
      expect(screen.queryByText(/Leadership Placeholder/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/THE TEAM BEHIND VAJRA AI/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/Connect with the VAJRA AI Team/i)).not.toBeInTheDocument();
    });
  });

  describe('6. Contact Us Page (/contact-us)', () => {
    it('validates required fields and handles successful submission feedback', () => {
      render(
        <MemoryRouter>
          <ContactUs />
        </MemoryRouter>
      );

      expect(screen.getByRole('heading', { name: /Start Your AI Transformation & Contact Us/i })).toBeInTheDocument();

      // Check Business Inquiries & Support details
      expect(screen.getAllByText('vajra.techworks@gmail.com').length).toBeGreaterThanOrEqual(1);
      expect(screen.getByText(/Monday–Saturday, 9 AM–6 PM IST/i)).toBeInTheDocument();
      expect(screen.getAllByText(/Rajkot, Gujarat, India/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.queryByText(/KACHA TUSHAR PANKAJBHAI|Legal Merchant|Individual Merchant/i)).not.toBeInTheDocument();
      expect(screen.getAllByText(/VAJRA Techworks Support Team/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.queryByText(/Direct Phone Line/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/Global Headquarters/i)).not.toBeInTheDocument();

      // Attempt submit without filling
      const submitBtn = screen.getByRole('button', { name: /Submit Inquiry/i });
      fireEvent.click(submitBtn);

      // Validation errors should appear
      expect(screen.getByText(/Full name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Work email is required/i)).toBeInTheDocument();

      // Fill in valid data
      fireEvent.change(screen.getByLabelText(/Full Name \*/i), { target: { value: 'Taylor Brooks' } });
      fireEvent.change(screen.getByLabelText(/Work Email \*/i), { target: { value: 'taylor@grandhotel.com' } });
      fireEvent.change(screen.getByLabelText(/Phone Number \*/i), { target: { value: '+1 (555) 987-6543' } });
      fireEvent.change(screen.getByLabelText(/Message \/ Workflow Details \*/i), {
        target: { value: 'We are requesting 50 acrylic standees for our hotel resort dining rooms.' },
      });

      // Submit
      fireEvent.click(submitBtn);

      // Verify submit state
      expect(screen.getByRole('button', { name: /Transmitting Request\.\.\./i })).toBeInTheDocument();
    });
  });

  describe('7. FAQ Page (/faq)', () => {
    it('filters questions by category tabs and search input', () => {
      render(
        <MemoryRouter>
          <FAQ />
        </MemoryRouter>
      );

      expect(screen.getByRole('heading', { name: /Frequently Asked Questions/i })).toBeInTheDocument();

      // Filter by QR Codes category tab
      const qrTab = screen.getByRole('button', { name: /^QR Codes$/i });
      fireEvent.click(qrTab);
      expect(screen.getByText(/What physical materials are available for QR standees\?/i)).toBeInTheDocument();

      // Reset to All category before search
      const allTab = screen.getByRole('button', { name: /^All$/i });
      fireEvent.click(allTab);

      // Test search filtering
      const searchInput = screen.getByPlaceholderText(/Search questions/i);
      fireEvent.change(searchInput, { target: { value: 'compliant' } });
      expect(screen.getByText(/Is VAJRA AI compliant with Google Business Profile review policies\?/i)).toBeInTheDocument();
    });
  });

  describe('8. Legal Pages (Terms, Privacy, Refund)', () => {
    it('renders Terms and Conditions with legal review notice', () => {
      render(
        <MemoryRouter>
          <TermsAndConditions />
        </MemoryRouter>
      );
      expect(screen.getByRole('heading', { name: /Terms and Conditions of Service/i })).toBeInTheDocument();
      expect(screen.getByText(/Service Terms & Scope/i)).toBeInTheDocument();
    });

    it('renders Privacy Policy with encryption and user rights', () => {
      render(
        <MemoryRouter>
          <PrivacyPolicy />
        </MemoryRouter>
      );
      expect(screen.getByRole('heading', { name: /Privacy Policy & Data Protection/i })).toBeInTheDocument();
      expect(screen.getByText(/We do not sell customer data/i)).toBeInTheDocument();
      expect(screen.getByText(/Oracle Cloud Infrastructure \(OCI\)/i)).toBeInTheDocument();
      expect(screen.getByText(/Razorpay/i)).toBeInTheDocument();
      expect(screen.queryByText(/AWS/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/Stripe/i)).not.toBeInTheDocument();
    });

    it('renders Refund Policy with cancellation terms and eligibility criteria', () => {
      render(
        <MemoryRouter>
          <RefundPolicy />
        </MemoryRouter>
      );
      expect(screen.getByRole('heading', { name: /Refund & Cancellation Policy: Terms & Eligibility/i })).toBeInTheDocument();
      expect(screen.getByText(/Refund Eligibility Criteria/i)).toBeInTheDocument();
    });
  });
});
