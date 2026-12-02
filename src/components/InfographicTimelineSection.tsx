import React from 'react';
import { Language, TRANSLATIONS } from '../data/translations';
import { MANDALI_LOGO_URL } from '../data/mandaliData';
import { Flame, Sparkles, Music, BookOpen, Heart, Bell, CheckCircle2, Shield, Clock, Award, Star } from 'lucide-react';

interface InfographicTimelineSectionProps {
  language: Language;
  onBookNow: () => void;
}

export const InfographicTimelineSection: React.FC<InfographicTimelineSectionProps> = ({ language, onBookNow }) => {
  const t = TRANSLATIONS[language].process;

  const getStepIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <Flame className="w-5 h-5 text-amber-400 animate-diya" />;
      case 1:
        return <Sparkles className="w-5 h-5 text-amber-400" />;
      case 2:
        return <Music className="w-5 h-5 text-amber-400" />;
      case 3:
        return <Award className="w-5 h-5 text-amber-400" />;
      case 4:
        return <BookOpen className="w-5 h-5 text-amber-400" />;
      case 5:
        return <Heart className="w-5 h-5 text-red-400 fill-red-400" />;
      default:
        return <Bell className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <section id="process" className="py-24 relative overflow-hidden border-t border-amber-950/60">
      {/* Sacred Akhand Jyot & Holy River Ghat Background with Dual Overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/src/assets/images/bg_akhand_jyot_1792946341185.jpg"
          alt="Pavitra Akhand Jyot Sthapana"
          className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000"
        />
        {/* Dark Mode Rich Devotional Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0807]/92 via-[#160804]/88 to-[#0c0807]/95 section-bg-dark-overlay" />
        {/* Light Mode Divine White Wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#faf7f2]/92 via-[#fffaf5]/88 to-[#faf7f2]/95 section-bg-light-overlay hidden" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-amber-600/10 blur-[130px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>{t.badge}</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.title}
          </h2>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Infographic Stepper Timeline */}
        <div className="relative mb-16">
          {/* Connecting central line for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-1 bg-gradient-to-r from-amber-600/30 via-amber-400/80 to-amber-600/30 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4 relative z-10">
            {t.steps.map((item, idx) => (
              <div
                key={item.step}
                className="group p-4 rounded-2xl bg-[#160c08] border border-amber-900/40 hover:border-amber-400/80 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-amber-950/80 flex flex-col justify-between"
              >
                <div>
                  {/* Step number badge & icon */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#990000] to-amber-500 text-white font-mono font-bold text-xs flex items-center justify-center shadow-md ring-2 ring-amber-400/30">
                      {item.step}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-stone-900 border border-amber-950 flex items-center justify-center group-hover:scale-110 transition-transform">
                      {getStepIcon(idx)}
                    </div>
                  </div>

                  {/* Timing Pill */}
                  <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 text-[11px] font-mono font-semibold mb-2.5">
                    <Clock className="w-3 h-3 text-amber-400" />
                    <span>{item.time}</span>
                  </div>

                  <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors mb-1.5 line-clamp-2">
                    {item.title}
                  </h3>

                  <p className="text-xs text-stone-400 leading-relaxed line-clamp-4">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-amber-950/60 flex items-center gap-1 text-[10px] text-amber-400/80">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{language === 'hi' ? 'शास्त्रोक्त नियम' : 'Vedic Ritual'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3 High-Impact Infographic Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#1c0f0a] to-[#120704] border border-amber-800/40 hover:border-amber-500/60 transition-all flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
              <img
                src={MANDALI_LOGO_URL}
                alt="Maa Bhadrakali Logo"
                className="w-10 h-10 object-contain rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h4 className="text-base font-bold text-white mb-1">
                {language === 'hi' ? '18+ वर्षों का अटूट विश्वास' : '18+ Years Sacred Legacy'}
              </h4>
              <p className="text-xs text-stone-300 leading-relaxed">
                {language === 'hi'
                  ? 'दिल्ली एनसीआर, पंजाब, हरियाणा एवं हरिद्वार में 2,450+ से अधिक सफल व भावपूर्ण जागरण एवं चौकी।'
                  : 'Over 2,450+ blessed nights conducted with sattvic purity and zero compromises.'}
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#1c0f0a] to-[#120704] border border-amber-800/40 hover:border-amber-500/60 transition-all flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#990000]/25 border border-red-500/40 flex items-center justify-center shrink-0 text-red-400">
              <Flame className="w-7 h-7 text-amber-400 animate-diya" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white mb-1">
                {language === 'hi' ? 'अखंड ज्योति एवं गौ-घृत सेवा' : 'Pure Akhand Jyot Protocol'}
              </h4>
              <p className="text-xs text-stone-300 leading-relaxed">
                {language === 'hi'
                  ? 'शुद्ध देसी गौ-घृत, पीतल की अखंड ज्योत एवं हरिद्वार से लाया गया गंगाजल यजमान को उपलब्ध कराया जाता है।'
                  : 'Pure A2 Cow Ghee, unbroken brass jyot, and holy gangajal provided for the holy flame.'}
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#1c0f0a] to-[#120704] border border-amber-800/40 hover:border-amber-500/60 transition-all flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0 text-amber-400">
              <Shield className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white mb-1">
                {language === 'hi' ? '100% समयबद्धता एवं इन-हाउस साउंड' : '100% Punctuality & Sound Setup'}
              </h4>
              <p className="text-xs text-stone-300 leading-relaxed">
                {language === 'hi'
                  ? 'कार्यक्रम शुरू होने से 2 घंटे पूर्व साउंडचेक एवं भव्य दरबार श्रृंगार पूर्ण करने की लिखित गारंटी।'
                  : 'Setup and sound check completed 2 hours prior to start time with zero glitches.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
