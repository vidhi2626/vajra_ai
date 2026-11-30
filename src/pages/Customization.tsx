import React, { useState } from 'react';
import { SEO } from '../components/common/SEO';
import { PageContainer } from '../components/common/PageContainer';
import { SectionHeading } from '../components/common/SectionHeading';
import { Button } from '../components/common/Button';
import {
  QrCode,
  Layers,
  ArrowRight,
  Eye,
} from 'lucide-react';

export const Customization: React.FC = () => {
  // Interactive Studio Preview State
  const [activeMaterial, setActiveMaterial] = useState<'acrylic' | 'pvc' | 'cardboard'>('acrylic');
  const [activeTheme, setActiveTheme] = useState<'emerald' | 'charcoal' | 'gold'>('emerald');
  const [previewName, setPreviewName] = useState('Bespoke Bistro & Café');
  const [previewTagline, setPreviewTagline] = useState('Table #05 • Dining Room');
  const [viewMode, setViewMode] = useState<'standee' | 'sticker' | 'mobile'>('standee');

  const standeeMaterials = [
    {
      type: 'acrylic',
      name: 'Premium Clear Acrylic Standee',
      thickness: '3mm Cast Clear Acrylic',
      finish: 'High-gloss crystal polished edge',
      durability: 'Waterproof, scratch-resistant, heavy weighted base',
      bestFor: 'Fine dining, upscale lounges, boutique hotels, modern dental clinics',
      specs: 'Standard 4" x 6" or 5" x 7" vertical L-stand with embedded NFC base option',
    },
    {
      type: 'pvc',
      name: 'Heavy-Duty Rigid PVC Standee',
      thickness: '2mm Industrial Foam PVC',
      finish: 'Matte glare-free lamination',
      durability: 'Impact-proof, easy to sanitize with alcohol wipes, ultra-lightweight',
      bestFor: 'Fast casual restaurants, outdoor patios, sports bars, retail checkout lanes',
      specs: 'A-frame tent or upright T-stand with UV-cured fade-resistant inks',
    },
    {
      type: 'cardboard',
      name: 'Eco Kraft / Rigid Cardboard Standee',
      thickness: '350gsm 100% Recycled Kraft Board',
      finish: 'Natural matte organic texture',
      durability: 'Biodegradable, recyclable, cost-effective for large events or seasonal menus',
      bestFor: 'Eco-conscious cafes, pop-up events, food trucks, farmers markets',
      specs: 'Foldable flat-pack design with self-standing easel back',
    },
  ];

  const stickerTypes = [
    {
      title: 'Counter & Register Vinyl Decals',
      description: 'Laminated vinyl stickers designed for high-traffic POS checkout areas.',
      icon: <Layers className="w-5 h-5 text-brand-emerald" />,
    },
    {
      title: 'Window & Glass Door Clings',
      description: 'Static cling, non-adhesive decals for store entrances and street-facing glass.',
      icon: <Eye className="w-5 h-5 text-brand-emerald" />,
    },
    {
      title: 'Receipt & Packaging Mini-Labels',
      description: 'Roll stickers ready to apply directly on paper carry-out bags and bill folders.',
      icon: <QrCode className="w-5 h-5 text-brand-emerald" />,
    },
  ];

  return (
    <div className="bg-white">
      <SEO
        title="Custom QR Standees, Stickers & Branding - VAJRA AI"
        description="Design bespoke tabletop QR standees, waterproof vinyl window stickers, and branded digital mobile review pages tailored to your enterprise identity."
        canonicalPath="/customization"
      />
      <PageContainer
        paddingY="md"
        breadcrumbs={[{ label: 'Customization' }]}
      >
        <SectionHeading
          badge="BRAND IDENTITY & HARDWARE"
          title="Make VRAJA AI Your Own with Custom Branding"
          subtitle="Customize your QR stands and digital review pages with your brand's logo, colours and style. Create a consistent brand experience across every customer touchpoint."
          align="center"
          size="md"
        />

        {/* Interactive Customization Studio Section */}
        <div className="mt-14 rounded-3xl border border-brand-border bg-brand-offwhite p-6 sm:p-10 shadow-elevated">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-brand-emerald uppercase tracking-wider bg-brand-emerald-light px-3 py-1 rounded-full border border-brand-emerald/20">
              LIVE IDENTITY SIMULATOR
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-brand-charcoal mt-2.5">
              Interactive Customization Studio
            </h3>
            <p className="text-sm text-brand-grey mt-1">
              Test how your business name, color scheme, and physical format look in real time.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Controls */}
            <div className="lg:col-span-6 space-y-5 bg-white p-6 rounded-2xl border border-brand-border shadow-subtle">
              <div className="flex items-center justify-between border-b border-brand-border pb-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-charcoal">
                  Visual Controls
                </h4>
                {/* View Mode Toggle */}
                <div className="flex gap-1 bg-brand-offwhite p-1 rounded-lg text-xs">
                  <button
                    type="button"
                    onClick={() => setViewMode('standee')}
                    className={`px-2.5 py-1 rounded-md font-semibold transition-all ${
                      viewMode === 'standee' ? 'bg-brand-emerald text-white' : 'text-brand-grey'
                    }`}
                  >
                    Standee
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('sticker')}
                    className={`px-2.5 py-1 rounded-md font-semibold transition-all ${
                      viewMode === 'sticker' ? 'bg-brand-emerald text-white' : 'text-brand-grey'
                    }`}
                  >
                    Sticker
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('mobile')}
                    className={`px-2.5 py-1 rounded-md font-semibold transition-all ${
                      viewMode === 'mobile' ? 'bg-brand-emerald text-white' : 'text-brand-grey'
                    }`}
                  >
                    Mobile Web
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-charcoal mb-1" htmlFor="custom-name">
                  Business / Storefront Title:
                </label>
                <input
                  id="custom-name"
                  type="text"
                  value={previewName}
                  onChange={(e) => setPreviewName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-brand-offwhite border border-brand-border text-sm text-brand-charcoal focus:border-brand-emerald outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-charcoal mb-1" htmlFor="custom-tag">
                  Placement Subtitle:
                </label>
                <input
                  id="custom-tag"
                  type="text"
                  value={previewTagline}
                  onChange={(e) => setPreviewTagline(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-brand-offwhite border border-brand-border text-sm text-brand-charcoal focus:border-brand-emerald outline-none"
                />
              </div>

              {/* Material selector */}
              <div>
                <label className="block text-xs font-semibold text-brand-charcoal mb-1.5">
                  Physical Standee Material:
                </label>
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveMaterial('acrylic')}
                    className={`py-2 px-1.5 sm:px-3 rounded-xl text-[11px] sm:text-xs font-semibold border text-center transition-all ${
                      activeMaterial === 'acrylic'
                        ? 'bg-brand-emerald text-white border-brand-emerald shadow-xs'
                        : 'bg-brand-offwhite text-brand-charcoal border-brand-border hover:bg-gray-100'
                    }`}
                  >
                    Clear Acrylic
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveMaterial('pvc')}
                    className={`py-2 px-1.5 sm:px-3 rounded-xl text-[11px] sm:text-xs font-semibold border text-center transition-all ${
                      activeMaterial === 'pvc'
                        ? 'bg-brand-emerald text-white border-brand-emerald shadow-xs'
                        : 'bg-brand-offwhite text-brand-charcoal border-brand-border hover:bg-gray-100'
                    }`}
                  >
                    Rigid PVC
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveMaterial('cardboard')}
                    className={`py-2 px-1.5 sm:px-3 rounded-xl text-[11px] sm:text-xs font-semibold border text-center transition-all ${
                      activeMaterial === 'cardboard'
                        ? 'bg-brand-emerald text-white border-brand-emerald shadow-xs'
                        : 'bg-brand-offwhite text-brand-charcoal border-brand-border hover:bg-gray-100'
                    }`}
                  >
                    Eco Cardboard
                  </button>
                </div>
              </div>

              {/* Theme selector */}
              <div>
                <label className="block text-xs font-semibold text-brand-charcoal mb-1.5">
                  Brand Color Palette:
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTheme('emerald')}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium ${
                      activeTheme === 'emerald' ? 'border-brand-emerald bg-brand-emerald-light/60' : 'border-brand-border'
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full bg-brand-emerald" />
                    <span>Emerald Green</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTheme('charcoal')}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium ${
                      activeTheme === 'charcoal' ? 'border-brand-charcoal bg-gray-100' : 'border-brand-border'
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full bg-brand-charcoal" />
                    <span>Sleek Charcoal</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTheme('gold')}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium ${
                      activeTheme === 'gold' ? 'border-amber-600 bg-amber-50' : 'border-brand-border'
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full bg-amber-500" />
                    <span>Warm Amber</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Live Visual Simulation */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center p-6 bg-white rounded-2xl border border-brand-border shadow-subtle min-h-[460px]">
              <span className="text-[11px] font-bold text-brand-grey uppercase tracking-wider mb-4">
                Live Preview: {viewMode.toUpperCase()} ({activeMaterial.toUpperCase()})
              </span>

              {viewMode === 'standee' && (
                <div
                  className={`w-64 sm:w-72 rounded-2xl p-6 text-center shadow-xl border-2 transition-all duration-300 ${
                    activeTheme === 'emerald'
                      ? 'border-brand-emerald shadow-emerald/30 bg-white'
                      : activeTheme === 'charcoal'
                      ? 'border-brand-charcoal shadow-gray-500/30 bg-white'
                      : 'border-amber-500 shadow-amber-500/30 bg-white'
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg bg-brand-charcoal text-white font-bold text-xs flex items-center justify-center mx-auto mb-2">
                    V
                  </div>
                  <h5 className="text-base font-extrabold text-brand-charcoal tracking-tight">
                    {previewName || 'Business Name'}
                  </h5>
                  <p className="text-[10px] text-brand-grey font-medium mt-0.5">
                    {previewTagline || 'Location'}
                  </p>

                  <div className="w-36 h-36 mx-auto my-4 rounded-xl border border-brand-border p-2.5 bg-white flex flex-col items-center justify-center shadow-xs">
                    <QrCode
                      className={`w-24 h-24 ${
                        activeTheme === 'emerald'
                          ? 'text-brand-emerald'
                          : activeTheme === 'charcoal'
                          ? 'text-brand-charcoal'
                          : 'text-amber-600'
                      }`}
                    />
                    <span className="text-[9px] font-bold mt-1 text-brand-charcoal uppercase tracking-wider">
                      Scan to Review
                    </span>
                  </div>

                  <div className="pt-2 border-t border-brand-border">
                    <div className="flex justify-center text-amber-400 text-xs">★★★★★</div>
                    <p className="text-[10px] text-brand-grey mt-1">1-Tap Google Review</p>
                    <span className="text-[9px] text-brand-emerald font-mono block mt-1">
                      Material: {activeMaterial === 'acrylic' ? 'Clear Acrylic (3mm)' : activeMaterial === 'pvc' ? 'Rigid PVC (2mm)' : 'Eco Kraft Card'}
                    </span>
                  </div>
                </div>
              )}

              {viewMode === 'sticker' && (
                <div
                  className={`w-60 h-60 rounded-full p-4 flex flex-col items-center justify-center text-center shadow-lg border-4 transition-all duration-300 ${
                    activeTheme === 'emerald'
                      ? 'border-brand-emerald bg-emerald-50/50'
                      : activeTheme === 'charcoal'
                      ? 'border-brand-charcoal bg-gray-50'
                      : 'border-amber-500 bg-amber-50/50'
                  }`}
                >
                  <span className="text-[10px] font-bold text-brand-charcoal uppercase tracking-wider">
                    {previewName || 'Business'}
                  </span>
                  <QrCode className="w-20 h-20 text-brand-charcoal my-1.5" />
                  <span className="text-[9px] font-bold text-brand-emerald uppercase">
                    Tap or Scan to Review
                  </span>
                  <div className="text-amber-400 text-[10px] mt-0.5">★★★★★</div>
                </div>
              )}

              {viewMode === 'mobile' && (
                <div className="w-64 rounded-3xl border-2 border-brand-border bg-brand-offwhite p-4 text-center shadow-md">
                  <div className="w-6 h-6 rounded-md bg-brand-emerald text-white text-[10px] font-bold flex items-center justify-center mx-auto mb-1.5">
                    V
                  </div>
                  <h6 className="text-xs font-bold text-brand-charcoal">{previewName}</h6>
                  <p className="text-[9px] text-brand-grey mb-2">How was your experience today?</p>
                  <div className="flex justify-center text-amber-400 text-sm mb-2">★★★★★</div>
                  <div className="p-2 rounded-lg bg-white border border-brand-border text-[10px] text-brand-grey text-left italic">
                    &ldquo;AI suggested draft tailored to your brand tone...&rdquo;
                  </div>
                  <button className="w-full mt-3 py-1.5 rounded-lg bg-brand-emerald text-white text-[10px] font-bold">
                    1-Tap Post to Google
                  </button>
                </div>
              )}

              <p className="text-[11px] text-brand-grey mt-4">
                Exportable in high-resolution vector format (SVG, PDF, CMYK ready).
              </p>
            </div>
          </div>
        </div>

        {/* Standee Material Showcase (PVC, Acrylic, Cardboard) */}
        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-brand-emerald uppercase tracking-wider bg-brand-emerald-light px-3 py-1 rounded-full border border-brand-emerald/20">
              STAND MATERIALS
            </span>
            <h3 className="text-2xl font-bold text-brand-charcoal mt-2.5">
              Standee Hardware Materials (PVC, Acrylic & Cardboard)
            </h3>
            <p className="text-sm text-brand-grey mt-1">
              Choose the exact physical material engineered for your operational environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {standeeMaterials.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-brand-border bg-white p-6 sm:p-7 shadow-subtle hover:shadow-card hover:border-brand-emerald/40 transition-all flex flex-col"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-emerald-light text-brand-emerald flex items-center justify-center mb-4">
                  <Layers className="w-5 h-5" />
                </div>
                <h4 className="text-base sm:text-lg font-bold text-brand-charcoal mb-1">
                  {item.name}
                </h4>
                <span className="text-xs font-semibold text-brand-emerald mb-3">
                  {item.thickness} • {item.finish}
                </span>
                <p className="text-xs text-brand-grey mb-4 leading-relaxed">
                  {item.durability}
                </p>

                <div className="mt-auto pt-4 border-t border-brand-border text-xs space-y-1.5">
                  <div>
                    <span className="font-semibold text-brand-charcoal">Best For: </span>
                    <span className="text-brand-grey">{item.bestFor}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-brand-charcoal">Specs: </span>
                    <span className="text-brand-grey">{item.specs}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* QR Stickers & Decals */}
        <div className="mt-20 p-8 sm:p-10 rounded-3xl bg-brand-offwhite border border-brand-border">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-brand-charcoal">
              QR Stickers & Adhesive Touchpoints
            </h3>
            <p className="text-xs sm:text-sm text-brand-grey mt-1">
              Place QR codes anywhere: checkout registers, bill folders, entrance windows, or takeaway packaging.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stickerTypes.map((st, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-white border border-brand-border shadow-xs">
                <div className="w-9 h-9 rounded-xl bg-brand-emerald-light flex items-center justify-center mb-3">
                  {st.icon}
                </div>
                <h4 className="text-sm font-bold text-brand-charcoal mb-1">{st.title}</h4>
                <p className="text-xs text-brand-grey leading-relaxed">{st.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button to="/contact-us" variant="primary" size="lg" iconRight={<ArrowRight className="w-4 h-4" />}>
              Request Free Custom Standee Samples
            </Button>
            <Button to="/how-it-works" variant="secondary" size="lg">
              View Deployment Workflow
            </Button>
          </div>
        </div>
      </PageContainer>
    </div>
  );
};
