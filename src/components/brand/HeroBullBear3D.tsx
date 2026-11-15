import React, { useState, useRef, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import {
  TrendingUp,
  TrendingDown,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Activity,
  Layers,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function HeroBullBear3D() {
  const [activeMarket, setActiveMarket] = useState<"bull" | "bear">("bull");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // 3D Parallax Mouse Tracking
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  // Parallax transforms
  const bullTransform = `perspective(1000px) rotateY(${mousePos.x * 12}deg) rotateX(${
    -mousePos.y * 10
  }deg) translateZ(${activeMarket === "bull" ? "20px" : "0px"}) scale(${
    activeMarket === "bull" ? 1.05 : 0.95
  })`;

  const bearTransform = `perspective(1000px) rotateY(${mousePos.x * 12}deg) rotateX(${
    -mousePos.y * 10
  }deg) translateZ(${activeMarket === "bear" ? "20px" : "0px"}) scale(${
    activeMarket === "bear" ? 1.05 : 0.95
  })`;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[540px] mx-auto select-none"
    >
      {/* Background Soft Aura Glow (NO BLACK! Pure Green & Red Light Diffusion) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -inset-y-6 rounded-3xl opacity-60 blur-3xl"
        style={{
          background:
            activeMarket === "bull"
              ? "radial-gradient(circle at 35% 50%, rgba(57, 181, 74, 0.22) 0%, rgba(227, 28, 36, 0.08) 70%, transparent 100%)"
              : "radial-gradient(circle at 65% 50%, rgba(227, 28, 36, 0.22) 0%, rgba(57, 181, 74, 0.08) 70%, transparent 100%)",
          transition: "background 0.5s ease-in-out",
        }}
      />

      {/* Main 3D Stage Card on Clean White Surface */}
      <div className="relative rounded-3xl bg-white/95 backdrop-blur-md border border-[#E5E5DF] p-5 sm:p-6 shadow-xl hover:shadow-2xl transition-all">
        {/* Top Interactive Sentiment Pills */}
        <div className="flex items-center justify-between gap-2 border-b border-gray-100 pb-3 mb-3">
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#F9F9F9] border border-gray-200/80">
            <button
              type="button"
              onClick={() => setActiveMarket("bull")}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer font-tamil",
                activeMarket === "bull"
                  ? "bg-[#39B54A] text-white shadow-xs"
                  : "text-gray-600 hover:text-gray-900"
              )}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>காளை சந்தை (Bull Market)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveMarket("bear")}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer font-tamil",
                activeMarket === "bear"
                  ? "bg-[#E31C24] text-white shadow-xs"
                  : "text-gray-600 hover:text-gray-900"
              )}
            >
              <TrendingDown className="w-3.5 h-3.5" />
              <span>கரடி சந்தை (Bear Hedge)</span>
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-1 text-[11px] font-bold font-mono">
            <span
              className={cn(
                "px-2 py-0.5 rounded-full border text-[10px]",
                activeMarket === "bull"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-rose-50 text-rose-700 border-rose-200"
              )}
            >
              {activeMarket === "bull" ? "+0.58% NIFTY" : "RISK HEDGE"}
            </span>
          </div>
        </div>

        {/* 3D SCENE: Low-Poly Geometric Emerald Bull & Ruby Bear */}
        <div className="relative h-64 sm:h-72 w-full flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-[#F9F9F9] via-white to-[#F9F9F9] border border-gray-100">
          {/* Subtle Background Candlestick Chart */}
          <svg
            className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
            viewBox="0 0 400 200"
            preserveAspectRatio="none"
          >
            {/* Candlestick Wicks & Bodies */}
            <g stroke="#39B54A" strokeWidth="1.5">
              <line x1="40" y1="120" x2="40" y2="160" />
              <rect x="36" y="130" width="8" height="20" fill="#39B54A" />

              <line x1="80" y1="100" x2="80" y2="150" />
              <rect x="76" y="110" width="8" height="25" fill="#39B54A" />

              <line x1="160" y1="70" x2="160" y2="130" />
              <rect x="156" y="80" width="8" height="35" fill="#39B54A" />

              <line x1="280" y1="40" x2="280" y2="100" />
              <rect x="276" y="50" width="8" height="30" fill="#39B54A" />

              <line x1="340" y1="20" x2="340" y2="80" />
              <rect x="336" y="30" width="8" height="30" fill="#39B54A" />
            </g>

            {/* Bear Red Candlesticks */}
            <g stroke="#E31C24" strokeWidth="1.5">
              <line x1="120" y1="90" x2="120" y2="140" />
              <rect x="116" y="105" width="8" height="20" fill="#E31C24" />

              <line x1="220" y1="60" x2="220" y2="110" />
              <rect x="216" y="75" width="8" height="22" fill="#E31C24" />
            </g>

            {/* Dynamic Upward Trendline */}
            <path
              d="M 20 160 Q 120 140 200 90 T 380 30"
              fill="none"
              stroke="#39B54A"
              strokeWidth="2.5"
              strokeDasharray="4 4"
            />
          </svg>

          {/* DUAL 3D FACETED SCULPTURES CONTAINER */}
          <div className="relative z-10 w-full h-full flex items-center justify-between px-2 sm:px-6">
            {/* ---------------- 1. LOW-POLY EMERALD BULL ---------------- */}
            <div
              style={{
                transform: bullTransform,
                transition: "transform 0.2s ease-out, filter 0.3s ease",
              }}
              className={cn(
                "relative w-44 sm:w-52 h-44 sm:h-52 cursor-pointer transition-opacity",
                activeMarket === "bull" ? "opacity-100" : "opacity-75 hover:opacity-100"
              )}
              onClick={() => setActiveMarket("bull")}
              title="Click to view Bull Market Insights"
            >
              {/* Bull SVG (Faceted Low-Poly Geometry in Vibrant Emerald Greens) */}
              <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
                <defs>
                  <linearGradient id="bullHorn" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#A7F3D0" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                  <linearGradient id="bullFacetA" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#34D399" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                  <linearGradient id="bullFacetB" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#047857" />
                  </linearGradient>
                  <linearGradient id="bullFacetC" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#059669" />
                    <stop offset="100%" stopColor="#065F46" />
                  </linearGradient>
                </defs>

                {/* Horns */}
                <polygon points="120,40 145,15 130,45" fill="url(#bullHorn)" />
                <polygon points="100,45 110,20 108,48" fill="#34D399" opacity="0.9" />

                {/* Head & Muzzle */}
                <polygon points="120,45 155,60 140,80" fill="url(#bullFacetA)" />
                <polygon points="140,80 165,95 145,105" fill="url(#bullFacetB)" />
                <polygon points="120,45 140,80 115,85" fill="url(#bullFacetC)" />
                <polygon points="145,105 135,115 125,105" fill="#047857" />

                {/* Powerful Neck & Shoulder Hump */}
                <polygon points="90,45 120,45 115,85" fill="#10B981" />
                <polygon points="70,55 90,45 85,90" fill="url(#bullFacetB)" />
                <polygon points="85,90 115,85 105,125" fill="url(#bullFacetC)" />

                {/* Muscular Torso & Flank */}
                <polygon points="40,75 70,55 85,90" fill="#059669" />
                <polygon points="40,75 85,90 65,125" fill="#047857" />
                <polygon points="65,125 105,125 90,150" fill="#065F46" />
                <polygon points="25,95 40,75 45,125" fill="#10B981" />

                {/* Charging Legs */}
                <polygon points="105,125 130,135 120,175" fill="url(#bullFacetB)" />
                <polygon points="120,175 125,185 115,185" fill="#022C22" />
                <polygon points="45,125 65,125 55,175" fill="url(#bullFacetC)" />
                <polygon points="55,175 60,185 50,185" fill="#022C22" />

                {/* Dynamic Specular Highlights */}
                <polygon points="120,45 135,50 125,60" fill="#D1FAE5" opacity="0.6" />
              </svg>

              {/* Float Tag */}
              <div className="absolute -bottom-1 left-2 flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-bold shadow-2xs font-tamil">
                <span className="w-1.5 h-1.5 rounded-full bg-[#39B54A] animate-ping" />
                <span>காளை (Bull)</span>
              </div>
            </div>

            {/* VS Divider in Sovereign Gold */}
            <div className="flex flex-col items-center justify-center shrink-0">
              <span className="text-xs font-black font-display text-gray-400">VS</span>
              <div className="w-px h-12 bg-gradient-to-b from-transparent via-gray-300 to-transparent my-1" />
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            </div>

            {/* ---------------- 2. LOW-POLY RUBY BEAR ---------------- */}
            <div
              style={{
                transform: bearTransform,
                transition: "transform 0.2s ease-out, filter 0.3s ease",
              }}
              className={cn(
                "relative w-44 sm:w-52 h-44 sm:h-52 cursor-pointer transition-opacity",
                activeMarket === "bear" ? "opacity-100" : "opacity-75 hover:opacity-100"
              )}
              onClick={() => setActiveMarket("bear")}
              title="Click to view Bear Hedge Insights"
            >
              {/* Bear SVG (Faceted Low-Poly Geometry in Radiant Crimson Ruby) */}
              <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
                <defs>
                  <linearGradient id="bearFacetA" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#F87171" />
                    <stop offset="100%" stopColor="#DC2626" />
                  </linearGradient>
                  <linearGradient id="bearFacetB" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#EF4444" />
                    <stop offset="100%" stopColor="#B91C1C" />
                  </linearGradient>
                  <linearGradient id="bearFacetC" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#DC2626" />
                    <stop offset="100%" stopColor="#7F1D1D" />
                  </linearGradient>
                </defs>

                {/* Ears */}
                <polygon points="65,40 55,25 75,30" fill="url(#bearFacetA)" />
                <polygon points="95,45 105,30 90,35" fill="#EF4444" />

                {/* Broad Head & Snout */}
                <polygon points="65,40 90,45 80,75" fill="url(#bearFacetA)" />
                <polygon points="80,75 55,85 45,65" fill="url(#bearFacetB)" />
                <polygon points="55,85 40,95 35,80" fill="#B91C1C" />
                <polygon points="40,95 30,105 45,105" fill="#7F1D1D" />

                {/* Massive Shoulder & Chest */}
                <polygon points="90,45 130,55 115,95" fill="url(#bearFacetB)" />
                <polygon points="80,75 115,95 95,130" fill="url(#bearFacetC)" />
                <polygon points="55,85 80,75 75,125" fill="#991B1B" />

                {/* Strong Back & Hindquarters */}
                <polygon points="130,55 165,75 150,115" fill="#DC2626" />
                <polygon points="115,95 150,115 135,145" fill="url(#bearFacetC)" />
                <polygon points="165,75 180,105 160,135" fill="#991B1B" />

                {/* Powerful Standing Stance Legs */}
                <polygon points="75,125 95,130 85,175" fill="url(#bearFacetB)" />
                <polygon points="85,175 90,185 75,185" fill="#450A0A" />
                <polygon points="135,145 155,140 145,180" fill="url(#bearFacetC)" />
                <polygon points="145,180 150,185 138,185" fill="#450A0A" />

                {/* Specular Highlights */}
                <polygon points="65,40 75,55 60,60" fill="#FEE2E2" opacity="0.6" />
              </svg>

              {/* Float Tag */}
              <div className="absolute -bottom-1 right-2 flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-800 text-[10px] font-bold shadow-2xs font-tamil">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E31C24] animate-ping" />
                <span>கரடி (Bear)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Insight Banner Below Animals */}
        <div
          className={cn(
            "mt-3.5 p-3 rounded-2xl border transition-all text-xs font-tamil flex items-start gap-2.5",
            activeMarket === "bull"
              ? "bg-emerald-50/70 border-emerald-200/80 text-emerald-950"
              : "bg-rose-50/70 border-rose-200/80 text-rose-950"
          )}
        >
          {activeMarket === "bull" ? (
            <TrendingUp className="w-4 h-4 text-[#39B54A] shrink-0 mt-0.5" />
          ) : (
            <TrendingDown className="w-4 h-4 text-[#E31C24] shrink-0 mt-0.5" />
          )}

          <div className="leading-relaxed">
            {activeMarket === "bull" ? (
              <p>
                <strong>காளை சந்தை பார்வை:</strong> இந்திய நிறுவனங்களின் வருவாய் மற்றும் நுகர்வு
                வளர்ச்சி ஆரோக்கியமாக உள்ளது. நீண்ட கால முதலீட்டாளர்கள் தரமான பங்குகளிலும் SIP-யிலும்
                தொடரலாம்.
              </p>
            ) : (
              <p>
                <strong>கரடி சந்தை எச்சரிக்கை:</strong> உலகளாவிய பணவீக்கம் அல்லது சந்தை சரிவின்
                போது அவசரப்பட்டு பங்குகளை விற்காதீர்கள். அவசரகால நிதியும், 24K தங்கமும் உங்களைப்
                பாதுகாக்கும்.
              </p>
            )}
          </div>
        </div>

        {/* Quick Trust Stat Strip */}
        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500 font-sans">
          <span className="flex items-center gap-1 text-emerald-800 font-bold">
            <span className="w-2 h-2 rounded-full bg-[#39B54A]" />
            Bull Green (#39B54A)
          </span>
          <span className="text-gray-300">•</span>
          <span className="flex items-center gap-1 text-rose-800 font-bold">
            <span className="w-2 h-2 rounded-full bg-[#E31C24]" />
            Bear Red (#E31C24)
          </span>
          <span className="text-gray-300">•</span>
          <span className="font-tamil text-gray-600 font-medium">நடுநிலையான ஆய்வு</span>
        </div>
      </div>
    </div>
  );
}
