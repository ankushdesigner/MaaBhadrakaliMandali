import React, { useState, useEffect, useRef, useMemo } from 'react';
import { GALLERY_ITEMS, MANDALI_INFO } from '../data/mandaliData';
import { GalleryMedia } from '../types';
import {
  Play,
  Pause,
  Image as ImageIcon,
  Video,
  Eye,
  X,
  ExternalLink,
  Sparkles,
  MapPin,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  SlidersHorizontal,
  Maximize2,
} from 'lucide-react';

export const MultimediaGallery: React.FC = () => {
  // Primary Media Type Filter: 'photo' vs 'video' (as requested: "show two button in which is photo and video")
  const [activeMediaType, setActiveMediaType] = useState<'photo' | 'video'>('photo');

  // Secondary Category Filter within selected media type
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'darbar' | 'performance' | 'jhanki' | 'aarti'>('all');

  // Display Mode: 'carousel' (default) vs 'grid'
  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel');

  // Carousel State
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  // Active Lightbox Modal
  const [activeMediaModal, setActiveMediaModal] = useState<GalleryMedia | null>(null);

  const thumbnailContainerRef = useRef<HTMLDivElement>(null);

  // Filter items first by media type (photo vs video)
  const mediaTypeItems = useMemo(() => {
    return GALLERY_ITEMS.filter((item) => item.type === activeMediaType);
  }, [activeMediaType]);

  // Then filter by category if set
  const currentItems = useMemo(() => {
    if (selectedCategory === 'all') return mediaTypeItems;
    const filtered = mediaTypeItems.filter((item) => item.category === selectedCategory);
    return filtered.length > 0 ? filtered : mediaTypeItems;
  }, [mediaTypeItems, selectedCategory]);

  const totalPhotosCount = useMemo(() => GALLERY_ITEMS.filter((i) => i.type === 'photo').length, []);
  const totalVideosCount = useMemo(() => GALLERY_ITEMS.filter((i) => i.type === 'video').length, []);

  // Reset index when changing media type or category
  useEffect(() => {
    setCurrentIndex(0);
  }, [activeMediaType, selectedCategory]);

  // Keep index within bounds if currentItems length changes
  useEffect(() => {
    if (currentIndex >= currentItems.length && currentItems.length > 0) {
      setCurrentIndex(0);
    }
  }, [currentItems.length, currentIndex]);

  // Autoplay functionality for photos
  useEffect(() => {
    if (!isAutoPlaying || activeMediaType === 'video' || viewMode !== 'carousel' || currentItems.length <= 1) {
      return;
    }
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % currentItems.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isAutoPlaying, activeMediaType, viewMode, currentItems.length]);

  // Auto-scroll the active thumbnail into view
  useEffect(() => {
    if (thumbnailContainerRef.current) {
      const activeThumb = thumbnailContainerRef.current.children[currentIndex] as HTMLElement;
      if (activeThumb) {
        activeThumb.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center',
        });
      }
    }
  }, [currentIndex]);

  const handlePrev = () => {
    if (currentItems.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + currentItems.length) % currentItems.length);
  };

  const handleNext = () => {
    if (currentItems.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % currentItems.length);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeMediaModal) return; // Modal handles its own or is open
      if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeMediaModal, currentItems.length]);

  // Mobile swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 50) {
      handleNext();
    } else if (diff < -50) {
      handlePrev();
    }
    setTouchStartX(null);
  };

  const activeSlide = currentItems[currentIndex] || currentItems[0];

  return (
    <section id="gallery" className="py-24 relative overflow-hidden border-t border-amber-950/60">
      {/* Devotee Night Congregation Background with Dual Overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/src/assets/images/bg_devotee_night_1792946370376.jpg"
          alt="Devotee Mahasabha at Mata Jagran"
          className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000"
        />
        {/* Dark Mode Rich Devotional Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0807]/94 via-[#1a0b06]/90 to-[#0c0807]/96 section-bg-dark-overlay" />
        {/* Light Mode Divine White Wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#faf7f2]/94 via-[#fffaf5]/90 to-[#faf7f2]/96 section-bg-light-overlay hidden" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffd700_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.03]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Divine Visual & Audio Proof</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Darbar & Live Performance Gallery
          </h2>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            Witness our authentic 35ft Swarna Mandir Darbars, sacred vigrahas, ecstatic devotee congregations,
            and divine performance recordings from Faridabad, Delhi NCR, and across North India.
          </p>
        </div>

        {/* PRIMARY FILTER CONTROLS: TWO PROMINENT BUTTONS (PHOTO & VIDEO) */}
        <div className="flex flex-col items-center justify-center gap-5 mb-8">
          <div className="inline-flex p-1.5 rounded-2xl bg-[#140b07] border-2 border-amber-600/50 shadow-2xl shadow-orange-950/70 backdrop-blur-md">
            {/* PHOTO BUTTON */}
            <button
              type="button"
              onClick={() => {
                setActiveMediaType('photo');
                setSelectedCategory('all');
              }}
              className={`flex items-center gap-2.5 px-6 sm:px-8 py-3 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 cursor-pointer ${
                activeMediaType === 'photo'
                  ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-stone-950 shadow-lg shadow-amber-950/70 scale-[1.02]'
                  : 'text-stone-300 hover:text-white hover:bg-stone-800/80'
              }`}
            >
              <ImageIcon className={`w-5 h-5 ${activeMediaType === 'photo' ? 'text-stone-950 stroke-[2.5]' : 'text-amber-400'}`} />
              <span>Photos</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-mono font-bold ${
                  activeMediaType === 'photo'
                    ? 'bg-stone-950/20 text-stone-950'
                    : 'bg-stone-800 text-amber-300 border border-amber-900/60'
                }`}
              >
                {totalPhotosCount}
              </span>
            </button>

            {/* VIDEO BUTTON */}
            <button
              type="button"
              onClick={() => {
                setActiveMediaType('video');
                setSelectedCategory('all');
              }}
              className={`flex items-center gap-2.5 px-6 sm:px-8 py-3 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 cursor-pointer ${
                activeMediaType === 'video'
                  ? 'bg-gradient-to-r from-red-600 via-red-500 to-amber-600 text-white shadow-lg shadow-red-950/70 scale-[1.02]'
                  : 'text-stone-300 hover:text-white hover:bg-stone-800/80'
              }`}
            >
              <Video className={`w-5 h-5 ${activeMediaType === 'video' ? 'text-white stroke-[2.5]' : 'text-red-400'}`} />
              <span>Videos</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-mono font-bold ${
                  activeMediaType === 'video'
                    ? 'bg-white/20 text-white'
                    : 'bg-stone-800 text-red-300 border border-amber-900/60'
                }`}
              >
                {totalVideosCount}
              </span>
            </button>
          </div>

          {/* Sub-bar with Category Chips & View Toggle (Carousel vs Grid) */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
            {/* Optional Sub-Category Filters */}
            <div className="flex items-center flex-wrap justify-center gap-1.5 text-xs">
              <span className="text-stone-400 mr-1 hidden md:inline-flex items-center gap-1">
                <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" /> Filter:
              </span>
              {[
                { id: 'all', label: activeMediaType === 'photo' ? 'All Photos' : 'All Videos' },
                { id: 'darbar', label: 'Grand Darbar' },
                { id: 'jhanki', label: 'Sacred Jhanki' },
                { id: 'performance', label: 'Live Singing & Pujan' },
                { id: 'aarti', label: 'Mangal Aarti' },
              ].map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id as typeof selectedCategory)}
                    className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                      isActive
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-400/80 shadow-xs'
                        : 'bg-stone-900/70 text-stone-400 hover:text-white border border-amber-950/60'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* View Mode Toggle: Carousel vs Grid */}
            <div className="flex items-center gap-2 bg-[#140b07] p-1 rounded-xl border border-amber-900/50">
              <button
                type="button"
                onClick={() => setViewMode('carousel')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  viewMode === 'carousel'
                    ? 'bg-amber-500 text-stone-950 shadow-xs'
                    : 'text-stone-400 hover:text-white'
                }`}
                title="View as interactive Carousel"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Carousel</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  viewMode === 'grid'
                    ? 'bg-amber-500 text-stone-950 shadow-xs'
                    : 'text-stone-400 hover:text-white'
                }`}
                title="View all in Grid"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grid</span>
              </button>
            </div>
          </div>
        </div>

        {/* -------------------- CAROUSEL VIEW -------------------- */}
        {viewMode === 'carousel' && activeSlide && (
          <div className="relative mb-8">
            {/* Main Carousel Card Container */}
            <div
              className="relative rounded-3xl overflow-hidden bg-[#160d09] border-2 border-amber-600/40 shadow-2xl shadow-black/80 transition-all select-none group"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Media Viewport Area */}
              <div className="relative aspect-16/10 sm:aspect-16/9 md:aspect-21/9 bg-[#0e0705] flex items-center justify-center overflow-hidden">
                {activeSlide.type === 'video' ? (
                  activeSlide.videoUrl ? (
                    /* Real Attached MP4 Video Player inside carousel slide */
                    <div className="relative w-full h-full flex items-center justify-center bg-black">
                      <video
                        key={activeSlide.videoUrl}
                        src={activeSlide.videoUrl}
                        controls
                        poster={activeSlide.imageUrl}
                        playsInline
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : activeSlide.youtubeId ? (
                    /* Embedded YouTube Player */
                    <div className="relative w-full h-full flex items-center justify-center bg-black">
                      <iframe
                        className="w-full h-full"
                        src={`https://www.youtube-nocookie.com/embed/${activeSlide.youtubeId}?rel=0`}
                        title={activeSlide.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ) : null
                ) : (
                  /* High-Definition Real Photograph with Zoom & Vignette */
                  <div
                    onClick={() => setActiveMediaModal(activeSlide)}
                    className="relative w-full h-full cursor-zoom-in"
                  >
                    <img
                      src={activeSlide.imageUrl}
                      alt={activeSlide.title}
                      className="w-full h-full object-cover sm:object-contain bg-black/60 transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                    {/* Devotional Ambient Shadow Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/20 pointer-events-none" />

                    {/* Quick Lightbox Enlarge Trigger Pill */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveMediaModal(activeSlide);
                      }}
                      className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-xl bg-black/75 hover:bg-black/90 text-amber-200 border border-amber-500/50 text-xs font-semibold flex items-center gap-1.5 backdrop-blur-md shadow-lg transition-transform active:scale-95"
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-amber-400" />
                      <span>Full Darshan</span>
                    </button>
                  </div>
                )}

                {/* Left Navigation Arrow */}
                {currentItems.length > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrev();
                    }}
                    className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-black/70 hover:bg-amber-600 text-white flex items-center justify-center border border-amber-500/50 hover:border-amber-400 shadow-2xl backdrop-blur-md transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
                  </button>
                )}

                {/* Right Navigation Arrow */}
                {currentItems.length > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNext();
                    }}
                    className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-black/70 hover:bg-amber-600 text-white flex items-center justify-center border border-amber-500/50 hover:border-amber-400 shadow-2xl backdrop-blur-md transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
                    aria-label="Next slide"
                  >
                    <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
                  </button>
                )}

                {/* Top Left Location & Category Badge */}
                <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                  <div className="px-3 py-1 rounded-lg bg-black/80 backdrop-blur-md text-xs font-semibold text-amber-300 border border-amber-700/60 flex items-center gap-1.5 shadow-md">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span>{activeSlide.location}</span>
                  </div>
                  <div className="px-2.5 py-1 rounded-lg bg-amber-500/20 backdrop-blur-md text-xs font-bold text-amber-200 border border-amber-400/50 capitalize">
                    {activeSlide.category}
                  </div>
                </div>

                {/* Bottom Overlay Title & Subtitle for Photo */}
                {activeSlide.type === 'photo' && (
                  <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 z-20 pointer-events-none flex flex-col justify-end">
                    <h3 className="text-lg sm:text-2xl font-bold text-white drop-shadow-md">
                      {activeSlide.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-200 mt-1 max-w-3xl drop-shadow line-clamp-2">
                      {activeSlide.subtitle}
                    </p>
                  </div>
                )}
              </div>

              {/* Bottom Control Bar under the Carousel Viewport */}
              <div className="p-4 bg-[#140a07] border-t border-amber-900/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                {/* Slide Counter & Mode details */}
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-md bg-stone-900 border border-amber-900/50 text-xs font-mono font-bold text-amber-300">
                    {activeMediaType === 'photo' ? 'Photo' : 'Video'} {currentIndex + 1} of {currentItems.length}
                  </span>
                  {activeSlide.type === 'video' && (
                    <span className="text-xs text-stone-300 hidden sm:inline">
                      {activeSlide.title}
                    </span>
                  )}
                </div>

                {/* Pagination Indicator Dots */}
                <div className="flex items-center gap-1.5 overflow-x-auto max-w-[280px] sm:max-w-md py-1 px-2">
                  {currentItems.map((item, idx) => (
                    <button
                      key={item.id}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        currentIndex === idx
                          ? 'w-7 bg-gradient-to-r from-amber-400 to-amber-600 shadow-md shadow-amber-500/50'
                          : 'w-2 bg-stone-700 hover:bg-stone-500'
                      }`}
                      aria-label={`Jump to slide ${idx + 1}`}
                    />
                  ))}
                </div>

                {/* Autoplay Play/Pause Toggle (For Photos) */}
                <div className="flex items-center gap-2">
                  {activeMediaType === 'photo' && (
                    <button
                      type="button"
                      onClick={() => setIsAutoPlaying((prev) => !prev)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all border ${
                        isAutoPlaying
                          ? 'bg-amber-500/20 text-amber-300 border-amber-400/60'
                          : 'bg-stone-900 text-stone-400 hover:text-white border-amber-950'
                      }`}
                    >
                      {isAutoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                      <span>{isAutoPlaying ? 'Pause Slideshow' : 'Auto Play'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveMediaModal(activeSlide)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-white border border-amber-950 flex items-center gap-1.5 transition-all"
                  >
                    <Eye className="w-3.5 h-3.5 text-amber-400" />
                    <span>Enlarge</span>
                  </button>
                </div>
              </div>
            </div>

            {/* INTERACTIVE THUMBNAIL CAROUSEL RIBBON */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs text-stone-400 mb-2 px-1">
                <span className="flex items-center gap-1.5 text-amber-300/90 font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Click any darshan thumbnail to jump slide:</span>
                </span>
                <span className="hidden sm:inline text-stone-400">
                  Swipe or scroll to preview all {currentItems.length} moments
                </span>
              </div>

              <div
                ref={thumbnailContainerRef}
                className="flex items-center gap-3 overflow-x-auto pb-3 pt-1 scroll-smooth no-scrollbar"
                style={{ scrollbarWidth: 'thin' }}
              >
                {currentItems.map((item, idx) => {
                  const isSelected = currentIndex === idx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`relative shrink-0 w-24 sm:w-32 aspect-16/10 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 group/thumb ${
                        isSelected
                          ? 'ring-3 ring-amber-400 scale-105 shadow-xl shadow-amber-950/80 border-transparent z-10'
                          : 'opacity-70 hover:opacity-100 hover:scale-102 border border-amber-950'
                      }`}
                    >
                      <img
                        src={item.imageUrl || '/src/assets/images/hero_slide_swarna_darbar_1792575392932.jpg'}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                      {item.type === 'video' && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <div className="w-6 h-6 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-md">
                            <Play className="w-3 h-3 fill-current ml-0.5" />
                          </div>
                        </div>
                      )}

                      <span className="absolute bottom-1 left-1.5 right-1.5 text-[9px] font-medium text-white truncate drop-shadow">
                        #{idx + 1} {item.category}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* -------------------- GRID VIEW (ALTERNATIVE VIEW) -------------------- */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {currentItems.map((item, idx) => {
              const isVideo = item.type === 'video';

              return (
                <div
                  key={item.id}
                  onClick={() => {
                    setCurrentIndex(idx);
                    setActiveMediaModal(item);
                  }}
                  className="group relative rounded-2xl overflow-hidden bg-[#160d09] border border-amber-900/50 hover:border-amber-400/80 cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-amber-950/90 flex flex-col justify-between"
                >
                  {/* Media Presentation Box */}
                  <div className="relative aspect-16/10 bg-[#120704] flex items-center justify-center overflow-hidden">
                    {item.imageUrl ? (
                      <>
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent z-10 pointer-events-none" />

                        {/* Video Play Overlay */}
                        {isVideo && (
                          <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                            <div className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-2xl ring-4 ring-amber-400/80 group-hover:scale-115 group-hover:bg-red-500 transition-all duration-300">
                              <Play className="w-6 h-6 fill-current ml-1" />
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-10" />
                        <div className="relative z-10 flex flex-col items-center text-center p-4">
                          <div className="w-12 h-12 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center group-hover:scale-110 transition-all border border-amber-500/40">
                            <ImageIcon className="w-6 h-6" />
                          </div>
                        </div>
                      </>
                    )}

                    {/* Corner Location Badge */}
                    <div className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-xs text-[10px] font-semibold text-amber-200 border border-amber-900/60 flex items-center gap-1 shadow-md">
                      <MapPin className="w-3 h-3 text-amber-400" />
                      <span>{item.location}</span>
                    </div>

                    {/* Corner Media Type Indicator */}
                    <div className="absolute bottom-3 right-3 z-20 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-xs text-[10px] font-bold text-amber-300 border border-amber-600/50 flex items-center gap-1.5 shadow-md">
                      {isVideo ? <Video className="w-3.5 h-3.5 text-red-400" /> : <Eye className="w-3.5 h-3.5 text-amber-400" />}
                      <span>{isVideo ? 'Watch Clip' : 'Enlarge Photo'}</span>
                    </div>
                  </div>

                  {/* Content info below image */}
                  <div className="p-4 bg-[#140b07] border-t border-amber-950/80 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-1">
                        {item.title}
                      </h4>
                      <p className="text-xs text-stone-300/80 mt-1 line-clamp-2 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-amber-950/60 flex items-center justify-between text-[11px] text-amber-400/90 font-medium">
                      <span className="capitalize">{item.category} Darshan</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">Touch to view →</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* YouTube Channel Banner */}
        <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-[#1f0b07] via-[#140704] to-[#1e0a06] border border-amber-700/40 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-600 text-white flex items-center justify-center font-bold text-xl shadow-md shrink-0">
              ▶
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-base sm:text-lg font-bold text-white">
                  Maa Bhadrakali Mandali
                </h4>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-red-950/80 text-red-300 border border-red-800/60">
                  @maabhadrakalimandali
                </span>
              </div>
              <p className="text-xs sm:text-sm text-stone-300 mt-1">
                Official YouTube Channel · Live Jagrans, Bhents, Tara Rani Katha & Mangal Aarti Recordings.
              </p>
            </div>
          </div>

          <a
            href={MANDALI_INFO.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-lg bg-red-600 hover:bg-red-700 text-white flex items-center gap-2 shadow-md transition-colors shrink-0 cursor-pointer"
          >
            <span>Visit @maabhadrakalimandali</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Media Lightbox / Video Modal */}
      {activeMediaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/92 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl bg-[#160d09] border border-amber-500/70 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
            {/* Header */}
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-amber-900/60 bg-[#1a0e09] shrink-0">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white">{activeMediaModal.title}</h3>
                <span className="text-xs text-amber-400 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{activeMediaModal.location}</span>
                </span>
              </div>
              <button
                onClick={() => setActiveMediaModal(null)}
                className="p-2 rounded-xl text-stone-400 hover:text-white bg-stone-900/80 hover:bg-stone-800 border border-amber-950 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Media Body (Scrollable if needed) */}
            <div className="p-4 sm:p-6 overflow-y-auto">
              {activeMediaModal.videoUrl ? (
                /* Native MP4 Video Player (Real Attached Live Recording) */
                <div className="w-full aspect-16/9 rounded-2xl overflow-hidden bg-black flex items-center justify-center border border-amber-900/50 shadow-inner">
                  <video
                    src={activeMediaModal.videoUrl}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain"
                  />
                </div>
              ) : activeMediaModal.youtubeId ? (
                /* YouTube Video Player */
                <div className="w-full aspect-16/9 rounded-2xl overflow-hidden bg-black flex flex-col items-center justify-center border border-amber-900/40 relative shadow-inner">
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube-nocookie.com/embed/${activeMediaModal.youtubeId}?autoplay=1&mute=0`}
                    title={activeMediaModal.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                /* Full High-Resolution Real Photograph Viewer */
                <div className="w-full rounded-2xl overflow-hidden bg-black/60 border border-amber-600/40 flex items-center justify-center p-1 sm:p-2 shadow-2xl">
                  <img
                    src={activeMediaModal.imageUrl || '/src/assets/images/hero_slide_swarna_darbar_1792575392932.jpg'}
                    alt={activeMediaModal.title}
                    className="max-h-[66vh] w-auto max-w-full object-contain rounded-xl"
                  />
                </div>
              )}

              {/* Sub-bar Information */}
              <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-3 border-t border-amber-950">
                <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                  {activeMediaModal.subtitle}. Pure live devotion conducted with Sanatan Maryada.
                </p>
                <a
                  href={MANDALI_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 transition-colors shadow-md active:scale-95 cursor-pointer"
                >
                  <span>More on YouTube Channel</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
