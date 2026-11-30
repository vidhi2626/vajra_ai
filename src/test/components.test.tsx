import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { ReusableCard } from '../components/common/ReusableCard';
import { SectionHeading } from '../components/common/SectionHeading';
import { PageContainer } from '../components/common/PageContainer';

describe('Shared Common Components Verification', () => {
  describe('Button Component', () => {
    it('renders native button and handles onClick', () => {
      const handleClick = vi.fn();
      render(<Button onClick={handleClick}>Click Me</Button>);

      const btn = screen.getByRole('button', { name: /Click Me/i });
      expect(btn).toBeInTheDocument();
      fireEvent.click(btn);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('renders Link with router destination when "to" prop is passed', () => {
      render(
        <MemoryRouter>
          <Button to="/pricing" variant="outline">
            View Pricing
          </Button>
        </MemoryRouter>
      );

      const link = screen.getByRole('link', { name: /View Pricing/i });
      expect(link).toHaveAttribute('href', '/pricing');
    });
  });

  describe('ReusableCard Component', () => {
    it('renders title, description, badge, and children', () => {
      render(
        <ReusableCard
          title="Enterprise Agent"
          description="High-throughput workflow agent."
          badge="SOC2"
        >
          <div>Custom Children Content</div>
        </ReusableCard>
      );

      expect(screen.getByText('Enterprise Agent')).toBeInTheDocument();
      expect(screen.getByText('High-throughput workflow agent.')).toBeInTheDocument();
      expect(screen.getByText('SOC2')).toBeInTheDocument();
      expect(screen.getByText('Custom Children Content')).toBeInTheDocument();
    });
  });

  describe('SectionHeading Component', () => {
    it('renders badge, title, and subtitle', () => {
      render(
        <SectionHeading
          badge="ARCHITECTURE"
          title="Autonomous Intelligence"
          subtitle="Enterprise-ready automation engine"
        />
      );

      expect(screen.getByText('ARCHITECTURE')).toBeInTheDocument();
      expect(screen.getByText('Autonomous Intelligence')).toBeInTheDocument();
      expect(screen.getByText('Enterprise-ready automation engine')).toBeInTheDocument();
    });
  });

  describe('PageContainer Component', () => {
    it('renders children with breadcrumb links', () => {
      render(
        <MemoryRouter>
          <PageContainer breadcrumbs={[{ label: 'Documentation', to: '/faq' }, { label: 'Active Page' }]}>
            <div>Page Content Payload</div>
          </PageContainer>
        </MemoryRouter>
      );

      expect(screen.getByText('Page Content Payload')).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /Home/i })).toHaveAttribute('href', '/');
      expect(screen.getByRole('link', { name: /Documentation/i })).toHaveAttribute('href', '/faq');
      expect(screen.getByText('Active Page')).toBeInTheDocument();
    });
  });
});
