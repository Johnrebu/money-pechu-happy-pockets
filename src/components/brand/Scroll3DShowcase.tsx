import React, { useState, useEffect, useRef } from "react";
import { Sparkles, TrendingUp, ShieldCheck, BookOpen, Award, ArrowRight, Rotate3d, Layers, Cpu, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Scroll3DShowcaseProps {
  /** Optional URL to a custom AI-generated 3D turntable video (e.g. from Higgsfield / Luma / Runway) */
  videoUrl?: string;
  className?: string;
}

export function Scroll3DShowcase({ videoUrl, className }: Scroll3DShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0); // 0 to 1
  const [activeStage, setActiveStage] = useState<1 | 2 | 3 | 4>(1);

  // Magnetic Button Effect State
  const [btnPos, setBtnPos] = useState({ x: 0, y: 0 });
  const magneticBtnRef = useRef<HTMLAnchorElement>(null);

  // Track scroll inside container
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate progress through container
      const totalDist = rect.height - windowHeight;
      if (totalDist <= 0) return;

      const current = -rect.top;
      const progress = Math.min(Math.max(current / totalDist, 0), 1);
      setScrollProgress(progress);

      // Map progress to 4 Stages
      if (progress < 0.25) setActiveStage(1);
      else if (progress < 0.55) setActiveStage(2);
      else if (progress < 0.8) setActiveStage(3);
      else setActiveStage(4);

      // If video exists, scrub video time
      if (videoRef.current && videoRef.current.duration) {
        videoRef.current.currentTime = progress * videoRef.current.duration;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
  // Section 2: 360° Turntable rotation
  const turntableRotation = scrollProgress * 360;
  // Section 3: Exploded movement separation (0px to 45px)
  const explosionDistance = Math.max(0, (scrollProgress - 0.45) * 120);
  // Book open angle in Stage 3
  const bookOpenAngle = Math.min(Math.max((scrollProgress - 0.5) * 200, 0), 85);

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full bg-[#FAF8F5] border-y border-[#E5E0D8]", className)}
      style={{ height: "320vh" }} // Sticky scroll runway
    >
      {/* Sticky Viewport Container */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden select-none">
        
        {/* Soft Ambient Radial Lights (Warm Golden Parchment + Emerald) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 40%, rgba(212, 175, 55, 0.12) 0%, rgba(19, 134, 92, 0.05) 50%, transparent 80%)",
          }}
        />

        {/* Top Floating Stage Indicator Bar */}
        <div className="relative z-20 pt-6 px-4 max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-emerald-200/80 shadow-xs text-xs font-bold text-[#13865C]">
            <Rotate3d className="w-3.5 h-3.5 animate-spin-slow" />
            <span className="font-tamil">3D ஸ்க்ரோல் சினிமாட்டிக் ஆய்வு • 360° Interactive</span>
            <span className="font-mono text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
              {Math.round(scrollProgress * 100)}%
            </span>
          </div>

          {/* Stage Step Dots */}
          <div className="hidden sm:flex items-center gap-4 text-xs font-mono text-[#12304A]/60 bg-white/80 backdrop-blur-xs px-4 py-1.5 rounded-full border border-gray-200">
            <span className={cn(activeStage === 1 && "font-bold text-[#13865C]")}>1. Hero</span>
            <span>•</span>
            <span className={cn(activeStage === 2 && "font-bold text-[#13865C]")}>2. 360° Turntable</span>
            <span>•</span>
            <span className={cn(activeStage === 3 && "font-bold text-[#13865C]")}>3. Exploded View</span>
            <span>•</span>
            <span className={cn(activeStage === 4 && "font-bold text-[#13865C]")}>4. Financial Specs</span>
          </div>
        </div>

        {/* =========================================================================
         * CENTER 3D STAGE (TURNTABLE / EXPLODED / VIDEO LAYER)
         * ========================================================================= */}
        <div className="relative z-10 flex-1 flex items-center justify-center max-w-6xl mx-auto w-full px-4">
          
          {videoUrl ? (
            /* LAYER 1 (VIDEO BACKED OPTION): Scrubbed Video Layer */
            <div className="relative w-full max-w-lg aspect-square rounded-3xl overflow-hidden shadow-2xl border border-amber-300/40 bg-white">
              <video
                ref={videoRef}
                src={videoUrl}
                playsInline
                muted
                preload="auto"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-xs p-3 rounded-xl border border-gray-200 text-center text-xs font-tamil">
                ஸ்க்ரோல் செய்யும்போது 3D வீடியோ சுழல்கிறது (Scroll-scrubbed)
              </div>
            </div>
          ) : (
            /* LAYER 1 (NATIVE CSS 3D + HARDWARE ACCELERATED TURNTABLE): Instant, 0-latency, 60fps */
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
                  className="absolute inset-0 rounded-2xl rounded-l-xs bg-[#12304A] text-white p-6 shadow-2xl border-y border-r border-[#B78B36]/60 preserve-3d transition-all duration-100"
                  style={{
                    transform: `translateZ(${explosionDistance * 0.4}px)`,
                  }}
                >
                  {/* Gold Foil Title & Emblem */}
                  <div className="h-full flex flex-col justify-between border border-[#B78B36]/50 rounded-xl p-4 bg-linear-to-br from-[#163B5C] to-[#0A1E2F]">
                    <div className="text-center pt-2">
                      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#B78B36] font-mono">
                        Author Edition
                      </span>
                      <div className="w-10 h-10 mx-auto mt-2 rounded-full border border-[#B78B36] flex items-center justify-center bg-white/5">
                        <span className="font-serif font-black text-amber-300 text-sm">MP</span>
                      </div>
                    </div>

                    <div className="text-center space-y-1">
                      <h3 className="font-tamil text-xl font-extrabold text-white leading-tight">
                        சாதாரண பங்கு <br />
                        <span className="text-emerald-400">அசாதாரண லாபம்</span>
                      </h3>
                      <p className="text-[10px] text-amber-200/80 font-tamil">ஆனந்த் சீனிவாசன்</p>
                    </div>

                    <div className="text-center border-t border-[#B78B36]/30 pt-2 text-[9px] text-gray-300 font-mono">
                      Trust • Growth • Wealth
                    </div>
                  </div>

                  {/* Ribbon Bookmark */}
                  <div className="absolute -top-3 right-6 w-5 h-16 bg-[#B78B36] shadow-md [clip-path:polygon(0_0,100%_0,100%_100%,50%_80%,0_100%)]" />
                </div>

                {/* 2. EXPLODED INNER PARCHMENT PAGES (Drifting Outward on Scroll) */}
                <div
                  className="absolute inset-1.5 rounded-2xl bg-[#F6EEDC] text-[#12304A] p-5 shadow-lg border border-[#12304A]/10 preserve-3d transition-all duration-100 flex flex-col justify-between"
                  style={{
                    transform: `rotateY(${-bookOpenAngle}deg) translateZ(${-explosionDistance * 0.8}px) translateX(${explosionDistance * 0.6}px)`,
                  }}
                >
                  <div className="space-y-1.5">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[#13865C] font-mono block">
                      Chapter Excerpt · அத்தியாயம்
                    </span>
                    <h4 className="font-tamil text-xs font-bold text-[#12304A]">
                      பணவீக்கத்தை வெல்லும் முதலீட்டு கலை:
                    </h4>
                    <p className="font-tamil text-[10px] text-gray-700 leading-relaxed">
                      "பணத்தை சேமித்து வைப்பதை விட, பணவீக்கத்தை விட அதிக லாபம் ஈட்டும் சொத்துக்களில் முதலீடு செய்வதே குடும்பத்தின் உண்மையான நிதி விடுதலை."
                    </p>
                  </div>
                  <div className="text-[9px] font-mono text-[#12304A]/50 border-t border-[#12304A]/10 pt-1 flex justify-between">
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
                      <span className="text-[9px] font-black font-mono text-amber-950">24K 999.9</span>
                      <span className="text-xs font-black font-serif text-amber-950 leading-none">GOLD</span>
                      <span className="text-[8px] font-tamil text-amber-900 mt-0.5">தங்க முதலீடு</span>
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
              opacity: Math.min(Math.max((scrollProgress - 0.25) * 2, 0), 1),
              transform: `translateY(${Math.max(30 - scrollProgress * 35, 0)}px)`,
            }}
          >
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/95 backdrop-blur-xs border border-gray-200 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 font-mono block">
                01 • Track Record
              </span>
              <p className="text-xl sm:text-2xl font-black font-mono text-[#12304A] mt-1">30+ Years</p>
              <p className="text-[11px] font-tamil text-gray-500 mt-0.5">சந்தை அனுபவம் மற்றும் வழிகாட்டல்</p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/95 backdrop-blur-xs border border-gray-200 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 font-mono block">
                02 • Readership
              </span>
              <p className="text-xl sm:text-2xl font-black font-mono text-[#12304A] mt-1">50,000+</p>
              <p className="text-[11px] font-tamil text-gray-500 mt-0.5">அசல் நூல்களைப் பெற்ற வாசகர்கள்</p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/95 backdrop-blur-xs border border-gray-200 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 font-mono block">
                03 • Compounding
              </span>
              <p className="text-xl sm:text-2xl font-black font-mono text-[#12304A] mt-1">15% - 18%</p>
              <p className="text-[11px] font-tamil text-gray-500 mt-0.5">நீண்டகால SIP போர்ட்ஃபோலியோ மாதிரி</p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/95 backdrop-blur-xs border border-gray-200 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 font-mono block">
                04 • Trust
              </span>
              <p className="text-xl sm:text-2xl font-black font-mono text-[#12304A] mt-1">100%</p>
              <p className="text-[11px] font-tamil text-gray-500 mt-0.5">நடுநிலையான சுதந்திர நிதி இதழியல்</p>
            </div>
          </div>

          {/* Magnetic CTA Button with Cursor Tracking */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-200/70">
            <div className="text-left">
              <h4 className="text-sm font-bold text-[#12304A] font-tamil">
                ஸ்க்ரோல் செய்து 360° கோணத்தில் முழுமையாக ஆராயுங்கள்
              </h4>
              <p className="text-xs text-gray-500 font-tamil">
                கீழே ஸ்க்ரோல் செய்யும்போது புத்தகமும் தங்க காசும் விரிவாக சுழலும்.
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
