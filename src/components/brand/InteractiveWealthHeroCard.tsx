import React, { useState, useRef, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import {
  TrendingUp,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Coins,
  LineChart,
  Layers,
  ChevronRight,
  Activity,
} from "lucide-react";
import { cn } from "@/lib/utils";

type AssetTab = "sip" | "stocks" | "gold";

export function InteractiveWealthHeroCard() {
  const [activeTab, setActiveTab] = useState<AssetTab>("sip");
  const [sipMonthly, setSipMonthly] = useState<number>(5000);
  const [sipYears, setSipYears] = useState<number>(10);
  const cardRef = useRef<HTMLDivElement>(null);

  // 3D Tilt & Glare States
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const tiltX = ((y - centerY) / centerY) * -7;
    const tiltY = ((x - centerX) / centerX) * 7;

    setTilt({ x: tiltX, y: tiltY });
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.18,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  // SIP Math Calculation (12% CAGR)
  const monthlyRate = 12 / 100 / 12;
  const totalMonths = sipYears * 12;
  const totalInvested = sipMonthly * totalMonths;
  const maturityCorpus =
    sipMonthly *
    ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) *
    (1 + monthlyRate);
  const wealthGain = Math.max(0, maturityCorpus - totalInvested);

  const formatLakhs = (val: number) => {
    const inLakhs = val / 100000;
    if (inLakhs >= 100) {
      return `₹${(inLakhs / 100).toFixed(2)} கோடி`;
    }
    return `₹${inLakhs.toFixed(1)} லட்சம்`;
  };

  const formatINR = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Math.round(val));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.18s ease-out",
      }}
      className="relative w-full max-w-[480px] mx-auto rounded-3xl bg-white border border-[#E5E5DF] p-5 sm:p-6 shadow-xl hover:shadow-2xl transition-shadow select-none"
    >
      {/* Glare Dynamic Reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl z-30 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 65%)`,
          opacity: glare.opacity,
        }}
      />

      {/* Floating Accent Badges (Animated Micro Interactions) */}
      <div
        aria-hidden="true"
        className="absolute -top-3.5 -right-3.5 z-40 flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600 text-white text-[11px] font-bold shadow-md animate-bounce"
        style={{ animationDuration: "3s" }}
      >
        <TrendingUp className="w-3.5 h-3.5 text-emerald-200" />
        <span>+12% to 15% CAGR</span>
      </div>

      <div
        aria-hidden="true"
        className="absolute -bottom-3 -left-3 z-40 hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#39B54A] text-white text-[11px] font-bold shadow-md"
      >
        <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
        <span className="font-tamil">SEBI தர வழிகாட்டல்</span>
      </div>

      {/* Header: Interactive Content Tabs */}
      <div className="flex items-center justify-between gap-2 border-b border-gray-100 pb-3 mb-4">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-gray-100/80">
          <button
            type="button"
            onClick={() => setActiveTab("sip")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer font-tamil",
              activeTab === "sip"
                ? "bg-white text-[#0F9D58] shadow-xs"
                : "text-gray-600 hover:text-gray-900"
            )}
          >
            <Layers className="w-3.5 h-3.5 text-emerald-600" />
            <span>மியூச்சுவல் ஃபண்ட்</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("stocks")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer font-tamil",
              activeTab === "stocks"
                ? "bg-white text-[#1E293B] shadow-xs"
                : "text-gray-600 hover:text-gray-900"
            )}
          >
            <LineChart className="w-3.5 h-3.5 text-blue-600" />
            <span>பங்குச் சந்தை</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("gold")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer font-tamil",
              activeTab === "gold"
                ? "bg-white text-amber-700 shadow-xs"
                : "text-gray-600 hover:text-gray-900"
            )}
          >
            <Coins className="w-3.5 h-3.5 text-amber-500" />
            <span>24K தங்கம்</span>
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-1 text-[11px] font-bold text-emerald-600 font-sans">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
          </span>
          <span>Live Pulse</span>
        </div>
      </div>

      {/* TAB CONTENT 1: SIP Compounding Visualizer */}
      {activeTab === "sip" && (
        <div className="space-y-4 animate-in fade-in duration-300">
          {/* Headline Metric */}
          <div className="flex items-baseline justify-between">
            <div>
              <p className="text-xs text-gray-500 font-tamil">
                {sipYears} ஆண்டு கூட்டு வளர்ச்சி (12% CAGR)
              </p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B] font-mono tracking-tight">
                {formatLakhs(maturityCorpus)}
              </h3>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>+{(wealthGain / totalInvested * 100).toFixed(0)}% லாபம்</span>
              </span>
              <p className="text-[11px] text-gray-400 font-sans mt-0.5">
                {formatINR(totalInvested)} முதலீடு
              </p>
            </div>
          </div>

          {/* Animated Growth Chart SVG */}
          <div className="relative h-28 w-full bg-gradient-to-b from-emerald-50/50 to-transparent rounded-2xl p-2 overflow-hidden border border-emerald-100/70">
            {/* Background Grid Lines */}
            <div className="absolute inset-0 grid grid-rows-3 opacity-20 pointer-events-none">
              <div className="border-b border-emerald-300" />
              <div className="border-b border-emerald-300" />
              <div className="border-b border-emerald-300" />
            </div>

            <svg
              className="w-full h-full overflow-visible"
              viewBox="0 0 300 80"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="sipGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Area */}
              <path
                d="M 0 75 Q 120 70 200 40 T 300 10 L 300 80 L 0 80 Z"
                fill="url(#sipGrad)"
              />

              {/* Upward Line */}
              <path
                d="M 0 75 Q 120 70 200 40 T 300 10"
                fill="none"
                stroke="#0F9D58"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Animated End Node with Pulse */}
              <circle cx="300" cy="10" r="5" fill="#0F9D58" />
              <circle
                cx="300"
                cy="10"
                r="9"
                fill="none"
                stroke="#10B981"
                strokeWidth="2"
                className="animate-ping"
              />
            </svg>

            {/* Float tags inside chart */}
            <div className="absolute top-2 left-3 text-[10px] font-bold text-emerald-800 bg-white/90 px-2 py-0.5 rounded shadow-2xs">
              கூட்டு வட்டி சக்தி (Compounding Curve)
            </div>
          </div>

          {/* Monthly Investment Selector (Short & Sweet interactive buttons) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-tamil font-bold text-gray-700">மாத முதலீடு (Monthly SIP)</span>
              <span className="font-mono font-bold text-[#0F9D58]">{formatINR(sipMonthly)}</span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[2500, 5000, 10000, 20000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setSipMonthly(amt)}
                  className={cn(
                    "py-1.5 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer border",
                    sipMonthly === amt
                      ? "bg-[#0F9D58] text-white border-[#0F9D58] shadow-xs"
                      : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                  )}
                >
                  ₹{(amt / 1000).toFixed(0)}k
                </button>
              ))}
            </div>
          </div>

          {/* Quick Tenure Switcher */}
          <div className="flex items-center justify-between text-xs pt-1">
            <span className="font-tamil text-gray-600">முதலீட்டுக் காலம்:</span>
            <div className="flex items-center gap-1.5">
              {[5, 10, 15, 20].map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setSipYears(yr)}
                  className={cn(
                    "px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer",
                    sipYears === yr
                      ? "bg-[#39B54A] text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  )}
                >
                  {yr} Yrs
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 2: Stock Market & Nifty Pulse */}
      {activeTab === "stocks" && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="flex items-baseline justify-between">
            <div>
              <p className="text-xs text-gray-500 font-sans font-medium">NIFTY 50 INDEX</p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B] font-mono tracking-tight">
                24,480.25
              </h3>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 font-mono">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>+142.50 (+0.58%)</span>
              </span>
              <p className="text-[11px] text-gray-400 font-tamil mt-0.5">சந்தை ஏற்றம் (Bullish)</p>
            </div>
          </div>

          {/* Dynamic Candlestick & Trend Wave SVG */}
          <div className="relative h-28 w-full bg-gradient-to-b from-blue-50/50 to-transparent rounded-2xl p-2 overflow-hidden border border-blue-100">
            <svg
              className="w-full h-full overflow-visible"
              viewBox="0 0 300 80"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="stockGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              <path
                d="M 0 60 Q 60 50 120 55 T 200 35 T 300 15 L 300 80 L 0 80 Z"
                fill="url(#stockGrad)"
              />

              <path
                d="M 0 60 Q 60 50 120 55 T 200 35 T 300 15"
                fill="none"
                stroke="#2563EB"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Pulsing Target Point */}
              <circle cx="300" cy="15" r="5" fill="#2563EB" />
              <circle
                cx="300"
                cy="15"
                r="10"
                fill="none"
                stroke="#3B82F6"
                strokeWidth="2"
                className="animate-ping"
              />
            </svg>

            {/* Floating Top Stocks */}
            <div className="absolute top-2 left-2 flex items-center gap-2">
              <span className="text-[10px] font-bold text-blue-900 bg-white/95 px-2 py-0.5 rounded shadow-2xs border border-blue-100">
                TATA MOTORS +2.3%
              </span>
              <span className="text-[10px] font-bold text-emerald-900 bg-white/95 px-2 py-0.5 rounded shadow-2xs border border-emerald-100">
                HDFC BANK +0.8%
              </span>
            </div>
          </div>

          {/* Quick Key Takeaway */}
          <div className="bg-blue-50/70 rounded-xl p-3 border border-blue-100 flex items-start gap-2.5">
            <Activity className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div className="text-xs text-blue-950 font-tamil leading-relaxed">
              <span className="font-bold">ஆனந்த் சீனிவாசன் பார்வை:</span> உள்நாட்டு நுகர்வு மற்றும் வங்கிப் பங்குகள் வலுவாக உள்ளன. நீண்ட கால முதலீட்டாளர்கள் நிதானமாக SIP தொடரலாம்.
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 3: 24K Gold Sovereign */}
      {activeTab === "gold" && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="flex items-baseline justify-between">
            <div>
              <p className="text-xs text-gray-500 font-tamil">24K தூய தங்கம் (8 கிராம் / பவுன்)</p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B] font-mono tracking-tight">
                ₹62,480
              </h3>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold border border-amber-200">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>+18.4% 1-Yr Return</span>
              </span>
              <p className="text-[11px] text-gray-400 font-sans mt-0.5">999.9 BIS Purity</p>
            </div>
          </div>

          {/* 3D Realistic Gold Coin Visual Card */}
          <div className="relative h-28 w-full bg-gradient-to-r from-amber-500/10 via-amber-400/20 to-yellow-500/10 rounded-2xl p-3 flex items-center justify-between border border-amber-200/80 overflow-hidden">
            <div className="relative z-10 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100/90 px-2 py-0.5 rounded font-sans">
                Gold Sovereign
              </span>
              <h4 className="font-tamil text-sm font-bold text-[#1E293B]">
                பணவீக்கத்திற்கு எதிரான பாதுகாப்பு
              </h4>
              <p className="font-tamil text-[11px] text-gray-600">
                மொத்த சொத்தில் 10% - 15% தங்கத்தில் இருப்பது நலம்.
              </p>
            </div>

            {/* Rotating 3D Golden Sovereign Coin */}
            <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-300 via-amber-400 to-amber-600 shadow-lg border-2 border-yellow-200 flex items-center justify-center animate-spin-slow">
                <div className="w-12 h-12 rounded-full border border-yellow-100/60 flex items-center justify-center bg-gradient-to-tr from-amber-500 to-yellow-300">
                  <span className="text-amber-950 font-black text-xl font-serif">₹</span>
                </div>
              </div>
            </div>
          </div>

          {/* Purity & Sovereign Bond info */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-xl bg-amber-50/60 border border-amber-100">
              <span className="text-gray-500 font-tamil block text-[11px]">SGB வட்டி</span>
              <span className="font-bold text-amber-950 font-mono">+2.5% ஆண்டுக்கு</span>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-50/60 border border-amber-100">
              <span className="text-gray-500 font-tamil block text-[11px]">வரிச் சலுகை</span>
              <span className="font-bold text-amber-950 font-tamil">8 ஆண்டுகளில் Zero Tax</span>
            </div>
          </div>
        </div>
      )}

      {/* Card Action Link */}
      <div className="pt-3 mt-3 border-t border-gray-100 flex items-center justify-between text-xs">
        <Link
          to="/archives"
          className="inline-flex items-center gap-1 font-bold text-[#0F9D58] hover:underline font-tamil cursor-pointer"
        >
          <span>முழு நிதி வழிகாட்டியைப் பார்க்க (Explore Guides)</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
        <span className="text-[11px] text-gray-400 font-mono">Money Pechu Studio</span>
      </div>
    </div>
  );
}
