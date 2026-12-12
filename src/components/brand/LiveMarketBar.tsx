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
    symbol: "USD / INR",
    nameTa: "டாலர் / ரூபாய்",
    price: "₹84.42",
    change: "-0.05",
    pct: "-0.06%",
    up: false,
  },
  {
    symbol: "24K GOLD (8g)",
    nameTa: "தங்கம் (பவுன்)",
    price: "₹62,480",
    change: "+₹420",
    pct: "+0.68%",
    up: true,
    isGold: true,
  },
  {
    symbol: "BITCOIN",
    nameTa: "பிட்காயின்",
    price: "₹78,42,000",
    change: "+₹1,42,000",
    pct: "+1.84%",
    up: true,
  },
  {
    symbol: "TATA MOTORS",
    nameTa: "டாடா மோட்டார்ஸ்",
    price: "₹982.40",
    change: "+₹22.10",
    pct: "+2.30%",
    up: true,
  },
  {
    symbol: "HDFC BANK",
    nameTa: "ஹெச்டிஎஃப்சி",
    price: "₹1,745.50",
    change: "+₹14.20",
    pct: "+0.82%",
    up: true,
  },
  {
    symbol: "RELIANCE",
    nameTa: "ரிலையன்ஸ்",
    price: "₹1,288.00",
    change: "-₹4.80",
    pct: "-0.37%",
    up: false,
  },
];

interface LiveMarketBarProps {
  onOpenMarketModal?: () => void;
}

export function LiveMarketBar({ onOpenMarketModal }: LiveMarketBarProps = {}) {
  return (
    <div className="border-b border-[#E5EDE7] bg-[#F8FAF8] text-[#26352D] text-xs overflow-hidden select-none py-2 shadow-2xs">
      <div className="mx-auto max-w-7xl flex items-center px-4 sm:px-6 lg:px-8">
        {/* Live Badge - Clickable to open Market Info Modal */}
        <button
          type="button"
          onClick={onOpenMarketModal}
          className="z-10 flex shrink-0 items-center gap-2 pr-4 border-r border-[#E5EDE7] bg-[#F8FAF8] hover:opacity-80 transition-opacity cursor-pointer group"
          title="முழு சந்தை நிலவரங்களைக் காண கிளிக் செய்யவும்"
        >
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16A34A]" />
          </div>
          <span className="text-[11px] font-black uppercase tracking-wider text-[#26352D] font-sans group-hover:text-[#16A34A] transition-colors">
            LIVE MARKETS
          </span>
        </button>

        {/* Marquee Track */}
        <div
          className="overflow-hidden flex-1 ml-4 cursor-pointer"
          onClick={onOpenMarketModal}
          title="முழு சந்தை நிலவரங்களை விரிவாகக் காண கிளிக் செய்யவும்"
        >
          <div className="animate-marquee flex items-center gap-8 py-0.5">
            {[...marketItems, ...marketItems].map((item, idx) => (
              <div
                key={`${item.symbol}-${idx}`}
                className="flex items-center gap-2 shrink-0 group transition-transform duration-200 hover:scale-105"
              >
                {item.isGold ? (
                  <FloatingCoin size="xs" animate={false} className="shrink-0" />
                ) : (
                  <span className="text-gray-300 text-[10px]">•</span>
                )}
                <span className="font-bold text-[#26352D] font-sans group-hover:text-[#16A34A] transition-colors">
                  {item.symbol}
                </span>
                <span className="font-mono text-[#26352D] font-extrabold">{item.price}</span>
                <span
                  className={`inline-flex items-center gap-0.5 font-mono text-[11px] font-bold px-1.5 py-0.5 rounded ${
                    item.up
                      ? "text-[#15803D] bg-[#F0FDF4] border border-[#22C55E]/30"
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

        {/* Quick Top Mover Tag / Trigger Modal Button */}
        <div className="hidden lg:flex shrink-0 items-center gap-3 pl-4 border-l border-[#E5EDE7] text-[11px]">
          <span className="font-bold text-[#64748B] font-tamil">டாப் கெயினர்:</span>
          <span className="font-bold text-[#15803D] bg-[#F0FDF4] px-2 py-0.5 rounded border border-[#22C55E]/30 font-sans">
            TATA MOTORS +2.30%
          </span>
          {onOpenMarketModal && (
            <button
              type="button"
              onClick={onOpenMarketModal}
              className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider text-[#16A34A] bg-[#F0FDF4] hover:bg-[#16A34A] hover:text-white border border-[#16A34A]/20 transition-all cursor-pointer font-sans"
            >
              விவரங்கள் →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
