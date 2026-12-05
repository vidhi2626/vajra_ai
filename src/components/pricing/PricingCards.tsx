import React from 'react';
import { Check, ArrowRight, QrCode } from 'lucide-react';
import { Button } from '../common/Button';
import { PRICING_PLANS, type PricingPlan } from '../../data/pricingData';

interface PricingCardsProps {
  plans?: PricingPlan[];
}

export const PricingCards: React.FC<PricingCardsProps> = ({ plans = PRICING_PLANS }) => {
  return (
    <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
      {plans.map((plan) => (
        <div
          key={plan.id}
          className={`pricing-card-interactive rounded-3xl p-6 sm:p-8 flex flex-col relative ${
            plan.recommended
              ? 'bg-white border-2 border-brand-emerald shadow-popular-base ring-1 ring-brand-emerald/20 hover:shadow-card-emboss-popular hover:border-brand-emerald hover:ring-2 hover:ring-brand-emerald/30 z-10'
              : 'bg-white border border-brand-border shadow-subtle hover:border-brand-emerald/40 hover:shadow-card-emboss z-0'
          }`}
        >
          {plan.recommended && (
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 bg-brand-emerald text-white text-[11px] font-bold rounded-full uppercase tracking-wider shadow-sm whitespace-nowrap">
              {plan.badge}
            </div>
          )}

          {/* Header & Annual Price */}
          <div className="pb-6 border-b border-brand-border">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="text-xl font-bold text-brand-charcoal">{plan.name}</h3>
              {!plan.recommended && (
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-brand-offwhite text-brand-grey border border-brand-border shrink-0">
                  {plan.badge}
                </span>
              )}
            </div>
            <p className="text-xs text-brand-grey min-h-[36px] leading-relaxed">{plan.description}</p>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-3xl sm:text-4xl font-extrabold text-brand-charcoal">
                {plan.price}
              </span>
              <span className="text-sm text-brand-grey font-semibold">{plan.period}</span>
            </div>
          </div>

          {/* Standee Options Box (Prominent OR separation) */}
          <div className="pt-5">
            <div className="rounded-2xl bg-brand-emerald-soft/75 border border-brand-emerald/25 p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-emerald mb-2.5">
                <QrCode className="w-3.5 h-3.5 shrink-0" />
                <span>Standee Package (Choose Any 1)</span>
              </div>
              <div className="space-y-1.5">
                {plan.standeeOptions.map((option, oIdx) => (
                  <React.Fragment key={option}>
                    <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 border border-brand-emerald/20 text-xs font-semibold text-brand-charcoal shadow-2xs">
                      <Check className="w-3.5 h-3.5 text-brand-emerald shrink-0" />
                      <span>{option}</span>
                    </div>
                    {oIdx < plan.standeeOptions.length - 1 && (
                      <div className="flex items-center gap-2 py-0.5">
                        <span className="h-px flex-1 bg-brand-emerald/20" />
                        <span className="px-2 py-0.5 rounded-full bg-brand-emerald text-white text-[10px] font-extrabold tracking-wider uppercase">
                          OR
                        </span>
                        <span className="h-px flex-1 bg-brand-emerald/20" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Included Features Checklist */}
          <div className="py-5 space-y-3 flex-1">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-charcoal block">
              Included Features:
            </span>
            <ul className="space-y-2.5">
              {plan.features.map((feat) => {
                const isTableStandee = feat.toLowerCase().includes('table acrylic');
                return (
                  <li
                    key={feat}
                    className={`flex items-start gap-2.5 text-xs ${
                      isTableStandee
                        ? 'text-brand-charcoal font-semibold bg-brand-offwhite rounded-lg px-2.5 py-1.5 border border-brand-border/80'
                        : 'text-brand-charcoal'
                    }`}
                  >
                    <Check className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Action CTA */}
          <div className="pt-4 mt-auto">
            <Button
              to="/contact-us"
              variant={plan.buttonVariant}
              size="md"
              fullWidth
              iconRight={<ArrowRight className="w-4 h-4" />}
            >
              {plan.buttonText}
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};
