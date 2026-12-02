import React, { useState } from 'react';
import { AMENITIES } from '../data/mandaliData';
import { Crown, Volume2, Sparkles, Flame, Check, ShieldCheck } from 'lucide-react';

export const AmenitiesSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(AMENITIES[0].id);

  const getAmenityIcon = (iconName: string) => {
    switch (iconName) {
      case 'Crown':
        return <Crown className="w-6 h-6 text-amber-400" />;
      case 'Volume2':
        return <Volume2 className="w-6 h-6 text-amber-400" />;
      case 'Drama':
        return <Sparkles className="w-6 h-6 text-amber-400" />;
      default:
        return <Flame className="w-6 h-6 text-amber-400" />;
    }
  };

  const selectedAmenity = AMENITIES.find((a) => a.id === activeTab) || AMENITIES[0];

  return (
    <section id="amenities" className="py-24 relative overflow-hidden border-y border-amber-950/60">
      {/* Concert Line-Array Sound & Lighting Stage Background with Dual Overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/src/assets/images/bg_stage_sound_1792946355871.jpg"
          alt="Professional Stage Sound & Lighting Production"
          className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000"
        />
        {/* Dark Mode Rich Devotional Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0807]/92 via-[#180a06]/88 to-[#0c0807]/95 section-bg-dark-overlay" />
        {/* Light Mode Divine White Wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#faf7f2]/92 via-[#fffaf5]/88 to-[#faf7f2]/95 section-bg-light-overlay hidden" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffd700_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.03]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2.5">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>Complete Stress-Free Event Execution</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Included Value Amenities & Equipment
          </h2>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            No need to coordinate with four separate vendors. We bring the entire spiritual
            production under one roof: from grand temple stage decoration and concert sound to
            theatrical live Jhakis and pure Akhand Jyot samagri.
          </p>
        </div>

        {/* 4 Amenities Tabs / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {AMENITIES.map((item) => {
            const isActive = item.id === activeTab;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`p-5 rounded-xl text-left transition-all flex flex-col justify-between border ${
                  isActive
                    ? 'bg-gradient-to-b from-[#24130c] to-[#1a0c07] border-amber-500 shadow-lg shadow-amber-950/80 scale-[1.02]'
                    : 'bg-[#150c08] border-amber-900/30 hover:border-amber-700/50 hover:bg-[#1a0e0a]'
                }`}
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                      isActive
                        ? 'bg-gradient-to-tr from-[#990000] to-amber-500 text-white shadow-md'
                        : 'bg-stone-900 text-amber-400 border border-amber-950'
                    }`}
                  >
                    {getAmenityIcon(item.icon)}
                  </div>
                  <h3 className="text-base font-bold text-white mb-1.5">{item.title}</h3>
                  <p className="text-xs text-amber-300/80 line-clamp-2">{item.subtitle}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-amber-950/60 flex items-center justify-between text-xs">
                  <span className={isActive ? 'text-amber-400 font-semibold' : 'text-stone-400'}>
                    {isActive ? 'Selected Details ↓' : 'Inspect Specs →'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Spotlight Presentation for Selected Amenity */}
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#1c0e09] via-[#160b07] to-[#190d08] border border-amber-700/50 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Visual preview box with devotional motif */}
            <div className="lg:col-span-5 relative rounded-xl overflow-hidden aspect-4/3 bg-radial from-amber-950/60 to-black border border-amber-600/30 p-6 flex flex-col justify-between shadow-inner">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/40">
                  Standard Mandali Standard
                </span>
                <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400">
                  {getAmenityIcon(selectedAmenity.icon)}
                </div>
              </div>

              {/* Devotional Center Motif */}
              <div className="my-auto text-center py-4">
                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-[#990000] via-amber-600 to-amber-400 p-1 flex items-center justify-center shadow-lg shadow-amber-950/80 mb-3 animate-diya">
                  <div className="w-full h-full rounded-full bg-[#160b07] flex items-center justify-center text-amber-300">
                    {getAmenityIcon(selectedAmenity.icon)}
                  </div>
                </div>
                <h4
                  className="text-xl font-bold text-white mb-1"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {selectedAmenity.title}
                </h4>
                <p className="text-xs text-amber-300/80">{selectedAmenity.subtitle}</p>
              </div>

              <div className="text-center text-[11px] text-stone-400 border-t border-amber-950/80 pt-2">
                Managed & supervised by certified in-house technicians
              </div>
            </div>

            {/* Description and Specs List */}
            <div className="lg:col-span-7">
              <h3
                className="text-2xl font-bold text-white mb-2"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {selectedAmenity.title}
              </h3>
              <p className="text-sm text-stone-300 leading-relaxed mb-6">
                {selectedAmenity.description}
              </p>

              <div className="space-y-3 mb-6">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                  Technical Specifications & Inclusions:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedAmenity.specs.map((spec, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-stone-900/60 border border-amber-950/70 flex items-start gap-2.5 text-xs text-stone-200"
                    >
                      <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-950/30 border border-amber-900/40 text-xs text-amber-200 flex items-center justify-between">
                <span>
                  <strong>Included in all standard packages:</strong> Setup & soundcheck done 2 hours prior to start.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
