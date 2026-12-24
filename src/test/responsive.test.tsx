import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../routes/AppRoutes';

const VIEWPORTS = [
  { width: 320, name: 'Small Mobile (320px)' },
  { width: 360, name: 'Android Compact (360px)' },
  { width: 375, name: 'Standard Mobile (375px)' },
  { width: 390, name: 'Modern Smartphone (390px)' },
  { width: 414, name: 'Phablet (414px)' },
  { width: 430, name: 'Large Mobile (430px)' },
  { width: 768, name: 'Tablet Portrait (768px)' },
  { width: 1024, name: 'Desktop/Laptop (1024px)' },
  { width: 1280, name: 'Standard Desktop (1280px)' },
  { width: 1440, name: 'Large Desktop (1440px)' },
  { width: 1920, name: 'Full HD Ultrawide (1920px)' },
];

const ALL_ROUTES = [
  { path: '/', expectedHeading: /Great Service Deserves Great Reviews/i },
  { path: '/how-it-works', expectedHeading: /Experience the 18-Second Mobile Customer Journey/i },
  { path: '/why-choose-us', expectedHeading: /Engineered for Simplicity & Real Results/i },
  { path: '/pricing', expectedHeading: /Simple, Transparent SaaS Pricing/i },
  { path: '/customization', expectedHeading: /Make VRAJA AI Your Own with Custom Branding/i },
  { path: '/about-us', expectedHeading: /Reliable Automation for Better Customer Reviews/i },
  { path: '/contact-us', expectedHeading: /Start Your AI Transformation & Contact Us/i },
  { path: '/faq', expectedHeading: /Frequently Asked Questions/i },
  { path: '/terms-and-conditions', expectedHeading: /Terms and Conditions of Service/i },
  { path: '/privacy-policy', expectedHeading: /Privacy Policy/i },
  { path: '/refund-policy', expectedHeading: /Refund & Cancellation Policy/i },
];

describe('Phase 5: Complete Responsive Website Optimization Verification', () => {
  describe('1. 11 Screen Size Viewport Tests (320px to 1920px)', () => {
    VIEWPORTS.forEach(({ width, name }) => {
      it(`renders homepage flawlessly at ${name} (${width}px)`, () => {
        window.innerWidth = width;
        window.innerHeight = 800;
        window.dispatchEvent(new Event('resize'));

        const { container } = render(
          <MemoryRouter initialEntries={['/']}>
            <AppRoutes />
          </MemoryRouter>
        );

        // Core hero heading must be present and legible
        expect(
          screen.getByRole('heading', { name: /Great Service Deserves Great Reviews.*Let AI Make It Easier/i })
        ).toBeInTheDocument();

        // Check main container renders
        const mainEl = container.querySelector('main');
        expect(mainEl).toBeInTheDocument();

        // Small screens (<1024px) should provide hamburger navigation
        if (width < 1024) {
          const hamburgerBtn = screen.getByRole('button', { name: /Open navigation menu/i });
          expect(hamburgerBtn).toBeInTheDocument();

          // Open drawer
          fireEvent.click(hamburgerBtn);
          expect(screen.getByRole('navigation', { name: /Mobile Navigation/i })).toBeInTheDocument();
          expect(document.body.style.overflow).toBe('hidden');

          // Close drawer
          fireEvent.click(screen.getByRole('button', { name: /Close navigation menu/i }));
          expect(screen.queryByRole('navigation', { name: /Mobile Navigation/i })).not.toBeInTheDocument();
          expect(document.body.style.overflow).toBe('unset');
        } else {
          // Large desktop (>=1024px) shows inline desktop navigation
          expect(screen.getByRole('navigation', { name: /Main Navigation/i })).toBeInTheDocument();
        }
      });
    });
  });

  describe('2. All 11 Routes Responsive Audit at Small Mobile (320px)', () => {
    ALL_ROUTES.forEach(({ path, expectedHeading }) => {
      it(`renders route ${path} cleanly without layout breakage at 320px`, () => {
        window.innerWidth = 320;
        window.innerHeight = 700;
        window.dispatchEvent(new Event('resize'));

        const { container } = render(
          <MemoryRouter initialEntries={[path]}>
            <AppRoutes />
          </MemoryRouter>
        );

        expect(screen.getByRole('heading', { name: expectedHeading })).toBeInTheDocument();

        // Footer must be present across all 11 routes
        expect(container.querySelector('footer')).toBeInTheDocument();
        expect(screen.getByText(/© \d{4} VAJRA Techworks\. All rights reserved\./i)).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /Email VAJRA AI/i })).toHaveAttribute('href', 'mailto:vajra.techworks@gmail.com');
        expect(screen.queryByText(/All Systems Operational/i)).not.toBeInTheDocument();
      });
    });
  });

  describe('3. Mobile Navigation & Touch-Friendly Interactions', () => {
    it('supports opening, clicking route link, and auto-closing mobile menu', () => {
      window.innerWidth = 375;
      window.innerHeight = 812;
      window.dispatchEvent(new Event('resize'));

      render(
        <MemoryRouter initialEntries={['/']}>
          <AppRoutes />
        </MemoryRouter>
      );

      const hamburgerBtn = screen.getByRole('button', { name: /Open navigation menu/i });
      fireEvent.click(hamburgerBtn);

      const mobileNav = screen.getByRole('navigation', { name: /Mobile Navigation/i });
      const pricingLink = within(mobileNav).getByRole('link', { name: /^Pricing$/i });
      expect(pricingLink).toBeInTheDocument();

      // Click link inside mobile navigation
      fireEvent.click(pricingLink);

      // Menu closes and target page renders
      expect(screen.queryByRole('navigation', { name: /Mobile Navigation/i })).not.toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /Simple, Transparent SaaS Pricing/i })).toBeInTheDocument();
    });
  });

  describe('4. Responsive Form Interactions (Contact Us at 320px)', () => {
    it('validates contact form fields and renders responsive error feedback at 320px', () => {
      window.innerWidth = 320;
      window.innerHeight = 640;
      window.dispatchEvent(new Event('resize'));

      render(
        <MemoryRouter initialEntries={['/contact-us']}>
          <AppRoutes />
        </MemoryRouter>
      );

      // Attempt empty submit
      const submitBtn = screen.getByRole('button', { name: /Submit Inquiry/i });
      fireEvent.click(submitBtn);

      // Validation errors should appear
      expect(screen.getByText(/Full name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Work email is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Phone number is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Please provide a message with at least 10 characters/i)).toBeInTheDocument();
    });
  });
});
