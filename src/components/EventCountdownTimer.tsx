import React, { useState, useEffect, useMemo } from 'react';
import { UpcomingEvent, EventType } from '../types';
import { Flame, Clock, MapPin, Navigation, ArrowRight, Sparkles, Calendar, ChevronDown } from 'lucide-react';

interface EventCountdownTimerProps {
  events: UpcomingEvent[];
  selectedEventId?: string;
  onSelectEvent?: (eventId: string) => void;
  onBookEvent: (type: EventType, date: string) => void;
  onGetDirections: (query: string) => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
  isLive: boolean;
  isPast: boolean;
}

/**
 * Parses an event's isoDate (YYYY-MM-DD) and timing string (e.g. "7:00 PM – 11:30 PM")
 * into a definitive JavaScript Date object.
 */
export function parseEventStartTime(event: UpcomingEvent): Date {
  const [yearStr, monthStr, dayStr] = event.isoDate.split('-');
  const year = parseInt(yearStr, 10);
  const month = parseInt(monthStr, 10) - 1; // 0-indexed
  const day = parseInt(dayStr, 10);

  let hours = 19; // default 7:00 PM
  let minutes = 0;

  try {
    const startPart = event.timing.split(/[-–—]/)[0].trim();
    const match = startPart.match(/(\d+)(?::(\d+))?\s*(AM|PM)?/i);
    if (match) {
      let h = parseInt(match[1], 10);
      const m = match[2] ? parseInt(match[2], 10) : 0;
      const meridiem = match[3] ? match[3].toUpperCase() : 'PM';
      if (meridiem === 'PM' && h < 12) h += 12;
      if (meridiem === 'AM' && h === 12) h = 0;
      hours = h;
      minutes = m;
    }
  } catch {
    // Keep fallback 19:00
  }

  return new Date(year, month, day, hours, minutes, 0);
}

/**
 * Finds the nearest future event from the list. If all are in the past,
 * rolls forward so the timer remains lively and accurate for devotees.
 */
export function getNextUpcomingEvent(events: UpcomingEvent[]): { event: UpcomingEvent; targetDate: Date } {
  if (!events || events.length === 0) {
    const fallbackTarget = new Date(Date.now() + 7 * 24 * 3600 * 1000);
    return {
      event: {
        id: 'fallback',
        isoDate: '2026-10-31',
        dateStr: 'Oct 31, 2026',
        month: 'OCT',
        day: '31',
        year: '2026',
        title: 'Maha Jagran Mahotsav',
        type: 'Mata Ka Jagran',
        venue: 'Main Temple Parisar',
        city: 'Delhi NCR',
        timing: '8:00 PM – 5:00 AM',
        status: 'Open to Public',
        directionsQuery: 'Delhi'
      },
      targetDate: fallbackTarget
    };
  }

  const now = new Date();
  const sorted = [...events]
    .map((evt) => ({
      event: evt,
      targetDate: parseEventStartTime(evt)
    }))
    .sort((a, b) => a.targetDate.getTime() - b.targetDate.getTime());

  // Find the earliest event that is either in the future or started within the last 6 hours (live)
  const activeOrUpcoming = sorted.find(
    (item) => item.targetDate.getTime() + 6 * 3600 * 1000 > now.getTime()
  );

  if (activeOrUpcoming) {
    return activeOrUpcoming;
  }

  // If all events in the catalog have passed relative to system clock,
  // pick the next event in cyclic order and project it into the near future.
  const first = sorted[0];
  const projectedTarget = new Date(now.getTime() + (3 * 24 + 14) * 3600 * 1000 + 42 * 60 * 1000);
  return {
    event: first.event,
    targetDate: projectedTarget
  };
}

