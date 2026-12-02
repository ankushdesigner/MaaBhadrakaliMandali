import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, PhoneCall, Sun, Moon } from 'lucide-react';
import { MANDALI_INFO, MANDALI_LOGO_URL } from '../data/mandaliData';
import { Language, TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onBookNowClick: () => void;
  onOpenBrochure: () => void;
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  onLanguageChange,
  onBookNowClick,
  onOpenBrochure,
  isPlayingAudio,
  onToggleAudio,
  theme,
  onToggleTheme,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#120a07]/95 backdrop-blur-md py-2.5 shadow-xl border-b border-amber-900/40'
            : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6">
            {/* Zone 1: Brand wordmark with Attached Official Mandali Logo */}
            <a
              href="#"
              className="flex items-center gap-3 text-base sm:text-lg font-bold tracking-tight text-amber-100 hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 group"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {/* Circular Emblem with Golden Ring and Fallback */}
              <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full p-0.5 bg-gradient-to-tr from-[#990000] via-amber-500 to-amber-300 shadow-lg shadow-orange-950/60 ring-2 ring-amber-400/50 group-hover:ring-amber-300 group-hover:scale-105 transition-all overflow-hidden shrink-0">
                <img
                  src={MANDALI_LOGO_URL}
                  alt="Maa Bhadrakali Mandali Logo"
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    // Fallback to stylized SVG Diya icon if image path ever fails
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>

              <div className="flex flex-col">
                <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent font-bold leading-tight">
                  {language === 'hi' ? MANDALI_INFO.hindiName : MANDALI_INFO.shortName}
                </span>
                <span className="text-[10px] text-amber-400/80 font-serif tracking-widest hidden sm:block">
                  {language === 'hi' ? 'भक्ति संगीत एवं भव्य दरबार' : 'Devotional Jagran & Chowki'}
                </span>
              </div>
            </a>

            {/* Zone 2: Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-amber-100/80">
              <a
                href="#about"
                className="hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 py-1"
              >
                {t.nav.about}
              </a>
              <a
                href="#services"
                className="hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 py-1"
              >
                {t.nav.services}
              </a>
              <a
                href="#process"
                className="hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 py-1"
              >
                {t.nav.process}
              </a>
              <a
                href="#gallery"
                className="hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 py-1"
              >
                {t.nav.gallery}
              </a>
              <a
                href="#upcoming"
                className="hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 py-1"
              >
                {t.nav.upcoming}
              </a>
            </nav>

            {/* Zone 3: Language Switcher + Audio Toggle + Primary CTA */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Bilingual Language Switcher */}
              <div className="flex items-center bg-black/60 border border-amber-900/60 rounded-full p-0.5 text-xs">
                <button
                  onClick={() => onLanguageChange('en')}
                  className={`px-2.5 py-1 rounded-full font-semibold transition-all ${
                    language === 'en'
                      ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 shadow-xs'
                      : 'text-stone-300 hover:text-white'
                  }`}
                  aria-label="Switch to English"
                >
                  EN
                </button>
                <button
                  onClick={() => onLanguageChange('hi')}
                  className={`px-2.5 py-1 rounded-full font-semibold transition-all ${
                    language === 'hi'
                      ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 shadow-xs'
                      : 'text-stone-300 hover:text-white'
                  }`}
                  aria-label="Switch to Hindi"
                >
                  हिंदी
                </button>
              </div>

              {/* Devotional Music Audio Toggle */}
              <button
                onClick={onToggleAudio}
                title={isPlayingAudio ? 'Pause Devotional Music' : 'Play Devotional Music'}
                aria-label="Toggle devotional background music"
                className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full border transition-all ${
                  isPlayingAudio
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-[0_0_12px_rgba(255,153,51,0.35)]'
                    : 'bg-black/40 text-amber-200/70 border-amber-900/40 hover:text-amber-200 hover:border-amber-700/60'
                }`}
              >
                {isPlayingAudio ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                    <span>{t.nav.tanpuraOn}</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-amber-300/60" />
                    <span>{t.nav.ambientAudio}</span>
                  </>
                )}
              </button>

              {/* Devotional Theme Toggle: 'Deep Saffron' dark theme vs 'Divine White' light theme */}
              <button
                onClick={onToggleTheme}
                title={
                  theme === 'dark'
                    ? (language === 'hi' ? 'दिव्य श्वेत थीम (लाइट) पर बदलें' : "Switch to 'Divine White' Light Theme")
                    : (language === 'hi' ? 'गहरा केसरिया थीम (डार्क) पर बदलें' : "Switch to 'Deep Saffron' Dark Theme")
                }
                aria-label="Toggle between Deep Saffron and Divine White themes"
                className={`p-2 rounded-full border transition-all flex items-center justify-center shrink-0 ${
                  theme === 'dark'
                    ? 'bg-black/60 text-amber-300 border-amber-900/60 hover:text-amber-200 hover:border-amber-500/70 hover:bg-amber-950/40 shadow-xs'
                    : 'bg-amber-100/90 text-amber-950 border-amber-300/80 hover:bg-amber-200/90 hover:border-amber-500 shadow-xs'
                }`}
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400 drop-shadow-[0_0_6px_rgba(255,215,0,0.6)]" />
                ) : (
                  <Moon className="w-4 h-4 text-amber-900" />
                )}
              </button>

              {/* Primary CTA Button */}
              <button
                onClick={onBookNowClick}
                className="px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-stone-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 rounded-lg hover:from-amber-300 hover:to-amber-400 shadow-md shadow-amber-950/60 hover:shadow-amber-500/30 transition-all transform active:scale-95 whitespace-nowrap shrink-0"
              >
                {t.nav.bookNow}
              </button>

              {/* Mobile hamburger toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg text-amber-200 hover:bg-amber-950/50"
                aria-label="Open navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile dropdown drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#180e0a]/98 border-b border-amber-900/60 px-4 pt-3 pb-6 mt-2 space-y-3 shadow-2xl animate-in slide-in-from-top-4 duration-200">
            <div className="grid grid-cols-2 gap-2 text-sm text-amber-100 font-medium pb-2 border-b border-amber-900/30">
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 hover:bg-amber-950/50 rounded"
              >
                {t.nav.about}
              </a>
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 hover:bg-amber-950/50 rounded"
              >
                {t.nav.services}
              </a>
              <a
                href="#process"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 hover:bg-amber-950/50 rounded"
              >
                {t.nav.process}
              </a>
              <a
                href="#gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 hover:bg-amber-950/50 rounded"
              >
                {t.nav.gallery}
              </a>
              <a
                href="#upcoming"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 hover:bg-amber-950/50 rounded"
              >
                {t.nav.upcoming}
              </a>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              {/* Mobile Theme Toggle Row */}
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-stone-900/60 border border-amber-900/40">
                <div className="flex items-center gap-2">
                  {theme === 'dark' ? (
                    <Sun className="w-4 h-4 text-amber-400" />
                  ) : (
                    <Moon className="w-4 h-4 text-amber-600" />
                  )}
                  <span className="text-xs font-semibold text-white">
                    {language === 'hi'
                      ? (theme === 'dark' ? 'थीम: गहरा केसरिया (डार्क)' : 'थीम: दिव्य श्वेत (लाइट)')
                      : (theme === 'dark' ? 'Theme: Deep Saffron (Dark)' : 'Theme: Divine White (Light)')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-stone-950 hover:bg-amber-400 transition-colors shadow-xs"
                >
                  {theme === 'dark'
                    ? (language === 'hi' ? 'श्वेत करें' : 'Divine White')
                    : (language === 'hi' ? 'केसरिया करें' : 'Deep Saffron')}
                </button>
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBrochure();
                }}
                className="w-full py-2.5 text-xs font-semibold text-amber-200 border border-amber-700/60 rounded-lg hover:bg-amber-950/60 text-center"
              >
                📄 {language === 'hi' ? 'मंडली पीडीएफ ब्रोशर डाउनलोड करें' : 'Download Mandali PDF Brochure'}
              </button>
              <a
                href={`tel:${MANDALI_INFO.phonePrimary}`}
                className="flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-amber-300 bg-amber-950/70 border border-amber-800/60 rounded-lg"
              >
                <PhoneCall className="w-4 h-4 text-amber-400" />
                <span>Call: {MANDALI_INFO.phonePrimary}</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
