import React, { useState } from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import {
  Play,
  QrCode,
  Sparkles,
  MapPin,
  Star,
  CheckCircle2,
  ExternalLink,
  Wifi,
  Battery,
} from 'lucide-react';

interface MobileDemoSectionProps {
  onWatchDemo: () => void;
}

export const MobileDemoSection: React.FC<MobileDemoSectionProps> = ({ onWatchDemo }) => {
  const [activeScreen, setActiveScreen] = useState<'scan' | 'generate' | 'publish'>('generate');

  return (
    <section className="py-20 sm:py-28 bg-brand-offwhite border-y border-brand-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="MOBILE DEMO EXPERIENCE"
          title="See How Frictionless Reviewing Feels on Any Smartphone"
          subtitle="Test the exact mobile journey your customers experience after scanning your QR code. Zero typing fatigue, zero app downloads."
          align="center"
          size="md"
        />

        {/* Stage Selector Controls */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => setActiveScreen('scan')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeScreen === 'scan'
                ? 'bg-brand-emerald text-white shadow-sm'
                : 'bg-white text-brand-charcoal border border-brand-border hover:bg-gray-100'
            }`}
          >
            <QrCode className="w-4 h-4" />
            <span>Step 1: Point & Scan</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveScreen('generate')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeScreen === 'generate'
                ? 'bg-brand-emerald text-white shadow-sm'
                : 'bg-white text-brand-charcoal border border-brand-border hover:bg-gray-100'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Step 2: AI Review Draft</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveScreen('publish')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeScreen === 'publish'
                ? 'bg-brand-emerald text-white shadow-sm'
                : 'bg-white text-brand-charcoal border border-brand-border hover:bg-gray-100'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Step 3: 1-Tap Google Post</span>
          </button>
        </div>

        {/* Central Mockup & Interactive Video Area */}
        <div className="mt-12 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16">
          {/* Smartphone Hardware Frame Mockup */}
          <div className="relative w-full max-w-[290px] sm:max-w-[340px] aspect-[9/18.5] bg-brand-charcoal rounded-[44px] sm:rounded-[48px] p-2.5 sm:p-3 shadow-2xl border-4 border-gray-800 ring-1 ring-black/10 shrink-0">
            {/* Dynamic Island / Speaker Notch */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-30 flex items-center justify-end px-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>

            {/* Smartphone Inner Screen Canvas */}
            <div className="relative w-full h-full bg-white rounded-[40px] overflow-hidden flex flex-col pt-8 pb-4 px-4 text-brand-charcoal">
              {/* Screen Status Bar */}
              <div className="flex items-center justify-between text-[11px] font-medium text-brand-grey mb-3 px-2">
                <span>9:41</span>
                <div className="flex items-center gap-1.5">
                  <Wifi className="w-3 h-3 text-brand-grey" />
                  <Battery className="w-3.5 h-3.5 text-brand-grey" />
                </div>
              </div>

              {/* Dynamic Screen Content based on activeScreen */}
              {activeScreen === 'scan' && (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-2 space-y-4 animate-fade-in">
                  <div className="w-36 h-36 rounded-2xl border-2 border-dashed border-brand-emerald p-2 flex items-center justify-center relative bg-brand-emerald-light/30">
                    <QrCode className="w-24 h-24 text-brand-charcoal" />
                    <span className="absolute -top-3 px-2 py-0.5 rounded-full bg-brand-emerald text-[9px] font-bold text-white uppercase tracking-wider">
                      Scan to Review
                    </span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-charcoal">Downtown Bistro & Lounge</h4>
                    <p className="text-[11px] text-brand-grey mt-1">
                      Camera focused: Opening VAJRA Review Assistant...
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveScreen('generate')}
                    className="w-full py-2.5 rounded-xl bg-brand-emerald text-white text-xs font-semibold shadow-xs flex items-center justify-center gap-1.5"
                  >
                    <span>Simulate Scan Tap</span>
                  </button>
                </div>
              )}

              {activeScreen === 'generate' && (
                <div className="flex-1 flex flex-col justify-between py-1 text-left animate-fade-in">
                  <div>
                    <div className="text-center pb-2 border-b border-brand-border">
                      <p className="text-[10px] text-brand-grey uppercase font-bold tracking-wider">
                        How was your visit?
                      </p>
                      <div className="flex justify-center text-amber-400 text-lg mt-0.5 gap-1">
                        <Star className="w-5 h-5 fill-amber-400" />
                        <Star className="w-5 h-5 fill-amber-400" />
                        <Star className="w-5 h-5 fill-amber-400" />
                        <Star className="w-5 h-5 fill-amber-400" />
                        <Star className="w-5 h-5 fill-amber-400" />
                      </div>
                    </div>

                    {/* Selected Experience Tags */}
                    <div className="mt-3">
                      <span className="text-[10px] font-bold text-brand-grey uppercase">Quick Highlights:</span>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        <span className="px-2 py-0.5 rounded-md bg-brand-emerald-light text-brand-emerald text-[10px] font-semibold">
                          ✓ Delicious Food
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-brand-emerald-light text-brand-emerald text-[10px] font-semibold">
                          ✓ Great Ambiance
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-brand-emerald-light text-brand-emerald text-[10px] font-semibold">
                          ✓ Attentive Staff
                        </span>
                      </div>
                    </div>

                    {/* AI Draft Review Card */}
                    <div className="mt-3 p-3 rounded-xl bg-brand-offwhite border border-brand-border">
                      <div className="flex items-center justify-between text-[10px] font-bold text-brand-emerald mb-1">
                        <span className="flex items-center gap-1">
                          <Sparkles className="w-3 h-3" /> AI Draft Ready
                        </span>
                        <span className="text-brand-grey font-normal">Tap to edit</span>
                      </div>
                      <p className="text-[11px] text-brand-charcoal leading-relaxed">
                        &ldquo;Had an incredible dinner! The ambiance was vibrant, our server was attentive, and every dish was exceptional. Highly recommend!&rdquo;
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-2">
                    <button
                      onClick={() => setActiveScreen('publish')}
                      className="w-full py-2.5 rounded-xl bg-brand-emerald hover:bg-brand-emerald-hover text-white text-xs font-semibold shadow-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>1-Tap Post to Google</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                    <p className="text-[9px] text-center text-brand-grey">
                      Pre-fills directly into your Google Maps profile
                    </p>
                  </div>
                </div>
              )}

              {activeScreen === 'publish' && (
                <div className="flex-1 flex flex-col justify-between py-1 animate-fade-in">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 pb-2 border-b border-brand-border">
                      <div className="w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center text-[10px] font-bold">
                        G
                      </div>
                      <div>
                        <p className="text-xs font-bold text-brand-charcoal">Google Maps Review</p>
                        <p className="text-[9px] text-brand-grey">Posting publicly as Alex</p>
                      </div>
                    </div>

                    <div className="flex text-amber-400 text-base">★★★★★</div>

                    <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-200 text-[11px] text-brand-charcoal leading-relaxed">
                      &ldquo;Had an incredible dinner! The ambiance was vibrant, our server was attentive, and every dish was exceptional. Highly recommend!&rdquo;
                    </div>

                    <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-emerald-800 text-[10px]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Review published to Google Business Profile!</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveScreen('scan')}
                    className="w-full py-2 rounded-xl bg-brand-offwhite border border-brand-border text-brand-charcoal text-xs font-medium hover:bg-gray-100 transition-colors"
                  >
                    Reset Demo Walkthrough
                  </button>
                </div>
              )}

              {/* Home Indicator Bar */}
              <div className="w-24 h-1 bg-gray-300 rounded-full mx-auto mt-2" />
            </div>
          </div>

          {/* Right Description & Demo Video Feature Card */}
          <div className="max-w-md space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald bg-brand-emerald-light px-3 py-1 rounded-full border border-brand-emerald/20">
                REPLACEABLE DEMO VIDEO AREA
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-brand-charcoal">
                Interactive Video Walkthrough
              </h3>
              <p className="text-sm text-brand-grey leading-relaxed">
                Watch how seamlessly customers transition from scanning a tabletop QR stand to posting a verified Google review in under 30 seconds.
              </p>
            </div>

            {/* Feature Highlights */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-brand-charcoal">Instant Camera Recognition</h4>
                  <p className="text-xs text-brand-grey">Works with native iOS Safari and Android Chrome lenses.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-brand-charcoal">Smart Prompt Suggestion</h4>
                  <p className="text-xs text-brand-grey">AI captures details like dishes, staff names, or service speed.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-brand-charcoal">Private Manager Escalation</h4>
                  <p className="text-xs text-brand-grey">Sub-4 star reviews give management a direct private resolution line.</p>
                </div>
              </div>
            </div>

            {/* Video Watch Trigger CTA */}
            <div className="pt-2">
              <Button
                variant="primary"
                size="lg"
                onClick={onWatchDemo}
                iconLeft={<Play className="w-4 h-4 fill-white text-white" />}
              >
                Launch Full Video Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
