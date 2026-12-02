import React, { useState } from 'react';
import { PACKAGE_TIERS, MANDALI_INFO } from '../data/mandaliData';
import { EventType, PackageTier } from '../types';
import { Check, Calendar, MapPin, Users, Phone, Mail, User, Sparkles, Send, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BookingPackagesSectionProps {
  initialEventType?: EventType;
  initialDate?: string;
  onDownloadBrochure: () => void;
}

export const BookingPackagesSection: React.FC<BookingPackagesSectionProps> = ({
  initialEventType = 'Mata Ka Jagran',
  initialDate,
  onDownloadBrochure
}) => {
  // Multi-step booking state
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [eventType, setEventType] = useState<EventType>(initialEventType);
  const [selectedTier, setSelectedTier] = useState<'basic' | 'standard' | 'grand'>('standard');
  const [eventDate, setEventDate] = useState<string>(initialDate || '2026-11-15');
  const [city, setCity] = useState<string>('Delhi NCR');

  React.useEffect(() => {
    if (initialDate) {
      setEventDate(initialDate);
    }
  }, [initialDate]);

  React.useEffect(() => {
    if (initialEventType) {
      setEventType(initialEventType);
    }
  }, [initialEventType]);
  const [venueName, setVenueName] = useState<string>('');
  const [devoteesCount, setDevoteesCount] = useState<string>('300-600 Devotees');
  const [selectedJhakis, setSelectedJhakis] = useState<string[]>([
    'Shiva-Parvati Tandav',
    'Radha-Krishna Phoolon Ki Holi'
  ]);
  const [hostName, setHostName] = useState<string>('');
  const [hostPhone, setHostPhone] = useState<string>('');
  const [hostEmail, setHostEmail] = useState<string>('');
  const [specialNotes, setSpecialNotes] = useState<string>('');

  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [bookingRef, setBookingRef] = useState<string>('');

  const toggleJhanki = (jhankiName: string) => {
    if (selectedJhakis.includes(jhankiName)) {
      setSelectedJhakis(selectedJhakis.filter((j) => j !== jhankiName));
    } else {
      setSelectedJhakis([...selectedJhakis, jhankiName]);
    }
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      // Final submission
      const generatedRef = `MBM-${Date.now().toString().slice(-6)}`;
      setBookingRef(generatedRef);
      setIsSubmitted(true);
    }
  };

  const activePackage = PACKAGE_TIERS.find((p) => p.id === selectedTier) || PACKAGE_TIERS[1];

  const handleWhatsAppConfirmation = () => {
    const text = `*Jai Mata Di! New Booking Request - Shree Maa Bhadrakali Mandali*
*Booking Ref:* ${bookingRef || 'MBM-NEW'}
*Event Type:* ${eventType}
*Preferred Date:* ${eventDate}
*Location/City:* ${city} ${venueName ? `(${venueName})` : ''}
*Package Tier:* ${activePackage.name} (${activePackage.approxBudget})
*Estimated Devotees:* ${devoteesCount}
*Selected Jhakis:* ${selectedJhakis.join(', ') || 'None selected'}
*Host Name:* ${hostName}
*Phone:* ${hostPhone}
*Email:* ${hostEmail || 'Not specified'}
*Notes:* ${specialNotes || 'None'}

Please confirm availability and share final quote.`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${MANDALI_INFO.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="packages" className="py-20 bg-[#0c0706] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Transparent Pricing & Reservation</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Curated Devotional Packages & Instant Booking
          </h2>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            Choose from our three time-tested packages or customize your sound wattage, darbar
            dimensions, and live Jhanki skits with our 4-step reservation form.
          </p>
        </div>

        {/* 3 Packages Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20 items-stretch">
          {PACKAGE_TIERS.map((pkg: PackageTier) => {
            const isSelected = selectedTier === pkg.id;

            return (
              <div
                key={pkg.id}
                className={`relative rounded-3xl p-7 transition-all flex flex-col justify-between ${
                  pkg.popular
                    ? 'bg-gradient-to-b from-[#25120a] to-[#170a05] border-2 border-amber-500 shadow-2xl shadow-amber-950/80 scale-[1.02]'
                    : 'bg-[#150c08] border border-amber-900/40 hover:border-amber-700/60'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#990000] via-amber-600 to-amber-500 text-white text-xs font-bold shadow tracking-wide">
                    ★ Most Requested by Devotees
                  </div>
                )}

                <div>
                  <div className="mb-4">
                    <h3
                      className="text-2xl font-bold text-white"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-amber-300 font-medium mt-0.5">{pkg.subname}</p>
                  </div>

                  <div className="mb-6 p-4 rounded-xl bg-black/40 border border-amber-950">
                    <div className="text-2xl sm:text-3xl font-extrabold text-amber-300 font-mono tabular-nums">
                      {pkg.approxBudget}
                    </div>
                    <span className="text-[11px] text-stone-400 mt-1 block">
                      All-Inclusive (Instruments, Sound, Darbar & Artists)
                    </span>
                  </div>

                  {/* High level specifications */}
                  <div className="space-y-2 mb-6 text-xs text-stone-300 pb-5 border-b border-amber-950">
                    <div className="flex items-center justify-between">
                      <span className="text-stone-400">Orchestra & Artists:</span>
                      <strong className="text-amber-200">{pkg.artistsCount}</strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-stone-400">Audio System:</span>
                      <strong className="text-amber-200">{pkg.audioWattage}</strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-stone-400">Temple Darbar:</span>
                      <strong className="text-amber-200">{pkg.darbarSize}</strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-stone-400">Included Jhakis:</span>
                      <strong className="text-amber-200">{pkg.jhakisCount}</strong>
                    </div>
                  </div>

                  {/* Feature list */}
                  <ul className="space-y-2.5 mb-8 text-xs text-stone-300">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setSelectedTier(pkg.id);
                      const bookingFormElement = document.getElementById('booking-form');
                      if (bookingFormElement) {
                        bookingFormElement.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className={`w-full py-3 text-xs sm:text-sm font-bold rounded-xl transition-all active:scale-95 ${
                      isSelected
                        ? 'bg-amber-400 text-stone-950 shadow-md ring-2 ring-amber-300'
                        : 'bg-stone-900 hover:bg-stone-800 text-amber-300 border border-amber-800/50'
                    }`}
                  >
                    {isSelected ? '✓ Selected in Form Below' : `Select ${pkg.name}`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Multi-Step Interactive Booking Engine */}
        <div
          id="booking-form"
          className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-b from-[#180e0a] to-[#120805] border border-amber-600/50 p-6 sm:p-10 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 blur-[90px] rounded-full pointer-events-none" />

          {/* Form Header */}
          <div className="text-center mb-8 relative z-10">
            <h3
              className="text-2xl sm:text-3xl font-bold text-white mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Direct Mandali Reservation Form
            </h3>
            <p className="text-stone-400 text-xs sm:text-sm">
              Lock in your holy dates with priority availability and instant WhatsApp confirmation.
            </p>

            {/* Stepper progress indicator */}
            {!isSubmitted && (
              <div className="flex items-center justify-center gap-2 sm:gap-4 mt-6">
                {[
                  { step: 1, title: 'Event Type' },
                  { step: 2, title: 'Date & Venue' },
                  { step: 3, title: 'Package & Jhakis' },
                  { step: 4, title: 'Host Details' },
                ].map((s) => (
                  <div key={s.step} className="flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                        currentStep === s.step
                          ? 'bg-amber-400 text-stone-950 shadow'
                          : currentStep > s.step
                          ? 'bg-emerald-600 text-white'
                          : 'bg-stone-800 text-stone-400'
                      }`}
                    >
                      {currentStep > s.step ? '✓' : s.step}
                    </div>
                    <span
                      className={`text-xs hidden sm:inline ${
                        currentStep === s.step ? 'text-amber-300 font-semibold' : 'text-stone-500'
                      }`}
                    >
                      {s.title}
                    </span>
                    {s.step < 4 && <span className="text-stone-700 text-xs">·</span>}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Form Content */}
          {!isSubmitted ? (
            <form onSubmit={handleNextStep} className="relative z-10 space-y-6">
              {/* STEP 1: Event Type */}
              {currentStep === 1 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <label className="text-sm font-bold text-amber-200 block">
                    Step 1: Which Divine Ceremony are you planning?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      {
                        type: 'Mata Ka Jagran' as EventType,
                        sub: 'Full night 9 PM to 5 AM with Tara Rani Katha',
                        badge: 'Traditional Overnight'
                      },
                      {
                        type: 'Mata Ki Chowki' as EventType,
                        sub: '3 to 5 hours high-energy evening gathering',
                        badge: 'Most Popular'
                      },
                      {
                        type: 'Bhajan Sandhya & Kirtan' as EventType,
                        sub: 'Peaceful classical music & Naam Sankirtan',
                        badge: 'Serene & Family'
                      },
                      {
                        type: 'Sai Sandhya & Shiv Jagran' as EventType,
                        sub: 'Specialized Deva nights with live Damru & Tandav',
                        badge: 'Thematic'
                      },
                    ].map((item) => (
                      <button
                        type="button"
                        key={item.type}
                        onClick={() => setEventType(item.type)}
                        className={`p-4 rounded-xl text-left border transition-all ${
                          eventType === item.type
                            ? 'bg-amber-950/60 border-amber-400 ring-2 ring-amber-400/40 text-white'
                            : 'bg-stone-900/60 border-amber-950 hover:border-amber-800 text-stone-300'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-base">{item.type}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                            {item.badge}
                          </span>
                        </div>
                        <span className="text-xs text-stone-400">{item.sub}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 2: Date & Venue */}
              {currentStep === 2 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <label className="text-sm font-bold text-amber-200 block">
                    Step 2: When and where will the sacred night be held?
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-stone-300 block mb-1">
                        Preferred Event Date *
                      </label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-amber-400 absolute left-3 top-3" />
                        <input
                          type="date"
                          required
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 bg-stone-900 border border-amber-900/60 rounded-xl text-white text-sm focus:border-amber-400 focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs text-stone-300 block mb-1">
                        City / Region *
                      </label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-amber-400 absolute left-3 top-3" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. New Delhi, Gurugram, Noida, Jaipur"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 bg-stone-900 border border-amber-900/60 rounded-xl text-white text-sm focus:border-amber-400 focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs text-stone-300 block mb-1">
                        Venue Name / Type
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Home Lawn, Banquet Hall, Temple Compound"
                        value={venueName}
                        onChange={(e) => setVenueName(e.target.value)}
                        className="w-full px-4 py-2.5 bg-stone-900 border border-amber-900/60 rounded-xl text-white text-sm focus:border-amber-400 focus:outline-hidden"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-stone-300 block mb-1">
                        Expected Devotees Gathering
                      </label>
                      <div className="relative">
                        <Users className="w-4 h-4 text-amber-400 absolute left-3 top-3" />
                        <select
                          value={devoteesCount}
                          onChange={(e) => setDevoteesCount(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 bg-stone-900 border border-amber-900/60 rounded-xl text-white text-sm focus:border-amber-400 focus:outline-hidden"
                        >
                          <option>50 – 200 Devotees (Intimate Family)</option>
                          <option>200 – 500 Devotees (Community / Society)</option>
                          <option>500 – 1,500 Devotees (Grand Temple Vigils)</option>
                          <option>1,500+ Devotees (Mega Public Mahotsav)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Package Tier & Custom Jhakis */}
              {currentStep === 3 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  <div>
                    <label className="text-sm font-bold text-amber-200 block mb-2">
                      Step 3: Select Package Tier
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {PACKAGE_TIERS.map((pkg) => (
                        <button
                          type="button"
                          key={pkg.id}
                          onClick={() => setSelectedTier(pkg.id)}
                          className={`p-3.5 rounded-xl text-left border transition-all ${
                            selectedTier === pkg.id
                              ? 'bg-amber-950/60 border-amber-400 ring-2 ring-amber-400/50'
                              : 'bg-stone-900/60 border-amber-950 hover:border-amber-800'
                          }`}
                        >
                          <span className="font-bold text-sm text-white block">{pkg.name}</span>
                          <span className="text-xs text-amber-400 font-mono block mt-0.5">
                            {pkg.approxBudget}
                          </span>
                          <span className="text-[11px] text-stone-400 block mt-1">
                            {pkg.darbarSize}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-stone-400 block mb-2">
                      Select Desired Live Theatrical Jhakis:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {[
                        'Shiva-Parvati Tandav (with live damru & conch)',
                        'Radha-Krishna Phoolon Ki Holi (flower shower)',
                        'Maa Mahakali Chandi Avatar (divine protection)',
                        'Flying Hanuman Ji Chola & Lanka Dahan',
                        'Sudama Milan Devotional Skit',
                        'Sai Baba Kakad Aarti Darshan',
                      ].map((jhanki) => {
                        const isChecked = selectedJhakis.includes(jhanki);
                        return (
                          <button
                            type="button"
                            key={jhanki}
                            onClick={() => toggleJhanki(jhanki)}
                            className={`p-2.5 rounded-lg border text-left flex items-center gap-2 transition-colors ${
                              isChecked
                                ? 'bg-amber-950/40 border-amber-500 text-amber-200'
                                : 'bg-stone-900/40 border-stone-800 text-stone-400 hover:text-stone-300'
                            }`}
                          >
                            <div
                              className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                                isChecked
                                  ? 'bg-amber-500 border-amber-500 text-stone-950 font-bold'
                                  : 'border-stone-600'
                              }`}
                            >
                              {isChecked && '✓'}
                            </div>
                            <span>{jhanki}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: Host Details & Submit */}
              {currentStep === 4 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <label className="text-sm font-bold text-amber-200 block">
                    Step 4: Host Details & Special Requests
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-stone-300 block mb-1">
                        Host Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-amber-400 absolute left-3 top-3" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. Sh. Rajesh Sharma"
                          value={hostName}
                          onChange={(e) => setHostName(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 bg-stone-900 border border-amber-900/60 rounded-xl text-white text-sm focus:border-amber-400 focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs text-stone-300 block mb-1">
                        Phone / WhatsApp Number *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-amber-400 absolute left-3 top-3" />
                        <input
                          type="tel"
                          required
                          placeholder="+91 98XXX XXXXX"
                          value={hostPhone}
                          onChange={(e) => setHostPhone(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 bg-stone-900 border border-amber-900/60 rounded-xl text-white text-sm focus:border-amber-400 focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-xs text-stone-300 block mb-1">
                        Email Address (For Formal Quotation & Invoice)
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-amber-400 absolute left-3 top-3" />
                        <input
                          type="email"
                          placeholder="name@gmail.com"
                          value={hostEmail}
                          onChange={(e) => setHostEmail(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 bg-stone-900 border border-amber-900/60 rounded-xl text-white text-sm focus:border-amber-400 focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-xs text-stone-300 block mb-1">
                        Special Ritual Requests / Ancestral Traditions
                      </label>
                      <textarea
                        rows={2}
                        placeholder="e.g. Need special Tara Rani Katha, specific time for 56 Bhog arpan, custom stage size..."
                        value={specialNotes}
                        onChange={(e) => setSpecialNotes(e.target.value)}
                        className="w-full px-4 py-2.5 bg-stone-900 border border-amber-900/60 rounded-xl text-white text-sm focus:border-amber-400 focus:outline-hidden"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Form Navigation Controls */}
              <div className="pt-4 border-t border-amber-950 flex items-center justify-between gap-4">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="px-4 py-2 text-xs font-semibold text-stone-300 hover:text-white bg-stone-900 rounded-lg flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                ) : (
                  <span className="text-xs text-stone-500">
                    Step {currentStep} of 4
                  </span>
                )}

                <button
                  type="submit"
                  className="px-6 py-3 text-xs sm:text-sm font-bold text-stone-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-xl shadow-lg transition-all active:scale-95 flex items-center gap-2"
                >
                  <span>{currentStep === 4 ? 'Confirm & Review Quote' : 'Continue to Next Step'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          ) : (
            /* Submission Confirmation State */
            <div className="relative z-10 text-center py-6 animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <span className="text-xs font-mono font-semibold text-amber-400 tracking-wider uppercase block mb-1">
                Booking Reservation Received · Ref #{bookingRef}
              </span>
              <h4
                className="text-2xl sm:text-3xl font-bold text-white mb-2"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Jai Mata Di! Your Request Has Been Logged.
              </h4>
              <p className="text-stone-300 text-sm max-w-lg mx-auto mb-6">
                Our coordinator Pt. Arvind Shastri will review the date ({eventDate}) and verify
                artist availability immediately.
              </p>

              {/* Booking Summary Box */}
              <div className="max-w-md mx-auto p-4 rounded-xl bg-black/50 border border-amber-900/60 text-left text-xs space-y-2 mb-6">
                <div className="flex justify-between pb-2 border-b border-amber-950">
                  <span className="text-stone-400">Ceremony:</span>
                  <strong className="text-amber-300">{eventType}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Date & Location:</span>
                  <strong className="text-white">
                    {eventDate} · {city}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Selected Package:</span>
                  <strong className="text-amber-300">
                    {activePackage.name} ({activePackage.approxBudget})
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Host Contact:</span>
                  <strong className="text-white">
                    {hostName} ({hostPhone})
                  </strong>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleWhatsAppConfirmation}
                  className="w-full sm:w-auto px-6 py-3 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-white" />
                  <span>Chat on WhatsApp for Instant Final Quote</span>
                </button>

                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setCurrentStep(1);
                  }}
                  className="w-full sm:w-auto px-5 py-3 text-xs font-semibold text-stone-300 hover:text-white bg-stone-900 rounded-xl"
                >
                  Plan Another Date
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
