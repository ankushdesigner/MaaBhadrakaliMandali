import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause, Music, ExternalLink, Sparkles } from 'lucide-react';
import { Language } from '../data/translations';

interface YouTubeBackgroundAudioProps {
  language: Language;
  isPlaying: boolean;
  onTogglePlay: () => void;
}

export const YOUTUBE_TRACK_ID = '9y8YcpFwjWc';
export const YOUTUBE_TRACK_URL = `https://www.youtube.com/watch?v=${YOUTUBE_TRACK_ID}`;

export const YouTubeBackgroundAudio: React.FC<YouTubeBackgroundAudioProps> = ({
  language,
  isPlaying,
  onTogglePlay,
}) => {
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(80); // 0 to 100
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const [showPlayerBar, setShowPlayerBar] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const isHindi = language === 'hi';

  // Send commands to YouTube iframe via postMessage
  const sendYouTubeCommand = (func: string, args: (number | boolean | string)[] = []) => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      try {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({
            event: 'command',
            func: func,
            args: args,
          }),
          '*'
        );
      } catch {
        // Safe failover
      }
    }
  };

  // Sync play/pause state with YouTube iframe
  useEffect(() => {
    if (isPlaying) {
      sendYouTubeCommand('playVideo');
      sendYouTubeCommand('setVolume', [volume]);
      if (isMuted) {
        sendYouTubeCommand('mute');
      } else {
        sendYouTubeCommand('unMute');
      }
    } else {
      sendYouTubeCommand('pauseVideo');
    }
  }, [isPlaying]);

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isMuted) {
      sendYouTubeCommand('unMute');
      sendYouTubeCommand('setVolume', [volume]);
      setIsMuted(false);
    } else {
      sendYouTubeCommand('mute');
      setIsMuted(true);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = Number(e.target.value);
    setVolume(newVol);
    sendYouTubeCommand('setVolume', [newVol]);
    if (newVol > 0 && isMuted) {
      setIsMuted(false);
      sendYouTubeCommand('unMute');
    }
  };

  return (
    <>
      {/* Hidden YouTube Iframe Player with JS API enabled */}
      <div className="sr-only pointer-events-none" aria-hidden="true">
        <iframe
          ref={iframeRef}
          id="yt-bg-audio-player"
          width="200"
          height="200"
          src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_TRACK_ID}?enablejsapi=1&autoplay=0&loop=1&playlist=${YOUTUBE_TRACK_ID}&playsinline=1&origin=${typeof window !== 'undefined' ? window.location.origin : ''}`}
          title="Background Devotional Bhajan Player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          onLoad={() => setIsPlayerReady(true)}
        />
      </div>

      {/* Floating Devotional Audio Player Dock (Bottom-Left) */}
      <aside
        aria-label="Devotional Background Music Player"
        className={`fixed bottom-5 left-5 z-40 transition-all duration-300 ${
          showPlayerBar ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-80'
        }`}
      >
        <div className="p-2 sm:p-2.5 rounded-2xl bg-[#180e0a]/95 border border-amber-600/60 shadow-2xl backdrop-blur-md flex items-center gap-3 ring-2 ring-black/40">
          {/* Play / Pause Toggle Button */}
          <button
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause background devotional music' : 'Play background devotional music'}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all transform active:scale-95 shadow-md shrink-0 ${
              isPlaying
                ? 'bg-gradient-to-tr from-[#990000] to-amber-500 text-white ring-2 ring-amber-400/50'
                : 'bg-stone-900 text-amber-400 hover:bg-stone-800 border border-amber-900/60'
            }`}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          {/* Track Details & Soundwaves */}
          <div className="flex flex-col pr-1 min-w-[140px] sm:min-w-[190px]">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                {isHindi ? 'भक्ति भजन' : 'Devotional Audio'}
              </span>

              {/* Animated Sound Wave Indicator when playing */}
              {isPlaying && (
                <div className="flex items-end gap-0.5 h-3 ml-1">
                  <span className="w-0.5 bg-amber-400 h-2 animate-pulse" />
                  <span className="w-0.5 bg-amber-400 h-3 animate-ping" />
                  <span className="w-0.5 bg-amber-400 h-1.5 animate-pulse" />
                </div>
              )}
            </div>

            <div className="text-xs font-semibold text-white truncate max-w-[160px] sm:max-w-[210px]">
              {isHindi ? 'माँ भगवती पावन भजन' : 'Maa Bhagwati Bhajan'}
            </div>

            <div className="flex items-center gap-2 mt-0.5 text-[10px] text-stone-400">
              <a
                href="https://www.youtube.com/@maabhadrakalimandali"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-red-400 transition-colors flex items-center gap-1 font-mono text-[9px] text-amber-300"
                title="Visit Official Channel @maabhadrakalimandali"
              >
                <span>@maabhadrakalimandali</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
              <span>·</span>
              <span className={isPlaying ? 'text-emerald-400 font-medium' : 'text-stone-500'}>
                {isPlaying ? (isHindi ? 'बज रहा है' : 'Playing') : (isHindi ? 'रुका हुआ' : 'Paused')}
              </span>
            </div>
          </div>

          {/* Volume Control / Mute Switch */}
          <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-amber-950/80">
            <button
              onClick={handleToggleMute}
              aria-label={isMuted ? 'Unmute devotional audio' : 'Mute devotional audio'}
              className="p-1.5 rounded-lg text-amber-300/80 hover:text-amber-200 hover:bg-stone-900 transition-colors"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4 text-red-400" />
              ) : (
                <Volume2 className="w-4 h-4 text-amber-400" />
              )}
            </button>

            <input
              type="range"
              min="0"
              max="100"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              aria-label="Volume slider"
              className="w-16 h-1 bg-stone-800 rounded-lg accent-amber-400 cursor-pointer"
            />
          </div>
        </div>
      </aside>
    </>
  );
};
