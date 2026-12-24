import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  const footerGroups = [
    {
      title: 'Company',
      links: [
        { label: 'About Us', path: '/about-us' },
        { label: 'Contact Us', path: '/contact-us' },
      ],
    },
    {
      title: 'Product',
      links: [
        { label: 'How It Works', path: '/how-it-works' },
        { label: 'Why Choose Us', path: '/why-choose-us' },
        { label: 'Pricing', path: '/pricing' },
        { label: 'Customization', path: '/customization' },
      ],
    },
    {
      title: 'Support & Legal',
      links: [
        { label: 'FAQ', path: '/faq' },
        { label: 'Terms & Conditions', path: '/terms-and-conditions' },
        { label: 'Privacy Policy', path: '/privacy-policy' },
        { label: 'Refund Policy', path: '/refund-policy' },
      ],
    },
  ];

  return (
    <footer className="w-full bg-gradient-to-b from-brand-offwhite to-white border-t border-brand-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 pb-8 sm:pb-12">
          {/* Brand Info */}
          <div className="lg:col-span-5 flex flex-col items-start gap-4">
            <div className="space-y-4 max-w-md">
              <Link
                to="/"
                className="inline-flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald rounded-lg"
                aria-label="VAJRA AI Homepage"
              >
                <img
                  src="/assets/images/vajra-logo.png"
                  alt="VAJRA AI Logo"
                  className="h-9 sm:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                />
              </Link>

              <p className="text-xs sm:text-sm text-brand-grey leading-relaxed">
                Empowering businesses with AI-powered review collection, smart QR technology, automated Google review acceleration, and reputation intelligence. Operated by <strong className="text-brand-charcoal font-semibold">KACHA TUSHAR PANKAJBHAI</strong> (Individual) under <strong className="text-brand-charcoal font-semibold">VAJRA Techworks</strong> (<strong className="text-brand-charcoal font-semibold">VAJRA TECH</strong>), Rajkot, Gujarat, India – 360002.
              </p>

              <div className="flex items-center gap-4 pt-1">
                <a
                  href="mailto:vajra.techworks@gmail.com"
                  aria-label="Email VAJRA AI"
                  title="vajra.techworks@gmail.com"
                  className="inline-flex items-center justify-center text-brand-charcoal hover:text-brand-emerald transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald rounded-md p-0.5"
                >
                  <Mail className="w-5 h-5" strokeWidth={1.9} aria-hidden="true" />
                </a>
                <a
                  href="https://www.instagram.com/Vajra.Techworks/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit VAJRA AI on Instagram (@Vajra.Techworks)"
                  title="@Vajra.Techworks"
                  className="inline-flex items-center justify-center text-brand-charcoal hover:text-brand-emerald transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald rounded-md p-0.5"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Groups Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 lg:pl-6">
            {footerGroups.map((group, idx) => (
              <div
                key={group.title}
                className={`space-y-3 sm:space-y-4 ${
                  idx > 0 ? 'pt-5 border-t border-brand-border/70 sm:pt-0 sm:border-t-0' : ''
                }`}
              >
                <h3 className="text-xs font-bold uppercase tracking-wider text-brand-charcoal flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald shrink-0" />
                  <span>{group.title}</span>
                </h3>
                <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-2 sm:gap-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="text-xs sm:text-sm text-brand-grey hover:text-brand-emerald transition-colors inline-flex items-center group py-0.5 leading-snug"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="w-3 h-3 ml-1 shrink-0 opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-100 transition-all duration-150" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Full-Width Horizontal Divider */}
        <div className="w-full border-t border-brand-border" />

        {/* Bottom Bar: Copyright & Brand Disclosure */}
        <div className="pt-6 sm:pt-7 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-brand-grey">
          <p className="font-medium text-brand-charcoal/80 text-center sm:text-left">
            © {CURRENT_YEAR} VAJRA Techworks. All rights reserved. Legal Merchant: KACHA TUSHAR PANKAJBHAI (Individual).
          </p>
          <p className="text-brand-grey text-center sm:text-right">
            Rajkot, Gujarat, India – 360002 •{' '}
            <a href="mailto:vajra.techworks@gmail.com" className="text-brand-emerald hover:underline font-medium">
              vajra.techworks@gmail.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
