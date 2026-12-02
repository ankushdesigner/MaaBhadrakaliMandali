import React, { useState, useEffect } from 'react';
import { SERVICES } from '../data/mandaliData';
import { ServiceItem, EventType } from '../types';
import { Flame, Sparkles, Music, Shield, Clock, ChevronLeft, ChevronRight, Check, X, CalendarCheck, ArrowRight, Pause, Play } from 'lucide-react';
import { Language, TRANSLATIONS } from '../data/translations';

interface ServicesSectionProps {
  language?: Language;
  onSelectServiceForBooking: (eventType: EventType) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  language = 'hi',
  onSelectServiceForBooking,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  const isHindi = language === 'hi';
  const t = TRANSLATIONS[language]?.services || {
    badge: "Sacred Offerings & Ceremonies",
    title: "Spiritual Ceremonies Tailored for Your Auspicious Occasion",
    subtitle: "From overnight sacred Maha Jagrans to high-energy 4-hour Mata Ki Chowkis and soulful classical Bhajan Sandhyas, our Mandali handles every musical and ritual detail.",
    viewSchedule: "View Full Ritual Schedule",
    bookEvent: "Book This Event"
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Flame':
        return <Flame className="w-6 h-6 text-amber-700 animate-diya" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-amber-700" />;
      case 'Music':
        return <Music className="w-6 h-6 text-amber-700" />;
      default:
        return <Shield className="w-6 h-6 text-amber-700" />;
    }
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? SERVICES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === SERVICES.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, currentSlide]);

  const activeService = SERVICES[currentSlide];

  return (
    <section id="services" className="py-24 relative overflow-hidden border-y border-amber-950/60">
      {/* Golden Jagran Darbar Stage Background Image with Atmospheric Dual Overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/src/assets/images/bg_darbar_stage_1792946327494.jpg"
          alt="Golden Swarna Darbar Stage"
          className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000"
        />
        {/* Dark Mode Rich Devotional Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0807]/90 via-[#180a06]/86 to-[#0c0807]/94 section-bg-dark-overlay" />
        {/* Light Mode Divine White Wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#faf7f2]/92 via-[#fff8ef]/88 to-[#faf7f2]/95 section-bg-light-overlay hidden" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-xs font-semibold uppercase tracking-wider text-amber-900 mb-3 shadow-xs">
            <Flame className="w-4 h-4 text-amber-700 animate-diya" />
            <span>{t.badge}</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#780000] mb-4"
            style={{ fontFamily: isHindi ? 'var(--font-devanagari)' : 'var(--font-display)' }}
          >
            {t.title}
          </h2>
          <p className="text-stone-700 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Ceremony Carousel Segmented Tab Switcher */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-8">
          {SERVICES.map((s, idx) => {
            const isActive = currentSlide === idx;
            return (
              <button
                key={s.id}
                onClick={() => setCurrentSlide(idx)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#780000] text-white shadow-md ring-2 ring-amber-400 scale-105'
                    : 'bg-white/90 text-stone-700 hover:text-stone-900 hover:bg-amber-100/80 border border-amber-300/80'
                }`}
              >
                <span>{s.title}</span>
                {s.popular && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? 'bg-amber-400 text-stone-950' : 'bg-red-100 text-red-700'}`}>
                    ★ Popular
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Carousel Slide Card Container */}
        <div className="max-w-5xl mx-auto relative mb-8">
          <div className="relative rounded-3xl bg-white/95 border-2 border-amber-300/90 p-6 sm:p-10 shadow-2xl shadow-amber-950/10 transition-all duration-300">
            {/* Top Carousel Nav & Progress */}
            <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-amber-100">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-amber-100/80 border border-amber-300 flex items-center justify-center shadow-xs">
                  {getIcon(activeService.iconName)}
                </div>
                <div>
                  <span className="text-xs font-mono font-bold text-amber-800 uppercase tracking-widest block">
                    Ceremony {currentSlide + 1} of {SERVICES.length}
                  </span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Clock className="w-3.5 h-3.5 text-amber-700" />
                    <span className="text-xs font-semibold text-stone-700">{activeService.duration}</span>
                    <span className="text-stone-300">·</span>
                    <span className="text-xs text-amber-900 font-medium">{activeService.timing}</span>
                  </div>
                </div>
              </div>

              {/* Prev / Next / Pause Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                  title={isAutoPlaying ? "Pause slideshow" : "Play slideshow"}
                  className="p-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-stone-700 border border-amber-200 transition-colors"
                >
                  {isAutoPlaying ? <Pause className="w-4 h-4 text-amber-800" /> : <Play className="w-4 h-4 text-amber-800 fill-current" />}
                </button>
                <button
                  onClick={handlePrev}
                  aria-label="Previous ceremony"
                  className="p-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-stone-800 border border-amber-200 hover:border-amber-400 transition-colors shadow-2xs"
                >
                  <ChevronLeft className="w-5 h-5 text-amber-900" />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next ceremony"
                  className="p-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-stone-800 border border-amber-200 hover:border-amber-400 transition-colors shadow-2xs"
                >
                  <ChevronRight className="w-5 h-5 text-amber-900" />
                </button>
              </div>
            </div>

            {/* Slide Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 mb-2">
                  <h3
                    className="text-2xl sm:text-3xl font-bold text-[#780000]"
                    style={{ fontFamily: isHindi ? 'var(--font-devanagari)' : 'var(--font-display)' }}
                  >
                    {activeService.title}
                  </h3>
                  {activeService.popular && (
                    <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#990000] to-amber-600 text-white text-[10px] font-bold shadow-xs">
                      {isHindi ? 'सर्वाधिक लोकप्रिय' : 'Most Popular'}
                    </span>
                  )}
                </div>

                <p className="text-sm font-semibold text-amber-800 mb-4">
                  {activeService.tagline}
                </p>

                <p className="text-stone-700 text-sm sm:text-base leading-relaxed mb-6">
                  {activeService.description}
                </p>

                <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200/80 mb-6">
                  <span className="text-xs font-bold text-[#780000] uppercase tracking-wider block mb-1">
                    {isHindi ? 'शुभ अवसर / अनुशंसा:' : 'Ideal For & Occasions:'}
                  </span>
                  <p className="text-xs text-stone-700 leading-relaxed font-medium">
                    {activeService.idealFor}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 bg-gradient-to-br from-amber-50 to-[#fff8ee] border border-amber-200 rounded-2xl p-5 shadow-inner">
                <span className="text-xs font-bold text-[#780000] uppercase tracking-wider block mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-700" />
                  <span>{isHindi ? 'मुख्य शास्त्रोक्त अनुष्ठान क्रम:' : 'Included Sacred Rituals:'}</span>
                </span>

                <ul className="space-y-2.5 text-xs text-stone-800 font-medium mb-6">
                  {activeService.rituals.map((ritual, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-amber-200/80 text-amber-900 font-bold font-mono text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-snug">{ritual}</span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2 pt-2 border-t border-amber-200">
                  <button
                    onClick={() => setActiveModalService(activeService)}
                    className="w-full py-2 px-3 text-xs font-semibold text-amber-900 hover:text-red-700 border border-amber-300 rounded-xl bg-white hover:bg-amber-50 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>{t.viewSchedule}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onSelectServiceForBooking(activeService.title as EventType)}
                    className="w-full py-2.5 px-4 text-xs sm:text-sm font-bold text-stone-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 active:scale-95"
                  >
                    <span>{t.bookEvent} ({activeService.title})</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Slide Indicators Dots */}
            <div className="flex items-center justify-center gap-2 mt-8 pt-4 border-t border-amber-100">
              {SERVICES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    currentSlide === i ? 'w-10 bg-[#780000]' : 'w-2.5 bg-amber-200 hover:bg-amber-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Full Ritual Schedule Detail Modal */}
      {activeModalService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-[#160d09] text-stone-200 border border-amber-600/50 rounded-2xl p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
            <button
              onClick={() => setActiveModalService(null)}
              className="absolute top-4 right-4 p-2 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
                {getIcon(activeModalService.iconName)}
              </div>
              <div>
                <h3
                  className="text-xl sm:text-2xl font-bold text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {activeModalService.title}
                </h3>
                <span className="text-xs text-amber-400 font-medium">
                  {activeModalService.timing} · {activeModalService.duration}
                </span>
              </div>
            </div>

            <p className="text-sm text-stone-300 leading-relaxed mb-6">
              {activeModalService.description}
            </p>

            <div className="mb-6">
              <h4 className="text-sm font-bold text-amber-200 uppercase tracking-wide mb-3 flex items-center gap-2">
                <CalendarCheck className="w-4 h-4 text-amber-400" />
                <span>Complete Sequence of Sacred Rituals:</span>
              </h4>
              <div className="space-y-2.5">
                {activeModalService.rituals.map((ritual, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-stone-900/60 border border-amber-950 flex items-start gap-3 text-xs sm:text-sm text-stone-200"
                  >
                    <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 font-mono font-bold flex items-center justify-center shrink-0 text-xs">
                      {idx + 1}
                    </span>
                    <span>{ritual}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-900/40 mb-6 text-xs text-stone-300">
              <span className="font-semibold text-amber-300 block mb-1">Recommended For:</span>
              {activeModalService.idealFor}
            </div>

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-amber-950">
              <button
                onClick={() => setActiveModalService(null)}
                className="px-4 py-2 text-xs font-medium text-stone-300 hover:text-white"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const serviceName = activeModalService.title as EventType;
                  setActiveModalService(null);
                  onSelectServiceForBooking(serviceName);
                }}
                className="px-5 py-2.5 text-xs sm:text-sm font-bold text-stone-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-lg shadow-md active:scale-95"
              >
                Proceed to Book {activeModalService.title}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
