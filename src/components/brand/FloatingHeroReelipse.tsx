import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  Search,
  Sparkles,
  ArrowRight,
  BookOpen,
  Youtube,
  Coins,
  ShieldCheck,
  Flame,
  ChevronRight,
  Layers,
  Clock,
  Compass,
} from "lucide-react";
import { FloatingCoin } from "@/components/brand/FloatingCoin";
import { cn } from "@/lib/utils";

interface FloatingHeroReelipseProps {
  onOpenSearch: () => void;
  onOpenMarketModal: () => void;
  onOpenVideoModal?: () => void;
  onExploreClick?: () => void;
  onOpenBookView?: () => void;
}

export function FloatingHeroReelipse({
  onOpenSearch,
  onOpenMarketModal,
  onOpenVideoModal,
  onExploreClick,
  onOpenBookView,
}: FloatingHeroReelipseProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Subtle interactive mouse parallax (very low CPU usage)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 20; // -10px to +10px
      const y = (e.clientY / innerHeight - 0.5) * 20; // -10px to +10px
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const chips = [
    { label: "2026 தங்கம் விலை பார்வை", query: "தங்கம்" },
    { label: "மாதம் ₹5,000 ➔ ₹1 கோடி SIP", query: "SIP" },
    { label: "பங்குச் சந்தை அடிப்படைகள்", query: "பங்குச் சந்தை" },
    { label: "வீட்டுக் கடன் வட்டி மிச்சம்", query: "வீட்டுக் கடன்" },
    { label: "ஆனந்த் சீனிவாசன் நூல்கள்", query: "புத்தகங்கள்" },
  ];

  return (
    <section className="relative overflow-hidden bg-white border-b border-[#E5EDE7] pt-8 sm:pt-14 pb-20 lg:pb-28">
      {/* Soft Ambient Radial Diffusion (Light Mint & Warm Ivory Aura - Zero Black) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-full opacity-70"
        style={{
          background:
            "radial-gradient(ellipse at 50% 15%, rgba(22, 163, 74, 0.08) 0%, rgba(240, 253, 244, 0.5) 40%, transparent 75%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Trust Ribbon */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F0FDF4] border border-[#22C55E]/30 text-[#15803D] text-xs font-bold shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse" />
            <span className="font-tamil">மணி பேச்சு • தமிழ்நாடு முன்னணி நிதி ஊடகம்</span>
            <span className="text-[#22C55E]/40">•</span>
            <span className="font-sans text-[11px] font-bold text-[#64748B]">
              Finance Made Simple in Tamil
            </span>
          </div>
        </div>

        {/* Central Display Headlines (Reelipse Typographic Scale) */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#26352D] leading-[1.1] tracking-tight">
            பணம் பற்றிய தெளிவு. <br />
            <span className="text-[#16A34A] relative inline-block">
              எளிமையான தமிழில்.
              <span className="absolute left-0 -bottom-1 w-full h-1 bg-[#22C55E]/30 rounded-full" />
            </span>
          </h1>

          <p className="text-base sm:text-xl text-[#64748B] font-tamil max-w-2xl mx-auto leading-relaxed pt-2">
            சாதாரண மனிதரும் புரியும் வகையில் பங்குச் சந்தை, 24K தங்கம், மியூச்சுவல் ஃபண்ட் மற்றும் நீண்டகால செல்வம்
            உருவாக்கும் வழிகாட்டல்.
          </p>

          {/* Reelipse-Style Spotlight Search Bar Trigger */}
          <div className="pt-4 max-w-xl mx-auto">
            <div
              onClick={onOpenSearch}
              className="group flex items-center justify-between p-2 sm:p-2.5 rounded-full bg-[#F8FAF8] border border-[#E5EDE7] hover:border-[#16A34A] hover:bg-white shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3 pl-3">
                <Search className="w-5 h-5 text-[#16A34A]" />
                <span className="text-xs sm:text-sm text-[#64748B] group-hover:text-[#26352D] font-medium font-tamil">
                  செய்திகள், பங்குகள், தங்கம், புத்தகங்களை தேட...
                </span>
              </div>
              <div className="flex items-center gap-2 pr-1">
                <kbd className="hidden sm:inline-block px-2.5 py-1 text-[11px] font-mono font-bold text-[#64748B] bg-white border border-[#E5EDE7] rounded-full shadow-2xs">
                  Press /
                </kbd>
                <span className="px-4 py-2 rounded-full bg-[#16A34A] text-white text-xs font-bold uppercase tracking-wider group-hover:bg-[#15803D] transition-colors">
                  Search
                </span>
              </div>
            </div>
          </div>

          {/* Quick Filter Chips */}
          <div className="pt-3 flex flex-wrap items-center justify-center gap-2">
            <span className="text-[11px] font-bold text-[#64748B] uppercase font-mono mr-1">
              விரைவு தேடல்:
            </span>
            {chips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={onOpenSearch}
                className="px-3 py-1 rounded-full text-xs font-tamil font-medium bg-[#F8FAF8] border border-[#E5EDE7] text-[#26352D] hover:bg-[#F0FDF4] hover:border-[#16A34A] hover:text-[#16A34A] transition-all cursor-pointer shadow-2xs"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Primary Action Buttons */}
          <div className="pt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all cursor-pointer font-tamil"
            >
              <span>இன்றைய செய்திகள் (Explore News)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenMarketModal}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F0FDF4] hover:bg-emerald-100/70 border border-[#22C55E]/40 text-[#15803D] text-xs sm:text-sm font-bold shadow-2xs transition-all cursor-pointer font-tamil"
            >
              <TrendingUp className="w-4 h-4 text-[#16A34A]" />
              <span>நேரலை சந்தை நிலவரம் (Market Info)</span>
            </button>

            {onOpenVideoModal && (
              <button
                type="button"
                onClick={onOpenVideoModal}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-slate-50 border border-[#E5EDE7] text-[#26352D] text-xs sm:text-sm font-bold shadow-2xs transition-all cursor-pointer font-tamil"
              >
                <Youtube className="w-4 h-4 text-rose-600" />
                <span>காணொளி விளக்கம் (Masterclasses)</span>
              </button>
            )}
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* FLOATING ANIMATED LAYERED EDITORIAL CARDS                          */}
        {/* ------------------------------------------------------------------ */}
        <div className="relative mt-12 sm:mt-16 max-w-6xl mx-auto">
          {/* Background Ambient Card Grid Frame */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {/* FLOATING CARD 1 (LEFT): NIFTY 50 Live Trend Card */}
            <div
              style={{
                transform: `translate(${mousePos.x * -0.5}px, ${mousePos.y * -0.5}px)`,
              }}
              className="animate-float-slow p-5 rounded-3xl border border-[#E5EDE7] bg-white shadow-xl hover:shadow-2xl transition-all hover:border-[#16A34A]/50 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#E5EDE7]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] animate-ping" />
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#26352D]">
                      NIFTY 50 • நிஃப்டி
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold text-[#15803D] bg-[#F0FDF4] border border-[#22C55E]/30">
                    ▲ +0.58%
                  </span>
                </div>

                <div className="pt-3">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-2xl font-black text-[#26352D]">24,480.25</span>
                    <span className="text-xs font-mono font-bold text-[#15803D]">+142.50 pts</span>
                  </div>
                  <p className="text-xs font-tamil text-[#64748B] mt-2 leading-relaxed">
                    முக்கிய ஆதரவு நிலை 24,200. SIP முறையில் சீரான முதலீடு செய்ய உகந்த காலகட்டம்.
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E5EDE7] flex items-center justify-between text-xs">
                <span className="text-[11px] font-bold text-stone-400 font-mono">NSE LIVE</span>
                <button
                  type="button"
                  onClick={onOpenMarketModal}
                  className="font-tamil font-bold text-[#16A34A] hover:underline cursor-pointer inline-flex items-center gap-1"
                >
                  <span>விவரங்கள்</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* FLOATING CARD 2 (CENTER): 24K Gold Inflation Hedge Card */}
            <div
              style={{
                transform: `translate(${mousePos.x * 0.4}px, ${mousePos.y * 0.4}px)`,
              }}
              className="animate-float-medium p-5 rounded-3xl border border-amber-200/80 bg-linear-to-b from-amber-50/50 via-white to-white shadow-xl hover:shadow-2xl transition-all hover:border-amber-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-amber-100">
                  <div className="flex items-center gap-2">
                    <FloatingCoin size="xs" animate={false} />
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-900">
                      24K GOLD • தங்கம் (8g)
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold text-amber-800 bg-amber-100/60 border border-amber-300">
                    ▲ +0.68%
                  </span>
                </div>

                <div className="pt-3">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-2xl font-black text-[#26352D]">₹62,480</span>
                    <span className="text-xs font-mono font-bold text-amber-700">+₹420 / பவுன்</span>
                  </div>
                  <p className="text-xs font-tamil text-[#64748B] mt-2 leading-relaxed">
                    பணவீக்கத்திற்கு எதிரான மிகச்சிறந்த கவசம். உங்கள் போர்ட்ஃபோலியோவில் 20-30% தங்கம் அவசியம்.
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-amber-100 flex items-center justify-between text-xs">
                <span className="text-[11px] font-bold text-amber-800 font-tamil">
                  ஆனந்த் சீனிவாசன் குறிப்பு
                </span>
                <button
                  type="button"
                  onClick={onOpenMarketModal}
                  className="font-tamil font-bold text-amber-800 hover:underline cursor-pointer inline-flex items-center gap-1"
                >
                  <span>தங்கக் கணிப்பு</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* FLOATING CARD 3 (RIGHT): SIP Compounding Milestone Card */}
            <div
              style={{
                transform: `translate(${mousePos.x * -0.6}px, ${mousePos.y * -0.6}px)`,
              }}
              className="animate-float-reverse p-5 rounded-3xl border border-[#E5EDE7] bg-white shadow-xl hover:shadow-2xl transition-all hover:border-[#16A34A]/50 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#E5EDE7]">
                  <div className="flex items-center gap-2">
                    <Coins className="w-4 h-4 text-[#16A34A]" />
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#26352D]">
                      SIP COMPOUNDING
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold text-[#15803D] bg-[#F0FDF4] border border-[#22C55E]/30">
                    12% CAGR
                  </span>
                </div>

                <div className="pt-3">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-2xl font-black text-[#16A34A]">
                      ₹1,00,00,000
                    </span>
                    <span className="text-xs font-mono font-bold text-[#64748B]">20 ஆண்டுகள்</span>
                  </div>
                  <p className="text-xs font-tamil text-[#64748B] mt-2 leading-relaxed">
                    மாதம் ₹5,000 சேமிப்பின் மூலம் ₹1 கோடி சாத்தியம். கூட்டு வட்டியின் கணித சூத்திரம்.
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E5EDE7] flex items-center justify-between text-xs">
                <span className="text-[11px] font-bold text-stone-400 font-mono">
                  WEALTH CALCULATOR
                </span>
                <button
                  type="button"
                  onClick={onExploreClick}
                  className="font-tamil font-bold text-[#16A34A] hover:underline cursor-pointer inline-flex items-center gap-1"
                >
                  <span>கணக்கிடுங்கள்</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
