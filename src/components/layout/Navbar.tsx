import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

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
      className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md transition-all duration-200 border-b border-brand-border ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="max-w-7xl lg:max-w-none mx-auto px-4 sm:px-6 lg:px-6 xl:px-8">
        <div className="flex items-center justify-between min-[1366px]:grid min-[1366px]:grid-cols-[1.2fr_auto_0.8fr] min-[1366px]:items-center h-20 sm:h-24 lg:h-[104px] gap-4 lg:gap-8">
          {/* Left: Logo (Left Corner on Desktop) */}
          <Link
            to="/"
            className="flex items-center min-[1366px]:justify-self-start group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald rounded-lg py-1.5 px-1 -ml-1 lg:ml-0 lg:pl-0 shrink-0"
            aria-label="VAJRA AI Homepage"
          >
            <img
              src="/assets/images/vajra-logo.png"
              alt="VAJRA AI Logo"
              className="h-14 sm:h-16 lg:h-[68px] xl:h-[76px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Center: Desktop Navigation Bar (Exact Center) */}
          <nav
            className="hidden lg:flex min-[1366px]:justify-self-center items-center gap-1 p-1.5 rounded-2xl bg-brand-offwhite/90 border border-brand-border/80 shadow-subtle"
            aria-label="Main Navigation"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `relative whitespace-nowrap px-3 xl:px-3.5 py-1.5 text-[13px] xl:text-sm font-medium rounded-xl transition-all duration-150 ${
                    isActive
                      ? 'bg-white text-brand-emerald font-semibold shadow-xs border border-brand-emerald/20'
                      : 'text-brand-charcoal/80 hover:text-brand-emerald hover:bg-white/70 border border-transparent'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Balancing Spacer on Desktop + Mobile Hamburger Toggle */}
          <div className="flex items-center justify-end lg:hidden xl:flex xl:w-12 min-[1366px]:w-auto min-[1366px]:justify-self-end">
            <div className="hidden xl:block" aria-hidden="true" />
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
      </div>

      {/* Mobile / Tablet Slide-out Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-brand-border bg-white animate-fadeIn">
          {/* Backdrop for click outside */}
          <div
            className="fixed inset-0 top-20 sm:top-24 bg-black/20 backdrop-blur-xs z-40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Menu Drawer */}
          <div className="relative z-50 bg-white max-h-[calc(100vh-5rem)] sm:max-h-[calc(100vh-6rem)] overflow-y-auto px-4 sm:px-6 pt-4 pb-8 space-y-4 shadow-xl">
            <nav className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-2" aria-label="Mobile Navigation">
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
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 sm:gap-2">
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
          </div>
        </div>
      )}
    </header>
  );
};
