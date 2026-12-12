import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  RotateCcw,
  Play,
  Pause,
  ZoomIn,
  ZoomOut,
  Sparkles,
  BookOpen,
  Coins,
  ShieldCheck,
  Award,
  ChevronRight,
  Eye,
  Check,
  Film,
  Volume2,
  VolumeX,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type ViewerMode = "coin" | "book" | "video";

interface Viewer360Props {
  initialMode?: ViewerMode | undefined;
  className?: string | undefined;
  onBookSelect?: ((bookId: string) => void) | undefined;
}

const sampleBooks = [
  {
    id: "pangu-santhai",
    title: "எளிய தமிழில் பங்குச் சந்தை",
    titleEn: "Stock Market in Simple Tamil",
    author: "ஆனந்த் சீனிவாசன்",
    price: 399,
    coverColor: "from-emerald-700 via-emerald-800 to-slate-900",
    coverImage: "/site-assets/605db0d606138676.jpg",
    blurb:
      "சிறு முதலீட்டாளர்களுக்கான முழுமையான பங்குச் சந்தை கையேடு. நிறுவனங்களை எவ்வாறு தேர்வு செய்வது, நஷ்டத்தை தவிர்ப்பது எப்படி போன்ற அத்தியாவசிய விதிகள்.",
    pages: "248 பக்கங்கள் • 5வது பதிப்பு",
    isbn: "978-81-94523-11-2",
  },
  {
    id: "panam-puzhakkam",
    title: "பணப் புழக்கம்: நிதி சுதந்திரத்தின் ரகசியம்",
    titleEn: "Cash Flow & Financial Freedom",
    author: "ஆனந்த் சீனிவாசன்",
    price: 349,
    coverColor: "from-blue-700 via-indigo-900 to-slate-900",
    coverImage: "/site-assets/1f9e2b10df111776.jpg",
    blurb: "மாத சம்பளம் முதல் பல வழிகளில் வருமானம் ஈட்டுவது வரை, பணத்தை உங்களுக்காக உழைக்க வைக்கும் வழிமுறைகள்.",
    pages: "196 பக்கங்கள் • 3வது பதிப்பு",
    isbn: "978-81-94523-14-3",
  },
  {
    id: "happy-pockets",
    title: "Happy Pockets: സമ്പത്ത് மற்றும் செல்வம்",
    titleEn: "Happy Pockets: Wealth Psychology",
    author: "ஆனந்த் சீனிவாசன்",
    price: 499,
    coverColor: "from-amber-600 via-amber-800 to-stone-900",
    coverImage: "/site-assets/6f130b9ee27b089d.jpg",
    blurb: "செல்வத்தை உருவாக்குவதற்கும் அதை தலைமுறைக்கு தக்க வைப்பதற்குமான உளவியல் தத்துவங்கள்.",
    pages: "280 பக்கங்கள் • ஹார்ட்கவர் பதிப்பு",
    isbn: "978-81-94523-19-8",
  },
];

const defaultBook = sampleBooks[0]!;

