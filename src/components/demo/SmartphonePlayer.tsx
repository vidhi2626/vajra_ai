import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sparkles,
  Star,
  CheckCircle2,
  ExternalLink,
  QrCode,
  Wifi,
  Battery,
  Camera,
  Video,
} from 'lucide-react';

export interface SmartphonePlayerProps {
  className?: string;
  autoplay?: boolean;
  videoSrc?: string;
  posterSrc?: string;
  onStepChange?: (stepIndex: number) => void;
  hideControls?: boolean;
  hideModeSwitcher?: boolean;
  compact?: boolean;
}

export const SmartphonePlayer: React.FC<SmartphonePlayerProps> = ({
  className = '',
  autoplay = false,
  videoSrc = '/assets/videos/vajra-mobile-demo.mp4',
  posterSrc = '/assets/images/demo-poster.svg',
  onStepChange,
  hideControls = false,
  hideModeSwitcher = false,
  compact = false,
}) => {
  // Player State
  const [isPlaying, setIsPlaying] = useState(autoplay);
  const [currentTime, setCurrentTime] = useState(0);
  const totalDuration = 18; // 18-second journey
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasStarted, setHasStarted] = useState(autoplay);
  const [playbackMode, setPlaybackMode] = useState<'simulation' | 'video'>('simulation');
  const [videoAvailable, setVideoAvailable] = useState<boolean | null>(null);
  const [videoError, setVideoError] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Check if external video is available
  useEffect(() => {
    const checkVideo = async () => {
      try {
        const res = await fetch(videoSrc, { method: 'HEAD' });
        if (res.ok) {
          setVideoAvailable(true);
        } else {
          setVideoAvailable(false);
        }
      } catch {
        setVideoAvailable(false);
      }
    };
    checkVideo();
  }, [videoSrc]);

  // Main simulation timer loop
  useEffect(() => {
    if (playbackMode === 'simulation' && isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          const next = prev + 0.1;
          if (next >= totalDuration) {
            return 0; // Loop seamlessly
          }
          return parseFloat(next.toFixed(1));
        });
      }, 100);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, playbackMode]);

  // Sync step changes with parent
  const getCurrentStepIndex = () => {
    if (currentTime < 3.0) return 0; // Scan QR
    if (currentTime < 5.5) return 1; // Open interface & rating
    if (currentTime < 9.0) return 2; // Select tags
    if (currentTime < 13.5) return 3; // AI Draft
    if (currentTime < 16.0) return 4; // Select & Copy
    return 5; // Google Maps Post
  };

  const activeStep = getCurrentStepIndex();

  useEffect(() => {
    if (onStepChange) {
      onStepChange(activeStep);
    }
  }, [activeStep, onStepChange]);

  // Handle Fullscreen Toggle
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  // Synchronized Caption Text
  const getCaption = () => {
    switch (activeStep) {
      case 0:
        return 'Step 1 of 5: Customer scans branded tabletop QR stand with default camera (no app needed)';
      case 1:
        return 'Step 2 of 5: Instant review portal opens with venue branding and 5-star rating selector';
      case 2:
        return 'Step 3 of 5: Customer selects experience highlights (e.g. Handmade Pasta, Great Ambiance)';
      case 3:
        return 'Step 4 of 5: VAJRA AI synthesizes an authentic, articulate draft in under 3 seconds';
      case 4:
        return 'Step 5 of 5: Customer approves draft and 1-tap deep links directly into Google Maps';
      case 5:
        return 'Success: Verified 5-star review published directly to Google Business Profile!';
      default:
        return 'VAJRA AI Mobile Customer Review Flow';
    }
  };

  // Handle Play/Pause
  const togglePlay = useCallback(() => {
    setHasStarted(true);
    setIsPlaying((prev) => {
      const next = !prev;
      if (playbackMode === 'video' && videoRef.current) {
        if (!next) {
          videoRef.current.pause();
        } else {
          videoRef.current.play().catch(() => {});
        }
      }
      return next;
    });
  }, [playbackMode]);

  // Jump to specific timestamp
  const jumpToTime = (time: number) => {
    if (!hasStarted) setHasStarted(true);
    setCurrentTime(time);
    if (playbackMode === 'video' && videoRef.current) {
      videoRef.current.currentTime = time;
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Keyboard accessibility controls (Space / K to toggle play, M to toggle mute)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      if (e.code === 'Space' || e.key === 'k' || e.key === 'K') {
        e.preventDefault();
        togglePlay();
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        setIsMuted((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay]);

  return (
    <div
      ref={containerRef}
      className={`relative flex flex-col items-center justify-center select-none ${className}`}
    >
      {/* Mode Switcher Pill (Top) */}
      {!hideModeSwitcher && (
        <div className="mb-4 flex items-center gap-2 bg-brand-offwhite p-1 rounded-full border border-brand-border text-xs z-10 shadow-xs">
          <button
            type="button"
            onClick={() => {
              setPlaybackMode('simulation');
              setIsPlaying(true);
            }}
            className={`px-3 py-1 rounded-full font-semibold transition-all flex items-center gap-1.5 ${
              playbackMode === 'simulation'
                ? 'bg-brand-emerald text-white shadow-xs'
                : 'text-brand-charcoal hover:text-brand-emerald'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Simulation</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaybackMode('video');
              setIsPlaying(true);
            }}
            className={`px-3 py-1 rounded-full font-semibold transition-all flex items-center gap-1.5 ${
              playbackMode === 'video'
                ? 'bg-brand-emerald text-white shadow-xs'
                : 'text-brand-charcoal hover:text-brand-emerald'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span>MP4 Video Player {videoAvailable ? '(Loaded)' : '(Placeholder)'}</span>
          </button>
        </div>
      )}

      {/* Realistic Smartphone Hardware Mockup Frame */}
      <div
        className={`relative w-full ${
          compact
            ? 'max-w-[200px] xs:max-w-[225px] sm:max-w-[250px]'
            : 'max-w-[280px] xs:max-w-[310px] sm:max-w-[340px] md:max-w-[360px]'
        } aspect-[9/19.5] bg-gray-900 rounded-[38px] sm:rounded-[52px] p-2 sm:p-2.5 shadow-2xl border-4 border-gray-700/80 ring-1 ring-black/40 flex flex-col overflow-hidden`}
      >
        {/* Subtle Outer Hardware Buttons Simulation */}
        <div className="absolute -left-[7px] top-28 w-1 h-8 bg-gray-700 rounded-l-md" />
        <div className="absolute -left-[7px] top-40 w-1 h-12 bg-gray-700 rounded-l-md" />
        <div className="absolute -left-[7px] top-56 w-1 h-12 bg-gray-700 rounded-l-md" />
        <div className="absolute -right-[7px] top-36 w-1 h-16 bg-gray-700 rounded-r-md" />

        {/* Dynamic Island / Speaker Chamber */}
        <div
          className={`absolute ${
            compact ? 'top-2.5 w-20 h-4 px-2' : 'top-4 w-28 h-6 px-3'
          } left-1/2 -translate-x-1/2 bg-black rounded-full z-40 flex items-center justify-between shadow-md`}
        >
          <span className={`${compact ? 'w-1.5 h-1.5' : 'w-2.5 h-2.5'} rounded-full bg-emerald-500/80 animate-pulse`} />
          <span className={`${compact ? 'text-[8px]' : 'text-[9px]'} font-mono font-bold text-gray-400`}>9:41</span>
          <span className={`${compact ? 'w-1.5 h-1.5' : 'w-2 h-2'} rounded-full bg-blue-500/60`} />
        </div>

        {/* Inner Screen Display */}
        <div
          className={`relative w-full h-full bg-white ${
            compact ? 'rounded-[30px] pt-6 pb-2 px-2 text-[10px]' : 'rounded-[44px] pt-8 pb-3 px-3.5 text-xs'
          } overflow-hidden flex flex-col text-brand-charcoal shadow-inner`}
        >
          {/* Status Bar */}
          <div className="flex items-center justify-between text-[11px] font-semibold text-brand-grey px-2 mb-2 z-20">
            <span>9:41</span>
            <div className="flex items-center gap-1.5">
              <Wifi className="w-3 h-3 text-brand-charcoal" />
              <Battery className="w-3.5 h-3.5 text-brand-charcoal" />
            </div>
          </div>

          {/* MODE A: Native MP4 Video Player */}
          {playbackMode === 'video' ? (
            <div className="relative flex-1 rounded-3xl overflow-hidden bg-black flex flex-col justify-center">
              <video
                ref={videoRef}
                src={videoSrc}
                poster={posterSrc}
                playsInline
                muted={isMuted}
                loop
                className="w-full h-full object-cover"
                onError={() => {
                  setPlaybackMode('simulation');
                  setVideoError('External video unavailable. Switched to high-fidelity simulation engine.');
                }}
                onTimeUpdate={() => {
                  if (videoRef.current) {
                    setCurrentTime(videoRef.current.currentTime);
                  }
                }}
              />
              {!hasStarted && !hideControls && (
                <div
                  onClick={togglePlay}
                  className="absolute inset-0 bg-black/60 backdrop-blur-xs flex flex-col items-center justify-center cursor-pointer p-4 text-center z-30"
                >
                  <div className="w-16 h-16 rounded-full bg-brand-emerald text-white flex items-center justify-center shadow-lg transform transition-transform hover:scale-110 mb-3">
                    <Play className="w-8 h-8 fill-white ml-1" />
                  </div>
                  <h4 className="text-sm font-bold text-white">Watch Mobile Demo Video</h4>
                  <p className="text-[11px] text-gray-300 mt-1">Tap to begin demonstration</p>
                </div>
              )}
            </div>
          ) : (
            /* MODE B: Original High-Fidelity Animated Simulation Engine */
            <div className="relative flex-1 rounded-3xl overflow-hidden bg-white flex flex-col justify-between p-1.5 text-xs">
              {/* STAGE 1 (0s – 3.0s): QR Code Camera View */}
              {currentTime < 3.0 && (
                <div className="flex-1 flex flex-col items-center justify-between py-2 text-center relative animate-fade-in bg-gray-900 rounded-2xl text-white p-3 overflow-hidden">
                  <div className="flex items-center justify-between w-full text-[10px] text-gray-400">
                    <span className="flex items-center gap-1">
                      <Camera className="w-3 h-3" /> Camera
                    </span>
                    <span>PHOTO 1x</span>
                  </div>

                  {/* Camera Reticle & Table Stand */}
                  <div className="relative w-44 h-44 rounded-2xl border-2 border-emerald-400 p-2 flex flex-col items-center justify-center bg-black/40 shadow-lg">
                    {/* Corner Reticle Accents */}
                    <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-emerald-400" />
                    <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-emerald-400" />
                    <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-emerald-400" />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-emerald-400" />

                    <QrCode className="w-24 h-24 text-white animate-pulse" />
                    <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider mt-1">
                      Table Standee #08
                    </span>
                  </div>

                  {/* Dropdown Safari Link Notification Banner */}
                  <div className="w-full bg-white/95 backdrop-blur-md rounded-xl p-2.5 text-brand-charcoal text-left shadow-lg border border-brand-border animate-fade-in">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-brand-emerald text-white flex items-center justify-center font-bold text-[10px]">
                        V
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-bold truncate">QR Code Detected</p>
                        <p className="text-[9px] text-brand-grey truncate">review.vajra.ai/artisan-roast</p>
                      </div>
                      <span className="text-[9px] bg-brand-emerald-light text-brand-emerald font-bold px-2 py-0.5 rounded-full">
                        Open
                      </span>
                    </div>
                  </div>

                  {/* Animated Tap Cursor */}
                  <div className="absolute bottom-8 right-12 w-8 h-8 rounded-full bg-white/40 border-2 border-white animate-ping pointer-events-none" />
                </div>
              )}

              {/* STAGE 2 (3.0s – 5.5s): Restaurant Review Interface Loads & Star Selection */}
              {currentTime >= 3.0 && currentTime < 5.5 && (
                <div className="flex-1 flex flex-col justify-between py-2 animate-fade-in text-center">
                  <div>
                    {/* Venue Logo & Title */}
                    <div className="w-10 h-10 rounded-2xl bg-brand-emerald text-white font-extrabold text-sm flex items-center justify-center mx-auto mb-1.5 shadow-sm">
                      V
                    </div>
                    <h5 className="text-sm font-extrabold text-brand-charcoal">Artisan Roast Café</h5>
                    <p className="text-[10px] text-brand-grey">Table #08 • Downtown Flagship</p>
                    <div className="inline-flex items-center gap-1 mt-1 text-[9px] text-brand-emerald bg-brand-emerald-light px-2 py-0.5 rounded-full font-semibold">
                      <CheckCircle2 className="w-3 h-3" /> Verified Venue
                    </div>

                    {/* Star Rating Section */}
                    <div className="mt-4 p-3 rounded-2xl bg-brand-offwhite border border-brand-border">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-brand-charcoal mb-2">
                        How would you rate your visit?
                      </p>
                      <div className="flex justify-center gap-1 text-amber-400">
                        <Star className="w-6 h-6 fill-amber-400 animate-bounce" />
                        <Star className="w-6 h-6 fill-amber-400 animate-bounce delay-75" />
                        <Star className="w-6 h-6 fill-amber-400 animate-bounce delay-100" />
                        <Star className="w-6 h-6 fill-amber-400 animate-bounce delay-150" />
                        <Star className="w-6 h-6 fill-amber-400 animate-bounce delay-200" />
                      </div>
                      <span className="text-[11px] font-bold text-brand-emerald block mt-1.5">
                        5 Stars — Exceptional!
                      </span>
                    </div>
                  </div>

                  {/* Animated Tap Cursor on 5th Star */}
                  <div className="relative">
                    <p className="text-[9px] text-brand-grey">Auto-advancing to experience highlights...</p>
                  </div>
                </div>
              )}

              {/* STAGE 3 (5.5s – 9.0s): Select Language & Feedback Highlights */}
              {currentTime >= 5.5 && currentTime < 9.0 && (
                <div className="flex-1 flex flex-col justify-between py-1 text-left animate-fade-in">
                  <div>
                    <div className="flex items-center justify-between pb-2 border-b border-brand-border">
                      <span className="text-[10px] font-bold text-brand-charcoal">What made it special?</span>
                      <span className="text-[9px] bg-brand-offwhite text-brand-charcoal px-2 py-0.5 rounded border border-brand-border font-semibold">
                        Lang: EN
                      </span>
                    </div>

                    {/* Feedback Tag Chips */}
                    <div className="mt-3 space-y-1.5">
                      <span className="text-[9px] font-bold text-brand-grey uppercase">Tap highlights:</span>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <span className="px-2.5 py-1 rounded-lg bg-brand-emerald text-white text-[10px] font-semibold flex items-center gap-1 shadow-xs">
                          <CheckCircle2 className="w-3 h-3" /> Handmade Pasta
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-brand-emerald text-white text-[10px] font-semibold flex items-center gap-1 shadow-xs">
                          <CheckCircle2 className="w-3 h-3" /> Attentive Service
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-brand-emerald text-white text-[10px] font-semibold flex items-center gap-1 shadow-xs">
                          <CheckCircle2 className="w-3 h-3" /> Cozy Ambience
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-brand-offwhite border border-brand-border text-brand-grey text-[10px]">
                          + Great Value
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-brand-offwhite border border-brand-border text-brand-grey text-[10px]">
                          + Fresh Espresso
                        </span>
                      </div>
                    </div>

                    {/* AI Drafting Prompt Banner */}
                    <div className="mt-4 p-2.5 rounded-xl bg-brand-emerald-light/60 border border-brand-emerald/30 flex items-center gap-2 text-[10px] text-brand-charcoal">
                      <Sparkles className="w-4 h-4 text-brand-emerald animate-spin-slow shrink-0" />
                      <span>Synthesizing your experience into a personalized review draft...</span>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="w-full py-2 rounded-xl bg-brand-emerald text-white text-xs font-bold shadow-xs">
                      Generate AI Review
                    </div>
                  </div>
                </div>
              )}

              {/* STAGE 4 (9.0s – 13.5s): View AI-Generated Review Suggestions */}
              {currentTime >= 9.0 && currentTime < 13.5 && (
                <div className="flex-1 flex flex-col justify-between py-1 text-left animate-fade-in">
                  <div>
                    <div className="flex items-center justify-between pb-1.5 border-b border-brand-border">
                      <span className="text-[10px] font-bold text-brand-emerald flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-brand-emerald" /> AI Review Suggested
                      </span>
                      <span className="text-[9px] text-brand-grey font-medium">Editable</span>
                    </div>

                    {/* Stars */}
                    <div className="flex text-amber-400 text-sm my-1.5">
                      ★★★★★ <span className="text-[10px] text-brand-grey ml-1.5 font-normal">(5.0)</span>
                    </div>

                    {/* Draft Card */}
                    <div className="p-3 rounded-xl bg-brand-offwhite border border-brand-border shadow-xs space-y-1.5">
                      <p className="text-[11px] text-brand-charcoal leading-relaxed font-sans">
                        &ldquo;Had an incredible dinner at Artisan Roast! The handmade pasta was cooked to perfection, the service was attentive and warm, and the cozy ambiance made the evening special. Highly recommend!&rdquo;
                      </p>
                      <div className="flex items-center justify-between pt-1 border-t border-brand-border/60 text-[9px] text-brand-grey">
                        <span>Tone: Articulate & Authentic</span>
                        <span className="text-brand-emerald font-semibold">100% Genuine</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <button
                      type="button"
                      className="w-full py-2.5 rounded-xl bg-brand-emerald hover:bg-brand-emerald-hover text-white text-xs font-bold shadow-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>Copy & Continue to Google</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                    <p className="text-[9px] text-center text-brand-grey">
                      Deep links directly into Google Maps
                    </p>
                  </div>
                </div>
              )}

              {/* STAGE 5 (13.5s – 16.0s): Select Review & Copy Feedback */}
              {currentTime >= 13.5 && currentTime < 16.0 && (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-3 animate-fade-in space-y-3">
                  <div className="w-14 h-14 rounded-full bg-brand-emerald text-white flex items-center justify-center shadow-md animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-brand-charcoal">Review Copied!</h5>
                    <p className="text-[10px] text-brand-grey mt-1">
                      Opening Google Maps profile in 1 tap...
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-brand-offwhite border border-brand-border text-[10px] text-brand-charcoal max-w-[200px] truncate">
                    &ldquo;Had an incredible dinner at Artisan Roast...&rdquo;
                  </div>
                </div>
              )}

              {/* STAGE 6 (16.0s – 18.0s): Continue to Google and Submit Review */}
              {currentTime >= 16.0 && (
                <div className="flex-1 flex flex-col justify-between py-1 text-left animate-fade-in">
                  <div className="space-y-2.5">
                    {/* Google Maps Header */}
                    <div className="flex items-center gap-2 pb-2 border-b border-brand-border">
                      <div className="w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center font-bold text-[10px]">
                        G
                      </div>
                      <div>
                        <h6 className="text-xs font-bold text-brand-charcoal">Google Maps</h6>
                        <p className="text-[9px] text-brand-grey">Artisan Roast Café & Bistro</p>
                      </div>
                    </div>

                    <div className="flex text-amber-400 text-sm">★★★★★</div>

                    {/* Pasted text */}
                    <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-200 text-[10px] text-brand-charcoal leading-relaxed">
                      &ldquo;Had an incredible dinner at Artisan Roast! The handmade pasta was cooked to perfection, the service was attentive and warm, and the cozy ambiance made the evening special. Highly recommend!&rdquo;
                    </div>

                    {/* Google Success Banner */}
                    <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-emerald-800 text-[10px]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="font-semibold">Review successfully published to Google!</span>
                    </div>
                  </div>

                  <div className="text-center">
                    <span className="text-[9px] text-brand-grey block mb-1">
                      Cycle completes in 18 seconds
                    </span>
                    <button
                      type="button"
                      onClick={() => setCurrentTime(0)}
                      className="w-full py-1.5 rounded-xl bg-brand-offwhite border border-brand-border text-brand-charcoal text-[10px] font-semibold flex items-center justify-center gap-1 hover:bg-gray-100"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Replay From Step 1</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Home Touch Bar */}
          <div className="w-24 h-1 bg-gray-300 rounded-full mx-auto mt-2 shrink-0" />
        </div>
      </div>

      {/* Video Control Bar & Progress Scrubber */}
      {!hideControls && (
        <div className="mt-5 w-full max-w-[280px] xs:max-w-[340px] sm:max-w-[420px] bg-brand-offwhite rounded-2xl border border-brand-border p-3 sm:p-3.5 shadow-subtle space-y-2.5">
          {/* Progress Bar (Scrubbable) */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px] font-mono text-brand-grey">
              <span className="font-semibold text-brand-charcoal">{formatTime(currentTime)}</span>
              <span>{formatTime(totalDuration)}</span>
            </div>
            <div
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const clickPos = (e.clientX - rect.left) / rect.width;
                jumpToTime(clickPos * totalDuration);
              }}
              className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden cursor-pointer relative"
            >
              <div
                className="h-full bg-brand-emerald rounded-full transition-all duration-100"
                style={{ width: `${(currentTime / totalDuration) * 100}%` }}
              />
            </div>
          </div>

          {/* Video Control Buttons */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="w-9 h-9 rounded-xl bg-brand-emerald text-white flex items-center justify-center shadow-xs hover:bg-brand-emerald-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald"
                aria-label={isPlaying ? 'Pause demonstration' : 'Play demonstration'}
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
              </button>

              <button
                type="button"
                onClick={() => setCurrentTime(0)}
                className="w-8 h-8 rounded-xl bg-white border border-brand-border text-brand-charcoal flex items-center justify-center hover:bg-gray-100 transition-colors"
                aria-label="Restart demonstration"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setIsMuted(!isMuted)}
                className="w-8 h-8 rounded-xl bg-white border border-brand-border text-brand-charcoal flex items-center justify-center hover:bg-gray-100 transition-colors"
                aria-label={isMuted ? 'Unmute video audio' : 'Mute video audio'}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-brand-emerald" />}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-brand-emerald bg-brand-emerald-light px-2 py-0.5 rounded-full">
                Phase {activeStep + 1} of 6
              </span>
              <button
                type="button"
                onClick={toggleFullscreen}
                className="w-8 h-8 rounded-xl bg-white border border-brand-border text-brand-charcoal flex items-center justify-center hover:bg-gray-100 transition-colors"
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              >
                {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Fallback Notice if Video Failed */}
          {videoError && (
            <div className="text-[10px] text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1.5 rounded-lg text-center font-medium">
              {videoError}
            </div>
          )}

          {/* Step Navigation Quick Jump Pills */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1 pt-1.5 border-t border-brand-border/60">
            {[
              { label: '1. Scan', time: 0 },
              { label: '2. Rate', time: 3.5 },
              { label: '3. Tags', time: 6.0 },
              { label: '4. AI', time: 9.5 },
              { label: '5. Copy', time: 14.0 },
              { label: '6. Post', time: 16.5 },
            ].map((pill, pIdx) => (
              <button
                key={pIdx}
                type="button"
                onClick={() => jumpToTime(pill.time)}
                className={`py-1 px-1.5 rounded-lg text-[10px] font-semibold truncate transition-colors ${
                  activeStep === pIdx
                    ? 'bg-brand-emerald text-white'
                    : 'bg-white text-brand-grey border border-brand-border hover:text-brand-charcoal'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Synchronized Real-Time Caption Bar */}
      <div
        className={`mt-3 ${
          compact
            ? 'max-w-[220px] xs:max-w-[250px] text-[10px] sm:text-[11px] py-1 px-2.5'
            : 'mt-4 max-w-[340px] sm:max-w-[440px] text-xs py-2 px-4'
        } text-center rounded-xl bg-brand-emerald-light/60 border border-brand-emerald/20 font-medium text-brand-charcoal transition-all duration-300`}
      >
        <span className="text-brand-emerald font-bold mr-1">▶</span>
        <span>{getCaption()}</span>
      </div>
    </div>
  );
};
