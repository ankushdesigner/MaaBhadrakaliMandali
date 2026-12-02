/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { InfographicTimelineSection } from './components/InfographicTimelineSection';
import { AmenitiesSection } from './components/AmenitiesSection';
import { MultimediaGallery } from './components/MultimediaGallery';
import { UpcomingEventsSection } from './components/UpcomingEventsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { BrochureModal } from './components/BrochureModal';
import { YouTubeBackgroundAudio } from './components/YouTubeBackgroundAudio';
import { BookingFlowModal } from './components/BookingFlowModal';
import { ScrollReveal } from './components/ScrollReveal';
import { EventType } from './types';
import { Language } from './data/translations';

export default function App() {
  const [language, setLanguage] = useState<Language>('hi'); // Default to Hindi or English with quick toggle
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('mandali_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark'; // Deep Saffron default
  });
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedEventType, setSelectedEventType] = useState<EventType>('Mata Ka Jagran');
  const [selectedBookingDate, setSelectedBookingDate] = useState<string>('2026-11-15');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Sync theme with html data-theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('mandali_theme', theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const scrollToUpcoming = () => {
    const upcomingSection = document.getElementById('upcoming');
    if (upcomingSection) {
      upcomingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenBookingFlow = (type?: EventType, date?: string) => {
    if (type) {
      setSelectedEventType(type);
    }
    if (date) {
      setSelectedBookingDate(date);
    }
    setIsBookingModalOpen(true);
  };

  const handleSelectServiceForBooking = (type: EventType, date?: string) => {
    handleOpenBookingFlow(type, date);
  };

  const handleWatchVideo = () => {
    const gallerySection = document.getElementById('gallery');
    if (gallerySection) {
      gallerySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-[#0c0807] text-[#f7ede2]' : 'bg-[#faf7f2] text-[#2b211b]'} selection:bg-amber-500 selection:text-black transition-colors duration-300`}>
      {/* Fixed Navigation Bar with Bilingual Switcher, Audio & Devotional Theme Toggle */}
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        onBookNowClick={() => handleOpenBookingFlow()}
        onOpenBrochure={() => setIsBrochureOpen(true)}
        isPlayingAudio={isPlayingAudio}
        onToggleAudio={() => setIsPlayingAudio(!isPlayingAudio)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Content Sections with Page Scroll Motion Animations */}
      <main>
        {/* 1. Hero Section with Banner Carousel & Attached Logo */}
        <HeroSection
          language={language}
          onCheckAvailability={scrollToUpcoming}
          onWatchVideo={handleWatchVideo}
          onDownloadBrochure={() => setIsBrochureOpen(true)}
        />

        {/* 2. About the Mandali & Heritage with Seal Logo */}
        <ScrollReveal direction="up" delayMs={50}>
          <AboutSection language={language} />
        </ScrollReveal>

        {/* 3. Services & Offerings (Mata Ka Jagran, Chowki, Bhajan Sandhya) - Carousel Format */}
        <ScrollReveal direction="up" delayMs={50}>
          <ServicesSection
            language={language}
            onSelectServiceForBooking={handleSelectServiceForBooking}
          />
        </ScrollReveal>

        {/* 4. Infographic Timeline of Sacred Jagran Sequence */}
        <ScrollReveal direction="up" delayMs={50}>
          <InfographicTimelineSection
            language={language}
            onBookNow={() => handleOpenBookingFlow()}
          />
        </ScrollReveal>

        {/* 5. Included Event Amenities & Sound/Stage Standards */}
        <ScrollReveal direction="up" delayMs={50}>
          <AmenitiesSection />
        </ScrollReveal>

        {/* 6. Live Multimedia Gallery & Video Showcases */}
        <ScrollReveal direction="up" delayMs={50}>
          <MultimediaGallery />
        </ScrollReveal>

        {/* 7. Upcoming Public Events, Mini Calendar & All Events Carousel */}
        <ScrollReveal direction="up" delayMs={50}>
          <UpcomingEventsSection onBookSimilarEvent={handleSelectServiceForBooking} />
        </ScrollReveal>

        {/* 8. Devotee Testimonials & Google Reviews */}
        <ScrollReveal direction="up" delayMs={50}>
          <TestimonialsSection language={language} />
        </ScrollReveal>
      </main>

      {/* 9. Comprehensive Devotional Footer with Attached Logo */}
      <ScrollReveal direction="up" delayMs={50}>
        <Footer
          language={language}
          onOpenBrochure={() => setIsBrochureOpen(true)}
          onBookNowClick={() => handleOpenBookingFlow()}
        />
      </ScrollReveal>

      {/* 10. Persistent WhatsApp Business Floating CTA (Icon-Only) */}
      <WhatsAppFloatingButton />

      {/* 11. Persistent Background Devotional YouTube Music Player */}
      <YouTubeBackgroundAudio
        language={language}
        isPlaying={isPlayingAudio}
        onTogglePlay={() => setIsPlayingAudio(!isPlayingAudio)}
      />

      {/* 12. Official Mandali PDF Brochure & Rate Card Modal */}
      <BrochureModal
        isOpen={isBrochureOpen}
        language={language}
        onClose={() => setIsBrochureOpen(false)}
      />

      {/* 13. Interactive Booking Flow Modal with Visual Step Progress Bar */}
      <BookingFlowModal
        isOpen={isBookingModalOpen}
        language={language}
        initialEventType={selectedEventType}
        initialDate={selectedBookingDate}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </div>
  );
}
