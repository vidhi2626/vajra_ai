import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { ContactUs } from '../pages/ContactUs';
import { FAQ } from '../pages/FAQ';
import { HeroSection } from '../components/home/HeroSection';

describe('Phase 6: SEO & Interactions Suite', () => {
  beforeEach(() => {
    document.title = '';
    // Clean up any test-injected tags
    document.head.querySelectorAll('meta, link, script').forEach((el) => {
      if (el.getAttribute('id') === 'vajra-seo-structured-data' || el.getAttribute('rel') === 'canonical') {
        el.remove();
      }
    });
  });

  afterEach(() => {
    cleanup();
  });

  describe('SEO Management Component', () => {
    it('correctly sets document title, description, canonical link, and robots', async () => {
      render(
        <SEO
          title="Custom Title Test"
          description="Detailed test description for search engines"
          canonicalPath="/test-route"
        />
      );

      await waitFor(() => {
        expect(document.title).toBe('VAJRA AI');
      });

      const ogTitle = document.querySelector('meta[property="og:title"]');
      expect(ogTitle?.getAttribute('content')).toContain('Custom Title Test | VAJRA AI');

      const descMeta = document.querySelector('meta[name="description"]');
      expect(descMeta?.getAttribute('content')).toBe('Detailed test description for search engines');

      const canonical = document.querySelector('link[rel="canonical"]');
      expect(canonical?.getAttribute('href')).toBe('https://vajra-tech.in/test-route');

      const robots = document.querySelector('meta[name="robots"]');
      expect(robots?.getAttribute('content')).toBe('index, follow');
    });

    it('injects and cleans up JSON-LD structured data script', async () => {
      const mockSchema = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'VAJRA AI Test App',
      };

      const { unmount } = render(
        <SEO
          title="Schema Test"
          description="Testing JSON-LD injection"
          structuredData={mockSchema}
        />
      );

      const script = document.getElementById('vajra-seo-structured-data');
      expect(script).not.toBeNull();
      expect(script?.getAttribute('type')).toBe('application/ld+json');
      expect(JSON.parse(script?.textContent || '{}')).toEqual(mockSchema);

      unmount();
      expect(document.getElementById('vajra-seo-structured-data')).toBeNull();
    });

    it('respects noindex directive for 404 page', async () => {
      render(
        <SEO
          title="404 Not Found"
          description="Page missing"
          noindex={true}
        />
      );

      const robots = document.querySelector('meta[name="robots"]');
      expect(robots?.getAttribute('content')).toBe('noindex, nofollow');
    });
  });

  describe('Contact Form Validation & Honest Submission Logic', () => {
    it('shows validation errors when submitting blank required fields', async () => {
      render(
        <BrowserRouter>
          <ContactUs />
        </BrowserRouter>
      );

      const submitBtn = screen.getByRole('button', { name: /Submit Inquiry/i });
      fireEvent.click(submitBtn);

      expect(screen.getByText(/Full name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Work email is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Phone number is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Please provide a message with at least 10 characters/i)).toBeInTheDocument();
    });

    it('validates email format and phone minimum length', async () => {
      render(
        <BrowserRouter>
          <ContactUs />
        </BrowserRouter>
      );

      fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Jane Doe' } });
      fireEvent.change(screen.getByLabelText(/Work Email/i), { target: { value: 'invalid-email' } });
      fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: '123' } });
      fireEvent.change(screen.getByLabelText(/Message/i), { target: { value: 'Valid message for testing purpose' } });

      fireEvent.click(screen.getByRole('button', { name: /Submit Inquiry/i }));

      expect(screen.getByText(/Please provide a valid email address/i)).toBeInTheDocument();
      expect(screen.getByText(/Please enter a valid phone number/i)).toBeInTheDocument();
    });

    it('displays customer-friendly failure message when email service is unconfigured', async () => {
      const originalFetch = globalThis.fetch;
      globalThis.fetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 503,
        json: async () => ({ code: 'EMAIL_SERVICE_NOT_CONFIGURED' }),
      } as Response);

      render(
        <BrowserRouter>
          <ContactUs />
        </BrowserRouter>
      );

      fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Alex Morgan' } });
      fireEvent.change(screen.getByLabelText(/Work Email/i), { target: { value: 'alex@company.com' } });
      fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: '+1 (555) 987-6543' } });
      fireEvent.change(screen.getByLabelText(/Message/i), { target: { value: 'We need 50 custom acrylic standees for our restaurant chain.' } });

      fireEvent.click(screen.getByRole('button', { name: /Submit Inquiry/i }));

      // Wait for submission transition
      await waitFor(
        () => {
          expect(screen.getByText(/We couldn't send your message right now. Please try again shortly./i)).toBeInTheDocument();
        },
        { timeout: 3000 }
      );

      // Confirm old warning is completely gone
      expect(screen.queryByText(/Email Delivery Awaiting SMTP Configuration/i)).not.toBeInTheDocument();

      // Confirms customer entered data is preserved
      expect(screen.getByText(/Alex Morgan/i)).toBeInTheDocument();
      expect(screen.getByText(/alex@company.com/i)).toBeInTheDocument();
      expect(screen.getByText(/Direct Email to vajra.techworks@gmail.com/i)).toBeInTheDocument();

      globalThis.fetch = originalFetch;
    });

    it('confirms the QA Test Simulate Submission Error checkbox is not rendered', () => {
      render(
        <BrowserRouter>
          <ContactUs />
        </BrowserRouter>
      );

      expect(screen.queryByLabelText(/QA Test: Simulate Submission Error/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/Simulate Submission Error/i)).not.toBeInTheDocument();
      expect(screen.getByRole('button', { name: /Submit Inquiry/i })).toBeInTheDocument();
    });

    it('displays customer-friendly success message on successful submission', async () => {
      const originalFetch = globalThis.fetch;
      globalThis.fetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => ({ success: true, message: 'Message sent successfully' }),
      } as Response);

      render(
        <BrowserRouter>
          <ContactUs />
        </BrowserRouter>
      );

      fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Sarah Connor' } });
      fireEvent.change(screen.getByLabelText(/Work Email/i), { target: { value: 'sarah@example.com' } });
      fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: '+1 (555) 432-1098' } });
      fireEvent.change(screen.getByLabelText(/Message/i), { target: { value: 'We need custom acrylic QR stands for 10 locations.' } });

      fireEvent.click(screen.getByRole('button', { name: /Submit Inquiry/i }));

      await waitFor(
        () => {
          expect(screen.getByText(/Thank you! Your message has been sent successfully. Our team will get back to you soon./i)).toBeInTheDocument();
          expect(screen.getAllByText(/vajra.techworks@gmail.com/i).length).toBeGreaterThanOrEqual(2);
        },
        { timeout: 3000 }
      );

      globalThis.fetch = originalFetch;
    });

    it('displays customer-friendly connection failure message on network drop', async () => {
      const originalFetch = globalThis.fetch;
      globalThis.fetch = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));

      render(
        <BrowserRouter>
          <ContactUs />
        </BrowserRouter>
      );

      fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Sarah Connor' } });
      fireEvent.change(screen.getByLabelText(/Work Email/i), { target: { value: 'sarah@example.com' } });
      fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: '+1 (555) 432-1098' } });
      fireEvent.change(screen.getByLabelText(/Message/i), { target: { value: 'We need custom acrylic QR stands for 10 locations.' } });

      fireEvent.click(screen.getByRole('button', { name: /Submit Inquiry/i }));

      await waitFor(
        () => {
          expect(screen.getByText(/We couldn't connect to our server. Please check your internet connection and try again./i)).toBeInTheDocument();
        },
        { timeout: 3000 }
      );

      // Verify form data is preserved
      expect(screen.getByText(/Sarah Connor/i)).toBeInTheDocument();
      expect(screen.getByText(/sarah@example.com/i)).toBeInTheDocument();

      globalThis.fetch = originalFetch;
    });

    it('displays customer-friendly delivery failure message on 500 error', async () => {
      const originalFetch = globalThis.fetch;
      globalThis.fetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        json: async () => ({ success: false, code: 'EMAIL_DELIVERY_FAILED' }),
      } as Response);

      render(
        <BrowserRouter>
          <ContactUs />
        </BrowserRouter>
      );

      fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Sarah Connor' } });
      fireEvent.change(screen.getByLabelText(/Work Email/i), { target: { value: 'sarah@example.com' } });
      fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: '+1 (555) 432-1098' } });
      fireEvent.change(screen.getByLabelText(/Message/i), { target: { value: 'We need custom acrylic QR stands for 10 locations.' } });

      fireEvent.click(screen.getByRole('button', { name: /Submit Inquiry/i }));

      await waitFor(
        () => {
          expect(screen.getByText(/We couldn't send your message right now. Please try again shortly./i)).toBeInTheDocument();
        },
        { timeout: 3000 }
      );

      globalThis.fetch = originalFetch;
    });
  });

  describe('FAQ Accordion Accessibility & Expansion', () => {
    it('sets correct aria-expanded and aria-controls attributes', async () => {
      render(
        <BrowserRouter>
          <FAQ />
        </BrowserRouter>
      );

      const buttons = screen.getAllByRole('button');
      const questionBtn = buttons.find((btn) => btn.getAttribute('aria-controls')?.startsWith('faq-answer-'));

      expect(questionBtn).toBeDefined();
      expect(questionBtn).toHaveAttribute('aria-expanded');
      const targetId = questionBtn?.getAttribute('aria-controls');
      expect(targetId).toBeTruthy();

      const region = document.getElementById(targetId!);
      expect(region).toHaveAttribute('role', 'region');
    });
  });

  describe('Hero Section User Actions', () => {
    it('renders hero title and triggers onWatchDemo callback when clicking Watch Demo Video', async () => {
      const mockWatchDemo = vi.fn();
      render(
        <BrowserRouter>
          <HeroSection onWatchDemo={mockWatchDemo} />
        </BrowserRouter>
      );

      expect(
        screen.getByRole('heading', { name: /Great Service Deserves Great Reviews.*Let AI Make It Easier/i })
      ).toBeInTheDocument();

      const watchDemoBtn = screen.getByRole('button', { name: /Watch Demo Video/i });
      fireEvent.click(watchDemoBtn);
      expect(mockWatchDemo).toHaveBeenCalledTimes(1);
    });
  });
});