export function Viewer360({ initialMode = "coin", className, onBookSelect }: Viewer360Props) {
  const [mode, setMode] = useState<ViewerMode>(initialMode);
  const [selectedBookIndex, setSelectedBookIndex] = useState(0);
  const [isBookOpen, setIsBookOpen] = useState(false);

  // 3D Video Turntable State
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [videoTime, setVideoTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(10);

  // 3D Rotation State (Euler angles in degrees)
  const [rotY, setRotY] = useState(25);
  const [rotX, setRotX] = useState(10);
  const [zoom, setZoom] = useState(1);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) {
      setAutoRotate(false);
    }
  }, []);

  // Drag physics refs
  const isDraggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const animFrameRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedBook = sampleBooks[selectedBookIndex] ?? defaultBook;

  // Auto-rotation and inertia loop
  useEffect(() => {
    if (!autoRotate) return;

    let lastTime = performance.now();

    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      if (!isDraggingRef.current) {
        // Apply inertia if there's velocity
        if (Math.abs(velocityRef.current.x) > 0.05 || Math.abs(velocityRef.current.y) > 0.05) {
          setRotY((prev) => (prev + velocityRef.current.x) % 360);
          setRotX((prev) => Math.max(-35, Math.min(35, prev - velocityRef.current.y)));
          velocityRef.current.x *= 0.92;
          velocityRef.current.y *= 0.92;
        } else if (autoRotate) {
          // Normal auto-rotate
          setRotY((prev) => (prev + 35 * dt) % 360);
        }
      }

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [autoRotate]);

  // Pointer drag handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    velocityRef.current = { x: 0, y: 0 };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;

    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;

    lastPointerRef.current = { x: e.clientX, y: e.clientY };

    const sensitivity = 0.55;
    const deltaY = dx * sensitivity;
    const deltaX = dy * sensitivity;

    velocityRef.current = { x: deltaY, y: deltaX };

    setRotY((prev) => (prev + deltaY) % 360);
    setRotX((prev) => Math.max(-35, Math.min(35, prev - deltaX)));
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDraggingRef.current = false;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignore pointer capture errors
    }
  };

  const handleZoom = (delta: number) => {
    setZoom((prev) => Math.max(0.75, Math.min(1.75, +(prev + delta).toFixed(2))));
  };

  const handleReset = () => {
    setRotY(25);
    setRotX(10);
    setZoom(1);
    setIsBookOpen(false);
    velocityRef.current = { x: 0, y: 0 };
  };

  // Normalized rotation for light specular sheen
  const normY = ((rotY % 360) + 360) % 360;
  const isFrontFacing = normY >= 270 || normY <= 90;
  const specularX = 50 + Math.sin((rotY * Math.PI) / 180) * 40;

  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden",
        className,
      )}
    >
      {/* Top Controller Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 bg-slate-50/80 px-4 py-3 sm:px-6">
        {/* Mode Selector Tabs */}
        <div className="flex items-center gap-1.5 rounded-lg bg-slate-200/70 p-1">
          <button
            type="button"
            onClick={() => {
              setMode("coin");
              handleReset();
            }}
            className={cn(
              "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-all",
              mode === "coin"
                ? "bg-[#39B54A] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900",
            )}
          >
            <Coins className="h-3.5 w-3.5 text-amber-300" />
            <span>24K தங்கக் காசு 360°</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("book");
              handleReset();
            }}
            className={cn(
              "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
              mode === "book"
                ? "bg-[#39B54A] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900",
            )}
          >
            <BookOpen className="h-3.5 w-3.5 text-emerald-400" />
            <span>புத்தகங்கள் 3D மாதிரி</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("video");
              handleReset();
            }}
            className={cn(
              "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
              mode === "video"
                ? "bg-[#13865C] text-white shadow-xs font-bold"
                : "text-slate-600 hover:text-slate-900",
            )}
          >
            <Film className="h-3.5 w-3.5 text-amber-300" />
            <span>3D சினிமாட்டிக் வீடியோ (10s Commercial)</span>
          </button>
        </div>

        {/* 3D Action Controls */}
        <div className="flex items-center gap-1.5 text-slate-600">
          {mode === "video" ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (!videoRef.current) return;
                  if (isVideoPlaying) {
                    videoRef.current.pause();
                    setIsVideoPlaying(false);
                  } else {
                    videoRef.current.play().catch(() => {});
                    setIsVideoPlaying(true);
                  }
                }}
                className="flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium border border-emerald-200 bg-emerald-50 text-emerald-700 cursor-pointer"
              >
                {isVideoPlaying ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
                <span>{isVideoPlaying ? "இயங்குகிறது" : "இயக்கு"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!videoRef.current) return;
                  videoRef.current.currentTime = 0;
                  videoRef.current.play().catch(() => {});
                  setIsVideoPlaying(true);
                }}
                title="Replay Video"
                className="rounded-md border border-slate-200 bg-white p-1.5 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setAutoRotate(!autoRotate)}
                title={autoRotate ? "Pause Auto-Rotate" : "Start Auto-Rotate"}
                className={cn(
                  "flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium border transition-colors cursor-pointer",
                  autoRotate
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-slate-200 bg-white hover:bg-slate-50",
                )}
              >
                {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">{autoRotate ? "சுழல்கிறது" : "இயக்கு"}</span>
              </button>

              <button
                type="button"
                onClick={() => handleZoom(0.15)}
                title="Zoom In"
                className="rounded-md border border-slate-200 bg-white p-1.5 hover:bg-slate-50 cursor-pointer"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => handleZoom(-0.15)}
                title="Zoom Out"
                className="rounded-md border border-slate-200 bg-white p-1.5 hover:bg-slate-50 cursor-pointer"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={handleReset}
                title="Reset Angle & Zoom"
                className="rounded-md border border-slate-200 bg-white p-1.5 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main 3D Canvas / Interaction Area */}
      <div className="grid lg:grid-cols-12 min-h-115">
        {/* Interactive 3D Stage */}
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative lg:col-span-7 flex flex-col items-center justify-center p-8 bg-linear-to-b from-slate-50/50 via-white to-slate-100/50 select-none cursor-grab active:cursor-grabbing touch-none overflow-hidden"
          style={{ minHeight: "420px" }}
        >
          {/* Subtle Ambient Studio Light Background Grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(#94A3B8 1px, transparent 1px), radial-gradient(#94A3B8 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Interactive Cue Badge */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/5 backdrop-blur-xs text-[11px] font-medium text-slate-600 border border-slate-200/60">
            {mode === "video" ? (
              <>
                <Film className="h-3 w-3 text-amber-600" />
                <span>3D சினிமாட்டிக் வீடியோ • 10s Turntable Commercial</span>
              </>
            ) : (
              <>
                <Eye className="h-3 w-3 text-emerald-600" />
                <span>சுழற்ற இழுக்கவும் • Drag to Rotate 360°</span>
              </>
            )}
          </div>

          {/* Angle Indicator Pill */}
          <div className="absolute top-4 right-4 z-10 px-2 py-0.5 rounded-md bg-white/80 border border-slate-200 text-[10px] font-mono text-slate-500">
            {mode === "video" ? "1080p HD • 16:9" : `Y: ${Math.round(normY)}° · ${zoom}x`}
          </div>

          {/* 3D Scene Root */}
          <div
            className="perspective-1200 w-full flex items-center justify-center py-6"
            style={{ transform: `scale(${zoom})`, transition: "transform 200ms ease-out" }}
          >
            {mode === "video" ? (
              /* ================= 10S 3D TURNTABLE VIDEO ================= */
              <div className="relative w-full max-w-lg aspect-video rounded-2xl overflow-hidden shadow-2xl border-2 border-amber-300/80 bg-slate-950 flex flex-col justify-end group">
                <video
                  ref={videoRef}
                  src="/videos/turntable.mp4"
                  playsInline
                  muted={isVideoMuted}
                  loop
                  preload="none"
                  onTimeUpdate={() => {
                    if (videoRef.current) {
                      setVideoTime(videoRef.current.currentTime);
                      if (videoRef.current.duration) setVideoDuration(videoRef.current.duration);
                    }
                  }}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Top Badge */}
                <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-900/85 backdrop-blur-md text-[10px] font-mono text-amber-200 border border-amber-300/40">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>4K 3D TURNTABLE • MONEY PECHU</span>
                </div>

                {/* Video Controls Bar */}
                <div className="relative z-20 p-3 bg-linear-to-t from-slate-950/95 via-slate-900/80 to-transparent flex items-center justify-between text-white text-xs">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (!videoRef.current) return;
                        if (isVideoPlaying) {
                          videoRef.current.pause();
                          setIsVideoPlaying(false);
                        } else {
                          videoRef.current.play().catch(() => {});
                          setIsVideoPlaying(true);
                        }
                      }}
                      className="px-2.5 py-1 rounded-md bg-[#13865C] hover:bg-[#0F6F4C] text-white font-bold flex items-center gap-1 cursor-pointer"
                    >
                      {isVideoPlaying ? (
                        <Pause className="h-3 w-3" />
                      ) : (
                        <Play className="h-3 w-3 fill-current" />
                      )}
                      <span>{isVideoPlaying ? "Pause" : "Play"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (!videoRef.current) return;
                        videoRef.current.muted = !isVideoMuted;
                        setIsVideoMuted(!isVideoMuted);
                      }}
                      className="p-1 rounded-md bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                      title={isVideoMuted ? "Unmute" : "Mute"}
                    >
                      {isVideoMuted ? (
                        <VolumeX className="h-3.5 w-3.5" />
                      ) : (
                        <Volume2 className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  <span className="text-[10px] font-mono text-amber-300">
                    {Math.floor(videoTime)}s / {Math.floor(videoDuration)}s
                  </span>
                </div>
              </div>
            ) : mode === "coin" ? (
              /* ================= 3D GOLD SOVEREIGN MODEL ================= */
              <div
                className="relative preserve-3d transition-transform duration-75"
                style={{
                  width: "240px",
                  height: "240px",
                  transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
                }}
              >
                {/* 3D Reeded Coin Rim Slices (creates the realistic cylinder edge depth) */}
                <div
                  className="absolute inset-0 rounded-full border-8 border-amber-600/70"
                  style={{
                    transform: "translateZ(-4px)",
                    background:
                      "repeating-conic-gradient(from 0deg, #92400E 0deg 2deg, #F59E0B 2deg 4deg, #B45309 4deg 6deg)",
                    boxShadow: "0 25px 35px -5px rgba(217, 119, 6, 0.4)",
                  }}
                />
                <div
                  className="absolute inset-0 rounded-full border-8 border-amber-500"
                  style={{
                    transform: "translateZ(0px)",
                    background:
                      "repeating-conic-gradient(from 0deg, #78350F 0deg 2deg, #FDE68A 2deg 4deg, #D97706 4deg 6deg)",
                  }}
                />

                {/* Coin Front Face (Obverse) */}
                <div
                  className="absolute inset-0 rounded-full backface-hidden flex flex-col items-center justify-center p-4 border-4 border-amber-300 shadow-2xl overflow-hidden"
                  style={{
                    transform: "translateZ(4px)",
                    background: `radial-gradient(circle at ${specularX}% 30%, #FEF08A 0%, #F59E0B 40%, #D97706 75%, #78350F 100%)`,
                  }}
                >
                  {/* Outer Beaded Relief Ring */}
                  <div className="absolute inset-2 rounded-full border-2 border-dashed border-amber-200/60" />
                  <div className="absolute inset-3.5 rounded-full border border-amber-900/30" />

                  {/* Top Text Ring */}
                  <div className="text-center z-10 text-amber-950 font-serif">
                    <p className="text-[10px] font-black uppercase tracking-[0.25em] text-amber-900 drop-shadow-xs">
                      ★ MONEY PECHU ★
                    </p>
                    <div className="my-2 flex flex-col items-center justify-center">
                      <div className="w-14 h-14 rounded-full border border-amber-900/40 bg-linear-to-br from-amber-200 via-amber-400 to-amber-600 flex items-center justify-center shadow-inner">
                        <span className="text-2xl font-black font-serif text-amber-950 drop-shadow-sm">
                          MP
                        </span>
                      </div>
                      <span className="mt-1.5 text-xs font-black tracking-widest text-amber-900 font-sans">
                        24K • 999.9
                      </span>
                    </div>
                    <p className="text-[9px] font-bold uppercase tracking-wider text-amber-900/90">
                      PURE GOLD SOVEREIGN
                    </p>
                    <p className="text-[8px] font-mono text-amber-900/70 font-semibold mt-0.5">
                      8 GRAMS • 1 பவுன்
                    </p>
                  </div>

                  {/* Dynamic Specular Luster Sweep */}
                  <div
                    className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-60"
                    style={{
                      background: `linear-gradient(${rotY + 45}deg, transparent 20%, rgba(255,255,255,0.8) 50%, transparent 80%)`,
                    }}
                  />
                </div>

                {/* Coin Back Face (Reverse) */}
                <div
                  className="absolute inset-0 rounded-full backface-hidden flex flex-col items-center justify-center p-4 border-4 border-amber-300 shadow-2xl overflow-hidden"
                  style={{
                    transform: "rotateY(180deg) translateZ(4px)",
                    background: `radial-gradient(circle at ${100 - specularX}% 30%, #FEF08A 0%, #F59E0B 40%, #D97706 75%, #78350F 100%)`,
                  }}
                >
                  <div className="absolute inset-2 rounded-full border-2 border-dashed border-amber-200/60" />
                  <div className="absolute inset-3.5 rounded-full border border-amber-900/30" />

                  <div className="text-center z-10 text-amber-950">
                    <p className="text-[9px] font-black uppercase tracking-widest text-amber-900">
                      GOVERNMENT RECOGNIZED
                    </p>
                    <div className="my-2 flex flex-col items-center">
                      <Award className="w-10 h-10 text-amber-900 drop-shadow-sm" />
                      <span className="mt-1 font-bold text-xs tracking-wider text-amber-950">
                        BIS HALLMARKED
                      </span>
                      <span className="text-[9px] font-semibold text-amber-900/90">
                        ANAND SRINIVASAN SEAL
                      </span>
                    </div>
                    <p className="text-[8px] font-tamil font-bold text-amber-900">
                      நம்பிக்கை • வளர்ச்சி • செல்வம்
                    </p>
                    <p className="text-[7px] font-mono text-amber-950/70 font-bold mt-1">
                      ASSAY CERTIFIED #MP24K-8G
                    </p>
                  </div>

                  <div
                    className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-60"
                    style={{
                      background: `linear-gradient(${rotY + 225}deg, transparent 20%, rgba(255,255,255,0.8) 50%, transparent 80%)`,
                    }}
                  />
                </div>
              </div>
            ) : (
              /* ================= 3D BOOK MODEL ================= */
              <div
                className="relative preserve-3d transition-transform duration-100"
                style={{
                  width: "180px",
                  height: "260px",
                  transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
                }}
              >
                {/* 3D Paper Page Edges (Right side thickness) */}
                <div
                  className="absolute top-1 bottom-1 right-0 w-8 bg-amber-50/90 border-r border-y border-amber-200/60 shadow-inner"
                  style={{
                    transform: "rotateY(90deg) translateZ(-4px)",
                    transformOrigin: "right center",
                    backgroundImage:
                      "repeating-linear-gradient(to bottom, #FEF3C7 0px, #FEF3C7 1px, #E5E7EB 1px, #E5E7EB 2px)",
                  }}
                />

                {/* 3D Book Spine (Left side) */}
                <div
                  className={cn(
                    "absolute top-0 bottom-0 left-0 w-8 bg-linear-to-r text-white flex flex-col items-center justify-between py-4 shadow-md",
                    selectedBook.coverColor,
                  )}
                  style={{
                    transform: "rotateY(-90deg) translateZ(4px)",
                    transformOrigin: "left center",
                  }}
                >
                  <span className="text-[8px] font-bold uppercase tracking-wider text-amber-300">
                    MP
                  </span>
                  <span className="text-[9px] font-tamil font-bold [writing-mode:vertical-rl] rotate-180 truncate max-h-36">
                    {selectedBook.title}
                  </span>
                  <span className="text-[7px] font-bold text-slate-300">2026</span>
                </div>

                {/* Book Back Cover */}
                <div
                  className={cn(
                    "absolute inset-0 rounded-r-md bg-linear-to-br text-white p-4 flex flex-col justify-between shadow-2xl backface-hidden",
                    selectedBook.coverColor,
                  )}
                  style={{
                    transform: "rotateY(180deg) translateZ(12px)",
                  }}
                >
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-amber-400">
                      About the Author
                    </span>
                    <h4 className="font-tamil font-bold text-xs mt-1 text-slate-100">
                      {selectedBook.author}
                    </h4>
                    <p className="mt-2 text-[9px] font-tamil text-slate-300 line-clamp-4 leading-relaxed">
                      {selectedBook.blurb}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-white/20 flex items-center justify-between text-[8px] text-slate-300 font-mono">
                    <span>ISBN: {selectedBook.isbn}</span>
                    <span className="text-amber-300 font-bold">₹{selectedBook.price}</span>
                  </div>
                </div>

                {/* Inside Peek Pages (Visible when book is opened) */}
                <div
                  className="absolute inset-1 bg-amber-50 p-4 border border-amber-200 text-slate-800 rounded-r-sm overflow-hidden"
                  style={{ transform: "translateZ(8px)" }}
                >
                  <div className="border-b border-amber-300 pb-2">
                    <p className="text-[8px] font-bold uppercase tracking-wider text-emerald-700">
                      Chapter 1 Preview
                    </p>
                    <h5 className="font-tamil font-bold text-xs text-slate-900 mt-0.5">
                      அடிப்படை முதலீட்டு விதிகள்
                    </h5>
                  </div>
                  <p className="font-tamil text-[8px] text-slate-600 mt-2 leading-relaxed">
                    "பணம் சம்பாதிப்பதை விட, சம்பாதித்த பணத்தை பணவீக்கத்திலிருந்து பாதுகாத்து வளரச் செய்வதே நிதி
                    விடுதலையின் முதல்படி..."
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-[7px] text-emerald-800 font-semibold">
                    <Check className="h-3 w-3 text-emerald-600" />
                    <span>அனைத்து புத்தகக் கடைகளிலும் கிடைக்கும்</span>
                  </div>
                </div>

                {/* Book Front Cover (Opens on peek) */}
                <div
                  className={cn(
                    "absolute inset-0 rounded-r-md bg-linear-to-br text-white p-5 flex flex-col justify-between shadow-2xl preserve-3d transition-transform duration-700",
                    selectedBook.coverColor,
                  )}
                  style={{
                    transformOrigin: "left center",
                    transform: isBookOpen
                      ? "translateZ(12px) rotateY(-65deg)"
                      : "translateZ(12px) rotateY(0deg)",
                  }}
                >
                  {/* Subtle Spine Crease Highlight */}
                  <div className="absolute top-0 bottom-0 left-2 w-px bg-white/20" />

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-bold uppercase tracking-widest text-amber-400">
                        Money Pechu Edition
                      </span>
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    </div>
                    <h3 className="mt-4 font-tamil font-extrabold text-base leading-snug drop-shadow-sm text-slate-50">
                      {selectedBook.title}
                    </h3>
                    <p className="text-[10px] text-slate-300 mt-0.5">{selectedBook.titleEn}</p>
                  </div>

                  {/* Cover Center Art / Badge */}
                  <div className="my-auto py-2 flex justify-center">
                    <div className="w-16 h-16 rounded-full border border-white/25 bg-white/10 backdrop-blur-xs flex items-center justify-center shadow-lg">
                      <BookOpen className="w-7 h-7 text-amber-300" />
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] font-tamil font-bold text-emerald-300">
                      {selectedBook.author}
                    </p>
                    <div className="mt-1 flex items-center justify-between text-[9px] text-slate-300 font-mono">
                      <span>{selectedBook.pages}</span>
                      <span className="font-sans font-bold text-amber-300 text-xs">
                        ₹{selectedBook.price}
                      </span>
                    </div>
                  </div>

                  {/* Specular sheen over cover */}
                  <div
                    className="absolute inset-0 pointer-events-none rounded-r-md opacity-40 mix-blend-overlay"
                    style={{
                      background: `linear-gradient(${rotY + 60}deg, transparent 30%, rgba(255,255,255,0.7) 50%, transparent 70%)`,
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Interactive Mode-Specific Action Button */}
          {mode === "book" && (
            <button
              type="button"
              onClick={() => setIsBookOpen(!isBookOpen)}
              className="mt-4 z-10 inline-flex items-center gap-2 rounded-full bg-[#39B54A] px-4 py-2 text-xs font-semibold text-white shadow-md hover:bg-[#2e943c] transition-colors"
            >
              <BookOpen className="h-3.5 w-3.5 text-emerald-400" />
              <span>
                {isBookOpen ? "புத்தகத்தை மூடுக (Close Cover)" : "உள்ளே பார்க்க (Peek Inside Pages)"}
              </span>
            </button>
          )}
        </div>

        {/* Informative Side Panel (Gold Certifications, Book Details, or 3D Video Turntable) */}
        <div className="lg:col-span-5 p-6 lg:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-100 bg-white">
          {mode === "video" ? (
            /* 3D Video Turntable Info Panel */
            <div className="space-y-5">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200">
                  <Sparkles className="w-3 h-3 text-emerald-600" />
                  <span>Cinematic 3D Turntable • 10 வினாடி காட்சி</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-tamil text-[#1E293B] mt-2">
                  Money Pechu — ஆனந்த் சீனிவாசன் அதிகாரப்பூர்வ பதிப்பு
                </h3>
                <p className="text-xs text-slate-600 font-tamil mt-1">
                  லக்ஸுரி ஹார்ட்கவர் நூல் மற்றும் 24K சுத்த தங்கக் காசுகள் 360° சுழற்சி கோணத்தில் நேரடி சினிமாட்டிக்
                  தயாரிப்பாக காட்சிப்படுத்தப்பட்டுள்ளது.
                </p>
              </div>

              {/* Spec Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">
                    வடிவம் (Format)
                  </span>
                  <span className="text-sm font-black text-[#1E293B]">Hardcover Edition</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">
                    தங்கக் காசு (Bullion)
                  </span>
                  <span className="text-sm font-black text-amber-600">24K 999.9 Purity</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">
                    சுழற்சி (Motion)
                  </span>
                  <span className="text-xs font-bold text-[#1E293B] flex items-center gap-1 mt-0.5">
                    <RotateCcw className="h-3.5 w-3.5 text-emerald-600" /> 360° Turntable
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">
                    தரம் (Resolution)
                  </span>
                  <span className="text-xs font-bold text-[#1E293B] mt-0.5 block">
                    Ultra 4K Studio
                  </span>
                </div>
              </div>

              {/* Feature highlight */}
              <div className="rounded-xl bg-linear-to-br from-emerald-500/10 via-emerald-500/5 to-transparent p-4 border border-emerald-200/80">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-800 shrink-0">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-emerald-950 font-tamil">
                      அனைத்து அசல் நூல்களும் கிடைக்கும்
                    </h5>
                    <p className="text-[11px] text-emerald-900/90 font-tamil mt-1 leading-relaxed">
                      பங்குச் சந்தை, தனிநபர் நிதி மேலாண்மை, மியூச்சுவல் ஃபண்ட் மற்றும் தங்க முதலீடு குறித்த அனைத்து
                      அதிகாரப்பூர்வ பதிப்புகளும் ஒரே இடத்தில்.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : mode === "coin" ? (
            /* Coin Details & Gold Investment Metrics */
            <div className="space-y-5">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[11px] font-bold border border-amber-200">
                  <Sparkles className="w-3 h-3 text-amber-600" />
                  <span>24 Karat 999.9 Sovereign Gold</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-tamil text-[#1E293B] mt-2">
                  மணி பேச்சு பிரத்யேக தங்கக் காசு (8g)
                </h3>
                <p className="text-xs text-slate-600 font-tamil mt-1">
                  ஆனந்த் சீனிவாசன் பரிந்துரைக்கும் நீண்டகால சொத்து பாதுகாப்பு மற்றும் குடும்ப முதலீட்டுக்கான
                  சான்றளிக்கப்பட்ட 24 காரட் தங்கக் காசு.
                </p>
              </div>

              {/* Spec Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">
                    எடை (Weight)
                  </span>
                  <span className="text-sm font-black text-[#1E293B]">8 Grams (1 பவுன்)</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">
                    தூய்மை (Purity)
                  </span>
                  <span className="text-sm font-black text-amber-600">24K / 999.9 Fine</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">
                    சான்றிதழ் (Assay)
                  </span>
                  <span className="text-xs font-bold text-[#1E293B] flex items-center gap-1 mt-0.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> BIS Hallmarked
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">
                    விளிம்பு (Edge)
                  </span>
                  <span className="text-xs font-bold text-[#1E293B] mt-0.5 block">
                    Reeded Milled Rim
                  </span>
                </div>
              </div>

              {/* Gold Investment Highlights */}
              <div className="rounded-xl bg-linear-to-br from-amber-500/10 via-amber-500/5 to-transparent p-4 border border-amber-200/80">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-amber-500/20 text-amber-800 shrink-0">
                    <Coins className="h-4 w-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-amber-950 font-tamil">
                      ஏன் தங்கக் காசு சிறந்த முதலீடு?
                    </h5>
                    <p className="text-[11px] text-amber-900/90 font-tamil mt-1 leading-relaxed">
                      ஆபரணத் தங்கத்திற்கான செய்கூலி, சேதாரம் போன்ற கூடுதல் கட்டணங்கள் இன்றி 100% தூய தங்கத்தில்
                      நேரடியாக சேமிக்கலாம்.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Book Details & Switcher */
            <div className="space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                  3D Book Inspection
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-tamil text-[#1E293B] mt-1">
                  {selectedBook.title}
                </h3>
                <p className="text-xs text-slate-500">{selectedBook.titleEn}</p>
              </div>

              {/* Book Selector Tabs */}
              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  புத்தகத்தை தேர்ந்தெடுக்கவும் (Choose Book):
                </label>
                <div className="space-y-2">
                  {sampleBooks.map((b, idx) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => {
                        setSelectedBookIndex(idx);
                        setIsBookOpen(false);
                        onBookSelect?.(b.id);
                      }}
                      className={cn(
                        "w-full text-left p-2.5 rounded-lg border text-xs transition-all flex items-center justify-between",
                        selectedBookIndex === idx
                          ? "border-emerald-500 bg-emerald-50/70 text-[#1E293B] font-bold shadow-xs"
                          : "border-slate-200 hover:bg-slate-50 text-slate-700",
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        <span className="font-tamil line-clamp-1">{b.title}</span>
                      </div>
                      <span className="font-sans font-bold text-emerald-700 shrink-0">
                        ₹{b.price}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-lg bg-slate-50 p-3 border border-slate-200 text-xs text-slate-600 font-tamil leading-relaxed">
                {selectedBook.blurb}
              </div>
            </div>
          )}

          {/* Bottom Trust Seal & CTA */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-4">
            <div className="flex items-center gap-2 text-slate-500 text-[11px]">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>100% Verified Authentic</span>
            </div>
            {mode === "video" ? (
              <a
                href="/books"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#13865C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F6F4C] transition-colors shadow-xs"
              >
                <span>நூல்களை ஆர்டர் செய்க</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            ) : mode === "book" ? (
              <a
                href="/books"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#39B54A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2e943c] transition-colors"
              >
                <span>அங்காடிக்குச் செல்க</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <a
                href="/national-news"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#39B54A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2e943c] transition-colors"
              >
                <span>தங்க சந்தை செய்திகள்</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
