import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../routes/AppRoutes';

describe('VAJRA AI Route Architecture Verification', () => {
  const routesToTest = [
    {
      path: '/',
      expectedHeading: /Great Service Deserves Great Reviews/i,
      routeName: 'Home',
    },
    {
      path: '/how-it-works',
      expectedHeading: /Experience the 18-Second Mobile Customer Journey/i,
      routeName: 'How It Works',
    },
    {
      path: '/why-choose-us',
      expectedHeading: /Engineered for Simplicity & Real Results/i,
      routeName: 'Why Choose Us',
    },
    {
      path: '/pricing',
      expectedHeading: /Simple, Transparent SaaS Pricing/i,
      routeName: 'Pricing',
    },
    {
      path: '/customization',
      expectedHeading: /Make VRAJA AI Your Own with Custom Branding/i,
      routeName: 'Customization',
    },
    {
      path: '/about-us',
      expectedHeading: /Reliable Automation for Better Customer Reviews/i,
      routeName: 'About Us',
    },
    {
      path: '/contact-us',
      expectedHeading: /Start Your AI Transformation/i,
      routeName: 'Contact Us',
    },
    {
      path: '/faq',
      expectedHeading: /Frequently Asked Questions/i,
      routeName: 'FAQ',
    },
    {
      path: '/terms-and-conditions',
      expectedHeading: /Terms and Conditions/i,
      routeName: 'Terms & Conditions',
    },
    {
      path: '/privacy-policy',
      expectedHeading: /Privacy Policy/i,
      routeName: 'Privacy Policy',
    },
    {
      path: '/refund-policy',
      expectedHeading: /Refund & Cancellation Policy/i,
      routeName: 'Refund Policy',
    },
  ];

  routesToTest.forEach(({ path, expectedHeading, routeName }) => {
    it(`renders Route ${path} (${routeName}) correctly as an independent page`, () => {
      render(
        <MemoryRouter initialEntries={[path]}>
          <AppRoutes />
        </MemoryRouter>
      );
      expect(
        screen.getByRole('heading', { name: expectedHeading })
      ).toBeInTheDocument();

      // Ensure Navbar and Footer are both rendered on each page
      const homeLinks = screen.getAllByLabelText(/VAJRA AI Homepage/i);
      expect(homeLinks.length).toBe(2);
      expect(screen.getByText(/© \d{4} VAJRA Techworks\. All rights reserved\./i)).toBeInTheDocument();
      expect(screen.queryByText(/All Systems Operational/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/Enterprise SaaS Platform/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/Business & Support Email/i)).not.toBeInTheDocument();

      // Confirm breadcrumb navigation is absent across all pages
      expect(screen.queryByRole('navigation', { name: /Breadcrumb/i })).not.toBeInTheDocument();
    });
  });

  it('renders 404 NotFound page on invalid or unknown routes', () => {
    render(
      <MemoryRouter initialEntries={['/unknown-test-route-random-404']}>
        <AppRoutes />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: /Page Does Not Exist/i })).toBeInTheDocument();
    expect(screen.getByText(/Return to Homepage/i)).toBeInTheDocument();
  });
});
