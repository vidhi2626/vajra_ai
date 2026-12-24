/**
 * VAJRA Techworks Razorpay Standard Checkout API client (Contract V1).
 * Strictly enforces server-side pricing, entitlements, and X-Checkout-Token isolation.
 */

export type PlanCode = 'starter' | 'growth' | 'business-pro';

export interface RazorpayPlanConfig {
  code: PlanCode;
  name: string;
  price_inr: number;
  amount_paise: number;
  currency: string;
  billing_cycle: string;
  entitlements: string[];
}

export interface PrivateCheckoutGrantInfo {
  grant_id: string;
  allowed_email: string;
  allowed_slug: string;
  allowed_plan_code: PlanCode;
  allowed_billing_cycle: string;
  expires_at: number;
}

export interface RazorpayPublicConfig {
  enabled: boolean;
  mode: 'test' | 'live';
  key_id: string;
  currency: string;
  supported_billing_cycles: string[];
  plans: Record<string, RazorpayPlanConfig>;
  private_grant?: PrivateCheckoutGrantInfo;
}

export interface CreateOrderPayload {
  plan_code: PlanCode;
  billing_cycle: '12_months';
  owner_email: string;
  owner_name: string;
  business_name: string;
  requested_slug: string;
  category: string;
  idempotency_key: string;
  onboarding_verification_token: string;
}

export interface CreateOrderResponse {
  order_id: string;
  razorpay_order_id: string;
  amount_paise: number;
  currency: string;
  key_id: string;
  mode: 'test' | 'live';
  plan_code: PlanCode;
  billing_cycle: string;
  entitlements: string[];
  business_name: string;
  requested_slug: string;
  status: string;
  checkout_token?: string;
  checkout_token_expires_in?: number;
  idempotent_replay: boolean;
}

export interface VerifyPaymentPayload {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export interface PaymentStatusResponse {
  order_id: string;
  tenant_id: string | null;
  plan_code?: string;
  billing_cycle?: string;
  entitlements?: string[];
  amount_paise?: number;
  currency?: string;
  razorpay_order_id: string;
  razorpay_payment_id: string;
  payment_mode: 'test' | 'live';
  status: string;
  provisioning_status: string;
  provisioning_error?: string;
  subscription_id?: string;
  already_processed?: boolean;
  paid_at?: number | null;
}

const DEFAULT_API_BASE =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? '/api'
    : 'https://vajra-tech.in/api';

function getApiBase(): string {
  const configured = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');
  return configured || DEFAULT_API_BASE;
}

async function parseApiResponse<T>(resp: Response): Promise<T> {
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    const detail =
      typeof data?.detail === 'string'
        ? data.detail
        : typeof data?.error === 'string'
          ? data.error
          : `Request failed with status ${resp.status}`;
    const err = new Error(detail) as Error & { status?: number };
    err.status = resp.status;
    throw err;
  }
  return data as T;
}

function withGrantHeader(
  base: Record<string, string>,
  privateGrantToken?: string
): Record<string, string> {
  const token = (privateGrantToken || '').trim();
  return token ? { ...base, 'X-Private-Checkout-Grant': token } : base;
}

export async function fetchRazorpayConfig(
  privateGrantToken?: string
): Promise<RazorpayPublicConfig> {
  const resp = await fetch(`${getApiBase()}/billing/razorpay/config`, {
    method: 'GET',
    headers: withGrantHeader({ Accept: 'application/json' }, privateGrantToken),
  });
  return parseApiResponse<RazorpayPublicConfig>(resp);
}

export async function requestCheckoutEmailOtp(
  email: string,
  privateGrantToken?: string
): Promise<{ sent: boolean; email: string; expires_in: number }> {
  const resp = await fetch(`${getApiBase()}/billing/razorpay/email/request-otp`, {
    method: 'POST',
    headers: withGrantHeader(
      { 'Content-Type': 'application/json', Accept: 'application/json' },
      privateGrantToken
    ),
    body: JSON.stringify({ email }),
  });
  return parseApiResponse(resp);
}

export async function verifyCheckoutEmailOtp(
  email: string,
  otp: string,
  privateGrantToken?: string
): Promise<{
  verified: boolean;
  email: string;
  onboarding_verification_token: string;
  expires_in: number;
}> {
  const resp = await fetch(`${getApiBase()}/billing/razorpay/email/verify-otp`, {
    method: 'POST',
    headers: withGrantHeader(
      { 'Content-Type': 'application/json', Accept: 'application/json' },
      privateGrantToken
    ),
    body: JSON.stringify({ email, otp }),
  });
  return parseApiResponse(resp);
}

export async function createRazorpayOrder(
  payload: CreateOrderPayload,
  privateGrantToken?: string
): Promise<CreateOrderResponse> {
  const resp = await fetch(`${getApiBase()}/billing/razorpay/create-order`, {
    method: 'POST',
    headers: withGrantHeader(
      { 'Content-Type': 'application/json', Accept: 'application/json' },
      privateGrantToken
    ),
    body: JSON.stringify(payload),
  });
  return parseApiResponse<CreateOrderResponse>(resp);
}

export async function verifyRazorpayPayment(
  payload: VerifyPaymentPayload,
  checkoutToken: string
): Promise<PaymentStatusResponse> {
  const resp = await fetch(`${getApiBase()}/billing/razorpay/verify-payment`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'X-Checkout-Token': checkoutToken,
    },
    body: JSON.stringify(payload),
  });
  return parseApiResponse<PaymentStatusResponse>(resp);
}

export async function pollRazorpayOrderStatus(
  orderId: string,
  checkoutToken: string
): Promise<PaymentStatusResponse> {
  const resp = await fetch(
    `${getApiBase()}/billing/razorpay/orders/${encodeURIComponent(orderId)}`,
    {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'X-Checkout-Token': checkoutToken,
      },
    }
  );
  return parseApiResponse<PaymentStatusResponse>(resp);
}

let scriptLoadPromise: Promise<void> | null = null;

export function loadRazorpayCheckoutScript(): Promise<void> {
  if (typeof window !== 'undefined' && (window as unknown as { Razorpay?: unknown }).Razorpay) {
    return Promise.resolve();
  }
  if (scriptLoadPromise) {
    return scriptLoadPromise;
  }
  scriptLoadPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener(
        'error',
        () => {
          scriptLoadPromise = null;
          reject(new Error('Failed to load Razorpay Checkout script.'));
        },
        { once: true }
      );
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptLoadPromise = null;
      reject(new Error('Unable to load Razorpay Checkout. Please check your connection.'));
    };
    document.body.appendChild(script);
  });
  return scriptLoadPromise;
}
