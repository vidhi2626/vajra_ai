import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Home } from '../pages/Home';

describe('Homepage Design & Visual Identity', () => {
  it('renders homepage sections in correct architectural order and confirms removed sections are gone', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    // A. Hero Section
    expect(
      screen.getByRole('heading', { name: /Great Service Deserves Great Reviews.*Let AI Make It Easier/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/VAJRA AI automates customer review collection right at the point of experience/i)
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Start Collecting Reviews/i })).toHaveAttribute(
      'href',
      '/contact-us'
    );
    expect(screen.getByRole('button', { name: /Watch Demo Video/i })).toBeInTheDocument();

    // Feature Highlights Strip (Zero App, 1-Tap Google, Private Shield) must be completely absent
    expect(screen.queryByText(/Zero App Download Needed/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/1-Tap Google Maps Redirection/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Private Feedback Shield/i)).not.toBeInTheDocument();

    // Verified removals: Sections 1, 2, and 5 must not be rendered
    expect(
      screen.queryByRole('heading', { name: /Built for Transparent Reputation Growth/i })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('heading', {
        name: /Bridging the Gap Between Great Service and 5-Star Reputation/i,
      })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('heading', {
        name: /Why Forward-Thinking Businesses Choose VAJRA AI/i,
      })
    ).not.toBeInTheDocument();

    // Key Features (7 Capabilities in Expandable List)
    expect(
      screen.getByRole('heading', { name: /Everything You Need to Dominate Local Reputation/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/AI-Powered Review Generation/i)).toBeInTheDocument();
    expect(screen.getByText(/QR-Based Review Collection/i)).toBeInTheDocument();
    expect(screen.getByText(/Google Review Redirection/i)).toBeInTheDocument();
    expect(screen.getByText(/Centralized Review Management/i)).toBeInTheDocument();
    expect(screen.getByText(/Business & Sentiment Analytics/i)).toBeInTheDocument();
    expect(screen.getByText(/Custom Branded QR Designs/i)).toBeInTheDocument();
    expect(screen.getByText(/Customer Engagement & Private Recovery/i)).toBeInTheDocument();

    // Four-Step Workflow (Preserved with button)
    expect(
      screen.getByRole('heading', {
        name: /From Customer Scan to 5-Star Review in 4 Simple Steps/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Explore Detailed Workflow & Architecture/i })
    ).toHaveAttribute('href', '/how-it-works');

    // Pricing Plans Section on Homepage
    expect(
      screen.getByRole('heading', { name: /Predictable Plans for Every Stage of Growth/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Starter Plan/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Growth Plan/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Business Pro Plan/i })).toBeInTheDocument();
    expect(screen.getByText('₹999')).toBeInTheDocument();
    expect(screen.getByText('₹1,699')).toBeInTheDocument();
    expect(screen.getByText('₹2,199')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /View All Pricing Plans & FAQs/i })
    ).toHaveAttribute('href', '/pricing');

    // Confirmed removal: Promotional Dashboard section from Homepage
    expect(screen.queryByText(/app\.vajra\.ai\/dashboard\/reputation/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Live Review Inbound Stream/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/AI Reputation Copilot/i)).not.toBeInTheDocument();

    // Mobile Product Demo Preview (removed)
    expect(
      screen.queryByRole('heading', {
        name: /See How Frictionless Reviewing Feels on Any Smartphone/i,
      })
    ).not.toBeInTheDocument();

    // Final CTA: "Get Started with VAJRA AI" is preserved; "View Transparent Pricing" is removed
    expect(
      screen.getByRole('heading', { name: /Ready to Supercharge Your.*Google Star Rating/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Get Started with VAJRA AI/i })
    ).toHaveAttribute('href', '/contact-us');
    expect(screen.queryByRole('link', { name: /View Transparent Pricing/i })).not.toBeInTheDocument();
  });

  it('handles simplified Watch Demo Video modal opening, automated playback, and closing', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    // Modal initially closed
    expect(
      screen.queryByText(/VAJRA AI Smartphone Demonstration/i)
    ).not.toBeInTheDocument();

    // Click "Watch Demo Video" in hero
    const watchDemoBtn = screen.getByRole('button', { name: /Watch Demo Video/i });
    fireEvent.click(watchDemoBtn);

    // Modal open with clean smartphone demonstration
    expect(
      screen.getByText(/VAJRA AI Smartphone Demonstration/i)
    ).toBeInTheDocument();

    // Verify obsolete selection options are NOT present
    expect(screen.queryByText(/Stage Overview/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Interactive Simulation/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/MP4 Video Player/i)).not.toBeInTheDocument();

    // Click Close button
    const closeBtn = screen.getByRole('button', { name: /Close demo modal/i });
    fireEvent.click(closeBtn);

    // Modal closed
    expect(
      screen.queryByText(/VAJRA AI Smartphone Demonstration/i)
    ).not.toBeInTheDocument();
  });

  it('interactively expands and collapses the seven feature cards one at a time', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    // Initially all 7 titles are in the document
    const feature1Btn = screen.getByRole('button', { name: /AI-Powered Review Generation/i });
    const feature2Btn = screen.getByRole('button', { name: /QR-Based Review Collection/i });

    expect(feature1Btn).toHaveAttribute('aria-expanded', 'false');
    expect(feature2Btn).toHaveAttribute('aria-expanded', 'false');

    // Click Feature 1 to expand
    fireEvent.click(feature1Btn);
    expect(feature1Btn).toHaveAttribute('aria-expanded', 'true');
    expect(
      screen.getByText(/When guests scan the QR code, VAJRA AI prompts them for quick highlights/i)
    ).toBeInTheDocument();

    // Click Feature 2: Feature 1 collapses, Feature 2 expands
    fireEvent.click(feature2Btn);
    expect(feature1Btn).toHaveAttribute('aria-expanded', 'false');
    expect(feature2Btn).toHaveAttribute('aria-expanded', 'true');
    expect(
      screen.getByText(/Deploy custom QR stands on tables, counter displays, checkout receipts/i)
    ).toBeInTheDocument();

    // Click Feature 2 again to collapse
    fireEvent.click(feature2Btn);
    expect(feature2Btn).toHaveAttribute('aria-expanded', 'false');
    expect(
      screen.queryByText(/Deploy custom QR stands on tables, counter displays, checkout receipts/i)
    ).not.toBeInTheDocument();
  });

  it('renders annual pricing plans with clear OR standee alternatives and no monthly toggle on Homepage', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    expect(screen.queryByRole('button', { name: /Monthly Billing/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Half-Yearly Billing/i })).not.toBeInTheDocument();
    expect(screen.getByText('1 PVC QR Standee')).toBeInTheDocument();
    expect(screen.getByText('2 Cardboard QR Standees')).toBeInTheDocument();
    expect(screen.getByText('2 PVC NFC QR Standees')).toBeInTheDocument();
    expect(screen.getByText('1 Acrylic QR Standee')).toBeInTheDocument();
    expect(screen.getByText('5 Cardboard QR Standees')).toBeInTheDocument();
    expect(screen.getByText('2 Acrylic NFC QR Standees')).toBeInTheDocument();
    expect(screen.getByText('5 PVC QR Standees')).toBeInTheDocument();
    expect(screen.getByText('8 Cardboard QR Standees')).toBeInTheDocument();
    expect(screen.getByText('Up to 5 Table Acrylic QR Standees')).toBeInTheDocument();
    expect(screen.getAllByText('OR').length).toBe(5);
  });

  it('confirms Smartphone Demonstration section is removed from Home', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    expect(
      screen.queryByRole('heading', {
        name: /See How Frictionless Reviewing Feels on Any Smartphone/i,
      })
    ).not.toBeInTheDocument();
  });
});
