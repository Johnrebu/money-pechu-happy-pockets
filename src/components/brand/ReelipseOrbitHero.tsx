import React, { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Search,
  Sparkles,
  ArrowRight,
  TrendingUp,
  PlayCircle,
  BookOpen,
  ShieldCheck,
  Coins,
  ChevronRight,
  Layers,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ReelipseOrbitHeroProps {
  onOpenSearch: () => void;
  onOpenBookView: () => void;
  onOpenArticleById?: (id: string) => void;
  onOpenMarketModal?: () => void;
}

export function ReelipseOrbitHero({
  onOpenSearch,
  onOpenBookView,
  onOpenArticleById,
  onOpenMarketModal,
}: ReelipseOrbitHeroProps) {
  const [activeOrbitCard, setActiveOrbitCard] = useState<number>(0);

  const orbitCards = [
    {
      id: "quarto",
      titleTa: "3D குவார்ட்டோ நிதி நாளிதழ்",
      titleEn: "3D Quarto Journal Edition",
      tag: "Interactive 3D",
      color: "border-[#16A34A]",
      bg: "bg-linear-to-br from-[#15803D] to-[#16A34A] text-white",
      badge: "⭐ 3D Flipbook",
      action: onOpenBookView,
      actionText: "புத்தகத்தை திறக்க (Open Book)",
      icon: BookOpen,
      desc: "கையால் தொட்டு பக்கங்களை திருப்புங்கள்.",
    },
    {
      id: "market",
      titleTa: "நேரலை சந்தை நிலவரம்",
      titleEn: "Live Market Pulse",
      tag: "NSE / BSE / MCX",
      color: "border-[#22C55E]",
      bg: "bg-linear-to-br from-[#F8FAF8] via-white to-[#F0FDF4] text-[#26352D]",
      badge: "LIVE 24,480 ▲",
      action: onOpenMarketModal || (() => onOpenArticleById?.("1")),
      actionText: "முழு சந்தை விபரம் (Market Info)",
      icon: TrendingUp,
      desc: "NIFTY, SENSEX மற்றும் 24K தங்கம் ₹62,480.",
    },
    {
      id: "sip",
      titleTa: "மாதம் ₹5,000 &rarr; ₹1 கோடி",
      titleEn: "SIP Compounding Power",
      tag: "Wealth Formula",
      color: "border-emerald-400",
      bg: "bg-linear-to-br from-[#13865C] to-[#0D5B3E] text-white",
      badge: "12% CAGR",
      action: onOpenSearch,
      actionText: "கால்குலேட்டர் (Calculate)",
      icon: Coins,
      desc: "20 ஆண்டுகளில் கூட்டு வட்டியின் வலிமை.",
    },
    {
      id: "books",
      titleTa: "எளிய தமிழில் பங்குச் சந்தை",
      titleEn: "Bestseller Author Book",
      tag: "By Anand Srinivasan",
      color: "border-amber-300",
      bg: "bg-linear-to-br from-amber-50/80 via-white to-white text-[#12304A]",
      badge: "₹399 Bestseller",
      action: onOpenSearch,
      actionText: "நூலை வாங்க (Buy Book)",
      icon: Layers,
      desc: "தமிழ் முதலீட்டாளர்களின் அதிகாரப்பூர்வ வழிகாட்டி.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#FDFBF7] border-b border-[#EADBCE] pt-6 sm:pt-10 pb-16 lg:pb-24">
      {/* Soft Light Radial Ambient Diffusion (Zero Black - Soft Emerald & Warm Gold Aura) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-full opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at 50% 18%, rgba(19, 134, 92, 0.09) 0%, rgba(183, 139, 54, 0.06) 40%, transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Trust Ribbon Badge */}
        <div className="flex justify-center mb-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#EADBCE] text-[#13865C] text-xs font-bold shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#13865C] animate-pulse" />
            <span className="font-tamil font-semibold">நம்பிக்கை · வளர்ச்சி · செல்வம்</span>
            <span className="text-stone-300">•</span>
            <span className="font-sans text-[11px] font-semibold text-stone-600">
              Tamil Financial Intelligence
            </span>
          </div>
        </div>

        {/* Central Display Hero Headlines (Inspired by Reelipse Display Typography) */}
        <div className="text-center max-w-4xl mx-auto space-y-3">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#12304A] tracking-tight leading-[1.12]">
            Simplify Finance <br className="hidden sm:inline" />
            in Tamil &amp; English
          </h1>
          <p className="font-tamil text-2xl sm:text-3xl font-extrabold text-[#13865C]">
            பணம் பற்றிய தெளிவு. பக்கம் பக்கமாக.
          </p>
          <p className="font-sans text-sm sm:text-base text-stone-600 max-w-2xl mx-auto leading-relaxed">
            Unbiased financial journalism, author books, and compound wealth strategies by{" "}
            <span className="font-bold text-[#12304A]">Anand Srinivasan</span> for every Tamil
            family.
          </p>
        </div>

        {/* Reelipse-Style Spotlight Search Bar Trigger (Opens Command Palette) */}
        <div className="mt-8 max-w-2xl mx-auto">
          <button
            type="button"
            onClick={onOpenSearch}
            className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl bg-white border-2 border-[#EADBCE] hover:border-[#13865C] text-stone-500 hover:text-stone-800 shadow-md hover:shadow-xl transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#13865C] group-hover:bg-[#13865C] group-hover:text-white flex items-center justify-center transition-colors shrink-0 shadow-2xs">
                <Search className="w-4 h-4" />
              </div>
              <span className="text-xs sm:text-sm font-tamil text-stone-500 group-hover:text-stone-800 truncate text-left">
                நிதி குறித்து எது வேண்டுமானாலும் கேளுங்கள்: SIP, தங்கம், பங்குச் சந்தை...
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <kbd className="hidden sm:inline-block px-2 py-1 rounded-md bg-[#FAF8F3] text-[11px] font-mono font-bold text-stone-600 border border-stone-200 shadow-2xs">
                /
              </kbd>
              <kbd className="hidden sm:inline-block px-2 py-1 rounded-md bg-[#FAF8F3] text-[11px] font-mono font-bold text-stone-600 border border-stone-200 shadow-2xs">
                Cmd+K
              </kbd>
            </div>
          </button>
        </div>

        {/* Reelipse-Style 3D Spatial Orbit Grid (No Black Canvas) */}
        <div className="mt-12 sm:mt-16">
          <div className="flex items-center justify-between mb-4 px-1">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#B78B36]" />
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#12304A] font-sans">
                Financial Asset Showcase · முக்கிய தளப் பிரிவுகள்
              </h2>
            </div>
            <span className="text-[11px] text-stone-400 font-sans hidden sm:inline">
              Hover to preview · Click to enter
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {orbitCards.map((card, idx) => {
              const IconComp = card.icon;
              return (
                <div
                  key={card.id}
                  onMouseEnter={() => setActiveOrbitCard(idx)}
                  onClick={card.action}
                  className={cn(
                    "relative rounded-2xl border p-5 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between group",
                    card.bg,
                    card.color,
                    activeOrbitCard === idx
                      ? "ring-2 ring-[#13865C]/40 -translate-y-1.5"
                      : "hover:-translate-y-1"
                  )}
                >
                  {/* Subtle Foil Glare Reflection on Hover */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  />

                  {/* Card Header & Badge */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-xs border border-white/20">
                        {card.tag}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                        {card.badge}
                      </span>
                    </div>

                    <h3 className="font-tamil font-bold text-base sm:text-lg leading-snug">
                      {card.titleTa}
                    </h3>
                    <p className="text-[11px] font-sans opacity-75 mt-0.5">{card.titleEn}</p>
                    <p className="text-xs font-tamil opacity-85 mt-2 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>

                  {/* Card Action Footer */}
                  <div className="pt-4 mt-3 border-t border-white/15 flex items-center justify-between">
                    <span className="text-xs font-bold font-tamil flex items-center gap-1 group-hover:underline">
                      <span>{card.actionText}</span>
                    </span>
                    <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reelipse-Style Bite-Sized "Verdicts" Strip */}
        <div className="mt-8 p-3 rounded-2xl bg-white border border-[#EADBCE] shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-stone-500 font-sans uppercase text-[10px] tracking-wider px-2 py-0.5 rounded bg-stone-100">
              Verdicts
            </span>
            <span className="font-tamil font-semibold text-[#12304A]">
              ஆனந்த் சீனிவாசனின் வகைப்படுத்தப்பட்ட பரிந்துரைகள்:
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-tamil text-[11px] font-bold">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
              🟢 நீண்டகால முதலீடு (Compounder)
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
              🟡 தங்கப் பாதுகாப்பு (Gold Hedge)
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-50 text-rose-800 border border-rose-200">
              🔴 கடன் அபாயம் (Debt Risk)
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200">
              🔵 தொடக்க நிலை (Beginner Safe)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
