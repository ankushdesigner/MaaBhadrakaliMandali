import React, { useState, useEffect } from 'react';
import { MANDALI_INFO, MANDALI_LOGO_URL } from '../data/mandaliData';
import { EventType } from '../types';
import { Language } from '../data/translations';
import {
  X,
  Calendar,
  MapPin,
  Users,
  Phone,
  User,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Flame,
  Clock,
  Music,
  ShieldCheck,
  Send
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BookingFlowModalProps {
  isOpen: boolean;
  language: Language;
  initialEventType?: EventType;
  initialDate?: string;
  onClose: () => void;
}

interface StepInfo {
  number: number;
  labelEn: string;
  labelHi: string;
  subEn: string;
  subHi: string;
}

const STEPS: StepInfo[] = [
  {
    number: 1,
    labelEn: 'Ceremony',
    labelHi: 'समारोह',
    subEn: 'Select Type',
    subHi: 'प्रकार चुनें'
  },
  {
    number: 2,
    labelEn: 'Select Date',
    labelHi: 'तिथि चयन',
    subEn: 'Date & City',
    subHi: 'दिनांक व शहर'
  },
  {
    number: 3,
    labelEn: 'Host Details',
    labelHi: 'यजमान विवरण',
    subEn: 'Contact Info',
    subHi: 'संपर्क सूत्र'
  },
  {
    number: 4,
    labelEn: 'WhatsApp Confirm',
    labelHi: 'व्हाट्सएप पुष्टि',
    subEn: 'Instant Lock',
    subHi: 'तुरंत पुष्टि'
  }
];

export const BookingFlowModal: React.FC<BookingFlowModalProps> = ({
  isOpen,
  language,
  initialEventType = 'Mata Ka Jagran',
  initialDate = '2026-11-15',
  onClose
}) => {
  const isHindi = language === 'hi';

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [eventType, setEventType] = useState<EventType>(initialEventType);
  const [eventDate, setEventDate] = useState<string>(initialDate);
  const [city, setCity] = useState<string>('Delhi NCR');
  const [venue, setVenue] = useState<string>('');
  const [timingPreference, setTimingPreference] = useState<string>('Evening / Overnight');
  const [devoteesCount, setDevoteesCount] = useState<string>('300–600 Devotees');
  const [hostName, setHostName] = useState<string>('');
  const [hostPhone, setHostPhone] = useState<string>('');
  const [selectedJhakis, setSelectedJhakis] = useState<string[]>([
    'Shiva-Parvati Tandav',
    'Radha-Krishna Phoolon Ki Holi'
  ]);
  const [specialNotes, setSpecialNotes] = useState<string>('');
  const [bookingRef, setBookingRef] = useState<string>('');

  // Sync props when opening
  useEffect(() => {
    if (initialEventType) setEventType(initialEventType);
    if (initialDate) setEventDate(initialDate);
  }, [initialEventType, initialDate]);

  // Generate Reference ID on load
  useEffect(() => {
    if (!bookingRef) {
      setBookingRef(`MBM-${Math.floor(100000 + Math.random() * 900000)}`);
    }
  }, [bookingRef]);

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const progressPercent = ((currentStep - 1) / (STEPS.length - 1)) * 100;

  const toggleJhanki = (jhanki: string) => {
    if (selectedJhakis.includes(jhanki)) {
      setSelectedJhakis(selectedJhakis.filter((j) => j !== jhanki));
    } else {
      setSelectedJhakis([...selectedJhakis, jhanki]);
    }
  };

  const handleNextStep = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleConfirmOnWhatsApp = () => {
    const text = `*Jai Mata Di! New Booking Request - ${MANDALI_INFO.name}*
*Booking Ref ID:* ${bookingRef}
*Sacred Ceremony:* ${eventType}
*Preferred Date:* ${eventDate}
*Preferred Time:* ${timingPreference}
*City / Region:* ${city} ${venue ? `(${venue})` : ''}
*Estimated Gathering:* ${devoteesCount}
*Selected Jhakis:* ${selectedJhakis.length > 0 ? selectedJhakis.join(', ') : 'Mandali Traditional Choice'}
*Yajman / Host:* ${hostName || 'Devotee Family'}
*Contact Phone:* ${hostPhone || 'Direct WhatsApp'}
*Notes / Wishes:* ${specialNotes || 'None'}

Please confirm date availability and share complete booking details. Jai Mata Di!`;

    const encoded = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${MANDALI_INFO.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encoded}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#140c08] border-2 border-amber-500/60 rounded-3xl shadow-2xl shadow-amber-950/80 flex flex-col max-h-[94vh] overflow-hidden text-stone-200">
        {/* Subtle Decorative Background Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-red-600/10 blur-[100px] rounded-full pointer-events-none" />

        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-[#1c0e08] via-[#160a05] to-[#1c0e08] border-b border-amber-900/60 shrink-0 relative z-10">
          <div className="flex items-center gap-3">
            <img
              src={MANDALI_LOGO_URL}
              alt="Logo"
              className="w-9 h-9 rounded-full border border-amber-400 shadow-md ring-2 ring-amber-500/40"
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  {isHindi ? 'ऑनलाइन पावन बुकिंग' : 'Sacred Booking Flow'}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono">
                  {bookingRef}
                </span>
              </div>
              <h2
                className="text-base sm:text-lg font-bold text-white leading-tight"
                style={{ fontFamily: isHindi ? 'var(--font-devanagari)' : 'var(--font-display)' }}
              >
                {isHindi ? 'श्री माँ भद्रकाली मंडली आरक्षण' : 'Shree Maa Bhadrakali Mandali Reservation'}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="p-2 rounded-xl text-stone-400 hover:text-white hover:bg-stone-800/80 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ============================================================ */}
        {/* VISUAL PROGRESS BAR SECTION (Selecting a date to WhatsApp confirm) */}
        {/* ============================================================ */}
        <div className="px-6 pt-5 pb-4 bg-[#110805] border-b border-amber-950/80 shrink-0 relative z-10">
          {/* Progress Percent & Title */}
          <div className="flex items-center justify-between text-xs mb-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="font-semibold text-amber-300">
                {isHindi
                  ? `चरण ${currentStep} / ${STEPS.length}: ${STEPS[currentStep - 1].labelHi}`
                  : `Step ${currentStep} of ${STEPS.length}: ${STEPS[currentStep - 1].labelEn}`}
              </span>
            </div>
            <span className="text-stone-400 font-mono text-[11px]">
              {Math.round(progressPercent)}% {isHindi ? 'पूर्ण' : 'Completed'}
            </span>
          </div>

          {/* Continuous Progress Bar Track with Nodes */}
          <div className="relative my-3 px-2">
            {/* Background Track Line */}
            <div className="absolute top-1/2 left-4 right-4 -translate-y-1/2 h-1.5 bg-stone-800 rounded-full z-0" />

            {/* Filled Animated Gradient Progress Line */}
            <div
              className="absolute top-1/2 left-4 -translate-y-1/2 h-1.5 bg-gradient-to-r from-[#990000] via-[#FF9933] to-[#FFD700] rounded-full z-0 transition-all duration-500 shadow-[0_0_12px_rgba(255,153,51,0.6)]"
              style={{ width: `calc(${progressPercent}% * 0.94)` }}
            />

            {/* Step Indicators */}
            <div className="relative z-10 flex items-center justify-between">
              {STEPS.map((step) => {
                const isCompleted = currentStep > step.number;
                const isActive = currentStep === step.number;

                return (
                  <button
                    key={step.number}
                    onClick={() => {
                      // Allow jumping to already completed steps or current
                      if (step.number <= currentStep) {
                        setCurrentStep(step.number);
                      }
                    }}
                    disabled={step.number > currentStep}
                    className="flex flex-col items-center group focus:outline-none"
                  >
                    {/* Circle Node */}
                    <div
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 border-2 ${
                        isCompleted
                          ? 'bg-emerald-600 text-white border-emerald-400 shadow-md shadow-emerald-950 scale-100 cursor-pointer'
                          : isActive
                          ? 'bg-gradient-to-tr from-amber-400 via-amber-300 to-amber-500 text-stone-950 border-amber-200 ring-4 ring-amber-400/40 shadow-lg shadow-amber-950 scale-110'
                          : 'bg-stone-900 text-stone-500 border-stone-800'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : (
                        <span>{step.number}</span>
                      )}
                    </div>

                    {/* Step Label */}
                    <div className="mt-1.5 text-center">
                      <span
                        className={`block text-[11px] sm:text-xs font-bold leading-tight ${
                          isActive
                            ? 'text-amber-300'
                            : isCompleted
                            ? 'text-stone-300'
                            : 'text-stone-500'
                        }`}
                      >
                        {isHindi ? step.labelHi : step.labelEn}
                      </span>
                      <span className="hidden sm:block text-[10px] text-stone-500">
                        {isHindi ? step.subHi : step.subEn}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 relative z-10">
          {/* ============================================================ */}
          {/* STEP 1: Select Sacred Ceremony */}
          {/* ============================================================ */}
          {currentStep === 1 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="border-b border-amber-950/80 pb-3">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Flame className="w-5 h-5 text-amber-400 animate-diya" />
                  <span>{isHindi ? 'चरण 1: पावन समारोह का चयन करें' : 'Step 1: Choose the Divine Ceremony'}</span>
                </h3>
                <p className="text-xs text-stone-400 mt-1">
                  {isHindi
                    ? 'अपनी पारिवारिक मन्नत अथवा मांगलिक प्रसंग के अनुसार उचित भक्ति अनुष्ठान चुनें।'
                    : 'Select the sacred event format best suited for your family vow or festive occasion.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  {
                    type: 'Mata Ka Jagran' as EventType,
                    badge: isHindi ? 'अखंड रात्रि जागरण' : 'Full Night Vigil',
                    descEn: 'Full night (9:00 PM – 5:30 AM), Akhand Jyot, traditional Bhents, Tara Rani Amar Katha & Morning Aarti.',
                    descHi: 'पूरी रात (रात्रि 9 से प्रातः 5:30), अखंड ज्योत, पारंपरिक भेंटें, तारा रानी की अमर कथा एवं प्रातः महाआरती।',
                    recommended: true
                  },
                  {
                    type: 'Mata Ki Chowki' as EventType,
                    badge: isHindi ? 'सर्वाधिक लोकप्रिय' : 'Most Popular (4 Hrs)',
                    descEn: 'High-energy 4 hours (6:30 PM – 10:30 PM), Phoolon Ki Holi, Chunri Chadhav, Bhog & Ardas.',
                    descHi: '4 घंटे का ऊर्जावान महाउत्सव (शाम 6:30 से 10:30), फूलों की होली, चुनरी चढ़ाव, भोग एवं अरदास।'
                  },
                  {
                    type: 'Bhajan Sandhya & Kirtan' as EventType,
                    badge: isHindi ? 'शास्त्रीय संकीर्तन' : 'Classical Sankirtan',
                    descEn: 'Serene 3 hours of classical bhajans, Ram Stuti, Meerabai & Kabir pads, flute & harmonium.',
                    descHi: '3 घंटे का शांत, शास्त्रीय भक्ति रस, राम स्तुति, मीरा-कबीर पद, बांसुरी एवं हारमोनियम संगत।'
                  },
                  {
                    type: 'Sai Sandhya & Shiv Jagran' as EventType,
                    badge: isHindi ? 'विशेष थीम जागरण' : 'Thematic Night',
                    descEn: 'Thematic devotion with live Damru rhythm, Shiva Tandav presentation, and deep spiritual chants.',
                    descHi: 'विशेष थीम आयोजन, डमरू वादन, शिव तांडव प्रस्तुति एवं दिव्य मंत्रोच्चार।'
                  }
                ].map((item) => {
                  const isSelected = eventType === item.type;
                  return (
                    <button
                      type="button"
                      key={item.type}
                      onClick={() => setEventType(item.type)}
                      className={`p-4 rounded-2xl text-left border-2 transition-all relative flex flex-col justify-between ${
                        isSelected
                          ? 'bg-gradient-to-br from-amber-950/80 to-[#220c05] border-amber-400 ring-2 ring-amber-400/40 shadow-xl'
                          : 'bg-[#180e0a] border-amber-950/80 hover:border-amber-700/60 hover:bg-[#1f110c]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span
                            className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                              isSelected
                                ? 'bg-amber-400 text-stone-950 border-amber-300'
                                : 'bg-stone-900 text-stone-400 border-amber-950'
                            }`}
                          >
                            {item.badge}
                          </span>
                          {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-400" />}
                        </div>

                        <h4 className="text-base font-bold text-white mb-1.5">{item.type}</h4>
                        <p className="text-xs text-stone-300 leading-relaxed">
                          {isHindi ? item.descHi : item.descEn}
                        </p>
                      </div>

                      <div className="pt-3 mt-3 border-t border-amber-950 flex items-center justify-between text-[11px]">
                        <span className="text-amber-400/90 font-medium">
                          {isHindi ? 'पूर्ण वाद्यवृंद सहित' : 'Complete Live Orchestra'}
                        </span>
                        <span className={isSelected ? 'text-amber-300 font-bold' : 'text-stone-500'}>
                          {isSelected ? (isHindi ? '✓ चयनित' : '✓ Selected') : (isHindi ? 'चुनें' : 'Select')}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ============================================================ */}
          {/* STEP 2: Select Date & Venue */}
          {/* ============================================================ */}
          {currentStep === 2 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="border-b border-amber-950/80 pb-3">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-amber-400" />
                  <span>{isHindi ? 'चरण 2: शुभ तिथि एवं स्थान चुनें' : 'Step 2: Select Auspicious Date & Venue'}</span>
                </h3>
                <p className="text-xs text-stone-400 mt-1">
                  {isHindi
                    ? 'जिस तिथि पर आप मंडली की उपलब्धता सुरक्षित करना चाहते हैं, उसे चुनें।'
                    : 'Select the sacred date and city where the ceremony will be hosted.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Date Picker Input */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-amber-200 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                    <span>{isHindi ? 'शुभ तिथि (Event Date)' : 'Auspicious Date *'}</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-stone-900 border border-amber-800/60 text-white text-sm focus:border-amber-400 focus:ring-1 focus:ring-amber-400 outline-none font-mono"
                  />
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="text-[10px] text-stone-400">{isHindi ? 'शीघ्र चयन:' : 'Quick Select:'}</span>
                    {[
                      { label: 'Oct 31 (Navratri)', date: '2026-10-31' },
                      { label: 'Nov 04 (Dev Diwali)', date: '2026-11-04' },
                      { label: 'Nov 12 (Purnima)', date: '2026-11-12' },
                      { label: 'Nov 20 (Ekadashi)', date: '2026-11-20' }
                    ].map((d) => (
                      <button
                        type="button"
                        key={d.date}
                        onClick={() => setEventDate(d.date)}
                        className={`text-[10px] px-2 py-0.5 rounded border transition-colors ${
                          eventDate === d.date
                            ? 'bg-amber-400 text-stone-950 border-amber-400 font-bold'
                            : 'bg-stone-900/80 text-stone-300 border-amber-950 hover:border-amber-700'
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* City / State Region */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-amber-200 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span>{isHindi ? 'शहर / क्षेत्र (City / Region) *' : 'City / Region *'}</span>
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-stone-900 border border-amber-800/60 text-white text-sm focus:border-amber-400 focus:ring-1 focus:ring-amber-400 outline-none"
                  >
                    <option value="Faridabad and Delhi">Faridabad and Delhi (Primary Service Hub)</option>
                    <option value="Faridabad">Faridabad</option>
                    <option value="Delhi NCR">Delhi NCR (All Zones)</option>
                    <option value="New Delhi">New Delhi / Central Delhi</option>
                    <option value="North Delhi (Rohini / Pitampura)">North Delhi (Rohini / Pitampura)</option>
                    <option value="East Delhi (Laxmi Nagar / Preet Vihar)">East Delhi (Laxmi Nagar / Preet Vihar)</option>
                    <option value="South Delhi (Saket / GK / Vasant Kunj)">South Delhi (Saket / GK / Vasant Kunj)</option>
                    <option value="Gurugram">Gurugram (Cyber City / Sohna Rd)</option>
                    <option value="Noida & Greater Noida">Noida & Greater Noida</option>
                    <option value="Ghaziabad">Ghaziabad / Indirapuram</option>
                    <option value="Other North India City">Other North India City (Punjab/Haryana/UP)</option>
                  </select>
                </div>

                {/* Venue Name / Locality */}
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-bold text-amber-200">
                    {isHindi ? 'स्थान / बैंक्वेट / मंदिर का नाम (Venue / Landmark)' : 'Specific Venue or Locality (Optional)'}
                  </label>
                  <input
                    type="text"
                    placeholder={isHindi ? 'उदा. अग्रसेन भवन, कम्युनिटी हॉल, निवास स्थान' : 'e.g., Community Hall, Temple Vatika, or Home residence'}
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-900 border border-amber-800/60 text-white text-sm focus:border-amber-400 focus:ring-1 focus:ring-amber-400 outline-none"
                  />
                </div>

                {/* Timing Preference */}
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-xs font-bold text-amber-200 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>{isHindi ? 'समय प्राथमिकता (Timing Slot)' : 'Preferred Time Slot'}</span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      { id: 'Overnight', label: 'Overnight (9 PM – 5 AM)', sub: 'Ideal for Jagran' },
                      { id: 'Evening', label: 'Evening (6:30 PM – 10:30 PM)', sub: 'Ideal for Chowki' },
                      { id: 'Afternoon', label: 'Afternoon (3 PM – 7 PM)', sub: 'Ideal for Kirtan' }
                    ].map((slot) => (
                      <button
                        type="button"
                        key={slot.id}
                        onClick={() => setTimingPreference(slot.id)}
                        className={`p-2.5 rounded-xl text-left border text-xs transition-colors ${
                          timingPreference === slot.id
                            ? 'bg-amber-950/70 border-amber-400 text-white font-semibold'
                            : 'bg-stone-900 text-stone-300 border-amber-950 hover:border-amber-800'
                        }`}
                      >
                        <span className="block font-medium">{slot.label}</span>
                        <span className="text-[10px] text-stone-400">{slot.sub}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================ */}
          {/* STEP 3: Host & Gathering Details */}
          {/* ============================================================ */}
          {currentStep === 3 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="border-b border-amber-950/80 pb-3">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <User className="w-5 h-5 text-amber-400" />
                  <span>{isHindi ? 'चरण 3: यजमान एवं आयोजन विवरण' : 'Step 3: Devotee & Gathering Information'}</span>
                </h3>
                <p className="text-xs text-stone-400 mt-1">
                  {isHindi
                    ? 'यजमान परिवार का नाम एवं संपर्क नंबर प्रदान करें ताकि व्यवस्था अनुसार तैयारी की जा सके।'
                    : 'Provide the host contact details to tailor the sound wattage and stage crew.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Host Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-amber-200">
                    {isHindi ? 'यजमान / मुख्य आयोजक का नाम *' : 'Yajman / Host Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={isHindi ? 'उदा. श्री राजेश शर्मा' : 'e.g. Rajesh Sharma'}
                    value={hostName}
                    onChange={(e) => setHostName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-900 border border-amber-800/60 text-white text-sm focus:border-amber-400 outline-none"
                  />
                </div>

                {/* Host Phone */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-amber-200">
                    {isHindi ? 'मोबाइल / व्हाट्सएप नंबर *' : 'Mobile / WhatsApp Number *'}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    value={hostPhone}
                    onChange={(e) => setHostPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-900 border border-amber-800/60 text-white text-sm focus:border-amber-400 outline-none font-mono"
                  />
                </div>

                {/* Estimated Gathering */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-bold text-amber-200 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-amber-400" />
                    <span>{isHindi ? 'अनुमानित भक्तजन संख्या (Devotees Gathering)' : 'Estimated Devotees Gathering'}</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {['50–200 Devotees', '200–500 Devotees', '500–1,000 Devotees', '1,000+ Devotees'].map((cnt) => (
                      <button
                        type="button"
                        key={cnt}
                        onClick={() => setDevoteesCount(cnt)}
                        className={`p-2 rounded-xl text-center text-xs border transition-all ${
                          devoteesCount === cnt
                            ? 'bg-amber-400 text-stone-950 font-bold border-amber-300 shadow-sm'
                            : 'bg-stone-900 text-stone-300 border-amber-950 hover:border-amber-800'
                        }`}
                      >
                        {cnt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Jhakis Selection */}
                <div className="space-y-2 sm:col-span-2 pt-2">
                  <label className="text-xs font-bold text-amber-200 flex items-center justify-between">
                    <span>{isHindi ? 'झांकी विकल्प (Divine Jhakis Preference)' : 'Preferred Divine Jhakis'}</span>
                    <span className="text-[11px] text-stone-400 font-normal">
                      {isHindi ? 'चयन करें' : 'Select all that apply'}
                    </span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {[
                      { name: 'Shiva-Parvati Tandav', desc: 'Live damru, trident & divine tandav' },
                      { name: 'Radha-Krishna Phoolon Ki Holi', desc: 'Joyous flower showers with devotees' },
                      { name: 'Mahakali Roudra Swaroop', desc: 'Powerful avatar of divine protection' },
                      { name: 'Shree Hanuman Ji Bhakti', desc: 'Devotee salutation & Gada blessing' }
                    ].map((jhanki) => {
                      const isSelected = selectedJhakis.includes(jhanki.name);
                      return (
                        <button
                          type="button"
                          key={jhanki.name}
                          onClick={() => toggleJhanki(jhanki.name)}
                          className={`p-2.5 rounded-xl text-left border flex items-start gap-2.5 transition-colors ${
                            isSelected
                              ? 'bg-amber-950/60 border-amber-400 text-white'
                              : 'bg-stone-900/60 border-amber-950/70 text-stone-400 hover:border-amber-800'
                          }`}
                        >
                          <div
                            className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 border ${
                              isSelected
                                ? 'bg-amber-400 text-stone-950 border-amber-400'
                                : 'border-stone-600'
                            }`}
                          >
                            {isSelected && <span className="text-[10px] font-bold">✓</span>}
                          </div>
                          <div>
                            <span className="block text-xs font-bold text-stone-200">{jhanki.name}</span>
                            <span className="block text-[10px] text-stone-400">{jhanki.desc}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Special Requests */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-bold text-amber-200">
                    {isHindi ? 'विशेष मन्नत अथवा टिप्पणी (Special Requests / Notes)' : 'Special Requests or Family Vows (Optional)'}
                  </label>
                  <textarea
                    rows={2}
                    placeholder={isHindi ? 'उदा. विशेष भजन अथवा विशिष्ट समय आवश्यकता...' : 'e.g., Any specific bhajan request or early setup requirement...'}
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl bg-stone-900 border border-amber-800/60 text-white text-xs focus:border-amber-400 outline-none resize-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ============================================================ */}
          {/* STEP 4: Confirm Booking via WhatsApp */}
          {/* ============================================================ */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-amber-950/80 pb-3">
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{isHindi ? 'अंतिम चरण: व्हाट्सएप पुष्टि' : 'Final Step: WhatsApp Confirmation'}</span>
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">
                  {isHindi ? 'बुकिंग विवरण समीक्षा एवं तुरंत पुष्टि' : 'Review Booking Summary & Confirm via WhatsApp'}
                </h3>
                <p className="text-xs text-stone-300 mt-1">
                  {isHindi
                    ? 'नीचे दिए गए हरे बटन पर क्लिक करके मंडली के आधिकारिक व्हाट्सएप पर तुरंत बुकिंग विवरण भेजें।'
                    : 'Click the button below to send your sacred booking request directly to our official WhatsApp coordinator.'}
                </p>
              </div>

              {/* Summary Card */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-[#200e07] via-[#160904] to-[#120502] border-2 border-amber-500/70 shadow-xl relative overflow-hidden">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-amber-900/60">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={MANDALI_LOGO_URL}
                      alt="Logo"
                      className="w-8 h-8 rounded-full border border-amber-400"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="text-xs font-bold text-amber-300 block">{MANDALI_INFO.name}</span>
                      <span className="text-[10px] text-stone-400">Ref: {bookingRef}</span>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40 text-xs font-bold">
                    {eventType}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs mb-4">
                  <div className="p-2.5 rounded-xl bg-black/40 border border-amber-950">
                    <span className="text-stone-400 block text-[10px]">Auspicious Date:</span>
                    <strong className="text-amber-300 font-mono text-sm block mt-0.5">{eventDate}</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-black/40 border border-amber-950">
                    <span className="text-stone-400 block text-[10px]">Location:</span>
                    <strong className="text-white block mt-0.5 truncate">{city}</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-black/40 border border-amber-950">
                    <span className="text-stone-400 block text-[10px]">Timing Slot:</span>
                    <strong className="text-white block mt-0.5">{timingPreference}</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-black/40 border border-amber-950">
                    <span className="text-stone-400 block text-[10px]">Host Name:</span>
                    <strong className="text-white block mt-0.5">{hostName || 'Devotee Family'}</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-black/40 border border-amber-950">
                    <span className="text-stone-400 block text-[10px]">Phone:</span>
                    <strong className="text-white font-mono block mt-0.5">{hostPhone || 'Direct WhatsApp'}</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-black/40 border border-amber-950">
                    <span className="text-stone-400 block text-[10px]">Gathering:</span>
                    <strong className="text-amber-200 block mt-0.5">{devoteesCount}</strong>
                  </div>
                </div>

                {/* Included Gurantees */}
                <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-[11px] text-stone-300 pt-3 border-t border-amber-950">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Pure Vedic Maryada</span>
                  </span>
                  <span className="flex items-center gap-1 text-amber-300">
                    <Flame className="w-3.5 h-3.5" />
                    <span>Akhand Jyot Coordination</span>
                  </span>
                  <span className="flex items-center gap-1 text-stone-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>100% Punctual Setup Guarantee</span>
                  </span>
                </div>
              </div>

              {/* Big WhatsApp CTA Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleConfirmOnWhatsApp}
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-600 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold text-base sm:text-lg shadow-xl shadow-emerald-950/80 hover:shadow-emerald-600/40 transition-all flex items-center justify-center gap-3 active:scale-[0.99] border border-emerald-400/50 group ring-2 ring-emerald-500/30"
                >
                  <WhatsAppIcon className="w-6 h-6 fill-white group-hover:scale-110 transition-transform drop-shadow-sm" />
                  <span>
                    {isHindi ? 'व्हाट्सएप पर तुरंत पुष्टि करें (Send via WhatsApp)' : 'Confirm & Send Request via WhatsApp'}
                  </span>
                  <Send className="w-5 h-5 ml-1" />
                </button>
                <div className="mt-3 p-3 rounded-xl bg-amber-950/40 border border-amber-900/50 text-[11px] text-stone-300">
                  <span className="text-amber-300 font-bold block mb-1">
                    {isHindi ? '📞 सीधे बात करें (समन्वयक दल):' : '📞 Call Mandali Coordinators Directly:'}
                  </span>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-stone-300">
                    <span>Ankush Sharma: <strong className="text-white font-mono">8411862244</strong></span>
                    <span>Radheyshyam Chauhan Ji: <strong className="text-white font-mono">8800261530</strong></span>
                    <span>Sunil Dhiman: <strong className="text-white font-mono">9310083998</strong></span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Navigation Controls */}
        <div className="flex items-center justify-between p-4 bg-[#1a0f0a] border-t border-amber-900/60 shrink-0">
          <div>
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handlePrevStep}
                className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-white border border-amber-950 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{isHindi ? 'पिछला चरण' : 'Previous Step'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-stone-400 hover:text-white text-xs font-semibold transition-colors"
              >
                {isHindi ? 'रद्द करें' : 'Cancel'}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-stone-400 hidden sm:inline">
              {isHindi ? `चरण ${currentStep} of 4` : `Step ${currentStep} of 4`}
            </span>

            {currentStep < 4 ? (
              <button
                type="button"
                onClick={() => handleNextStep()}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-1.5 active:scale-95"
              >
                <span>{isHindi ? 'अगला चरण' : 'Next Step'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirmOnWhatsApp}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-1.5 active:scale-95"
              >
                <WhatsAppIcon className="w-4 h-4 fill-white" />
                <span>{isHindi ? 'व्हाट्सएप भेजें' : 'Send WhatsApp'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
