import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { PricingCards } from './PricingCards';
import * as api from '../../services/razorpayCheckoutApi';

vi.mock('../../services/razorpayCheckoutApi', async () => {
  const actual = await vi.importActual<typeof import('../../services/razorpayCheckoutApi')>(
    '../../services/razorpayCheckoutApi'
  );
  return {
    ...actual,
    fetchRazorpayConfig: vi.fn(),
    requestCheckoutEmailOtp: vi.fn(),
    verifyCheckoutEmailOtp: vi.fn(),
    createRazorpayOrder: vi.fn(),
    verifyRazorpayPayment: vi.fn(),
    pollRazorpayOrderStatus: vi.fn(),
    loadRazorpayCheckoutScript: vi.fn().mockResolvedValue(undefined),
  };
});

describe('PricingCards & RazorpayCheckoutModal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
  });

  it('opens checkout modal when Razorpay is enabled and completes OTP -> order -> verify -> activation', async () => {
    vi.mocked(api.fetchRazorpayConfig).mockResolvedValue({
      enabled: true,
      mode: 'test',
      key_id: 'rzp_test_unitkey00001',
      currency: 'INR',
      supported_billing_cycles: ['12_months'],
      plans: {
        starter: {
          code: 'starter',
          name: 'Starter Plan',
          price_inr: 999,
          amount_paise: 99900,
          currency: 'INR',
          billing_cycle: '12_months',
          entitlements: ['review_manager'],
        },
        growth: {
          code: 'growth',
          name: 'Growth Plan',
          price_inr: 1699,
          amount_paise: 169900,
          currency: 'INR',
          billing_cycle: '12_months',
          entitlements: ['review_manager', 'digital_card'],
        },
        'business-pro': {
          code: 'business-pro',
          name: 'Business Pro Plan',
          price_inr: 2199,
          amount_paise: 219900,
          currency: 'INR',
          billing_cycle: '12_months',
          entitlements: ['review_manager', 'digital_card'],
        },
      },
    });

    vi.mocked(api.requestCheckoutEmailOtp).mockResolvedValue({
      sent: true,
      email: 'owner@sunrisecafe.test',
      expires_in: 600,
    });
    vi.mocked(api.verifyCheckoutEmailOtp).mockResolvedValue({
      verified: true,
      email: 'owner@sunrisecafe.test',
      onboarding_verification_token: 'verif_tok_123',
      expires_in: 1800,
    });
    vi.mocked(api.createRazorpayOrder).mockResolvedValue({
      order_id: 'ord_web_001',
      razorpay_order_id: 'order_rzp_001',
      amount_paise: 99900,
      currency: 'INR',
      key_id: 'rzp_test_unitkey00001',
      mode: 'test',
      plan_code: 'starter',
      billing_cycle: '12_months',
      entitlements: ['review_manager'],
      business_name: 'Sunrise Cafe',
      requested_slug: 'sunrise-cafe',
      status: 'created',
      checkout_token: 'chk_tok_123',
      checkout_token_expires_in: 3600,
      idempotent_replay: false,
    });
    vi.mocked(api.verifyRazorpayPayment).mockResolvedValue({
      order_id: 'ord_web_001',
      tenant_id: 'sunrise-cafe',
      razorpay_order_id: 'order_rzp_001',
      razorpay_payment_id: 'pay_rzp_001',
      payment_mode: 'test',
      status: 'paid',
      provisioning_status: 'completed',
      subscription_id: 'sub_web_001',
    });

    const openSpy = vi.fn();
    (window as unknown as { Razorpay?: unknown }).Razorpay = vi.fn().mockImplementation(function (
      this: { open: () => void; on: () => void },
      opts: { handler: (resp: Record<string, string>) => Promise<void> }
    ) {
      this.open = () => {
        openSpy();
        void opts.handler({
          razorpay_order_id: 'order_rzp_001',
          razorpay_payment_id: 'pay_rzp_001',
          razorpay_signature: 'sig_rzp_001_' + 'a'.repeat(40),
        });
      };
      this.on = vi.fn();
    });

    render(
      <MemoryRouter>
        <PricingCards />
      </MemoryRouter>
    );

    const starterBtn = await screen.findByRole('button', { name: /Get Started with Starter/i });
    fireEvent.click(starterBtn);

    expect(await screen.findByRole('dialog')).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText(/Sunrise Cafe/i), {
      target: { value: 'Sunrise Cafe' },
    });
    fireEvent.change(screen.getByPlaceholderText(/Your full name/i), {
      target: { value: 'Aarav Patel' },
    });
    fireEvent.change(screen.getByPlaceholderText(/owner@business.com/i), {
      target: { value: 'owner@sunrisecafe.test' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Send OTP/i }));
    const otpInput = await screen.findByPlaceholderText(/Enter 6-digit OTP/i);
    fireEvent.change(otpInput, { target: { value: '123456' } });
    fireEvent.click(screen.getByRole('button', { name: /Verify Email/i }));

    await waitFor(() => {
      expect(screen.getByText('Verified')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Pay ₹999 with Razorpay/i }));

    await waitFor(() => {
      expect(openSpy).toHaveBeenCalledTimes(1);
      expect(api.verifyRazorpayPayment).toHaveBeenCalledWith(
        expect.objectContaining({
          razorpay_order_id: 'order_rzp_001',
          razorpay_payment_id: 'pay_rzp_001',
        }),
        'chk_tok_123'
      );
      expect(screen.getByText(/Payment Confirmed & Subscription Active/i)).toBeInTheDocument();
      expect(screen.getByText(/Pending Email Activation/i)).toBeInTheDocument();
      expect(
        screen.queryByText(/Verifying payment signature and activating your workspace/i)
      ).not.toBeInTheDocument();
      expect(screen.getByText('sunrise-cafe')).toBeInTheDocument();
    });
  });

  it('falls back to /contact-us CTAs when Razorpay is disabled', async () => {
    vi.mocked(api.fetchRazorpayConfig).mockResolvedValue({
      enabled: false,
      mode: 'test',
      key_id: '',
      currency: 'INR',
      supported_billing_cycles: ['12_months'],
      plans: {},
    });

    render(
      <MemoryRouter>
        <PricingCards />
      </MemoryRouter>
    );

    const starterLink = await screen.findByRole('link', { name: /Get Started with Starter/i });
    expect(starterLink).toHaveAttribute('href', '/contact-us');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('handles modal dismissal, payment failure, and pending recovery polling safely', async () => {
    vi.mocked(api.fetchRazorpayConfig).mockResolvedValue({
      enabled: true,
      mode: 'test',
      key_id: 'rzp_test_unitkey00001',
      currency: 'INR',
      supported_billing_cycles: ['12_months'],
      plans: {
        starter: {
          code: 'starter',
          name: 'Starter Plan',
          price_inr: 999,
          amount_paise: 99900,
          currency: 'INR',
          billing_cycle: '12_months',
          entitlements: ['review_manager'],
        },
      },
    });
    vi.mocked(api.requestCheckoutEmailOtp).mockResolvedValue({
      sent: true,
      email: 'retry@sunrisecafe.test',
      expires_in: 600,
    });
    vi.mocked(api.verifyCheckoutEmailOtp).mockResolvedValue({
      verified: true,
      email: 'retry@sunrisecafe.test',
      onboarding_verification_token: 'verif_retry_1',
      expires_in: 1800,
    });
    vi.mocked(api.createRazorpayOrder).mockResolvedValue({
      order_id: 'ord_retry_1',
      razorpay_order_id: 'order_rzp_retry_1',
      amount_paise: 99900,
      currency: 'INR',
      key_id: 'rzp_test_unitkey00001',
      mode: 'test',
      plan_code: 'starter',
      billing_cycle: '12_months',
      entitlements: ['review_manager'],
      business_name: 'Retry Cafe',
      requested_slug: 'retry-cafe',
      status: 'created',
      checkout_token: 'chk_retry_1',
      checkout_token_expires_in: 3600,
      idempotent_replay: false,
    });

    let failListener: ((resp: { error?: { description?: string } }) => void) | undefined;
    (window as unknown as { Razorpay?: unknown }).Razorpay = vi.fn().mockImplementation(function (
      this: { open: () => void; on: (ev: string, cb: (r: { error?: { description?: string } }) => void) => void },
      opts: { modal?: { ondismiss?: () => void } }
    ) {
      this.open = () => {
        opts.modal?.ondismiss?.();
      };
      this.on = (ev, cb) => {
        if (ev === 'payment.failed') failListener = cb;
      };
    });

    const firstView = render(
      <MemoryRouter>
        <PricingCards />
      </MemoryRouter>
    );

    fireEvent.click(await screen.findByRole('button', { name: /Get Started with Starter/i }));
    fireEvent.change(screen.getByPlaceholderText(/Sunrise Cafe/i), { target: { value: 'Retry Cafe' } });
    fireEvent.change(screen.getByPlaceholderText(/Your full name/i), { target: { value: 'Rohan' } });
    fireEvent.change(screen.getByPlaceholderText(/owner@business.com/i), { target: { value: 'retry@sunrisecafe.test' } });
    fireEvent.click(screen.getByRole('button', { name: /Send OTP/i }));
    fireEvent.change(await screen.findByPlaceholderText(/Enter 6-digit OTP/i), { target: { value: '123456' } });
    fireEvent.click(screen.getByRole('button', { name: /Verify Email/i }));
    await waitFor(() => expect(screen.getByText('Verified')).toBeInTheDocument());

    fireEvent.click(screen.getByRole('button', { name: /Pay ₹999 with Razorpay/i }));
    expect(await screen.findByText(/Checkout window was closed before completion/i)).toBeInTheDocument();

    failListener?.({ error: { description: 'Bank declined transaction' } });
    expect(await screen.findByText(/Bank declined transaction/i)).toBeInTheDocument();
    expect(screen.queryByText(/Payment Confirmed & Subscription Active/i)).not.toBeInTheDocument();

    firstView.unmount();

    // Pending recovery banner after reload
    sessionStorage.setItem(
      'vajra_pending_rzp_checkout',
      JSON.stringify({
        order_id: 'ord_retry_1',
        razorpay_order_id: 'order_rzp_retry_1',
        checkout_token: 'chk_retry_1',
        plan_code: 'starter',
        business_name: 'Retry Cafe',
        requested_slug: 'retry-cafe',
      })
    );
    vi.mocked(api.pollRazorpayOrderStatus).mockResolvedValue({
      order_id: 'ord_retry_1',
      tenant_id: 'retry-cafe',
      razorpay_order_id: 'order_rzp_retry_1',
      razorpay_payment_id: 'pay_rzp_retry_1',
      payment_mode: 'test',
      status: 'paid',
      provisioning_status: 'completed',
      subscription_id: 'sub_retry_1',
    });

    render(
      <MemoryRouter>
        <PricingCards />
      </MemoryRouter>
    );
    fireEvent.click(await screen.findByRole('button', { name: /Check Payment Status/i }));
    const recoveryDialog = await screen.findByRole('dialog');
    fireEvent.click(within(recoveryDialog).getByRole('button', { name: /Check Payment Status/i }));
    expect(await screen.findByText(/Payment Confirmed & Subscription Active/i)).toBeInTheDocument();
  });

  it('displays 409 slug conflict error cleanly without crashing', async () => {
    vi.mocked(api.fetchRazorpayConfig).mockResolvedValue({
      enabled: true,
      mode: 'test',
      key_id: 'rzp_test_unitkey00001',
      currency: 'INR',
      supported_billing_cycles: ['12_months'],
      plans: {},
    });
    vi.mocked(api.requestCheckoutEmailOtp).mockResolvedValue({
      sent: true,
      email: 'slug@sunrisecafe.test',
      expires_in: 600,
    });
    vi.mocked(api.verifyCheckoutEmailOtp).mockResolvedValue({
      verified: true,
      email: 'slug@sunrisecafe.test',
      onboarding_verification_token: 'verif_slug_1',
      expires_in: 1800,
    });
    vi.mocked(api.createRazorpayOrder).mockRejectedValue(
      new Error('Business slug "taken-cafe" is already registered.')
    );

    render(
      <MemoryRouter>
        <PricingCards />
      </MemoryRouter>
    );

    fireEvent.click(await screen.findByRole('button', { name: /Get Started with Starter/i }));
    fireEvent.change(screen.getByPlaceholderText(/Sunrise Cafe/i), { target: { value: 'Taken Cafe' } });
    fireEvent.change(screen.getByPlaceholderText(/Your full name/i), { target: { value: 'Kiran' } });
    fireEvent.change(screen.getByPlaceholderText(/owner@business.com/i), { target: { value: 'slug@sunrisecafe.test' } });
    fireEvent.click(screen.getByRole('button', { name: /Send OTP/i }));
    fireEvent.change(await screen.findByPlaceholderText(/Enter 6-digit OTP/i), { target: { value: '123456' } });
    fireEvent.click(screen.getByRole('button', { name: /Verify Email/i }));
    await waitFor(() => expect(screen.getByText('Verified')).toBeInTheDocument());

    fireEvent.click(screen.getByRole('button', { name: /Pay ₹999 with Razorpay/i }));
    expect(await screen.findByText(/already registered/i)).toBeInTheDocument();
  });

  it('unlocks controlled private checkout in memory only when an operator supplies a valid grant token', async () => {
    vi.mocked(api.fetchRazorpayConfig).mockImplementation(
      async (token?: string): Promise<api.RazorpayPublicConfig> => {
      if (token === 'ephemeral-grant-tok') {
        return {
          enabled: true,
          mode: 'live',
          key_id: 'rzp_live_canary',
          currency: 'INR',
          supported_billing_cycles: ['12_months'],
          plans: {
            starter: {
              code: 'starter',
              name: 'Starter Plan',
              price_inr: 999,
              amount_paise: 99900,
              currency: 'INR',
              billing_cycle: '12_months',
              entitlements: ['review_manager'],
            },
          },
          private_grant: {
            grant_id: 'grant_123',
            allowed_email: 'ops@vajra-tech.in',
            allowed_slug: 'canary-biz',
            allowed_plan_code: 'starter',
            allowed_billing_cycle: '12_months',
            expires_at: 9999999999,
          },
        };
      }
      return {
        enabled: false,
        mode: 'live',
        key_id: '',
        currency: 'INR',
        supported_billing_cycles: ['12_months'],
        plans: {},
      };
    });

    render(
      <MemoryRouter>
        <PricingCards />
      </MemoryRouter>
    );

    const operatorBtn = await screen.findByRole('button', { name: /Operator Private Test/i });
    fireEvent.click(operatorBtn);
    const grantInput = await screen.findByPlaceholderText(/Paste short-lived private grant token/i);
    fireEvent.change(grantInput, {
      target: { value: 'ephemeral-grant-tok' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Unlock Private Checkout/i }));

    const starterBtn = await screen.findByRole('button', { name: /Get Started with Starter/i });
    expect(starterBtn.tagName).toBe('BUTTON');
    expect(sessionStorage.getItem('vajra_pending_rzp_checkout')).toBeNull();
    expect(localStorage.length).toBe(0);
  });
});
