import React, { useState, useEffect } from "react";
import { TrendingUp, TrendingDown, Sparkles } from "lucide-react";
import { FloatingCoin } from "@/components/brand/FloatingCoin";

interface MarketItem {
  symbol: string;
  nameTa: string;
  price: string;
  change: string;
  pct: string;
  up: boolean;
  isGold?: boolean;
}

const initialMarketData: MarketItem[] = [
  {
    symbol: "NIFTY 50",
    nameTa: "நிஃப்டி 50",
    price: "24,480.25",
    change: "+142.50",
    pct: "+0.58%",
    up: true,
  },
  {
    symbol: "SENSEX",
    nameTa: "சென்செக்ஸ்",
    price: "80,518.35",
    change: "+468.20",
    pct: "+0.58%",
    up: true,
  },
  {
    symbol: "NIFTY BANK",
    nameTa: "வங்கி நிஃப்டி",
    price: "52,140.80",
    change: "+310.40",
    pct: "+0.60%",
    up: true,
  },
  {
    symbol: "24K GOLD (8g)",
    nameTa: "தங்கம் 24K (பவுன்)",
    price: "₹62,480",
    change: "+₹420",
    pct: "+0.68%",
    up: true,
    isGold: true,
  },
  {
    symbol: "SILVER (1kg)",
    nameTa: "வெள்ளி (1 கிலோ)",
    price: "₹94,500",
    change: "+₹650",
    pct: "+0.69%",
    up: true,
  },
  {
    symbol: "USD / INR",
    nameTa: "டாலர் / ரூபாய்",
    price: "₹84.42",
    change: "-0.05",
    pct: "-0.06%",
    up: false,
  },
  {
    symbol: "BRENT CRUDE",
    nameTa: "கச்சா எண்ணெய்",
    price: "$74.20",
    change: "-0.45",
    pct: "-0.60%",
    up: false,
  },
];

export function MarketTicker() {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulse((prev) => !prev);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative border-b border-[#E5E5DF] bg-[#F9F9F9] text-[#1E293B] overflow-hidden select-none">
      <div className="mx-auto max-w-7xl flex items-center px-4 py-2">
        {/* Live Indicator Pill */}
        <div className="z-10 flex shrink-0 items-center gap-2 pr-4 border-r border-[#E5E5DF] bg-[#F9F9F9]">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#39B54A]" />
          </div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#39B54A]">
            சந்தை நிலவரம்
          </span>
        </div>

        {/* Seamless Marquee Track */}
        <div className="overflow-hidden flex-1 ml-4 mask-radial">
          <div className="animate-marquee flex items-center gap-8 text-xs py-0.5">
            {/* Duplicated list to create infinite seamless loop */}
            {[...initialMarketData, ...initialMarketData].map((item, idx) => (
              <div
                key={`${item.symbol}-${idx}`}
                className="flex items-center gap-2 shrink-0 group transition-transform duration-200 hover:scale-105"
              >
                {item.isGold ? (
                  <FloatingCoin size="xs" animate={false} className="shrink-0" />
                ) : (
                  <span className="text-slate-300 text-[10px]">•</span>
                )}
                <span className="font-semibold text-slate-700 group-hover:text-[#39B54A] transition-colors">
                  {item.symbol}
                </span>
                <span className="font-mono text-[#1E293B] font-bold">{item.price}</span>
                <span
                  className={`inline-flex items-center gap-0.5 font-mono text-[11px] font-bold ${
                    item.up ? "text-[#39B54A]" : "text-[#E31C24]"
                  }`}
                >
                  {item.up ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  {item.pct}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 3D Gold Quick Highlight */}
        <div className="hidden md:flex shrink-0 items-center gap-2 pl-4 border-l border-white/10 text-xs">
          <FloatingCoin size="xs" animate={true} />
          <span className="text-[11px] text-amber-300 font-semibold font-tamil">
            24K பவுன்: ₹62,480
          </span>
        </div>
      </div>
    </div>
  );
}
