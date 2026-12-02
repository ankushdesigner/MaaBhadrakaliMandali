import React from 'react';
import { MANDALI_INFO, MANDALI_LOGO_URL } from '../data/mandaliData';
import { Phone, Mail, MapPin, Youtube, Instagram, Facebook, ChevronRight } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { Language } from '../data/translations';

interface FooterProps {
  language: Language;
  onOpenBrochure: () => void;
  onBookNowClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ language, onOpenBrochure, onBookNowClick }) => {
  const isHindi = language === 'hi';

  return (
    <footer id="contact" className="text-stone-300 border-t border-amber-950/80 relative overflow-hidden">
      {/* Grand Illuminated Temple Complex Night Background with Dual Overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/src/assets/images/bg_footer_night_1792946412353.jpg"
          alt="Illuminated Golden Temple Complex at Night"
          className="w-full h-full object-cover object-bottom transform scale-105 transition-transform duration-1000"
        />
        {/* Dark Mode Rich Devotional Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080403]/94 via-[#120704]/90 to-[#080403]/96 section-bg-dark-overlay" />
        {/* Light Mode Divine White Wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#f5ede1]/94 via-[#faeedf]/90 to-[#f5ede1]/96 section-bg-light-overlay hidden" />
      </div>

      {/* Devotional Shloka Banner */}
      <div className="py-4 bg-[#140804]/90 backdrop-blur-xs border-b border-amber-900/40 text-center px-4 relative z-10">
        <p
          className="text-amber-200 text-xs sm:text-sm font-semibold tracking-wide"
          style={{ fontFamily: 'var(--font-devanagari)' }}
        >
          सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके । शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते ॥
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Brand & Logo Seal */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={MANDALI_LOGO_URL}
                alt="Maa Bhadrakali Logo"
                className="w-11 h-11 rounded-full border border-amber-400/60 shadow-lg"
                referrerPolicy="no-referrer"
              />
              <span
                className="text-lg font-bold text-white"
                style={{ fontFamily: isHindi ? 'var(--font-devanagari)' : 'var(--font-display)' }}
              >
                {isHindi ? MANDALI_INFO.hindiName : MANDALI_INFO.shortName}
              </span>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed mb-5">
              {isHindi
                ? 'उत्तर भारत की प्रतिष्ठित भक्ति जागरण एवं माता की चौकी मंडली। 18+ वर्षों का अनुभव, संपूर्ण लाइव वाद्यवृंद, लाइन-एरे कॉन्सर्ट साउंड और दिव्य स्वर्ण मंदिर दरबार।'
                : 'Premier North Indian Devotional Jagran & Mata Ki Chowki Mandali with over 18 years of sacred service. Complete live orchestra, concert line-array sound, and grand floral temple darbars.'}
            </p>

            <div className="flex items-center gap-3">
              <a
                href={MANDALI_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-stone-900 border border-stone-800 hover:border-red-600 hover:text-red-500 text-stone-300 flex items-center justify-center transition-colors"
                aria-label="YouTube Channel"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={MANDALI_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-stone-900 border border-stone-800 hover:border-pink-600 hover:text-pink-400 text-stone-300 flex items-center justify-center transition-colors"
                aria-label="Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={MANDALI_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-stone-900 border border-stone-800 hover:border-blue-600 hover:text-blue-400 text-stone-300 flex items-center justify-center transition-colors"
                aria-label="Facebook Page"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${MANDALI_INFO.whatsappNumber.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-stone-900 border border-stone-800 hover:border-emerald-500 hover:text-emerald-400 text-stone-300 flex items-center justify-center transition-colors"
                aria-label="WhatsApp Contact"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">
              {isHindi ? 'अनुष्ठान एवं पृष्ठ' : 'Ceremonies & Pages'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-amber-500" />
                  <span>{isHindi ? 'हमारे बारे में' : 'About Our Spiritual Journey'}</span>
                </a>
              </li>
              <li>
                <a href="#musicians" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-amber-500" />
                  <span>{isHindi ? 'सिद्ध गायक एवं वादक दल' : 'Lead Singers & Instrument Artists'}</span>
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-amber-500" />
                  <span>{isHindi ? 'जागरण अनुष्ठान समय सारिणी' : 'Ceremony Timeline & Rituals'}</span>
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-amber-500" />
                  <span>{isHindi ? 'माता का जागरण व चौकी' : 'Mata Ka Jagran & Chowki'}</span>
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-amber-500" />
                  <span>{isHindi ? 'फोटो एवं वीडियो गैलरी' : 'Photo & Live Video Gallery'}</span>
                </a>
              </li>
              <li>
                <a href="#upcoming" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-amber-500" />
                  <span>{isHindi ? 'आगामी जागरण तिथियां' : 'Upcoming Public Jagrans & Vigils'}</span>
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenBrochure}
                  className="hover:text-amber-300 transition-colors flex items-center gap-1.5 text-left"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-amber-500" />
                  <span>{isHindi ? 'अधिकृत पीडीएफ ब्रोशर डाउनलोड' : 'Official PDF Brochure Download'}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Booking Coordinators */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">
              {isHindi ? 'सीधा संपर्क एवं पदाधिकारी' : 'Direct Booking & Coordinators'}
            </h4>
            <div className="space-y-3 text-xs">
              {/* Ankush Sharma */}
              <div className="p-2.5 rounded-lg bg-stone-900/70 border border-amber-900/40 hover:border-amber-500/50 transition-colors">
                <span className="text-[11px] text-amber-400 font-semibold block">Ankush Sharma</span>
                <a
                  href="tel:8411862244"
                  className="text-white hover:text-amber-300 font-mono font-bold text-xs flex items-center gap-1.5 mt-0.5"
                >
                  <Phone className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>8411862244</span>
                </a>
              </div>

              {/* Radheyshyam Chauhan Ji */}
              <div className="p-2.5 rounded-lg bg-stone-900/70 border border-amber-900/40 hover:border-amber-500/50 transition-colors">
                <span className="text-[11px] text-amber-400 font-semibold block">Radheyshyam Chauhan Ji</span>
                <a
                  href="tel:8800261530"
                  className="text-white hover:text-amber-300 font-mono font-bold text-xs flex items-center gap-1.5 mt-0.5"
                >
                  <Phone className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>8800261530</span>
                </a>
              </div>

              {/* Sunil Dhiman */}
              <div className="p-2.5 rounded-lg bg-stone-900/70 border border-amber-900/40 hover:border-amber-500/50 transition-colors">
                <span className="text-[11px] text-amber-400 font-semibold block">Sunil Dhiman</span>
                <a
                  href="tel:9310083998"
                  className="text-white hover:text-amber-300 font-mono font-bold text-xs flex items-center gap-1.5 mt-0.5"
                >
                  <Phone className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>9310083998</span>
                </a>
              </div>

              <div className="pt-1">
                <button
                  onClick={onBookNowClick}
                  className="w-full py-2.5 px-4 text-xs font-bold text-stone-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-lg shadow active:scale-95 transition-all text-center"
                >
                  {isHindi ? 'अपनी तिथि के लिए मंडली बुक करें' : 'Reserve Mandali for Your Date'}
                </button>
              </div>
            </div>
          </div>

          {/* Column 4: Office Addresses & Location */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">
              {isHindi ? 'स्थान एवं पता' : 'Mandali Address & Service Hub'}
            </h4>
            <div className="space-y-3.5 text-xs">
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-stone-900/60 border border-amber-900/40">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block text-sm font-bold">Faridabad and Delhi</strong>
                  <span className="text-stone-400 leading-relaxed block mt-1">
                    {isHindi
                      ? 'फरीदाबाद एवं दिल्ली (सम्पूर्ण दिल्ली एनसीआर एवं उत्तर भारत)'
                      : 'Faridabad and Delhi (Serving Delhi NCR & Surrounding North India)'}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-stone-400">
                <Mail className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-stone-400 block">{isHindi ? 'ईमेल आईडी:' : 'Official Email:'}</span>
                  <a href={`mailto:${MANDALI_INFO.email}`} className="text-white hover:text-amber-300 break-all font-mono">
                    {MANDALI_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Footer Note */}
        <div className="pt-8 border-t border-amber-950 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p className="flex items-center gap-1.5">
            <span>© {new Date().getFullYear()} {isHindi ? MANDALI_INFO.hindiName : MANDALI_INFO.name}. All rights reserved.</span>
          </p>

          <p className="text-amber-300/90 font-medium tracking-wide">
            {isHindi ? '|| जय माता दी — माँ भगवती की कृपा आप सभी पर बनी रहे ||' : '"Jai Mata Di — May the Divine Mother Bless You All."'}
          </p>
        </div>
      </div>
    </footer>
  );
};
