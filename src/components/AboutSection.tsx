import React from 'react';
import { MANDALI_LOGO_URL } from '../data/mandaliData';
import { Sparkles, CheckCircle2, Heart, Music } from 'lucide-react';
import { Language } from '../data/translations';

interface AboutSectionProps {
  language: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ language }) => {
  const isHindi = language === 'hi';

  return (
    <section id="about" className="py-24 relative overflow-hidden border-t border-amber-950/60">
      {/* Sacred Temple Heritage Background Image with Atmospheric Dual Overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/src/assets/images/bg_temple_heritage_1792946314013.jpg"
          alt="Ancient Temple Heritage"
          className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000"
        />
        {/* Dark Mode Rich Devotional Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0807]/92 via-[#160a06]/88 to-[#0c0807]/95 section-bg-dark-overlay" />
        {/* Light Mode Divine White Wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#faf7f2]/92 via-[#fffaf5]/88 to-[#faf7f2]/95 section-bg-light-overlay hidden" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffd700_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.03]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Logo Seal */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-3">
            <img
              src={MANDALI_LOGO_URL}
              alt="Maa Bhadrakali Logo"
              className="w-12 h-12 rounded-full border border-amber-400/50 shadow-md ring-2 ring-amber-500/30"
              referrerPolicy="no-referrer"
            />
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{isHindi ? 'सनातन मर्यादा एवं आध्यात्मिक विरासत' : 'Spiritual Heritage & Devotional Maryada'}</span>
            </div>
          </div>

          <h2
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: isHindi ? 'var(--font-devanagari)' : 'var(--font-display)' }}
          >
            {isHindi ? 'श्री माँ भद्रकाली मंडली की पावन यात्रा' : 'The Sacred Legacy of Shree Maa Bhadrakali Mandali'}
          </h2>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            {isHindi
              ? 'माँ भगवती एवं भगवान देवाधिदेव महादेव के पावन चरणों में समर्पित, हमारी मंडली ने विगत 18 वर्षों में उत्तर भारत भर में शुद्ध लाइव संगीत और पूर्ण वैदिक मर्यादा के साथ अविरल भक्ति ज्योत प्रज्ज्वलित रखी है।'
              : 'Founded with unconditional devotion to Maa Durga and Lord Mahadeva, our Mandali has carried the divine light of unbroken devotion across North India for over 18 years. Every bhajan is rendered strictly with pure live instruments and deep Vedic respect.'}
          </p>
        </div>

        {/* Narrative & Values Grid (Infographic Cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#170e0a] border border-amber-900/40 hover:border-amber-700/60 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center text-stone-950 font-bold mb-4 shadow-md font-mono text-lg">
                18+
              </div>
              <h3 className="text-lg font-bold text-amber-100 mb-2">
                {isHindi ? '18+ वर्षों की भक्ति यात्रा' : 'Our Spiritual Journey'}
              </h3>
              <p className="text-stone-300 text-sm leading-relaxed mb-4">
                {isHindi
                  ? 'वर्ष 2008 में एक छोटे से पारिवारिक कीर्तन से शुरू होकर आज माँ भद्रकाली मंडली फरीदाबाद एवं दिल्ली (NCR) की अग्रणी व सर्वाधिक प्रतिष्ठित जागरण मंडलियों में स्थापित है। फरीदाबाद, दिल्ली, पंजाब, हरियाणा एवं उत्तर भारत में 2,450 से अधिक सफल आयोजन।'
                  : 'What began as a quiet family kirtan group in 2008 has blossomed into one of Faridabad and Delhi’s most revered Jagran Mandalis, performing across Faridabad, Delhi NCR, Punjab, Haryana, Rajasthan, and beyond.'}
              </p>
            </div>
            <div className="pt-4 border-t border-amber-950/80 flex items-center gap-2 text-xs text-amber-300 font-medium">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{isHindi ? '2,450+ सफल पावन रात्रियां' : 'Over 2,450 nights of uninterrupted devotion'}</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#170e0a] border border-amber-900/40 hover:border-amber-700/60 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#990000] to-orange-500 flex items-center justify-center text-white mb-4 shadow-md">
                <Heart className="w-6 h-6 fill-current" />
              </div>
              <h3 className="text-lg font-bold text-amber-100 mb-2">
                {isHindi ? 'माँ दुर्गा एवं शिव की अटूट भक्ति' : 'Devotion to Maa Durga & Shiva'}
              </h3>
              <p className="text-stone-300 text-sm leading-relaxed mb-4">
                {isHindi
                  ? 'हमारा दृढ़ विश्वास है कि जागरण केवल मनोरंजन नहीं बल्कि आद्या शक्ति का सजीव आह्वान है। कार्यक्रम के दिन हमारे सभी कलाकार पूर्ण सात्विक उपवास, शुद्ध शाकाहार और पूर्ण पवित्रता का पालन करते हैं।'
                  : 'We believe a Jagran is an invocation of Adi Shakti. Our troupe strictly observes sattvic fast on event days, maintaining pure vegetarian conduct and deep spiritual sincerity.'}
              </p>
            </div>
            <div className="pt-4 border-t border-amber-950/80 flex items-center gap-2 text-xs text-amber-300 font-medium">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{isHindi ? 'पूर्ण सात्विक नियम व शास्त्रोक्त विधि' : 'Pure Sattvic protocol & Shastrokta Vidhi'}</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#170e0a] border border-amber-900/40 hover:border-amber-700/60 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center text-stone-950 mb-4 shadow-md">
                <Music className="w-6 h-6 text-stone-950" />
              </div>
              <h3 className="text-lg font-bold text-amber-100 mb-2">
                {isHindi ? '100% लाइव विशुद्ध वाद्ययंत्र' : '100% Live Authentic Music'}
              </h3>
              <p className="text-stone-300 text-sm leading-relaxed mb-4">
                {isHindi
                  ? 'कोई रिकॉर्डेड ट्रैक या कराओके नहीं। पंजाब ढोलक, तबला, चिमटा, स्केल-चेंजर हारमोनियम और रोलैंड ऑक्टापैड की गूंजती थाप भक्तों को प्रातः 5 बजे महा आरती तक झूमने पर विवश कर देती है।'
                  : 'Zero recorded karaoke loops. Master Dholak, Tabla, Chimta, Harmonium, and Octapad performers create an electrifying spiritual resonance that keeps devotees chanting till 5 AM.'}
              </p>
            </div>
            <div className="pt-4 border-t border-amber-950/80 flex items-center gap-2 text-xs text-amber-300 font-medium">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{isHindi ? 'विशुद्ध शास्त्रीय राग आधारित भेंटें' : 'True Hindustani Raga-based bhents'}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
