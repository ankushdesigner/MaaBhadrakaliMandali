import React, { useState, useEffect } from 'react';
import { Calendar, Play, Sparkles, Star, Award, ShieldCheck, Flame, Download, ChevronLeft, ChevronRight, Pause } from 'lucide-react';
import { MANDALI_INFO, MANDALI_LOGO_URL, HERO_SLIDES_IMAGES } from '../data/mandaliData';
import { Language, TRANSLATIONS } from '../data/translations';

interface HeroSectionProps {
  language: Language;
  onCheckAvailability: () => void;
  onWatchVideo: () => void;
  onDownloadBrochure: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  onCheckAvailability,
  onWatchVideo,
  onDownloadBrochure,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const t = TRANSLATIONS[language].hero;

  const slidesData = HERO_SLIDES_IMAGES.map((img, i) => ({
    ...img,
    ...(t.slides[i] || t.slides[0])
  }));

  // Auto-play interval
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slidesData.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, slidesData.length]);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slidesData.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slidesData.length);
  };

  return (
    <section className="relative min-h-[95vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#0c0706]">
      {/* Dynamic Background Image Carousel with Measured Scrim */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {slidesData.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
              } transform transition-transform duration-7000`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                className="w-full h-full object-cover object-center filter brightness-[0.72] contrast-[1.08]"
                referrerPolicy="no-referrer"
              />
            </div>
          );
        })}

        {/* Multi-layered measured devotional scrim for WCAG AA readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0706] via-[#0c0706]/75 to-black/60 z-1" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_20%,_rgba(12,7,6,0.85)_100%)] z-1" />

        {/* Ambient golden stage lights */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[480px] bg-amber-500/20 blur-[120px] rounded-full pointer-events-none z-2" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Attached Official Mandali Logo Emblem Badge */}
        <div className="flex flex-col items-center justify-center mb-6">
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 bg-gradient-to-tr from-[#990000] via-amber-500 to-amber-300 shadow-2xl shadow-orange-950/90 ring-4 ring-amber-400/50 mb-3 hover:scale-105 transition-transform group">
            <img
              src={MANDALI_LOGO_URL}
              alt="Maa Bhadrakali Logo"
              className="w-full h-full object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
            <span className="absolute -bottom-1 -right-1 p-1 bg-amber-500 text-stone-950 rounded-full shadow-md animate-diya">
              <Flame className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Sacred Traditional Kicker */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 border border-amber-500/40 text-xs sm:text-sm font-medium text-amber-200 backdrop-blur-md shadow-inner">
            <Flame className="w-4 h-4 text-amber-400 animate-diya" />
            <span className="tracking-wide">{t.kicker}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400/80" />
            <span className="text-amber-300 font-semibold">{t.region}</span>
          </div>
        </div>

        {/* Main H1 Headline with Bilingual Dynamic Text */}
        <h1
          className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-tight max-w-4xl mx-auto"
          style={{ fontFamily: language === 'hi' ? 'var(--font-devanagari)' : 'var(--font-display)', textWrap: 'balance' }}
        >
          {t.h1Part1}{' '}
          <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-[#ff9933] bg-clip-text text-transparent">
            {t.h1Highlight}
          </span>
        </h1>

        {/* Sub-headline */}
        <p className="text-base sm:text-lg lg:text-xl text-stone-200 mb-9 max-w-3xl mx-auto font-normal leading-relaxed drop-shadow-sm">
          {t.subheadline}
        </p>

        {/* Action Buttons Row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <button
            onClick={onCheckAvailability}
            className="w-full sm:w-auto px-8 py-3.5 text-base font-bold text-stone-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-xl shadow-lg shadow-amber-950/80 hover:shadow-amber-500/30 transition-all transform active:scale-95 flex items-center justify-center gap-2.5"
          >
            <Calendar className="w-5 h-5 text-stone-900" />
            <span>{t.ctaPrimary}</span>
          </button>

          <button
            onClick={onWatchVideo}
            className="w-full sm:w-auto px-7 py-3.5 text-base font-medium text-amber-100 bg-black/60 hover:bg-black/80 border border-amber-600/50 hover:border-amber-400 rounded-xl backdrop-blur-md transition-all flex items-center justify-center gap-2.5 group"
          >
            <div className="w-7 h-7 rounded-full bg-red-800/80 group-hover:bg-red-700 flex items-center justify-center text-white transition-colors">
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            </div>
            <span>{t.ctaSecondary}</span>
          </button>

          <button
            onClick={onDownloadBrochure}
            className="w-full sm:w-auto px-5 py-3.5 text-sm font-medium text-stone-300 hover:text-amber-200 hover:bg-stone-900/80 border border-stone-800 hover:border-amber-800/50 rounded-xl transition-all flex items-center justify-center gap-2 backdrop-blur-sm"
          >
            <Download className="w-4 h-4 text-amber-400" />
            <span>{t.ctaBrochure}</span>
          </button>
        </div>

        {/* Carousel Current Slide Caption Strip & Controls */}
        <div className="max-w-2xl mx-auto mb-10 p-3 sm:p-4 rounded-2xl bg-black/60 border border-amber-900/50 backdrop-blur-md flex items-center justify-between gap-4">
          {/* Previous Slide button */}
          <button
            onClick={handlePrevSlide}
            aria-label="Previous slide"
            className="p-2 rounded-xl bg-stone-900/80 hover:bg-stone-800 text-amber-300 transition-colors shrink-0 border border-amber-950"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Slide Description & Tag */}
          <div className="flex-1 text-center min-w-0 px-2">
            <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 mb-1">
              {slidesData[currentSlide].tag}
            </span>
            <h2 className="text-xs sm:text-sm font-bold text-white truncate">
              {slidesData[currentSlide].title}
            </h2>
          </div>

          {/* Play/Pause & Next Button */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              title={isAutoPlaying ? 'Pause Slideshow' : 'Play Slideshow'}
              aria-label={isAutoPlaying ? 'Pause Slideshow' : 'Play Slideshow'}
              className="p-2 rounded-xl bg-stone-900/80 hover:bg-stone-800 text-stone-300 transition-colors border border-amber-950"
            >
              {isAutoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            </button>
            <button
              onClick={handleNextSlide}
              aria-label="Next slide"
              className="p-2 rounded-xl bg-stone-900/80 hover:bg-stone-800 text-amber-300 transition-colors border border-amber-950"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Slide Indicators Dots with Progress Shimmer */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {slidesData.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentSlide === i ? 'w-10 bg-amber-400' : 'w-2 bg-stone-700 hover:bg-stone-500'
              }`}
            />
          ))}
        </div>

        {/* 4-Item Quantitative Proof Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto pt-4 border-t border-amber-900/50">
          <div className="p-3.5 rounded-xl bg-black/60 border border-amber-950/60 backdrop-blur-xs flex flex-col items-center">
            <div className="flex items-center gap-1.5 text-amber-300 font-bold text-xl sm:text-2xl font-mono tabular-nums">
              <Award className="w-5 h-5 text-amber-400" />
              <span>{t.statHeritage}</span>
            </div>
            <span className="text-xs text-stone-400 font-medium mt-0.5">{t.statHeritageSub}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-black/60 border border-amber-950/60 backdrop-blur-xs flex flex-col items-center">
            <div className="flex items-center gap-1.5 text-amber-300 font-bold text-xl sm:text-2xl font-mono tabular-nums">
              <Flame className="w-5 h-5 text-amber-400 animate-diya" />
              <span>{t.statNights}</span>
            </div>
            <span className="text-xs text-stone-400 font-medium mt-0.5">{t.statNightsSub}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-black/60 border border-amber-950/60 backdrop-blur-xs flex flex-col items-center">
            <div className="flex items-center gap-1.5 text-amber-300 font-bold text-xl sm:text-2xl font-mono tabular-nums">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <span>{t.statSetup}</span>
            </div>
            <span className="text-xs text-stone-400 font-medium mt-0.5">{t.statSetupSub}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-black/60 border border-amber-950/60 backdrop-blur-xs flex flex-col items-center">
            <div className="flex items-center gap-1.5 text-amber-300 font-bold text-xl sm:text-2xl font-mono tabular-nums">
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
              <span>{t.statRating}</span>
            </div>
            <span className="text-xs text-stone-400 font-medium mt-0.5">{t.statRatingSub}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
