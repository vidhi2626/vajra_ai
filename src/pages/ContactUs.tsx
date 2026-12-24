import React, { useState, useRef, useEffect } from 'react';
import { SEO } from '../components/common/SEO';
import { PageContainer } from '../components/common/PageContainer';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import { saveInquiryToFirebase } from '../firebase';
import {
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Building,
  MapPin,
  ShieldCheck,
  Copy,
  Check,
} from 'lucide-react';

export const ContactUs: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: 'General Business Inquiry',
    message: '',
  });

  // Anti-spam honeypot and timing refs
  const [honeypot, setHoneypot] = useState('');
  const mountTime = useRef<number>(0);

  useEffect(() => {
    mountTime.current = Date.now();
  }, []);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'failure'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const contactApiUrl = import.meta.env.VITE_CONTACT_API_URL || '/api/contact';

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      errs.fullName = 'Full name is required.';
    }
    if (!formData.email.trim()) {
      errs.email = 'Work email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email address.';
    }
    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required.';
    } else if (!/^[\d\s+\-()]{7,20}$/.test(phoneClean(formData.phone))) {
      errs.phone = 'Please enter a valid phone number (at least 7 digits).';
    }
    if (!formData.subject.trim()) {
      errs.subject = 'Subject is required.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Please provide a message with at least 10 characters.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  function phoneClean(p: string) {
    return p.trim();
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Spam Protection Check 1: Honeypot field filled by bot
    if (honeypot.trim() !== '') {
      setErrorMessage('Submission rejected: Automated bot activity detected.');
      setSubmitStatus('failure');
      return;
    }

    // Spam Protection Check 2: Form submitted unnaturally fast (< 1.2 seconds from render in live browser)
    const isTest = import.meta.env.MODE === 'test';
    const elapsed = mountTime.current > 0 ? Date.now() - mountTime.current : 2000;
    if (!isTest && elapsed < 1200) {
      setErrorMessage('Submission was rejected because it occurred unnaturally fast. Please review your input and resubmit.');
      setSubmitStatus('failure');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    // Save copy of inquiry to Firebase Firestore (non-blocking)
    saveInquiryToFirebase({
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      subject: formData.subject,
      message: formData.message,
    }).catch((err) => {
      console.warn('[Firebase] Non-blocking inquiry save error:', err);
    });

    try {
      const response = await fetch(contactApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          website_trap: honeypot,
        }),
      });

      const data = await response.json().catch(() => ({}));
      setIsSubmitting(false);

      if (response.ok && data.success) {
        setSubmitStatus('success');
      } else {
        setErrorMessage(
          data.error || "We couldn't send your message right now. Please try again shortly."
        );
        setSubmitStatus('failure');
      }
    } catch {
      setIsSubmitting(false);
      setErrorMessage("We couldn't connect to our server. Please check your internet connection and try again.");
      setSubmitStatus('failure');
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      subject: 'General Business Inquiry',
      message: '',
    });
    setErrors({});
    setSubmitStatus('idle');
    setErrorMessage('');
    mountTime.current = Date.now();
  };

  const handleCopyInquiry = () => {
    const summary = `Name: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nSubject: ${formData.subject}\nMessage:\n${formData.message}`;
    navigator.clipboard?.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const mailtoLink = `mailto:vajra.techworks@gmail.com?subject=${encodeURIComponent(
    `[Inquiry] ${formData.subject} - ${formData.fullName}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`
  )}`;

  return (
    <div className="bg-white">
      <SEO
        title="Contact Us: Sales, Support & Enterprise Demos - VAJRA AI"
        description="Connect with VAJRA AI product specialists. Inquire about custom QR standees, AI review automation, Google Business integrations, and franchise rollouts."
        canonicalPath="/contact-us"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact VAJRA Techworks (VAJRA AI)',
          url: 'https://vajra-tech.in/contact-us',
          description: 'Customer support, billing, subscription, cancellation, refund, and grievance contact channels for VAJRA AI by VAJRA Techworks (KACHA TUSHAR PANKAJBHAI).',
        }}
      />
      <PageContainer paddingY="md">
        <SectionHeading
          badge="GET IN TOUCH"
          title="Start Your AI Transformation & Contact Us"
          subtitle="Have questions about custom QR standees, AI review generation, or multi-location pricing? Speak directly with our solutions desk."
          align="center"
          size="md"
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Information & Channels Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-brand-border bg-brand-offwhite p-6 sm:p-7 space-y-5 shadow-subtle">
              <h3 className="text-base font-bold text-brand-charcoal flex items-center gap-2">
                <Building className="w-5 h-5 text-brand-emerald" />
                <span>Business Inquiries & Support</span>
              </h3>
              <p className="text-xs text-brand-grey leading-relaxed">
                <strong className="text-brand-charcoal">VAJRA AI</strong> is a B2B SaaS and software services platform operated under <strong className="text-brand-charcoal">VAJRA Techworks</strong> (Razorpay brand: <strong className="text-brand-charcoal">VAJRA TECH</strong>) by individual merchant <strong className="text-brand-charcoal">KACHA TUSHAR PANKAJBHAI</strong>.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3 text-xs">
                  <div className="w-8 h-8 rounded-lg bg-white border border-brand-border flex items-center justify-center shrink-0 text-brand-emerald">
                    <Building className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-brand-charcoal block">Legal Merchant &amp; Brand Identity</span>
                    <span className="text-brand-grey block">Legal Merchant: KACHA TUSHAR PANKAJBHAI (Individual)</span>
                    <span className="text-brand-grey block">Brand: VAJRA Techworks (VAJRA TECH) &middot; Product: VAJRA AI</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs">
                  <div className="w-8 h-8 rounded-lg bg-white border border-brand-border flex items-center justify-center shrink-0 text-brand-emerald">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-brand-charcoal block">Business Location</span>
                    <span className="text-brand-grey">Rajkot, Gujarat, India – 360002</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs">
                  <div className="w-8 h-8 rounded-lg bg-white border border-brand-border flex items-center justify-center shrink-0 text-brand-emerald">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-brand-charcoal block">Customer Support Channels</span>
                    <span className="text-brand-grey block">Email &amp; Website Contact Form</span>
                    <a href="mailto:vajra.techworks@gmail.com" className="text-brand-emerald hover:underline font-medium">
                      vajra.techworks@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs">
                  <div className="w-8 h-8 rounded-lg bg-white border border-brand-border flex items-center justify-center shrink-0 text-brand-emerald">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-brand-charcoal block">Support Operating Hours</span>
                    <span className="text-brand-grey">Monday–Saturday, 9 AM–6 PM IST</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs">
                  <div className="w-8 h-8 rounded-lg bg-white border border-brand-border flex items-center justify-center shrink-0 text-brand-emerald">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-brand-charcoal block">Grievance Contact</span>
                    <span className="text-brand-grey block">KACHA TUSHAR PANKAJBHAI</span>
                    <span className="text-brand-grey block">
                      Email:{' '}
                      <a href="mailto:vajra.techworks@gmail.com" className="text-brand-emerald hover:underline font-medium">
                        vajra.techworks@gmail.com
                      </a>{' '}
                      or via the website contact form.
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-brand-border/80 text-xs space-y-1.5">
                <span className="font-bold text-brand-charcoal block">Support Categories</span>
                <p className="text-brand-grey leading-relaxed">
                  Technical assistance, billing &amp; invoicing, annual subscriptions, cancellations, and refund requests.
                </p>
                <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1">
                  <a href="/privacy-policy" className="text-brand-emerald hover:underline font-medium">Privacy Policy</a>
                  <a href="/terms-and-conditions" className="text-brand-emerald hover:underline font-medium">Terms &amp; Conditions</a>
                  <a href="/refund-policy" className="text-brand-emerald hover:underline font-medium">Refund Policy</a>
                </div>
              </div>
            </div>

            {/* Quick Link Card */}
            <div className="rounded-2xl border border-brand-border p-5 bg-brand-emerald-light/30 text-xs text-brand-grey flex items-start gap-3">
              <HelpCircle className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-brand-charcoal block">Looking for immediate answers?</span>
                Check our extensive <a href="/faq" className="text-brand-emerald underline font-medium">Frequently Asked Questions</a> page covering QR materials, Google policies, and pricing.
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-brand-border bg-white p-6 sm:p-8 shadow-subtle">
              {/* STATE 1: Confirmed Successful Email Delivery */}
              {submitStatus === 'success' && (
                <div className="py-10 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-brand-emerald-light text-brand-emerald flex items-center justify-center mx-auto shadow-xs">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-brand-charcoal max-w-lg mx-auto">
                    Thank you! Your message has been sent successfully. Our team will get back to you soon.
                  </h3>
                  <p className="text-sm text-brand-grey max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-brand-charcoal">{formData.fullName}</strong>. Your message regarding &ldquo;{formData.subject}&rdquo; has been sent to <strong className="text-brand-charcoal">vajra.techworks@gmail.com</strong>. We will respond to <strong className="text-brand-charcoal">{formData.email}</strong> shortly.
                  </p>
                  <div className="pt-4">
                    <Button variant="secondary" size="md" onClick={handleReset}>
                      Submit Another Inquiry
                    </Button>
                  </div>
                </div>
              )}

              {/* STATE 2: Failure State */}
              {submitStatus === 'failure' && (
                <div className="space-y-4 text-left py-2">
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <div className="text-xs space-y-1">
                      <p className="font-bold text-red-950">Submission Encountered an Error</p>
                      <p className="text-red-800 leading-relaxed">
                        {errorMessage || "We couldn't connect to our server. Please check your internet connection and try again."}
                      </p>
                    </div>
                  </div>

                  {/* Summary of entered data so the customer knows it is preserved */}
                  <div className="p-4 rounded-xl bg-brand-offwhite border border-brand-border text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-brand-charcoal">Your Entered Information (Preserved):</span>
                      <button
                        type="button"
                        onClick={handleCopyInquiry}
                        className="inline-flex items-center gap-1 text-[11px] text-brand-emerald hover:underline font-medium"
                      >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copied ? 'Copied to Clipboard!' : 'Copy Inquiry Text'}
                      </button>
                    </div>
                    <div className="text-brand-grey space-y-1 text-xs">
                      <div><span className="font-medium text-brand-grey">Name:</span> <strong className="text-brand-charcoal">{formData.fullName}</strong></div>
                      <div><span className="font-medium text-brand-grey">Email:</span> <strong className="text-brand-charcoal">{formData.email}</strong></div>
                      <div><span className="font-medium text-brand-grey">Phone:</span> <strong className="text-brand-charcoal">{formData.phone}</strong></div>
                      <div><span className="font-medium text-brand-grey">Subject:</span> <strong className="text-brand-charcoal">{formData.subject}</strong></div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Button variant="primary" size="md" onClick={() => setSubmitStatus('idle')}>
                      Return &amp; Try Again
                    </Button>
                    <a
                      href={mailtoLink}
                      className="inline-flex items-center gap-1.5 text-xs text-brand-emerald font-semibold hover:underline"
                    >
                      <Mail className="w-4 h-4" /> Direct Email to vajra.techworks@gmail.com
                    </a>
                  </div>
                </div>
              )}

              {/* STATE 4: Active Form Input */}
              {submitStatus === 'idle' && (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-brand-charcoal">Send Us a Direct Message</h3>
                    <p className="text-xs text-brand-grey mt-0.5">
                      Fill out the form below. Messages are routed directly to <strong className="text-brand-charcoal">vajra.techworks@gmail.com</strong>.
                    </p>
                  </div>

                  {/* Honeypot field for bot spam trap */}
                  <div style={{ display: 'none' }} aria-hidden="true">
                    <label htmlFor="website_trap">Leave this blank</label>
                    <input
                      id="website_trap"
                      type="text"
                      name="website_trap"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-semibold text-brand-charcoal mb-1" htmlFor="fullName">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Jordan Vance"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-brand-charcoal outline-none transition-colors ${
                        errors.fullName ? 'border-red-500 bg-red-50/20' : 'border-brand-border focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email and Phone Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-brand-charcoal mb-1" htmlFor="email">
                        Work Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="jordan@business.com"
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-brand-charcoal outline-none transition-colors ${
                          errors.email ? 'border-red-500 bg-red-50/20' : 'border-brand-border focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-brand-charcoal mb-1" htmlFor="phone">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 234-5678"
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-brand-charcoal outline-none transition-colors ${
                          errors.phone ? 'border-red-500 bg-red-50/20' : 'border-brand-border focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald'
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject Dropdown */}
                  <div>
                    <label className="block text-xs font-semibold text-brand-charcoal mb-1" htmlFor="subject">
                      Inquiry Subject *
                    </label>
                    <select
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-white text-sm text-brand-charcoal focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald outline-none"
                    >
                      <option>General Business Inquiry</option>
                      <option>Technical Assistance &amp; Onboarding</option>
                      <option>Billing &amp; Subscription Assistance</option>
                      <option>Cancellation &amp; Refund Request</option>
                      <option>Request Custom QR Standee Samples</option>
                      <option>Enterprise Multi-Location Pilot</option>
                      <option>Google API & Integration Technical Question</option>
                      <option>Grievance Redressal</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-brand-charcoal mb-1" htmlFor="message">
                      Message / Workflow Details *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your business locations, current review process, or specific hardware requirements..."
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-brand-charcoal outline-none transition-colors ${
                        errors.message ? 'border-red-500 bg-red-50/20' : 'border-brand-border focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto"
                      iconRight={<Send className="w-4 h-4" />}
                    >
                      {isSubmitting ? 'Transmitting Request...' : 'Submit Inquiry'}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </PageContainer>
    </div>
  );
};
