import React, { useState } from 'react';
import { TESTIMONIALS, MANDALI_INFO } from '../data/mandaliData';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2, Heart } from 'lucide-react';
import { Language } from '../data/translations';

interface TestimonialsSectionProps {
  language?: Language;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ language = 'hi' }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[currentIndex];
  const isHindi = language === 'hi';

  return (
    <section id="reviews" className="py-24 relative overflow-hidden border-t border-amber-950/60">
      {/* Serene Temple Palace Corridor with Rangoli Background with Dual Overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/src/assets/images/bg_serene_mandir_1792946399649.jpg"
          alt="Serene Temple Corridor and Floral Rangoli"
          className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000"
        />
        {/* Dark Mode Rich Devotional Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0807]/90 via-[#160905]/86 to-[#0c0807]/94 section-bg-dark-overlay" />
        {/* Light Mode Divine White Wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#faf7f2]/92 via-[#fffaf5]/88 to-[#faf7f2]/95 section-bg-light-overlay hidden" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffd700_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.03]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-50 border border-red-200 text-xs font-semibold uppercase tracking-wider text-red-800 mb-3 shadow-xs">
            <Heart className="w-4 h-4 text-red-600 fill-red-600" />
            <span>{isHindi ? 'भक्तों का स्नेह एवं पावन अनुभव' : 'Devotee Love & Sacred Blessings'}</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#780000] mb-4"
            style={{ fontFamily: isHindi ? 'var(--font-devanagari)' : 'var(--font-display)' }}
          >
            {isHindi ? 'यजमान परिवारों के पावन उद्गार' : 'Words of Devotion from Blessed Families'}
          </h2>
          <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
            {isHindi
              ? 'दिल्ली एनसीआर, राजस्थान एवं पंजाब के उन सम्मानित यजमानों एवं मंदिर ट्रस्टों के विचार, जिन्होंने अपनी पावन रात्रि की सेवा हमारी मंडली को सौंपी।'
              : 'Read verified experiences from hosts, temple trusts, and resident welfare associations who have trusted our Mandali for their once-in-a-lifetime spiritual vigils.'}
          </p>

          {/* Google Reviews Trust Lockup */}
          <div className="inline-flex items-center gap-3 px-4 py-2 mt-6 rounded-full bg-white border border-amber-300 shadow-sm">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
              ))}
            </div>
            <span className="text-xs font-bold text-stone-900 font-mono tabular-nums">
              {MANDALI_INFO.googleRating} / 5.0
            </span>
            <span className="text-stone-400">·</span>
            <span className="text-xs text-stone-700 font-medium">
              {MANDALI_INFO.reviewsCount} {isHindi ? 'सत्यापित गूगल समीक्षाएं' : 'Verified Google Reviews'}
            </span>
          </div>
        </div>

        {/* Carousel Presentation */}
        <div className="max-w-4xl mx-auto relative">
          <div className="p-8 sm:p-12 rounded-3xl bg-white/95 border border-amber-300/80 shadow-xl relative text-stone-900">
            {/* Top quote icon */}
            <div className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-800 mb-6 shadow-xs">
              <Quote className="w-6 h-6" />
            </div>

            {/* Testimonial Quote */}
            <blockquote className="text-lg sm:text-2xl text-stone-800 font-normal leading-relaxed mb-8 italic">
              "{current.quote}"
            </blockquote>

            {/* Author details */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-amber-200">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-base sm:text-lg font-bold text-[#780000]">
                    {current.author}
                  </h4>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    {isHindi ? 'सत्यापित यजमान' : 'Verified Host'}
                  </span>
                </div>
                <div className="text-xs text-amber-900 font-semibold mt-0.5">
                  {current.designation} · {current.city}
                </div>
                <div className="text-[11px] text-stone-500 mt-1">
                  {isHindi ? 'अनुष्ठान:' : 'Ceremony:'} {current.eventType} ({current.date})
                </div>
              </div>

              {/* Rating stars & index */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <span className="text-xs text-stone-600 font-mono tabular-nums font-semibold">
                  {currentIndex + 1} / {TESTIMONIALS.length}
                </span>
              </div>
            </div>

            {/* Navigation buttons */}
            <div className="absolute top-1/2 -left-4 sm:-left-6 -translate-y-1/2">
              <button
                onClick={prevReview}
                aria-label="Previous review"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white border border-amber-300 hover:bg-amber-50 text-amber-900 flex items-center justify-center shadow-lg transition-transform active:scale-95"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>
            <div className="absolute top-1/2 -right-4 sm:-right-6 -translate-y-1/2">
              <button
                onClick={nextReview}
                aria-label="Next review"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white border border-amber-300 hover:bg-amber-50 text-amber-900 flex items-center justify-center shadow-lg transition-transform active:scale-95"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  currentIndex === i ? 'w-8 bg-amber-600' : 'w-2.5 bg-amber-200 hover:bg-amber-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
