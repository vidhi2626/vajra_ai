import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';

describe('Navigation Components Verification', () => {
  describe('Navbar Component', () => {
    it('renders logo, all main navigation items, and Get Started CTA', () => {
      render(
        <MemoryRouter initialEntries={['/']}>
          <Navbar />
        </MemoryRouter>
      );

      // Logo
      expect(screen.getByLabelText('VAJRA AI Homepage')).toBeInTheDocument();
      const navLogoImg = screen.getByAltText('VAJRA AI Logo');
      expect(navLogoImg).toHaveAttribute('src', '/assets/images/vajra-logo.png');

      // Navigation Items
      expect(screen.getByRole('link', { name: /^Home$/i })).toHaveAttribute('href', '/');
      expect(screen.getByRole('link', { name: /^How It Works$/i })).toHaveAttribute('href', '/how-it-works');
      expect(screen.getByRole('link', { name: /^Why Choose Us$/i })).toHaveAttribute('href', '/why-choose-us');
      expect(screen.getByRole('link', { name: /^Pricing$/i })).toHaveAttribute('href', '/pricing');
      expect(screen.getByRole('link', { name: /^Customization$/i })).toHaveAttribute('href', '/customization');
      expect(screen.getByRole('link', { name: /^About Us$/i })).toHaveAttribute('href', '/about-us');
      expect(screen.getByRole('link', { name: /^Contact Us$/i })).toHaveAttribute('href', '/contact-us');

      // Desktop CTA
      const getStartedLinks = screen.getAllByRole('link', { name: /Get Started/i });
      expect(getStartedLinks.length).toBeGreaterThanOrEqual(1);
      expect(getStartedLinks[0]).toHaveAttribute('href', '/contact-us');
    });

    it('toggles mobile menu on hamburger button click and allows closing', () => {
      render(
        <MemoryRouter initialEntries={['/']}>
          <Navbar />
        </MemoryRouter>
      );

      const hamburgerBtn = screen.getByRole('button', { name: /Open navigation menu/i });
      expect(hamburgerBtn).toBeInTheDocument();

      // Open menu
      fireEvent.click(hamburgerBtn);
      expect(screen.getByRole('button', { name: /Close navigation menu/i })).toBeInTheDocument();

      // Menu contents visible
      const mobileNav = screen.getByRole('navigation', { name: /Mobile Navigation/i });
      expect(mobileNav).toBeInTheDocument();

      // Support & legal links available in mobile menu
      expect(screen.getByRole('link', { name: /^FAQ$/i })).toHaveAttribute('href', '/faq');
      expect(screen.getByRole('link', { name: /^Terms & Conditions$/i })).toHaveAttribute('href', '/terms-and-conditions');

      // Clicking link closes menu
      fireEvent.click(screen.getByRole('link', { name: /^FAQ$/i }));
      expect(screen.queryByRole('navigation', { name: /Mobile Navigation/i })).not.toBeInTheDocument();
    });
  });

  describe('Footer Component', () => {
    it('renders all three groups and links accurately', () => {
      render(
        <MemoryRouter initialEntries={['/']}>
          <Footer />
        </MemoryRouter>
      );

      // Logo
      expect(screen.getByLabelText('VAJRA AI Homepage')).toBeInTheDocument();
      expect(screen.getByAltText('VAJRA AI Logo')).toHaveAttribute('src', '/assets/images/vajra-logo.png');

      // Group headings
      expect(screen.getByText('Company')).toBeInTheDocument();
      expect(screen.getByText('Product')).toBeInTheDocument();
      expect(screen.getByText('Support & Legal')).toBeInTheDocument();

      // Company Links
      expect(screen.getByRole('link', { name: /About Us/i })).toHaveAttribute('href', '/about-us');
      expect(screen.getByRole('link', { name: /Contact Us/i })).toHaveAttribute('href', '/contact-us');

      // Product Links
      expect(screen.getByRole('link', { name: /How It Works/i })).toHaveAttribute('href', '/how-it-works');
      expect(screen.getByRole('link', { name: /Why Choose Us/i })).toHaveAttribute('href', '/why-choose-us');
      expect(screen.getByRole('link', { name: /Pricing/i })).toHaveAttribute('href', '/pricing');
      expect(screen.getByRole('link', { name: /Customization/i })).toHaveAttribute('href', '/customization');

      // Support & Legal Links
      expect(screen.getByRole('link', { name: /FAQ/i })).toHaveAttribute('href', '/faq');
      expect(screen.getByRole('link', { name: /Terms & Conditions/i })).toHaveAttribute('href', '/terms-and-conditions');
      expect(screen.getByRole('link', { name: /Privacy Policy/i })).toHaveAttribute('href', '/privacy-policy');
      expect(screen.getByRole('link', { name: /Refund Policy/i })).toHaveAttribute('href', '/refund-policy');

      // Dynamic year
      const currentYear = new Date().getFullYear().toString();
      expect(screen.getByText(new RegExp(currentYear))).toBeInTheDocument();

      // Confirm Connect With Us and social media links are completely absent
      expect(screen.queryByText(/Connect With Us/i)).not.toBeInTheDocument();
      expect(screen.queryByLabelText(/Visit our X/i)).not.toBeInTheDocument();
      expect(screen.queryByLabelText(/Visit our LinkedIn/i)).not.toBeInTheDocument();
      expect(screen.queryByLabelText(/Visit our GitHub/i)).not.toBeInTheDocument();
      expect(screen.queryByLabelText(/Visit our YouTube/i)).not.toBeInTheDocument();
    });
  });
});
