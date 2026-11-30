import React from 'react';
import { ShieldCheck, Smartphone, CheckCheck, Lock, Building2 } from 'lucide-react';

export const TrustSection: React.FC = () => {
  const trustPoints = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-brand-emerald" />,
      title: 'Google Policy Compliant',
      description: 'Zero review-gating penalties. Directly aligns with Google Business Profile guidelines to protect your domain standing.',
    },
    {
      icon: <Smartphone className="w-5 h-5 text-brand-emerald" />,
      title: 'Zero App Download',
      description: 'Customers scan directly with default smartphone cameras. No apps to install, no passwords to create, no delays.',
    },
    {
      icon: <CheckCheck className="w-5 h-5 text-brand-emerald" />,
      title: 'Private Resolution Loop',
      description: 'Negative experiences route to internal management alerts instantly, giving you the opportunity to resolve disputes privately.',
    },
    {
      icon: <Lock className="w-5 h-5 text-brand-emerald" />,
      title: '256-Bit Encrypted Data',
      description: 'Enterprise data security with isolated multi-tenant architecture and zero data selling or third-party sharing.',
    },
    {
      icon: <Building2 className="w-5 h-5 text-brand-emerald" />,
      title: 'Multi-Location Ready',
      description: 'Unified management for single storefronts or multi-regional franchise operations with staff and table attribution.',
    },
  ];

  return (
    <section className="py-14 sm:py-18 bg-brand-offwhite border-y border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Purpose Intro */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald bg-brand-emerald-light px-3 py-1 rounded-full border border-brand-emerald/20">
            ENTERPRISE TRUST & COMPLIANCE FOUNDATION
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-brand-charcoal">
            Built for Transparent Reputation Growth
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-brand-grey leading-relaxed">
            VAJRA AI bridges the gap between customer experiences and online public credibility with transparent, compliant, and secure review orchestration.
          </p>
        </div>

        {/* 5 Trust Architecture Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {trustPoints.map((point, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-5 border border-brand-border shadow-subtle hover:border-brand-emerald/40 hover:shadow-card transition-all duration-200 flex flex-col"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-emerald-light flex items-center justify-center mb-3.5">
                {point.icon}
              </div>
              <h3 className="text-sm font-bold text-brand-charcoal mb-1.5">
                {point.title}
              </h3>
              <p className="text-xs text-brand-grey leading-relaxed mt-auto">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
