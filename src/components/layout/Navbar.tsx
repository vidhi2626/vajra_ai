import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '../common/Button';

interface NavItem {
  label: string;
  path: string;
}

const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'How It Works', path: '/how-it-works' },
  { label: 'Why Choose Us', path: '/why-choose-us' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Customization', path: '/customization' },
  { label: 'About Us', path: '/about-us' },
  { label: 'Contact Us', path: '/contact-us' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [prevPath, setPrevPath] = useState('');
  const location = useLocation();

  // Reset mobile menu if pathname changed
  if (location.pathname !== prevPath) {
    setPrevPath(location.pathname);
    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  }

  // Handle subtle shadow on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md transition-shadow duration-200 border-b border-brand-border ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 sm:gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald rounded-lg py-1 px-1 -ml-1 shrink-0"
            aria-label="VAJRA AI Homepage"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand-emerald flex items-center justify-center text-white shadow-sm transition-transform duration-200 group-hover:scale-105 shrink-0">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 sm:w-5 sm:h-5"
              >
                <path d="M6 7l6 11 6-11" />
                <path d="M12 4v4" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-extrabold tracking-tight text-brand-charcoal leading-none flex items-center gap-1.5">
                VAJRA
                <span className="text-[10px] sm:text-xs font-bold px-1.5 py-0.5 rounded bg-brand-emerald-light text-brand-emerald tracking-wide">
                  AI
                </span>
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-wider text-brand-grey font-medium uppercase mt-0.5 truncate">
                AI Review & Reputation
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1" aria-label="Main Navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `relative px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-150 ${
                    isActive
                      ? 'text-brand-emerald font-semibold bg-brand-emerald-light/60'
                      : 'text-brand-charcoal/80 hover:text-brand-emerald hover:bg-brand-offwhite'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand-emerald rounded-full" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              to="/contact-us"
              variant="primary"
              size="md"
              iconRight={<ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />}
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 sm:p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-brand-charcoal hover:bg-brand-offwhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-out / Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-brand-border bg-white animate-fadeIn">
          {/* Backdrop for click outside */}
          <div
            className="fixed inset-0 top-20 bg-black/20 backdrop-blur-xs z-40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Menu Drawer */}
          <div className="relative z-50 bg-white max-h-[calc(100vh-5rem)] overflow-y-auto px-4 pt-4 pb-8 space-y-4 shadow-xl">
            <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-brand-emerald-light text-brand-emerald font-semibold'
                        : 'text-brand-charcoal hover:bg-brand-offwhite hover:text-brand-emerald'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-brand-emerald" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Mobile Support & Policy Links */}
            <div className="pt-3 border-t border-brand-border">
              <div className="text-xs font-semibold text-brand-grey uppercase tracking-wider px-4 mb-2">
                Support & Information
              </div>
              <div className="grid grid-cols-2 gap-1">
                <Link
                  to="/faq"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 text-xs text-brand-grey hover:text-brand-emerald rounded-lg hover:bg-brand-offwhite transition-colors"
                >
                  FAQ
                </Link>
                <Link
                  to="/terms-and-conditions"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 text-xs text-brand-grey hover:text-brand-emerald rounded-lg hover:bg-brand-offwhite transition-colors"
                >
                  Terms & Conditions
                </Link>
                <Link
                  to="/privacy-policy"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 text-xs text-brand-grey hover:text-brand-emerald rounded-lg hover:bg-brand-offwhite transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  to="/refund-policy"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 text-xs text-brand-grey hover:text-brand-emerald rounded-lg hover:bg-brand-offwhite transition-colors"
                >
                  Refund Policy
                </Link>
              </div>
            </div>

            {/* Mobile CTA */}
            <div className="pt-2">
              <Button
                to="/contact-us"
                variant="primary"
                size="lg"
                fullWidth
                iconRight={<Sparkles className="w-4 h-4" />}
                onClick={() => setMobileMenuOpen(false)}
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
