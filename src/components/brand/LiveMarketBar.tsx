import React from "react";
import { TrendingUp, TrendingDown, Sparkles } from "lucide-react";
import { FloatingCoin } from "@/components/brand/FloatingCoin";

interface TickerItem {
  symbol: string;
  nameTa: string;
  price: string;
  change: string;
  pct: string;
  up: boolean;
  isGold?: boolean;
}

const marketItems: TickerItem[] = [
  { symbol: "NIFTY 50", nameTa: "நிஃப்டி 50", price: "24,480.25", change: "+142.50", pct: "+0.58%", up: true },
  { symbol: "SENSEX", nameTa: "சென்செக்ஸ்", price: "80,518.35", change: "+468.20", pct: "+0.58%", up: true },
  { symbol: "USD / INR", nameTa: "டாலர் / ரூபாய்", price: "₹84.42", change: "-0.05", pct: "-0.06%", up: false },
  { symbol: "24K GOLD (8g)", nameTa: "தங்கம் (பவுன்)", price: "₹62,480", change: "+₹420", pct: "+0.68%", up: true, isGold: true },
  { symbol: "BITCOIN", nameTa: "பிட்காயின்", price: "₹78,42,000", change: "+₹1,42,000", pct: "+1.84%", up: true },
  { symbol: "TATA MOTORS", nameTa: "டாடா மோட்டார்ஸ்", price: "₹982.40", change: "+₹22.10", pct: "+2.30%", up: true },
  { symbol: "HDFC BANK", nameTa: "ஹெச்டிஎஃப்சி", price: "₹1,745.50", change: "+₹14.20", pct: "+0.82%", up: true },
  { symbol: "RELIANCE", nameTa: "ரிலையன்ஸ்", price: "₹1,288.00", change: "-₹4.80", pct: "-0.37%", up: false },
];

export function LiveMarketBar() {
  return (
    <div className="border-b border-[#E5E5DF] bg-[#FAFAF7] text-gray-800 text-xs overflow-hidden select-none py-2 shadow-2xs">
      <div className="mx-auto max-w-7xl flex items-center px-4 sm:px-6 lg:px-8">
        {/* Live Badge */}
        <div className="z-10 flex shrink-0 items-center gap-2 pr-4 border-r border-[#E5E5DF] bg-[#FAFAF7]">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0F9D58]" />
          </div>
          <span className="text-[11px] font-black uppercase tracking-wider text-[#1E293B] font-sans">
            LIVE MARKETS
          </span>
        </div>

        {/* Marquee Track */}
        <div className="overflow-hidden flex-1 ml-4">
          <div className="animate-marquee flex items-center gap-8 py-0.5">
            {[...marketItems, ...marketItems].map((item, idx) => (
              <div
                key={`${item.symbol}-${idx}`}
                className="flex items-center gap-2 shrink-0 group transition-transform duration-200 hover:scale-105 cursor-pointer"
              >
                {item.isGold ? (
                  <FloatingCoin size="xs" animate={false} className="shrink-0" />
                ) : (
                  <span className="text-gray-300 text-[10px]">•</span>
                )}
                <span className="font-bold text-[#1E293B] font-sans group-hover:text-emerald-700 transition-colors">
                  {item.symbol}
                </span>
                <span className="font-mono text-gray-900 font-extrabold">{item.price}</span>
                <span
                  className={`inline-flex items-center gap-0.5 font-mono text-[11px] font-bold px-1.5 py-0.5 rounded ${
                    item.up
                      ? "text-emerald-700 bg-emerald-50 border border-emerald-200/60"
                      : "text-rose-700 bg-rose-50 border border-rose-200/60"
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

        {/* Quick Top Mover Tag */}
        <div className="hidden lg:flex shrink-0 items-center gap-2 pl-4 border-l border-[#E5E5DF] text-[11px]">
          <span className="font-bold text-gray-500 font-tamil">டாப் கெயினர்:</span>
          <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-sans">
            TATA MOTORS +2.30%
          </span>
        </div>
      </div>
    </div>
  );
}
