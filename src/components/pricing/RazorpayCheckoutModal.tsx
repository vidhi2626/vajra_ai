import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Lock,
  Mail,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { type PricingPlan } from '../../data/pricingData';
import {
  createRazorpayOrder,
  loadRazorpayCheckoutScript,
  pollRazorpayOrderStatus,
  requestCheckoutEmailOtp,
  verifyCheckoutEmailOtp,
  verifyRazorpayPayment,
  type CreateOrderResponse,
  type PaymentStatusResponse,
  type RazorpayPlanConfig,
  type RazorpayPublicConfig,
} from '../../services/razorpayCheckoutApi';

export const PENDING_CHECKOUT_STORAGE_KEY = 'vajra_pending_rzp_checkout';

export interface PendingCheckoutRecovery {
  order_id: string;
  razorpay_order_id: string;
  checkout_token: string;
  plan_code: string;
  business_name: string;
  requested_slug: string;
}

interface RazorpayCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: PricingPlan | null;
  backendPlan?: RazorpayPlanConfig;
  config: RazorpayPublicConfig | null;
  privateGrantToken?: string;
  initialRecovery?: PendingCheckoutRecovery | null;
  onRecoveryCleared?: () => void;
}

interface RazorpayWindow {
  Razorpay?: new (options: Record<string, unknown>) => {
    open: () => void;
    on: (event: string, cb: (resp: { error?: { description?: string } }) => void) => void;
  };
}

const BUSINESS_CATEGORIES = [
  'Restaurant & Cafe',
  'Hospitality & Hotel',
  'Salon & Wellness',
  'Retail & Showroom',
  'Healthcare & Clinic',
  'Professional Services',
  'Business',
];

