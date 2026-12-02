import React, { useState } from 'react';
import { UPCOMING_EVENTS } from '../data/mandaliData';
import { UpcomingEvent, EventType } from '../types';
import { Calendar as CalendarIcon, MapPin, Clock, Navigation, ArrowRight, ChevronLeft, ChevronRight, Sparkles, Check, Flame, Info, Pause, Play } from 'lucide-react';
import { EventCountdownTimer, MiniCountdownBadge } from './EventCountdownTimer';

interface UpcomingEventsSectionProps {
  onBookSimilarEvent: (type: EventType, date?: string) => void;
}

export const UpcomingEventsSection: React.FC<UpcomingEventsSectionProps> = ({ onBookSimilarEvent }) => {
  // Mini interactive calendar state
  // Default to October 2026 (or November 2026 where several events occur)
  const [currentYear, setCurrentYear] = useState<number>(2026);
  const [currentMonth, setCurrentMonth] = useState<number>(10); // 1-indexed (10 = October)
  const [selectedIsoDate, setSelectedIsoDate] = useState<string>('2026-10-31');
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handlePrevMonth = () => {
    if (currentMonth === 1) {
      setCurrentMonth(12);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 12) {
      setCurrentMonth(1);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleGetDirections = (query: string) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    window.open(url, '_blank');
  };

  // Events Carousel State
  const [currentEventIndex, setCurrentEventIndex] = useState<number>(0);
  const [isEventAutoPlaying, setIsEventAutoPlaying] = useState<boolean>(false);

  const handlePrevEvent = () => {
    setCurrentEventIndex((prev) => (prev === 0 ? UPCOMING_EVENTS.length - 1 : prev - 1));
  };

  const handleNextEvent = () => {
    setCurrentEventIndex((prev) => (prev === UPCOMING_EVENTS.length - 1 ? 0 : prev + 1));
  };

  React.useEffect(() => {
    if (!isEventAutoPlaying || viewMode !== 'list') return;
    const interval = setInterval(() => {
      setCurrentEventIndex((prev) => (prev === UPCOMING_EVENTS.length - 1 ? 0 : prev + 1));
    }, 5500);
    return () => clearInterval(interval);
  }, [isEventAutoPlaying, viewMode]);

  // Calculate days for the calendar
  // Note: month index in JS Date is 0-indexed (0 = Jan, 9 = Oct)
  const firstDayOfWeek = new Date(currentYear, currentMonth - 1, 1).getDay(); // 0 is Sunday
  const daysInMonth = new Date(currentYear, currentMonth, 0).getDate();

  // Create mapping of events for quick lookup by date string: YYYY-MM-DD
  const eventsByDate = React.useMemo(() => {
    const map = new Map<string, UpcomingEvent>();
    UPCOMING_EVENTS.forEach((evt) => {
      map.set(evt.isoDate, evt);
    });
    return map;
  }, []);

  // Events in current active month
  const currentMonthEvents = UPCOMING_EVENTS.filter((evt) => {
    const [evtY, evtM] = evt.isoDate.split('-').map(Number);
    return evtY === currentYear && evtM === currentMonth;
  });

  // Details for currently selected date
  const selectedEvent = eventsByDate.get(selectedIsoDate);

  // Format selected date nicely
  const formattedSelectedDate = React.useMemo(() => {
    try {
      const [y, m, d] = selectedIsoDate.split('-').map(Number);
      const dateObj = new Date(y, m - 1, d);
      return dateObj.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return selectedIsoDate;
    }
  }, [selectedIsoDate]);

  return (
    <section id="upcoming" className="py-24 relative overflow-hidden border-t border-amber-950/60">
      {/* Festive Temple Night Illumination Background with Dual Overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/src/assets/images/bg_temple_festive_1792946385244.jpg"
          alt="Illuminated Festive Mandir Night"
          className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000"
        />
        {/* Dark Mode Rich Devotional Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0807]/92 via-[#180a06]/88 to-[#0c0807]/95 section-bg-dark-overlay" />
        {/* Light Mode Divine White Wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#faf7f2]/92 via-[#fffaf5]/88 to-[#faf7f2]/95 section-bg-light-overlay hidden" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffd700_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.03]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2.5">
            <CalendarIcon className="w-4 h-4 text-amber-400" />
            <span>Live Tour & Availability Schedule</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold text-white mb-3"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Upcoming Jagrans & Live Countdown
          </h2>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            Real-time countdown to our next sacred gathering in Delhi NCR & North India. Check confirmed public tour vigils or lock in open dates for your family.
          </p>
        </div>

        {/* DYNAMIC REAL-TIME COUNTDOWN TIMER HERO BANNER */}
        <EventCountdownTimer
          events={UPCOMING_EVENTS}
          onBookEvent={onBookSimilarEvent}
          onGetDirections={handleGetDirections}
        />

        {/* View Switcher Header for Calendar & Carousel */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pt-4 border-t border-amber-950/70">
          <div>
            <h3
              className="text-lg sm:text-xl font-bold text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Tour Dates & Calendar Schedule
            </h3>
            <p className="text-xs text-stone-400 mt-0.5">
              Inspect confirmed temple vigils or check available open dates to book.
            </p>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center p-1 bg-stone-900 border border-amber-900/50 rounded-xl">
              <button
                onClick={() => setViewMode('calendar')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                  viewMode === 'calendar'
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 shadow-sm font-bold'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                Interactive Calendar
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                  viewMode === 'list'
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 shadow-sm font-bold'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                All Events Carousel ({UPCOMING_EVENTS.length})
              </button>
            </div>
          </div>
        </div>

        {/* View 1: Mini Interactive Calendar Component */}
        {viewMode === 'calendar' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
            {/* Left Column: Mini Calendar Grid (7 cols on lg) */}
            <div className="lg:col-span-7 bg-[#160d09] border border-amber-900/50 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                {/* Month Navigation Header */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-amber-950">
                  <div className="flex items-center gap-2">
                    <h3
                      className="text-xl font-bold text-white flex items-center gap-2"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      <span>{monthNames[currentMonth - 1]}</span>
                      <span className="text-amber-400 font-mono">{currentYear}</span>
                    </h3>
                    <span className="text-xs text-stone-400 hidden sm:inline">
                      · {currentMonthEvents.length} Confirmed {currentMonthEvents.length === 1 ? 'Event' : 'Events'}
                    </span>
                  </div>

                  {/* Previous / Next Month Arrows */}
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={handlePrevMonth}
                      aria-label="Previous month"
                      className="p-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-amber-300 border border-amber-950 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleNextMonth}
                      aria-label="Next month"
                      className="p-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-amber-300 border border-amber-950 transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Quick Month Selector Bar */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-4 scrollbar-none text-xs">
                  {[
                    { m: 10, y: 2026, label: 'Oct 2026' },
                    { m: 11, y: 2026, label: 'Nov 2026' },
                    { m: 12, y: 2026, label: 'Dec 2026' },
                    { m: 1, y: 2027, label: 'Jan 2027' },
                  ].map((item) => {
                    const isSelectedMonth = currentMonth === item.m && currentYear === item.y;
                    return (
                      <button
                        key={`${item.y}-${item.m}`}
                        onClick={() => {
                          setCurrentMonth(item.m);
                          setCurrentYear(item.y);
                        }}
                        className={`px-3 py-1 rounded-full whitespace-nowrap transition-colors ${
                          isSelectedMonth
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 font-semibold'
                            : 'bg-stone-900/60 text-stone-400 hover:text-stone-200 border border-amber-950/60'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                {/* Day of Week Headers */}
                <div className="grid grid-cols-7 gap-1 text-center mb-2">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d, i) => (
                    <span
                      key={d}
                      className={`text-[11px] font-semibold uppercase tracking-wider py-1 ${
                        i === 0 ? 'text-amber-400' : 'text-stone-500'
                      }`}
                    >
                      {d}
                    </span>
                  ))}
                </div>

                {/* Calendar Grid Cells */}
                <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
                  {/* Empty padding slots for days before 1st of month */}
                  {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
                    <div
                      key={`empty-${idx}`}
                      className="aspect-square rounded-xl bg-transparent opacity-20 border border-transparent"
                    />
                  ))}

                  {/* Month days */}
                  {Array.from({ length: daysInMonth }).map((_, idx) => {
                    const dayNum = idx + 1;
                    const dateFormatted = `${currentYear}-${String(currentMonth).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                    const event = eventsByDate.get(dateFormatted);
                    const isSelected = selectedIsoDate === dateFormatted;
                    const isBooked = Boolean(event);

                    return (
                      <button
                        key={dayNum}
                        onClick={() => setSelectedIsoDate(dateFormatted)}
                        className={`aspect-square rounded-xl p-1 sm:p-1.5 transition-all flex flex-col items-center justify-between relative group ${
                          isSelected
                            ? 'ring-2 ring-amber-400 bg-amber-950/80 shadow-md scale-105 z-10'
                            : isBooked
                            ? 'bg-gradient-to-b from-[#3a110a] to-[#200a06] border border-amber-700/60 hover:border-amber-400'
                            : 'bg-stone-900/50 border border-amber-950/40 hover:bg-stone-800/80 hover:border-amber-900'
                        }`}
                      >
                        {/* Day number */}
                        <span
                          className={`text-xs sm:text-sm font-mono font-bold ${
                            isSelected
                              ? 'text-amber-300'
                              : isBooked
                              ? 'text-amber-200'
                              : 'text-stone-300 group-hover:text-white'
                          }`}
                        >
                          {dayNum}
                        </span>

                        {/* Status Marker */}
                        {isBooked ? (
                          <div className="flex items-center gap-0.5">
                            <Flame className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-amber-400 fill-amber-400 animate-diya" />
                            <span className="text-[9px] font-bold text-amber-300 hidden sm:inline leading-none truncate max-w-[36px]">
                              {event?.type === 'Mata Ka Jagran' ? 'Jagran' : 'Chowki'}
                            </span>
                          </div>
                        ) : (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/70" />
                        )}

                        {/* Subtle Tithi Dot */}
                        {event?.tithi && (
                          <span
                            title={event.tithi}
                            className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-400 ring-1 ring-black"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Calendar Legend */}
              <div className="pt-5 mt-6 border-t border-amber-950 flex flex-wrap items-center justify-between gap-3 text-[11px] text-stone-400">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-gradient-to-b from-[#3a110a] to-[#200a06] border border-amber-600 flex items-center justify-center">
                    <Flame className="w-2 h-2 text-amber-400" />
                  </span>
                  <span>Mandali Live Tour (Confirmed Event)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>Open for Private Booking</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span>Auspicious Tithi / Parv</span>
                </div>
              </div>
            </div>

            {/* Right Column: Selected Date Interactive Detail Card (5 cols on lg) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              {selectedEvent ? (
                /* Date has a confirmed event */
                <div className="p-6 rounded-2xl bg-gradient-to-b from-[#21110a] to-[#150a06] border border-amber-500/60 shadow-xl h-full flex flex-col justify-between">
                  <div>
                    {/* Header with status */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-3 py-1 rounded-full bg-red-950/80 border border-red-700/60 text-red-300 text-xs font-semibold flex items-center gap-1.5">
                        <Flame className="w-3.5 h-3.5 text-red-400 animate-diya" />
                        <span>Confirmed Tour Performance</span>
                      </span>

                      <span className="text-xs text-amber-400 font-mono font-bold">
                        {formattedSelectedDate}
                      </span>
                    </div>

                    {/* Live countdown pill for this selected event */}
                    <div className="mb-3.5 p-2.5 rounded-xl bg-black/40 border border-amber-900/60 flex items-center justify-between gap-2">
                      <span className="text-[11px] text-stone-300 font-medium flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                        <span>Time Remaining:</span>
                      </span>
                      <MiniCountdownBadge event={selectedEvent} />
                    </div>

                    {selectedEvent.tithi && (
                      <span className="inline-block text-[11px] font-semibold text-amber-300/90 mb-1">
                        Auspicious Occasion: {selectedEvent.tithi}
                      </span>
                    )}

                    <h3
                      className="text-xl sm:text-2xl font-bold text-white mb-2"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {selectedEvent.title}
                    </h3>

                    <div className="space-y-2.5 my-4 text-xs text-stone-300">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-white block">{selectedEvent.venue}</strong>
                          <span className="text-stone-400">{selectedEvent.city}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>{selectedEvent.timing}</span>
                      </div>

                      <div className="flex items-center gap-2 text-emerald-400">
                        <Check className="w-4 h-4 shrink-0" />
                        <span>{selectedEvent.status} · Devotees Welcomed</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions for Confirmed Event */}
                  <div className="pt-4 border-t border-amber-950 space-y-2.5">
                    <button
                      onClick={() => handleGetDirections(selectedEvent.directionsQuery)}
                      className="w-full py-2.5 px-4 text-xs font-semibold text-amber-200 bg-stone-900 hover:bg-stone-800 border border-amber-700/50 rounded-xl flex items-center justify-center gap-2 transition-colors"
                    >
                      <Navigation className="w-3.5 h-3.5 text-amber-400" />
                      <span>Get Venue GPS Directions (Google Maps)</span>
                    </button>

                    <button
                      onClick={() => onBookSimilarEvent(selectedEvent.type, selectedIsoDate)}
                      className="w-full py-2.5 px-4 text-xs font-bold text-stone-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-xl shadow transition-all flex items-center justify-center gap-1.5 active:scale-95"
                    >
                      <span>Book Similar Event for Your Date</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                /* Date is OPEN for booking */
                <div className="p-6 rounded-2xl bg-[#170e0a] border border-emerald-900/40 hover:border-emerald-600/60 shadow-xl h-full flex flex-col justify-between transition-all">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-600/50 text-emerald-300 text-xs font-semibold flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Date Available for Booking</span>
                      </span>

                      <span className="text-xs text-stone-400 font-mono">
                        {formattedSelectedDate}
                      </span>
                    </div>

                    <h3
                      className="text-xl sm:text-2xl font-bold text-white mb-2"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Reserve {formattedSelectedDate}
                    </h3>

                    <p className="text-xs sm:text-sm text-stone-300 leading-relaxed mb-4">
                      Our lead Bhajan Vyas, full orchestra, and 30ft Darbar setup are currently
                      open for booking on this auspicious date.
                    </p>

                    <div className="p-3.5 rounded-xl bg-black/40 border border-amber-950 space-y-2 text-xs text-stone-300">
                      <div className="flex items-center gap-2 text-amber-300">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Recommended for Mata Ki Chowki or Mata Ka Jagran</span>
                      </div>
                      <div className="flex items-center gap-2 text-stone-400">
                        <Info className="w-3.5 h-3.5 text-stone-500" />
                        <span>Token advance locks the date with complete Maryada guarantee</span>
                      </div>
                    </div>
                  </div>

                  {/* Direct Booking CTA with prefilled date */}
                  <div className="pt-4 border-t border-amber-950 mt-4">
                    <button
                      onClick={() => onBookSimilarEvent('Mata Ka Jagran', selectedIsoDate)}
                      className="w-full py-3 px-4 text-xs sm:text-sm font-bold text-stone-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95"
                    >
                      <span>Lock In {formattedSelectedDate} Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <span className="block text-center text-[11px] text-stone-500 mt-2">
                      Pre-fills this date directly into the booking form below
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* View 2: All Events Interactive Carousel */
          <div className="mb-16">
            {/* Carousel Navigation Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#170e0a] border border-amber-900/50 mb-6">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
                <span className="text-xs sm:text-sm font-semibold text-amber-200">
                  Event {currentEventIndex + 1} of {UPCOMING_EVENTS.length}
                </span>
                <span className="text-stone-500 text-xs hidden sm:inline">|</span>
                <span className="text-xs text-stone-300 font-medium hidden sm:inline">
                  {UPCOMING_EVENTS[currentEventIndex].city} · {UPCOMING_EVENTS[currentEventIndex].tithi || UPCOMING_EVENTS[currentEventIndex].type}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* Autoplay Toggle */}
                <button
                  onClick={() => setIsEventAutoPlaying(!isEventAutoPlaying)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition-all ${
                    isEventAutoPlaying
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                      : 'bg-stone-900 text-stone-400 border-amber-950 hover:text-stone-200'
                  }`}
                  title={isEventAutoPlaying ? 'Pause Autoplay' : 'Start Autoplay'}
                >
                  {isEventAutoPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 text-amber-400" />
                      <span className="hidden sm:inline">Autoplay On</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Autoplay</span>
                    </>
                  )}
                </button>

                {/* Prev / Next Arrows */}
                <button
                  onClick={handlePrevEvent}
                  className="p-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-amber-300 border border-amber-900/40 transition-colors shadow-xs active:scale-95"
                  aria-label="Previous event"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextEvent}
                  className="p-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-amber-300 border border-amber-900/40 transition-colors shadow-xs active:scale-95"
                  aria-label="Next event"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Featured Active Event Card in Carousel */}
            {(() => {
              const event = UPCOMING_EVENTS[currentEventIndex] || UPCOMING_EVENTS[0];
              return (
                <div
                  key={event.id}
                  className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#241009] via-[#1a0b06] to-[#120603] border-2 border-amber-500/60 shadow-2xl relative overflow-hidden transition-all duration-300"
                >
                  {/* Subtle Glowing Radial Background */}
                  <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />
                  <div className="absolute bottom-0 left-0 w-80 h-80 bg-red-600/10 blur-[100px] rounded-full pointer-events-none" />

                  <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    {/* Left: Festive Date Block & Event Info */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 flex-1">
                      {/* Big Calendar Date Box */}
                      <div className="w-24 sm:w-28 rounded-2xl bg-gradient-to-b from-[#990000] via-[#730000] to-[#450202] border-2 border-amber-400/80 p-3 text-center text-white shrink-0 shadow-xl shadow-red-950/60 ring-2 ring-amber-500/30">
                        <span className="block text-xs font-bold tracking-widest text-amber-300 uppercase">
                          {event.month}
                        </span>
                        <span className="block text-4xl sm:text-5xl font-extrabold font-mono tabular-nums leading-none my-1.5 text-white drop-shadow">
                          {event.day}
                        </span>
                        <span className="block text-[11px] font-semibold text-amber-200/90 tracking-wider">
                          {event.year}
                        </span>
                      </div>

                      {/* Content Details */}
                      <div className="space-y-3 flex-1">
                        {/* Chips / Badges */}
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-400/40">
                            {event.type}
                          </span>
                          {event.tithi && (
                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-950/80 text-amber-200 border border-red-700/60">
                              ★ {event.tithi}
                            </span>
                          )}
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-950/80 text-emerald-300 border border-emerald-600/50 flex items-center gap-1.5">
                            <Flame className="w-3 h-3 text-emerald-400 animate-diya" />
                            <span>{event.status}</span>
                          </span>
                          <MiniCountdownBadge event={event} />
                        </div>

                        {/* Title */}
                        <h3
                          className="text-2xl sm:text-3xl font-bold text-white tracking-tight"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {event.title}
                        </h3>

                        {/* Metadata Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-stone-300 pt-1">
                          <div className="flex items-start gap-2.5">
                            <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                            <div>
                              <strong className="text-white block font-medium">{event.venue}</strong>
                              <span className="text-amber-200/80 text-xs">{event.city}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                            <div>
                              <span className="text-stone-300 block">{event.timing}</span>
                              <span className="text-[11px] text-stone-400">Complete Live Musical Orchestra</span>
                            </div>
                          </div>
                        </div>

                        {/* Key Ceremony Highlights Tags */}
                        <div className="flex flex-wrap gap-2 pt-2">
                          {['Akhand Jyot Prajwalan', 'Live Jhakis', 'Chhappan Bhog', 'Tara Rani Katha'].map((h, i) => (
                            <span
                              key={i}
                              className="text-[11px] px-2.5 py-0.5 rounded-md bg-stone-900/80 text-stone-300 border border-amber-950"
                            >
                              ✓ {h}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 lg:min-w-[220px] pt-4 lg:pt-0 border-t lg:border-t-0 border-amber-950">
                      <button
                        onClick={() => handleGetDirections(event.directionsQuery)}
                        className="py-3 px-4 text-xs font-semibold text-amber-200 bg-stone-900 hover:bg-stone-800 border border-amber-700/50 hover:border-amber-500 rounded-xl transition-all flex items-center justify-center gap-2 active:scale-95 shadow-sm"
                      >
                        <Navigation className="w-4 h-4 text-amber-400" />
                        <span>Get Venue GPS Directions</span>
                      </button>

                      <button
                        onClick={() => onBookSimilarEvent(event.type, event.isoDate)}
                        className="py-3.5 px-5 text-xs sm:text-sm font-bold text-stone-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-xl shadow-lg shadow-amber-950/60 transition-all flex items-center justify-center gap-2 active:scale-95 ring-2 ring-amber-300/40"
                      >
                        <span>Book Similar Event</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Interactive Thumbnail Carousel Strip: All Events Quick Access */}
            <div className="mt-6">
              <div className="text-xs font-medium text-stone-400 mb-2 flex items-center justify-between">
                <span>Browse All Tour Dates (Click to view):</span>
                <span className="text-amber-400">{currentEventIndex + 1} / {UPCOMING_EVENTS.length}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2.5">
                {UPCOMING_EVENTS.map((evt, idx) => {
                  const isActive = currentEventIndex === idx;
                  return (
                    <button
                      key={evt.id}
                      onClick={() => setCurrentEventIndex(idx)}
                      className={`p-2.5 rounded-xl text-left transition-all border relative flex flex-col justify-between ${
                        isActive
                          ? 'bg-gradient-to-b from-amber-950/90 to-red-950/90 border-amber-400 ring-2 ring-amber-400/50 shadow-md scale-[1.02]'
                          : 'bg-[#150c08] border-amber-950/60 hover:border-amber-800/80 hover:bg-[#1a0f0a]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className="text-[11px] font-bold text-amber-400 font-mono">
                          {evt.month} {evt.day}
                        </span>
                        {isActive && <Flame className="w-3 h-3 text-amber-400 fill-amber-400 animate-diya" />}
                      </div>
                      <span className="text-[11px] font-semibold text-stone-200 line-clamp-1">
                        {evt.city}
                      </span>
                      <span className="text-[10px] text-stone-400 truncate">
                        {evt.type === 'Mata Ka Jagran' ? 'Jagran' : evt.type === 'Mata Ki Chowki' ? 'Chowki' : 'Bhajan'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pagination Dots */}
            <div className="flex items-center justify-center gap-2 mt-6">
              {UPCOMING_EVENTS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentEventIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    currentEventIndex === idx
                      ? 'w-8 bg-amber-400 shadow-[0_0_8px_rgba(255,215,0,0.6)]'
                      : 'w-2 bg-stone-700 hover:bg-stone-500'
                  }`}
                  aria-label={`Jump to event ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Past Highlights Banner */}
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#1f0e08] via-[#170a05] to-[#1c0d07] border border-amber-800/40">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-amber-950">
            <div className="px-4 py-2">
              <span className="text-2xl sm:text-3xl font-bold text-amber-300 font-mono tabular-nums block mb-1">
                25,000+
              </span>
              <span className="text-xs text-stone-300">
                Devotees gathered at Jhandewalan Devi Mandir Maha Kirtan
              </span>
            </div>
            <div className="px-4 py-2">
              <span className="text-2xl sm:text-3xl font-bold text-amber-300 font-mono tabular-nums block mb-1">
                100% Punctual
              </span>
              <span className="text-xs text-stone-300">
                Setup completed minimum 2 hours prior to start time across all 2,450+ events
              </span>
            </div>
            <div className="px-4 py-2">
              <span className="text-2xl sm:text-3xl font-bold text-amber-300 font-mono tabular-nums block mb-1">
                Zero Sound Glitch
              </span>
              <span className="text-xs text-stone-300">
                Dual backup power generators and redundant digital mixers on standby
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
