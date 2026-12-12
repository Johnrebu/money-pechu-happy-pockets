import React, { useState, useEffect, useRef } from "react";
import {
  Sparkles,
  Rotate3d,
  Layers,
  Film,
  Play,
  Pause,
  Volume2,
  VolumeX,
  RotateCcw,
  ArrowRight,
  Eye,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Scroll3DShowcaseProps {
  /** Optional URL to a custom AI-generated 3D turntable video (e.g. from ElevenLabs / Luma / Runway) */
  videoUrl?: string;
  initialViewMode?: "video" | "exploded";
  className?: string;
}

export function Scroll3DShowcase({
  videoUrl = "/videos/turntable.mp4",
  initialViewMode,
  className,
}: Scroll3DShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0); // 0 to 1
  const [activeStage, setActiveStage] = useState<1 | 2 | 3 | 4>(1);

  // Active view: "video" (10s AI turntable) vs "exploded" (native 3D CSS layers)
  const [viewMode, setViewMode] = useState<"video" | "exploded">(
    initialViewMode ?? (videoUrl ? "video" : "exploded"),
  );

  // Video playback states
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(10);

  // Magnetic Button Effect State
  const [btnPos, setBtnPos] = useState({ x: 0, y: 0 });
  const magneticBtnRef = useRef<HTMLAnchorElement>(null);

  // Track scroll inside container
  useEffect(() => {
    let frameId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        if (rect.bottom < 0 || rect.top > windowHeight) return;

        // Calculate progress through container
        const totalDist = rect.height - windowHeight;
        if (totalDist <= 0) return;

        const current = -rect.top;
        const progress = Math.min(Math.max(current / totalDist, 0), 1);
        setScrollProgress((previous) =>
          Math.abs(previous - progress) > 0.002 ? progress : previous,
        );

        // Map progress to 4 Stages
        if (progress < 0.25) setActiveStage(1);
        else if (progress < 0.55) setActiveStage(2);
        else if (progress < 0.8) setActiveStage(3);
        else setActiveStage(4);

        // Keep video scrubbing scoped to the active video view.
        if (viewMode === "video" && videoRef.current && !isPlaying) {
          const vidDur = videoRef.current.duration || 10;
          videoRef.current.currentTime = progress * vidDur;
          setCurrentTime(progress * vidDur);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(frameId);
    };
  }, [isPlaying, viewMode]);

  // Video time update listener
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      if (videoRef.current.duration) {
        setDuration(videoRef.current.duration);
      }
    }
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  // Magnetic button hover logic
  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!magneticBtnRef.current) return;
    const rect = magneticBtnRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * 0.35;
    const deltaY = (e.clientY - centerY) * 0.35;
    setBtnPos({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setBtnPos({ x: 0, y: 0 });
  };

  // 3D transformations calculated from scrollProgress
  const turntableRotation = scrollProgress * 360;
  const explosionDistance = Math.max(0, (scrollProgress - 0.45) * 120);
  const bookOpenAngle = Math.min(Math.max((scrollProgress - 0.5) * 200, 0), 85);

  const formatTime = (secs: number) => {
    const s = Math.floor(secs);
    const ms = Math.floor((secs - s) * 10);
    return `00:${s.toString().padStart(2, "0")}.${ms}`;
  };

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full bg-[#FAF8F5] border-y border-[#E5E0D8]", className)}
      style={{ height: "300vh" }} // Sticky scroll runway
    >
      {/* Sticky Viewport Container */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden select-none">
        {/* Soft Ambient Radial Lights (Warm Golden Parchment + Emerald) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 40%, rgba(212, 175, 55, 0.14) 0%, rgba(19, 134, 92, 0.06) 50%, transparent 80%)",
          }}
        />

        {/* Top Floating Stage Indicator Bar */}
        <div className="relative z-20 pt-6 px-4 max-w-7xl mx-auto w-full flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-emerald-200/80 shadow-xs text-xs font-bold text-[#13865C]">
            <Rotate3d className="w-3.5 h-3.5 animate-spin-slow" />
            <span className="font-tamil">3D சினிமாட்டிக் ஆய்வு • 360° Motion Showcase</span>
            <span className="font-mono text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
              {Math.round(scrollProgress * 100)}%
            </span>
          </div>

          {/* Mode Switcher Pill (Video vs Exploded Anatomy) */}
          {videoUrl && (
            <div className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-gray-200 bg-white/90 p-1 text-xs font-medium shadow-xs">
              <button
                type="button"
                onClick={() => setViewMode("video")}
                className={cn(
                  "flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-3 transition-all cursor-pointer font-tamil",
                  viewMode === "video"
                    ? "bg-[#13865C] text-white shadow-xs font-bold"
                    : "text-gray-600 hover:text-gray-900",
                )}
              >
                <Film className="w-3.5 h-3.5 text-amber-300" />
                <span>3D வீடியோ (10s Turntable)</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("exploded")}
                className={cn(
                  "flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-3 transition-all cursor-pointer font-tamil",
                  viewMode === "exploded"
                    ? "bg-[#13865C] text-white shadow-xs font-bold"
                    : "text-gray-600 hover:text-gray-900",
                )}
              >
                <Layers className="w-3.5 h-3.5 text-emerald-200" />
                <span>3D அடுக்குகள் & பக்கங்கள்</span>
              </button>
            </div>
          )}

          {/* Stage Step Dots */}
          <div className="hidden md:flex items-center gap-3 text-xs font-mono text-[#12304A]/70 bg-white/80 backdrop-blur-xs px-4 py-1.5 rounded-full border border-gray-200">
            <span className={cn(activeStage === 1 && "font-bold text-[#13865C]")}>1. Hero</span>
            <span>•</span>
            <span className={cn(activeStage === 2 && "font-bold text-[#13865C]")}>
              2. 360° Turntable
            </span>
            <span>•</span>
            <span className={cn(activeStage === 3 && "font-bold text-[#13865C]")}>
              3. Exploded View
            </span>
            <span>•</span>
            <span className={cn(activeStage === 4 && "font-bold text-[#13865C]")}>
              4. Financial Specs
            </span>
          </div>
        </div>

        {/* =========================================================================
         * CENTER 3D STAGE (TURNTABLE VIDEO / EXPLODED 3D BOOK & COIN)
         * ========================================================================= */}
        <div className="relative z-10 flex-1 flex items-center justify-center max-w-6xl mx-auto w-full px-4 my-auto">
          {viewMode === "video" && videoUrl ? (
            /* LAYER 1: 10-SEC 3D AI TURNTABLE VIDEO (Scroll-Scrubbed + Interactive Play) */
            <div className="relative w-full max-w-3xl aspect-video rounded-3xl overflow-hidden shadow-2xl border-2 border-emerald-200 bg-[#f5fbf6] flex flex-col justify-end group">
              {/* Ground Pedestal Ring Light Under the Video Frame */}
              <div
                aria-hidden="true"
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-16 rounded-full bg-linear-to-b from-amber-400/40 via-emerald-400/20 to-transparent blur-xl pointer-events-none"
              />

              {/* HTML5 Native Video Tag */}
              <video
                ref={videoRef}
                src={videoUrl}
                playsInline
                muted={isMuted}
                loop
                preload="none"
                onTimeUpdate={handleTimeUpdate}
                onError={() => setViewMode("exploded")}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Top Video Header Overlay */}
              <div className="absolute top-3 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-emerald-200 text-[11px] font-mono text-[#13865C] shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#39B54A] animate-pulse" />
                  <span>4K 3D TURNTABLE • MONEY PECHU</span>
                </div>
                <div className="px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-md border border-emerald-100 text-[10px] font-mono text-[#496b56] shadow-sm">
                  {isPlaying ? "LOOPING PLAY" : "SCROLL SCRUBBED"}
                </div>
              </div>

              {/* Bottom Interactive Video Controller Bar */}
              <div className="relative z-20 p-4 bg-linear-to-t from-white/95 via-white/75 to-transparent flex flex-col gap-2 transition-opacity duration-200">
                {/* Timeline Scrubber */}
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="0"
                    max={duration || 10}
                    step="0.05"
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full h-1.5 bg-emerald-100 rounded-lg appearance-none cursor-pointer accent-[#39B54A]"
                    title="Scrub 3D turntable time"
                  />
                  <span className="text-[11px] font-mono text-amber-700 shrink-0">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>

                {/* Control Actions Row */}
                <div className="flex items-center justify-between text-[#173d2d] text-xs pt-1">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={togglePlay}
                      className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#13865C] hover:bg-[#0F6F4C] text-white font-bold transition-all shadow-sm cursor-pointer"
                    >
                      {isPlaying ? (
                        <Pause className="w-3.5 h-3.5" />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-current" />
                      )}
                      <span>{isPlaying ? "நிறுத்து (Pause)" : "இயக்கு (Play 10s)"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={toggleMute}
                      className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[#13865C] transition-all cursor-pointer"
                      title={isMuted ? "Unmute" : "Mute"}
                    >
                      {isMuted ? (
                        <VolumeX className="w-3.5 h-3.5" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                    </button>

                    <span className="hidden sm:inline text-[11px] text-gray-600 font-tamil">
                      {isPlaying ? "தொடர்ந்து சுழல்கிறது" : "மவுஸ் / டச் மூலம் ஸ்க்ரோல் செய்யும்போது சுழலும்"}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-emerald-800 font-mono">
                    <Sparkles className="w-3 h-3 text-emerald-600" />
                    <span>24K Gold Coin & Hardcover</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* LAYER 2: NATIVE CSS 3D + HARDWARE ACCELERATED TURNTABLE & EXPLODED ANATOMY */
            <div
              className="relative w-full max-w-md aspect-[1/1.1] flex items-center justify-center preserve-3d"
              style={{
                perspective: "1600px",
              }}
            >
              {/* Ground Pedestal / Turntable Reflection Ring */}
              <div
                className="absolute bottom-6 w-80 h-24 rounded-full border border-amber-400/30 bg-linear-to-b from-amber-100/50 via-white/80 to-transparent pointer-events-none blur-[0.5px] shadow-lg"
                style={{
                  transform: "rotateX(75deg) translateZ(-80px)",
                }}
              >
                <div className="absolute inset-2 rounded-full border border-dashed border-amber-500/30 animate-spin-slow" />
              </div>

              {/* 3D ROTATING PIVOT GROUP */}
              <div
                className="relative w-64 h-84 preserve-3d transition-transform duration-75 ease-out"
                style={{
                  transform: `rotateY(${turntableRotation}deg) rotateX(${12 + scrollProgress * 6}deg)`,
                }}
              >
                {/* 1. PHYSICAL HARDBOUND MONEY PECHU BOOK (Front & Back Faces) */}
                <div
                  className="absolute inset-0 rounded-2xl rounded-l-xs bg-[#e6f3e9] text-[#173d2d] p-6 shadow-2xl border-y border-r border-emerald-200 preserve-3d transition-all duration-100"
                  style={{
                    transform: `translateZ(${explosionDistance * 0.4}px)`,
                  }}
                >
                  {/* Gold Foil Title & Emblem */}
                  <div className="h-full flex flex-col justify-between border border-emerald-200 rounded-xl p-4 bg-linear-to-br from-white to-[#dcefe2]">
                    <div className="text-center pt-2">
                      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-emerald-800 font-mono">
                        Author Edition
                      </span>
                      <div className="w-10 h-10 mx-auto mt-2 rounded-full border border-emerald-300 flex items-center justify-center bg-white/75">
                        <span className="font-serif font-black text-emerald-700 text-sm">MP</span>
                      </div>
                    </div>

                    <div className="text-center space-y-1">
                      <h3 className="font-tamil text-xl font-extrabold text-[#173d2d] leading-tight">
                        சாதாரண பங்கு <br />
                        <span className="text-emerald-700">அசாதாரண லாபம்</span>
                      </h3>
                      <p className="text-[10px] text-amber-800 font-tamil">ஆனந்த் சீனிவாசன்</p>
                    </div>

                    <div className="text-center border-t border-emerald-200 pt-2 text-[9px] text-gray-600 font-mono">
                      Trust • Growth • Wealth
                    </div>
                  </div>

                  {/* Ribbon Bookmark */}
                  <div className="absolute -top-3 right-6 w-5 h-16 bg-[#B78B36] shadow-md [clip-path:polygon(0_0,100%_0,100%_100%,50%_80%,0_100%)]" />
                </div>

                {/* 2. EXPLODED INNER PARCHMENT PAGES (Drifting Outward on Scroll) */}
                <div
                  className="absolute inset-1.5 rounded-2xl bg-[#f5fbf6] text-[#173d2d] p-5 shadow-lg border border-emerald-100 preserve-3d transition-all duration-100 flex flex-col justify-between"
                  style={{
                    transform: `rotateY(${-bookOpenAngle}deg) translateZ(${-explosionDistance * 0.8}px) translateX(${explosionDistance * 0.6}px)`,
                  }}
                >
                  <div className="space-y-1.5">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[#13865C] font-mono block">
                      Chapter Excerpt · அத்தியாயம்
                    </span>
                    <h4 className="font-tamil text-xs font-bold text-[#173d2d]">
                      பணவீக்கத்தை வெல்லும் முதலீட்டு கலை:
                    </h4>
                    <p className="font-tamil text-[10px] text-gray-700 leading-relaxed">
                      "பணத்தை சேமித்து வைப்பதை விட, பணவீக்கத்தை விட அதிக லாபம் ஈட்டும் சொத்துக்களில் முதலீடு
                      செய்வதே குடும்பத்தின் உண்மையான நிதி விடுதலை."
                    </p>
                  </div>
                  <div className="text-[9px] font-mono text-[#173d2d]/60 border-t border-emerald-100 pt-1 flex justify-between">
                    <span>பக்கம் 48</span>
                    <span>Anand Srinivasan</span>
                  </div>
                </div>

                {/* 3. 24K SOVEREIGN GOLD BULLION COIN (Floating in 3D Orbit) */}
                <div
                  className="absolute -top-8 -right-12 w-28 h-28 rounded-full preserve-3d transition-all duration-100"
                  style={{
                    transform: `translateZ(${60 + explosionDistance * 1.5}px) rotateY(${-turntableRotation * 1.5}deg)`,
                  }}
                >
                  <div
                    className="w-full h-full rounded-full border-2 border-amber-300 shadow-2xl p-1 flex items-center justify-center text-center relative"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 30%, #FEF08A 0%, #F59E0B 45%, #D97706 75%, #92400E 100%)",
                    }}
                  >
                    <div className="w-full h-full rounded-full border border-dashed border-amber-200/60 flex flex-col items-center justify-center p-2">
                      <span className="text-[9px] font-black font-mono text-amber-950">
                        24K 999.9
                      </span>
                      <span className="text-xs font-black font-serif text-amber-950 leading-none">
                        GOLD
                      </span>
                      <span className="text-[8px] font-tamil text-amber-900 mt-0.5">
                        தங்க முதலீடு
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* =========================================================================
         * BOTTOM SECTION: STAGGERED SPECS GRID & MAGNETIC CTA
         * ========================================================================= */}
        <div className="relative z-20 pb-8 px-4 max-w-7xl mx-auto w-full">
          {/* Staggered Specs Grid: Fades In & Translates based on Scroll */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 transition-all duration-500 ease-out"
            style={{
              opacity: Math.min(Math.max((scrollProgress - 0.2) * 2.5, 0), 1),
              transform: `translateY(${Math.max(30 - scrollProgress * 35, 0)}px)`,
            }}
          >
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/95 backdrop-blur-xs border border-gray-200 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 font-mono block">
                01 • Track Record
              </span>
              <p className="text-xl sm:text-2xl font-black font-mono text-[#12304A] mt-1">
                30+ Years
              </p>
              <p className="text-[11px] font-tamil text-gray-500 mt-0.5">
                சந்தை அனுபவம் மற்றும் வழிகாட்டல்
              </p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/95 backdrop-blur-xs border border-gray-200 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 font-mono block">
                02 • Readership
              </span>
              <p className="text-xl sm:text-2xl font-black font-mono text-[#12304A] mt-1">
                50,000+
              </p>
              <p className="text-[11px] font-tamil text-gray-500 mt-0.5">
                அசல் நூல்களைப் பெற்ற வாசகர்கள்
              </p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/95 backdrop-blur-xs border border-gray-200 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 font-mono block">
                03 • Compounding
              </span>
              <p className="text-xl sm:text-2xl font-black font-mono text-[#12304A] mt-1">
                15% - 18%
              </p>
              <p className="text-[11px] font-tamil text-gray-500 mt-0.5">
                நீண்டகால SIP போர்ட்ஃபோலியோ மாதிரி
              </p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/95 backdrop-blur-xs border border-gray-200 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 font-mono block">
                04 • Trust
              </span>
              <p className="text-xl sm:text-2xl font-black font-mono text-[#12304A] mt-1">100%</p>
              <p className="text-[11px] font-tamil text-gray-500 mt-0.5">
                நடுநிலையான சுதந்திர நிதி இதழியல்
              </p>
            </div>
          </div>

          {/* Magnetic CTA Button with Cursor Tracking */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-200/70">
            <div className="text-left">
              <h4 className="text-sm font-bold text-[#12304A] font-tamil">
                ஸ்க்ரோல் செய்து 360° கோணத்தில் முழுமையாக ஆராயுங்கள்
              </h4>
              <p className="text-xs text-gray-500 font-tamil">
                கீழே ஸ்க்ரோல் செய்யும்போது 3D வீடியோவும் புத்தக அடுக்குகளும் முழுமையாக சுழலும்.
              </p>
            </div>

            <a
              ref={magneticBtnRef}
              href="/books"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `translate(${btnPos.x}px, ${btnPos.y}px)`,
                transition: btnPos.x === 0 ? "transform 0.4s ease-out" : "transform 0.08s ease-out",
              }}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-[#13865C] text-white text-xs sm:text-sm font-bold font-tamil hover:bg-[#0F6F4C] shadow-lg hover:shadow-xl cursor-pointer shrink-0"
            >
              <Sparkles className="w-4 h-4 text-emerald-200" />
              <span>நூல்களை ஆர்டர் செய்ய (Explore Books)</span>
              <ArrowRight className="w-4 h-4 text-emerald-100" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
