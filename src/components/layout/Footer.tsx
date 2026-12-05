import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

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
    <footer className="w-full bg-white border-t border-brand-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-8 pb-10 sm:pb-12 border-b border-brand-border">
          {/* Brand Info Column */}
          <div className="sm:col-span-2 md:col-span-3 lg:col-span-3 space-y-4">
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

            <p className="text-xs sm:text-sm text-brand-grey max-w-sm leading-relaxed">
              Empowering businesses with AI-powered review collection, smart QR technology, automated Google review acceleration, and reputation intelligence.
            </p>

            <div className="pt-1">
              <a
                href="mailto:vajra.techworks@gmail.com"
                className="text-xs text-brand-emerald hover:underline font-medium inline-flex items-center gap-1.5"
              >
                <span>vajra.techworks@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Navigation Groups */}
          {footerGroups.map((group) => (
            <div key={group.title} className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-brand-charcoal">
                {group.title}
              </h3>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-xs sm:text-sm text-brand-grey hover:text-brand-emerald transition-colors inline-flex items-center group py-0.5"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-100 transition-all duration-150" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar: Copyright and status */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-brand-grey text-center sm:text-left">
          <p>© {CURRENT_YEAR} VAJRA AI, Inc. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:space-x-4">
            <span className="inline-flex items-center gap-1.5 text-xs text-brand-grey">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              All Systems Operational
            </span>
            <span className="text-gray-300 hidden sm:inline">•</span>
            <span>Enterprise SaaS Platform</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
