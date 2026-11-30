import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '../common/Button';

export const ProductIntroSection: React.FC = () => {
  const problemSolutionPairs = [
    {
      problemTitle: 'Happy Customers Forget to Review',
      problemDesc:
        'Over 85% of delighted customers walk away without leaving feedback simply because typing a review on a mobile keyboard feels like a chore.',
      solutionTitle: 'AI-Guided 10-Second Reviews',
      solutionDesc:
        'Customers tap a few experience tags, and VAJRA AI instantly synthesizes a polished, genuine review draft they can review and submit with one tap.',
    },
    {
      problemTitle: 'Minor Issues Become Public 1-Star Attacks',
      problemDesc:
        'When an order is slightly off, frustrated patrons vent publicly on Google Maps without giving staff an opportunity to make it right.',
      solutionTitle: 'Smart Private Feedback Shield',
      solutionDesc:
        'Feedback below 4 stars is instantly routed to a private management inbox with live SMS/email alerts, enabling swift private resolution.',
    },
    {
      problemTitle: 'Managing Multiple Locations is Overwhelming',
      problemDesc:
        'Checking multiple review portals, calculating sentiment trends, and manually typing responses drains valuable management hours.',
      solutionTitle: 'Unified Console & 1-Click AI Replies',
      solutionDesc:
        'Manage all locations from a single dashboard. VAJRA AI generates brand-aligned response drafts ready for instant 1-click publishing.',
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="THE PROBLEM & THE VAJRA AI SOLUTION"
          title="Bridging the Gap Between Great Service and 5-Star Reputation"
          subtitle="Customer reviews are the single greatest driver of local foot traffic and organic search ranking. Here is how VAJRA AI turns satisfied guests into vocal brand advocates."
          align="center"
          size="md"
        />

        {/* 3 Interactive Problem vs Solution Comparison Rows */}
        <div className="mt-10 sm:mt-14 space-y-6 max-w-5xl mx-auto">
          {problemSolutionPairs.map((pair, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-brand-border bg-white p-4 sm:p-6 lg:p-8 shadow-subtle hover:shadow-card transition-all duration-200"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 items-stretch">
                {/* Traditional Problem Column */}
                <div className="rounded-xl p-4 sm:p-5 bg-red-50/50 border border-red-100 flex flex-col">
                  <div className="flex items-center gap-2 text-red-600 mb-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      The Old Struggle
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-brand-charcoal mb-2">
                    {pair.problemTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-grey leading-relaxed mt-auto">
                    {pair.problemDesc}
                  </p>
                </div>

                {/* VAJRA AI Solution Column */}
                <div className="rounded-xl p-4 sm:p-5 bg-brand-emerald-light/60 border border-brand-emerald/30 flex flex-col">
                  <div className="flex items-center gap-2 text-brand-emerald mb-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      The VAJRA AI Advantage
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-brand-charcoal mb-2">
                    {pair.solutionTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed mt-auto">
                    {pair.solutionDesc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 text-center">
          <Button
            to="/how-it-works"
            variant="outline"
            size="md"
            iconRight={<ArrowRight className="w-4 h-4" />}
          >
            See the Complete 3-Step Workflow
          </Button>
        </div>
      </div>
    </section>
  );
};