function getPortalBaseUrl(mode?: 'test' | 'live'): string {
  const configured = (import.meta.env.VITE_PORTAL_BASE_URL || '').trim().replace(/\/+$/, '');
  if (configured) return configured;
  if (
    !import.meta.env.PROD &&
    mode === 'test' &&
    typeof window !== 'undefined' &&
    (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost')
  ) {
    return 'https://127.0.0.1:8443';
  }
  return 'https://vajra-tech.in';
}

function suggestSlug(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export const RazorpayCheckoutModal: React.FC<RazorpayCheckoutModalProps> = ({
  isOpen,
  onClose,
  plan,
  backendPlan,
  config,
  privateGrantToken,
  initialRecovery,
  onRecoveryCleared,
}) => {
  const [businessName, setBusinessName] = useState(initialRecovery?.business_name || '');
  const [requestedSlug, setRequestedSlug] = useState(
    initialRecovery?.requested_slug || config?.private_grant?.allowed_slug || ''
  );
  const [slugEdited, setSlugEdited] = useState(
    Boolean(initialRecovery?.requested_slug || config?.private_grant?.allowed_slug)
  );
  const [category, setCategory] = useState('Restaurant & Cafe');
  const [ownerName, setOwnerName] = useState('');
  const [ownerEmail, setOwnerEmail] = useState(config?.private_grant?.allowed_email || '');

  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [verificationToken, setVerificationToken] = useState('');
  const [verifiedEmail, setVerifiedEmail] = useState('');

  const [step, setStep] = useState<'details' | 'processing' | 'pending' | 'activated'>(
    initialRecovery ? 'pending' : 'details'
  );
  const [busyAction, setBusyAction] = useState<'' | 'otp_send' | 'otp_verify' | 'checkout' | 'poll'>('');
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  const authoritativePriceInr = useMemo(() => {
    if (backendPlan) return backendPlan.price_inr;
    if (!plan) return 0;
    return Number(plan.price.replace(/[^\d]/g, '')) || 0;
  }, [backendPlan, plan]);

  const entitlements = useMemo(() => {
    if (backendPlan?.entitlements?.length) return backendPlan.entitlements;
    return plan?.id === 'starter' ? ['review_manager'] : ['review_manager', 'digital_card'];
  }, [backendPlan, plan]);

  const [activeOrder, setActiveOrder] = useState<CreateOrderResponse | null>(() =>
    initialRecovery
      ? {
          order_id: initialRecovery.order_id,
          razorpay_order_id: initialRecovery.razorpay_order_id,
          amount_paise: authoritativePriceInr * 100,
          currency: 'INR',
          key_id: config?.key_id || '',
          mode: config?.mode || 'test',
          plan_code: initialRecovery.plan_code as CreateOrderResponse['plan_code'],
          billing_cycle: '12_months',
          entitlements,
          business_name: initialRecovery.business_name,
          requested_slug: initialRecovery.requested_slug,
          status: 'pending',
          idempotent_replay: true,
        }
      : null
  );
  const [checkoutToken, setCheckoutToken] = useState(initialRecovery?.checkout_token || '');
  const [finalResult, setFinalResult] = useState<PaymentStatusResponse | null>(null);

  const idempotencyKeyRef = useRef<string>('');
  const idempotencySignatureRef = useRef<string>('');

  if (!isOpen || (!plan && !initialRecovery)) return null;

  const effectivePlanCode = (plan?.id || initialRecovery?.plan_code || 'starter') as CreateOrderResponse['plan_code'];
  const effectivePlanName = backendPlan?.name || plan?.name || effectivePlanCode;
  const effectiveSlug = requestedSlug || suggestSlug(businessName) || finalResult?.tenant_id || '';

  const handleBusinessNameChange = (val: string) => {
    setBusinessName(val);
    if (!slugEdited) {
      setRequestedSlug(suggestSlug(val));
    }
  };

  const handleEmailChange = (val: string) => {
    setOwnerEmail(val);
    if (val.trim().toLowerCase() !== verifiedEmail) {
      setVerificationToken('');
      setOtpSent(false);
      setOtpCode('');
    }
  };

  const clearRecoveryStorage = () => {
    try {
      sessionStorage.removeItem(PENDING_CHECKOUT_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    onRecoveryCleared?.();
  };

  const saveRecoveryStorage = (order: CreateOrderResponse, token: string) => {
    try {
      const payload: PendingCheckoutRecovery = {
        order_id: order.order_id,
        razorpay_order_id: order.razorpay_order_id,
        checkout_token: token,
        plan_code: order.plan_code,
        business_name: order.business_name || businessName.trim(),
        requested_slug: order.requested_slug || effectiveSlug,
      };
      sessionStorage.setItem(PENDING_CHECKOUT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage errors
    }
  };

  const handleSendOtp = async () => {
    const cleanEmail = ownerEmail.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setErrorMsg('Please enter a valid owner email address.');
      return;
    }
    setErrorMsg('');
    setInfoMsg('');
    setBusyAction('otp_send');
    try {
      await requestCheckoutEmailOtp(cleanEmail, privateGrantToken);
      setOtpSent(true);
      setInfoMsg(`Verification code sent to ${cleanEmail}. Enter the 6-digit code below.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to send verification code.');
    } finally {
      setBusyAction('');
    }
  };

  const handleVerifyOtp = async () => {
    const cleanEmail = ownerEmail.trim().toLowerCase();
    const cleanOtp = otpCode.trim();
    if (!cleanOtp || cleanOtp.length < 4) {
      setErrorMsg('Please enter the 6-digit verification code sent to your email.');
      return;
    }
    setErrorMsg('');
    setInfoMsg('');
    setBusyAction('otp_verify');
    try {
      const res = await verifyCheckoutEmailOtp(cleanEmail, cleanOtp, privateGrantToken);
      setVerificationToken(res.onboarding_verification_token);
      setVerifiedEmail(res.email);
      setInfoMsg('Email verified. You can now proceed to secure Razorpay payment.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Invalid verification code.');
    } finally {
      setBusyAction('');
    }
  };

  const handlePollStatus = async (targetOrderId?: string, targetToken?: string) => {
    const oid = targetOrderId || activeOrder?.order_id;
    const tok = targetToken || checkoutToken;
    if (!oid || !tok) {
      setErrorMsg('Missing active order token to check status.');
      return;
    }
    setErrorMsg('');
    setBusyAction('poll');
    try {
      const res = await pollRazorpayOrderStatus(oid, tok);
      if (res.status === 'paid' && res.provisioning_status === 'completed') {
        setErrorMsg('');
        setInfoMsg('');
        setFinalResult(res);
        setStep('activated');
        clearRecoveryStorage();
      } else if (res.status === 'failed') {
        setStep('details');
        setErrorMsg('Payment failed or was declined. You can retry payment safely.');
      } else {
        setInfoMsg(`Current order status: ${res.status} (${res.provisioning_status}).`);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to check payment status.');
    } finally {
      setBusyAction('');
    }
  };

  const openRazorpayWidget = async (order: CreateOrderResponse, token: string) => {
    await loadRazorpayCheckoutScript();
    const RazorpayCtor = (window as unknown as RazorpayWindow).Razorpay;
    if (!RazorpayCtor) {
      throw new Error('Razorpay Checkout failed to initialize.');
    }

    const rzp = new RazorpayCtor({
      key: order.key_id,
      amount: order.amount_paise,
      currency: order.currency,
      name: 'VAJRA Techworks',
      description: `${effectivePlanName} (Annual)`,
      order_id: order.razorpay_order_id,
      prefill: {
        name: ownerName.trim(),
        email: ownerEmail.trim().toLowerCase(),
      },
      notes: {
        plan_code: order.plan_code,
        requested_slug: order.requested_slug,
      },
      theme: {
        color: '#047857',
      },
      handler: async (response: {
        razorpay_order_id: string;
        razorpay_payment_id: string;
        razorpay_signature: string;
      }) => {
        setStep('processing');
        setErrorMsg('');
        setInfoMsg('Verifying payment signature and activating your workspace...');
        try {
          const verified = await verifyRazorpayPayment(
            {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            },
            token
          );
          if (verified.status === 'paid' && verified.provisioning_status === 'completed') {
            setErrorMsg('');
            setInfoMsg('');
            setFinalResult(verified);
            setStep('activated');
            clearRecoveryStorage();
          } else {
            setStep('pending');
            setInfoMsg(
              'Payment received and awaiting final confirmation. Click "Check Payment Status" below.'
            );
          }
        } catch (err) {
          setStep('pending');
          setErrorMsg(
            err instanceof Error
              ? `${err.message} Your payment reference is safe—use "Check Payment Status" to recover.`
              : 'Verification encountered a network issue. Use "Check Payment Status" to recover.'
          );
        }
      },
      modal: {
        ondismiss: () => {
          setBusyAction('');
          setStep('details');
          setInfoMsg('Checkout window was closed before completion. You can retry when ready.');
        },
      },
    });

    rzp.on('payment.failed', (resp) => {
      setBusyAction('');
      setStep('details');
      setErrorMsg(resp?.error?.description || 'Payment failed. Please try again.');
    });

    rzp.open();
  };

  const handleProceedToPay = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');

    if (!businessName.trim()) {
      setErrorMsg('Please enter your business name.');
      return;
    }
    const cleanSlug = suggestSlug(requestedSlug || businessName);
    if (!cleanSlug || cleanSlug.length < 3) {
      setErrorMsg('Please enter a valid business URL slug (at least 3 letters/numbers).');
      return;
    }
    if (!verificationToken || ownerEmail.trim().toLowerCase() !== verifiedEmail) {
      setErrorMsg('Please verify your email address with the 6-digit OTP first.');
      return;
    }

    setBusyAction('checkout');
    try {
      // Reuse existing order if user retries after cancelling/failing the modal with same parameters
      if (
        activeOrder &&
        checkoutToken &&
        activeOrder.plan_code === effectivePlanCode &&
        activeOrder.requested_slug === cleanSlug &&
        activeOrder.status === 'created'
      ) {
        await openRazorpayWidget(activeOrder, checkoutToken);
        return;
      }

      const paramSig = `${effectivePlanCode}|${verifiedEmail}|${cleanSlug}`;
      if (!idempotencyKeyRef.current || idempotencySignatureRef.current !== paramSig) {
        idempotencyKeyRef.current =
          typeof crypto !== 'undefined' && crypto.randomUUID
            ? `web_${crypto.randomUUID()}`
            : `web_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
        idempotencySignatureRef.current = paramSig;
      }

      const order = await createRazorpayOrder(
        {
          plan_code: effectivePlanCode,
          billing_cycle: '12_months',
          owner_email: verifiedEmail,
          owner_name: ownerName.trim() || businessName.trim(),
          business_name: businessName.trim(),
          requested_slug: cleanSlug,
          category,
          idempotency_key: idempotencyKeyRef.current,
          onboarding_verification_token: verificationToken,
        },
        privateGrantToken
      );

      const token = order.checkout_token || checkoutToken;
      if (!token) {
        throw new Error('Unable to authorize checkout session. Please refresh and retry.');
      }
      setActiveOrder(order);
      setCheckoutToken(token);
      saveRecoveryStorage(order, token);

      await openRazorpayWidget(order, token);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to initiate Razorpay checkout.');
    } finally {
      setBusyAction('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="razorpay-checkout-title"
    >
      <div className="bg-white rounded-3xl border border-brand-border shadow-2xl w-full max-w-xl max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-7 pt-5 sm:pt-6 pb-4 border-b border-brand-border sticky top-0 bg-white z-10 rounded-t-3xl">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-brand-emerald-soft text-brand-emerald">
                <Lock className="w-3 h-3" />
                Secure Checkout
              </span>
              {config?.mode === 'test' && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800">
                  Test Mode
                </span>
              )}
            </div>
            <h2 id="razorpay-checkout-title" className="text-lg sm:text-xl font-bold text-brand-charcoal mt-1.5">
              {effectivePlanName} — {formatInr(authoritativePriceInr)}/year
            </h2>
            <p className="text-xs text-brand-grey mt-0.5">
              Modules included: {entitlements.join(', ')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout modal"
            className="p-2 rounded-full text-brand-grey hover:text-brand-charcoal hover:bg-brand-offwhite transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-5 sm:px-7 py-5 space-y-4">
          {errorMsg && (
            <div className="flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 px-3.5 py-3 text-xs text-red-800">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}
          {infoMsg && (
            <div className="flex items-start gap-2.5 rounded-xl bg-brand-emerald-soft/70 border border-brand-emerald/25 px-3.5 py-3 text-xs text-brand-charcoal">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-brand-emerald" />
              <span>{infoMsg}</span>
            </div>
          )}

          {step === 'details' && (
            <form onSubmit={handleProceedToPay} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-brand-charcoal mb-1">
                    Business Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => handleBusinessNameChange(e.target.value)}
                    placeholder="e.g. Sunrise Cafe"
                    className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm text-brand-charcoal focus:outline-none focus:ring-2 focus:ring-brand-emerald/40"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-brand-charcoal mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm text-brand-charcoal bg-white focus:outline-none focus:ring-2 focus:ring-brand-emerald/40"
                  >
                    {BUSINESS_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-brand-charcoal mb-1">
                    Business URL Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={requestedSlug}
                    onChange={(e) => {
                      setSlugEdited(true);
                      setRequestedSlug(suggestSlug(e.target.value));
                    }}
                    placeholder="sunrise-cafe"
                    className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm text-brand-charcoal focus:outline-none focus:ring-2 focus:ring-brand-emerald/40"
                  />
                  <p className="text-[11px] text-brand-grey mt-1 truncate">
                    vajra-tech.in/b/{effectiveSlug || 'your-business'}
                  </p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-brand-charcoal mb-1">
                    Owner Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm text-brand-charcoal focus:outline-none focus:ring-2 focus:ring-brand-emerald/40"
                  />
                </div>
              </div>

              {/* Email + OTP Verification */}
              <div className="rounded-2xl bg-brand-offwhite border border-brand-border p-3.5 sm:p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand-charcoal flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-brand-emerald" />
                    Owner Email Verification *
                  </span>
                  {verificationToken && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-emerald">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Verified
                    </span>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    required
                    value={ownerEmail}
                    onChange={(e) => handleEmailChange(e.target.value)}
                    placeholder="owner@business.com"
                    className="flex-1 rounded-xl border border-brand-border bg-white px-3 py-2 text-sm text-brand-charcoal focus:outline-none focus:ring-2 focus:ring-brand-emerald/40"
                  />
                  <button
                    type="button"
                    disabled={busyAction !== '' || Boolean(verificationToken)}
                    onClick={handleSendOtp}
                    className="px-4 py-2 rounded-xl bg-brand-charcoal text-white text-xs font-semibold hover:bg-slate-800 disabled:opacity-50 transition-colors whitespace-nowrap"
                  >
                    {busyAction === 'otp_send'
                      ? 'Sending...'
                      : otpSent
                        ? 'Resend OTP'
                        : 'Send OTP'}
                  </button>
                </div>

                {otpSent && !verificationToken && (
                  <div className="flex flex-col sm:flex-row gap-2 pt-1">
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={8}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="Enter 6-digit OTP"
                      className="flex-1 rounded-xl border border-brand-border bg-white px-3 py-2 text-sm text-brand-charcoal tracking-widest focus:outline-none focus:ring-2 focus:ring-brand-emerald/40"
                    />
                    <button
                      type="button"
                      disabled={busyAction !== ''}
                      onClick={handleVerifyOtp}
                      className="px-4 py-2 rounded-xl bg-brand-emerald text-white text-xs font-semibold hover:bg-emerald-700 disabled:opacity-50 transition-colors whitespace-nowrap"
                    >
                      {busyAction === 'otp_verify' ? 'Verifying...' : 'Verify Email'}
                    </button>
                  </div>
                )}
              </div>

              <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="text-xs text-brand-grey">
                  Total payable:{' '}
                  <strong className="text-brand-charcoal text-sm">
                    {formatInr(authoritativePriceInr)}
                  </strong>{' '}
                  (12 months)
                </div>
                <button
                  type="submit"
                  disabled={busyAction !== '' || !verificationToken}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand-emerald text-white text-sm font-bold hover:bg-emerald-700 disabled:opacity-50 transition-colors shadow-sm"
                >
                  {busyAction === 'checkout' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Starting Checkout...
                    </>
                  ) : (
                    <>Pay {formatInr(authoritativePriceInr)} with Razorpay</>
                  )}
                </button>
              </div>
            </form>
          )}

          {step === 'processing' && (
            <div className="py-8 text-center space-y-3">
              <Loader2 className="w-8 h-8 animate-spin text-brand-emerald mx-auto" />
              <p className="text-sm font-bold text-brand-charcoal">
                Confirming your payment with VAJRA...
              </p>
              <p className="text-xs text-brand-grey">
                Please do not close this tab while we provision your workspace.
              </p>
            </div>
          )}

          {step === 'pending' && activeOrder && (
            <div className="py-4 space-y-4">
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 space-y-1.5">
                <p className="font-bold text-sm">Payment Confirmation Pending</p>
                <p>
                  Order ID: <code>{activeOrder.order_id}</code> (Razorpay:{' '}
                  <code>{activeOrder.razorpay_order_id}</code>)
                </p>
                <p>
                  If your payment succeeded in Razorpay, click below to check activation status
                  without creating a duplicate order.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  disabled={busyAction === 'poll'}
                  onClick={() => handlePollStatus()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-emerald text-white text-xs font-bold hover:bg-emerald-700 disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${busyAction === 'poll' ? 'animate-spin' : ''}`} />
                  Check Payment Status
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearRecoveryStorage();
                    setStep('details');
                  }}
                  className="px-4 py-2 rounded-xl border border-brand-border text-xs font-semibold text-brand-charcoal hover:bg-brand-offwhite"
                >
                  Start Fresh Order
                </button>
              </div>
            </div>
          )}

          {step === 'activated' && finalResult && (
            <div className="py-3 space-y-4">
              <div className="rounded-2xl bg-brand-emerald-soft/80 border border-brand-emerald/30 p-4 space-y-2">
                <div className="flex items-center gap-2 text-brand-emerald font-bold text-base">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>Payment Confirmed &amp; Subscription Active</span>
                </div>
                <p className="text-xs text-brand-charcoal leading-relaxed">
                  Your payment is verified and your subscription is active. Your{' '}
                  <strong>owner account is pending activation</strong>—please open the single-use
                  activation link emailed to <strong>{verifiedEmail || ownerEmail}</strong> to set
                  your password before signing in.
                </p>
              </div>

              <div className="rounded-2xl border border-brand-border bg-brand-offwhite p-3.5 text-xs space-y-2 text-brand-charcoal">
                <div className="flex justify-between gap-2">
                  <span className="text-brand-grey">Payment Status:</span>
                  <span className="font-semibold text-brand-emerald">Confirmed (Paid)</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-brand-grey">Subscription Status:</span>
                  <span className="font-semibold text-brand-emerald">Active</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-brand-grey">Owner Account Status:</span>
                  <span className="font-semibold text-amber-700">Pending Email Activation</span>
                </div>
                <div className="border-t border-brand-border pt-2 flex justify-between gap-2">
                  <span className="text-brand-grey">Tenant ID:</span>
                  <code className="font-semibold">{finalResult.tenant_id}</code>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-brand-grey">Subscription ID:</span>
                  <code className="font-semibold">{finalResult.subscription_id}</code>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-brand-grey">Payment ID:</span>
                  <code className="font-semibold">{finalResult.razorpay_payment_id}</code>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={`${getPortalBaseUrl(config?.mode)}/b/${encodeURIComponent(
                    finalResult.tenant_id || effectiveSlug
                  )}/login`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-emerald text-white text-xs font-bold hover:bg-emerald-700"
                >
                  Open Customer Portal (After Activation)
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl border border-brand-border text-xs font-semibold text-brand-charcoal hover:bg-brand-offwhite"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