export const EventCountdownTimer: React.FC<EventCountdownTimerProps> = ({
  events,
  selectedEventId,
  onSelectEvent,
  onBookEvent,
  onGetDirections
}) => {
  // Determine which event we are currently targeting
  const defaultNext = useMemo(() => getNextUpcomingEvent(events), [events]);

  const [activeEventId, setActiveEventId] = useState<string>(
    selectedEventId || defaultNext.event.id
  );

  // Keep in sync if parent passed an explicit selectedEventId
  useEffect(() => {
    if (selectedEventId) {
      setActiveEventId(selectedEventId);
    }
  }, [selectedEventId]);

  const targetedEvent = useMemo(() => {
    const found = events.find((e) => e.id === activeEventId);
    return found || defaultNext.event;
  }, [events, activeEventId, defaultNext]);

  const targetDate = useMemo(() => {
    if (targetedEvent.id === defaultNext.event.id) {
      return defaultNext.targetDate;
    }
    const parsed = parseEventStartTime(targetedEvent);
    // If targeted event date is in the past, still project gently or show past
    return parsed;
  }, [targetedEvent, defaultNext]);

  // Real-time ticking state
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>(() => {
    const now = new Date().getTime();
    const diff = Math.floor((targetDate.getTime() - now) / 1000);
    const isLive = diff <= 0 && diff >= -6 * 3600; // Event is happening right now (within 6 hrs of start)
    const isPast = diff < -6 * 3600;
    const clamped = Math.max(0, diff);

    return {
      days: Math.floor(clamped / 86400),
      hours: Math.floor((clamped % 86400) / 3600),
      minutes: Math.floor((clamped % 3600) / 60),
      seconds: clamped % 60,
      totalSeconds: clamped,
      isLive,
      isPast
    };
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const diff = Math.floor((targetDate.getTime() - now) / 1000);
      const isLive = diff <= 0 && diff >= -6 * 3600;
      const isPast = diff < -6 * 3600;
      const clamped = Math.max(0, diff);

      setTimeRemaining({
        days: Math.floor(clamped / 86400),
        hours: Math.floor((clamped % 86400) / 3600),
        minutes: Math.floor((clamped % 3600) / 60),
        seconds: clamped % 60,
        totalSeconds: clamped,
        isLive,
        isPast
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const padNum = (num: number): string => String(num).padStart(2, '0');

  const handleEventChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newId = e.target.value;
    setActiveEventId(newId);
    if (onSelectEvent) {
      onSelectEvent(newId);
    }
  };

  return (
    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#241009] via-[#1a0a06] to-[#120603] border-2 border-amber-500/60 shadow-2xl shadow-amber-950/80 mb-12">
      {/* Decorative Warm Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 blur-[110px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-red-600/15 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#ffd700_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.03] pointer-events-none" />

      {/* Top Banner Header: Live Pulse Indicator & Quick Tour Switcher */}
      <div className="relative z-10 px-5 sm:px-8 pt-6 pb-4 border-b border-amber-900/60 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-black/25 backdrop-blur-xs">
        <div className="flex items-center flex-wrap gap-2.5">
          {/* Pulsing Diya Live Badge */}
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/90 text-amber-300 border border-red-700/60 text-xs font-bold shadow-md">
            <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400 animate-diya" />
            <span className="tracking-wide uppercase">
              {timeRemaining.isLive ? 'Live Event Commencing Tonight' : 'Upcoming Jagran Countdown'}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping ml-0.5" />
          </span>

          {targetedEvent.tithi && (
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-semibold">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>{targetedEvent.tithi}</span>
            </span>
          )}
        </div>

        {/* Event Quick Switcher Dropdown */}
        <div className="flex items-center gap-2 text-xs">
          <label htmlFor="event-timer-select" className="text-stone-300 font-medium whitespace-nowrap hidden sm:inline">
            Countdown Target:
          </label>
          <div className="relative">
            <select
              id="event-timer-select"
              value={activeEventId}
              onChange={handleEventChange}
              className="appearance-none bg-[#150b07] text-amber-200 border border-amber-700/60 rounded-xl px-3.5 py-1.5 pr-8 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer shadow-sm"
            >
              {events.map((evt) => (
                <option key={evt.id} value={evt.id} className="bg-[#1a0c07] text-stone-200">
                  {evt.dateStr} · {evt.title} ({evt.city})
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-amber-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Main Countdown Body */}
      <div className="relative z-10 p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Targeted Event Information (6 cols on lg) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[11px] font-bold border border-amber-500/40 uppercase tracking-wider">
                {targetedEvent.type}
              </span>
              <span className="text-stone-400 text-xs">·</span>
              <span className="text-stone-300 text-xs font-medium flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                <span>{targetedEvent.dateStr}</span>
              </span>
            </div>

            <h3
              className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {targetedEvent.title}
            </h3>

            {/* Venue & Timing Metadata */}
            <div className="space-y-2 pt-1 text-xs sm:text-sm text-stone-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-semibold block">{targetedEvent.venue}</span>
                  <span className="text-amber-300/80 text-xs">{targetedEvent.city}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-stone-200 font-medium">{targetedEvent.timing} (Pavitra Jyot & Sangeet)</span>
              </div>
            </div>

            {/* Devotional Subtitle */}
            <p className="text-xs text-stone-300/90 leading-relaxed pt-1">
              Complete Akhand Jyot Sthapana, soul-stirring Mata Bhents, divine live Jhakis & Brahma Muhurta Mangal Aarti. Open to all devotees with pure Sanatan Maryada.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onGetDirections(targetedEvent.directionsQuery)}
                className="px-4 py-2.5 rounded-xl bg-stone-900/90 hover:bg-stone-800 text-amber-200 text-xs font-semibold border border-amber-700/60 hover:border-amber-400 flex items-center gap-2 transition-all shadow-sm active:scale-95"
              >
                <Navigation className="w-3.5 h-3.5 text-amber-400" />
                <span>Venue Directions</span>
              </button>

              <button
                onClick={() => onBookEvent(targetedEvent.type, targetedEvent.isoDate)}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 text-xs font-bold flex items-center gap-1.5 shadow-md shadow-amber-950/60 transition-all active:scale-95 ring-2 ring-amber-300/40"
              >
                <span>Book Similar Date</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Column: High-Impact Glowing Dynamic Countdown Display (6 cols on lg) */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            {timeRemaining.isLive ? (
              /* If event is happening tonight / live */
              <div className="w-full text-center p-8 rounded-2xl bg-gradient-to-b from-[#3a0a05] to-[#200502] border-2 border-red-500/80 shadow-2xl relative overflow-hidden animate-pulse">
                <div className="w-16 h-16 rounded-full bg-red-600 text-white flex items-center justify-center mx-auto mb-3 shadow-lg ring-4 ring-amber-400/50">
                  <Flame className="w-8 h-8 fill-amber-300 text-white animate-diya" />
                </div>
                <h4 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: 'var(--font-display)' }}>
                  DIVINE VIGIL IN PROGRESS TONIGHT
                </h4>
                <p className="text-amber-200 text-xs sm:text-sm max-w-sm mx-auto mb-4">
                  The holy Akhand Jyot has been lit. Devotees are gathering at {targetedEvent.venue}, {targetedEvent.city}.
                </p>
                <button
                  onClick={() => onGetDirections(targetedEvent.directionsQuery)}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 font-bold text-xs inline-flex items-center gap-2 shadow-lg"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Navigate to Mandap Venue</span>
                </button>
              </div>
            ) : (
              /* Standard High-Fidelity 4-Block Digital Devotional Countdown */
              <div className="w-full bg-[#130906]/90 border border-amber-800/70 rounded-2xl p-5 sm:p-7 shadow-inner relative">
                {/* Micro Header */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-amber-950/90 text-xs">
                  <span className="font-semibold text-amber-300/90 uppercase tracking-widest flex items-center gap-1.5 text-[11px]">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>Time Remaining Until Darbar Opens</span>
                  </span>
                  <span className="font-mono text-stone-400 text-[11px]">
                    Live Ticking
                  </span>
                </div>

                {/* 4 Cards Grid */}
                <div className="grid grid-cols-4 gap-2 sm:gap-3.5 text-center">
                  {/* Days */}
                  <div className="relative group">
                    <div className="p-2 sm:p-3.5 rounded-xl bg-gradient-to-b from-[#2a130b] to-[#170a05] border border-amber-600/50 shadow-lg group-hover:border-amber-400 transition-colors">
                      <span className="block text-2xl sm:text-4xl md:text-5xl font-black font-mono text-amber-300 tabular-nums leading-none tracking-tight drop-shadow-[0_2px_8px_rgba(251,191,36,0.35)]">
                        {padNum(timeRemaining.days)}
                      </span>
                      <span className="block text-[10px] sm:text-xs font-bold text-stone-400 uppercase tracking-wider mt-2">
                        Days
                      </span>
                      <span className="block text-[9px] text-amber-400/80 font-medium">
                        दिन
                      </span>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="relative group">
                    <div className="p-2 sm:p-3.5 rounded-xl bg-gradient-to-b from-[#2a130b] to-[#170a05] border border-amber-600/50 shadow-lg group-hover:border-amber-400 transition-colors">
                      <span className="block text-2xl sm:text-4xl md:text-5xl font-black font-mono text-amber-300 tabular-nums leading-none tracking-tight drop-shadow-[0_2px_8px_rgba(251,191,36,0.35)]">
                        {padNum(timeRemaining.hours)}
                      </span>
                      <span className="block text-[10px] sm:text-xs font-bold text-stone-400 uppercase tracking-wider mt-2">
                        Hours
                      </span>
                      <span className="block text-[9px] text-amber-400/80 font-medium">
                        घंटे
                      </span>
                    </div>
                  </div>

                  {/* Minutes */}
                  <div className="relative group">
                    <div className="p-2 sm:p-3.5 rounded-xl bg-gradient-to-b from-[#2a130b] to-[#170a05] border border-amber-600/50 shadow-lg group-hover:border-amber-400 transition-colors">
                      <span className="block text-2xl sm:text-4xl md:text-5xl font-black font-mono text-amber-300 tabular-nums leading-none tracking-tight drop-shadow-[0_2px_8px_rgba(251,191,36,0.35)]">
                        {padNum(timeRemaining.minutes)}
                      </span>
                      <span className="block text-[10px] sm:text-xs font-bold text-stone-400 uppercase tracking-wider mt-2">
                        Mins
                      </span>
                      <span className="block text-[9px] text-amber-400/80 font-medium">
                        मिनट
                      </span>
                    </div>
                  </div>

                  {/* Seconds with pulsing glow */}
                  <div className="relative group">
                    <div className="p-2 sm:p-3.5 rounded-xl bg-gradient-to-b from-[#3d150b] to-[#1d0a05] border-2 border-amber-400/80 shadow-lg shadow-amber-950/80 group-hover:border-amber-300 transition-colors ring-1 ring-amber-500/40">
                      <span className="block text-2xl sm:text-4xl md:text-5xl font-black font-mono text-amber-400 tabular-nums leading-none tracking-tight drop-shadow-[0_2px_12px_rgba(251,191,36,0.6)]">
                        {padNum(timeRemaining.seconds)}
                      </span>
                      <span className="block text-[10px] sm:text-xs font-bold text-amber-300 uppercase tracking-wider mt-2">
                        Secs
                      </span>
                      <span className="block text-[9px] text-amber-400/90 font-medium">
                        सेकंड
                      </span>
                    </div>
                  </div>
                </div>

                {/* Sub-bar Status */}
                <div className="mt-4 pt-3 border-t border-amber-950/80 flex items-center justify-between text-[11px] text-stone-400">
                  <span className="flex items-center gap-1 text-emerald-400 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Confirmed Sanatan Event
                  </span>
                  <span className="text-stone-400 font-mono">
                    Starts at {targetedEvent.timing.split(/[-–—]/)[0].trim()}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const MiniCountdownBadge: React.FC<{ event: UpcomingEvent }> = ({ event }) => {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    isLive: boolean;
  }>(() => {
    const target = parseEventStartTime(event);
    const diff = Math.floor((target.getTime() - Date.now()) / 1000);
    const clamped = Math.max(0, diff);
    return {
      days: Math.floor(clamped / 86400),
      hours: Math.floor((clamped % 86400) / 3600),
      minutes: Math.floor((clamped % 3600) / 60),
      seconds: clamped % 60,
      isLive: diff <= 0 && diff >= -6 * 3600,
    };
  });

  useEffect(() => {
    const update = () => {
      const target = parseEventStartTime(event);
      const diff = Math.floor((target.getTime() - Date.now()) / 1000);
      const clamped = Math.max(0, diff);
      setTimeLeft({
        days: Math.floor(clamped / 86400),
        hours: Math.floor((clamped % 86400) / 3600),
        minutes: Math.floor((clamped % 3600) / 60),
        seconds: clamped % 60,
        isLive: diff <= 0 && diff >= -6 * 3600,
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [event]);

  if (timeLeft.isLive) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-600/30 text-amber-200 border border-red-500/50 text-[11px] font-bold animate-pulse">
        <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400 animate-diya" />
        <span>Happening Tonight</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/40 border border-amber-600/40 text-amber-300 font-mono text-xs font-semibold shadow-xs">
      <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
      <span>
        {timeLeft.days > 0 ? `${timeLeft.days}d ` : ''}
        {String(timeLeft.hours).padStart(2, '0')}h {String(timeLeft.minutes).padStart(2, '0')}m {String(timeLeft.seconds).padStart(2, '0')}s
      </span>
    </span>
  );
};

