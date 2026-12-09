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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 pb-8 sm:pb-12 border-b border-brand-border">
          {/* Brand & Contact Card */}
          <div className="lg:col-span-5 flex flex-col md:flex-row md:items-center md:justify-between lg:flex-col lg:items-start lg:justify-start gap-5 md:gap-8 lg:gap-5">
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
                Empowering businesses with AI-powered review collection, smart QR technology, automated Google review acceleration, and reputation intelligence.
              </p>
            </div>

            <div className="w-full sm:w-auto shrink-0">
              <a
                href="mailto:vajra.techworks@gmail.com"
                className="w-full sm:w-auto inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white border border-brand-border shadow-subtle hover:border-brand-emerald/40 hover:shadow-card transition-all duration-200 group"
              >
                <span className="w-8 h-8 rounded-xl bg-brand-emerald-light text-brand-emerald flex items-center justify-center shrink-0 group-hover:bg-brand-emerald group-hover:text-white transition-colors">
                  <Mail className="w-4 h-4" />
                </span>
                <span className="flex flex-col text-left min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-grey">
                    Business & Support Email
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-brand-charcoal group-hover:text-brand-emerald transition-colors truncate">
                    vajra.techworks@gmail.com
                  </span>
                </span>
              </a>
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

        {/* Bottom Bar: Copyright & Status */}
        <div className="pt-6 sm:pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-brand-grey text-center sm:text-left">
          <p className="font-medium text-brand-charcoal/80">
            © {CURRENT_YEAR} VAJRA AI, Inc. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-brand-border shadow-2xs text-xs font-medium text-brand-charcoal">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              All Systems Operational
            </span>
            <span className="text-brand-grey/90 font-medium hidden sm:inline">
              Enterprise SaaS Platform
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
