import React from 'react';
import { MANDALI_INFO, MANDALI_LOGO_URL, PACKAGE_TIERS } from '../data/mandaliData';
import { X, Printer, Share2, Check, Flame } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { Language } from '../data/translations';

interface BrochureModalProps {
  isOpen: boolean;
  language: Language;
  onClose: () => void;
}

export const BrochureModal: React.FC<BrochureModalProps> = ({ isOpen, language, onClose }) => {
  if (!isOpen) return null;

  const isHindi = language === 'hi';

  const handlePrint = () => {
    window.print();
  };

  const handleShareWhatsApp = () => {
    const text = `Jai Mata Di! Download the official brochure & rate catalog of ${MANDALI_INFO.name}: ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#140c08] border border-amber-600/50 rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden text-stone-200">
        {/* Top Control Bar */}
        <div className="flex items-center justify-between p-4 bg-[#1e0f09] border-b border-amber-900/60 shrink-0">
          <div className="flex items-center gap-2.5">
            <img
              src={MANDALI_LOGO_URL}
              alt="Logo"
              className="w-7 h-7 rounded-full border border-amber-400/50"
              referrerPolicy="no-referrer"
            />
            <span className="text-sm font-bold text-white">
              {isHindi ? 'श्री माँ भद्रकाली मंडली अधिकृत ब्रोशर एवं दर सूची (PDF)' : 'Official Devotional Brochure & Rate Card (PDF)'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{isHindi ? 'प्रिंट / सेव PDF' : 'Print / Save PDF'}</span>
            </button>

            <button
              onClick={handleShareWhatsApp}
              className="px-3 py-1.5 rounded-lg bg-emerald-600/30 text-emerald-300 hover:bg-emerald-600/40 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
              <span className="hidden sm:inline">WhatsApp</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Catalog Content */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-gradient-to-b from-[#180e0a] to-[#120805]">
          {/* Header Banner with Logo */}
          <div className="text-center pb-6 border-b border-amber-900/60 flex flex-col items-center">
            <img
              src={MANDALI_LOGO_URL}
              alt="Maa Bhadrakali Logo"
              className="w-20 h-20 rounded-full border-2 border-amber-400 p-0.5 shadow-xl mb-3"
              referrerPolicy="no-referrer"
            />
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              || श्री गणेशाय नमः || ॐ ऐं ह्रीं क्लीं चामुण्डायै विच्चे ||
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-white mt-1 mb-1"
              style={{ fontFamily: isHindi ? 'var(--font-devanagari)' : 'var(--font-display)' }}
            >
              {isHindi ? MANDALI_INFO.hindiName : MANDALI_INFO.name}
            </h2>
            <p className="text-xs sm:text-sm text-amber-300 font-medium">
              {isHindi ? 'सम्पूर्ण लाइव ऑर्केस्ट्रा, लाइन-एरे साउंड एवं भव्य स्वर्ण दरबार' : 'Complete Jagran, Mata Ki Chowki & Bhajan Sandhya Orchestra'}
            </p>
            <p className="text-[11px] text-stone-400 mt-1">
              Established {MANDALI_INFO.foundedYear} · {MANDALI_INFO.yearsOfBhakti} of Unbroken Devotion · {MANDALI_INFO.nightsCompleted} Nights
            </p>
          </div>

          {/* Core Mandali Features & Instrument Arsenal */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-3">
              {isHindi ? '1. वाद्यवृंद एवं कलाकार दल' : '1. Our Musical & Devotional Orchestra'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-stone-900/60 border border-amber-950">
                <strong className="text-white block mb-1">
                  {isHindi ? 'मुख्य भजन व्यास:' : 'Lead Bhajan Singers:'}
                </strong>
                <p className="text-stone-300">
                  Pt. Rajesh Sharma 'Vyas Ji' (Lead Vocalist & Tara Rani Katha Vachak), Smt. Sunita Rani (Classical Bhent Vocalist).
                </p>
              </div>
              <div className="p-3 rounded-lg bg-stone-900/60 border border-amber-950">
                <strong className="text-white block mb-1">
                  {isHindi ? 'वाद्ययंत्र समूह:' : 'Instrument Ensemble:'}
                </strong>
                <p className="text-stone-300">
                  Scale-Changer Harmonium, Punjab Dholak, Khol, Roland SPD-SX Octapad, Chimta, Manjira, Shankh, Damru.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-stone-900/60 border border-amber-950">
                <strong className="text-white block mb-1">
                  {isHindi ? 'साउंड एवं स्टेज व्यवस्था:' : 'Sound & Stage Engineering:'}
                </strong>
                <p className="text-stone-300">
                  JBL / RCF concert line-array systems, 32-ch digital mixer, cordless Shure mics, zero echo acoustic tuning.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-stone-900/60 border border-amber-950">
                <strong className="text-white block mb-1">
                  {isHindi ? 'स्वर्ण दरबार व झांकियां:' : 'Darbar & Jhakis:'}
                </strong>
                <p className="text-stone-300">
                  18ft to 45ft Swarna Mandir floral darbars, dry-ice fog effect, live Radha-Krishna, Shiva Tandav, Mahakali.
                </p>
              </div>
            </div>
          </div>

          {/* Package Rate Comparisons */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-3">
              {isHindi ? '2. पैकेज एवं निर्धारित दरें' : '2. Official Standard Package Rates'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PACKAGE_TIERS.map((pkg) => (
                <div
                  key={pkg.id}
                  className="p-4 rounded-xl bg-stone-900/70 border border-amber-900/50 flex flex-col justify-between text-xs"
                >
                  <div>
                    <h4 className="font-bold text-white text-sm">{pkg.name}</h4>
                    <span className="text-amber-400 font-mono font-bold block my-1">
                      {pkg.approxBudget}
                    </span>
                    <span className="text-stone-400 block mb-2">{pkg.duration}</span>
                    <ul className="space-y-1 text-stone-300">
                      {pkg.features.slice(0, 4).map((f, i) => (
                        <li key={i} className="flex items-start gap-1">
                          <Check className="w-3 h-3 text-amber-400 shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Booking Terms & Sanatan Maryada Guidelines */}
          <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-900/40 text-xs space-y-1.5">
            <h4 className="font-bold text-amber-300 uppercase tracking-wide">
              {isHindi ? '3. बुकिंग नियम एवं सनातन मर्यादा' : '3. Important Booking Terms & Spiritual Guidelines'}
            </h4>
            <p>• <strong>{isHindi ? 'अग्रिम राशि:' : 'Advance Deposit:'}</strong> 25% token advance to lock your date in our diary.</p>
            <p>• <strong>{isHindi ? 'समयबद्धता:' : 'Punctuality Guarantee:'}</strong> Sound & stage decoration team arrives 3 hours before start time.</p>
            <p>• <strong>{isHindi ? 'पवित्र मर्यादा:' : 'Strict Maryada:'}</strong> All artists observe sattvic fast on Jagran days; pure vegetarian food must be respected.</p>
            <p>• <strong>{isHindi ? 'अखंड ज्योति:' : 'Akhand Jyot:'}</strong> Pure Desi Cow Ghee and certified Hawan samagri provided for the sacred Jyot.</p>
          </div>

          {/* Footer Contact Info */}
          <div className="pt-4 border-t border-amber-900/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-400">
            <div>
              <span className="text-white font-semibold block">{MANDALI_INFO.address} (Serving Delhi NCR & Surrounding Regions)</span>
              <span className="text-stone-300 block mt-0.5">
                <strong>Booking Helpline:</strong> Ankush Sharma: 8411862244 | Radheyshyam Chauhan Ji: 8800261530 | Sunil Dhiman: 9310083998
              </span>
            </div>
            <div className="text-left sm:text-right">
              <span className="text-amber-300 font-medium block">{MANDALI_INFO.email}</span>
              <span className="text-stone-400">YouTube: @maabhadrakalimandali</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
