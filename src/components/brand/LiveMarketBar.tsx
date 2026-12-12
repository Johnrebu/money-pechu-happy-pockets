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
    <div className="border-b border-[#E5EDE7] bg-[#F8FAF8] py-1.5 text-xs text-[#26352D] shadow-2xs sm:py-2">
      <div className="mx-auto flex max-w-7xl items-center px-3 sm:px-6 lg:px-8">
        {/* Live Badge - Clickable to open Market Info Modal */}
        <button
          type="button"
          onClick={onOpenMarketModal}
          className="z-10 flex min-h-11 shrink-0 items-center gap-1.5 border-r border-[#E5EDE7] bg-[#F8FAF8] pr-2.5 transition-opacity hover:opacity-80 group sm:gap-2 sm:pr-4"
          title="முழு சந்தை நிலவரங்களைக் காண கிளிக் செய்யவும்"
        >
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16A34A]" />
          </div>
          <span className="whitespace-nowrap font-sans text-[9px] font-black uppercase tracking-wide text-[#26352D] transition-colors group-hover:text-[#16A34A] sm:text-[11px] sm:tracking-wider">
            LIVE MARKETS
          </span>
        </button>

        {/* Marquee Track */}
        <div
          className="ml-2 flex min-h-11 min-w-0 flex-1 cursor-pointer items-center overflow-hidden sm:ml-4"
          onClick={onOpenMarketModal}
          title="முழு சந்தை நிலவரங்களை விரிவாகக் காண கிளிக் செய்யவும்"
        >
          <div className="animate-marquee flex items-center gap-4 py-0.5 sm:gap-8">
            {[...marketItems, ...marketItems].map((item, idx) => (
              <div
                key={`${item.symbol}-${idx}`}
                className="group flex shrink-0 items-center gap-1.5 transition-transform duration-200 hover:scale-105 sm:gap-2"
              >
                {item.isGold ? (
                  <FloatingCoin size="xs" animate={false} className="shrink-0" />
                ) : (
                  <span className="text-gray-300 text-[10px]">•</span>
                )}
                <span className="whitespace-nowrap font-sans text-[10px] font-bold text-[#26352D] transition-colors group-hover:text-[#16A34A] sm:text-xs">
                  {item.symbol}
                </span>
                <span className="whitespace-nowrap font-mono text-[10px] font-extrabold text-[#26352D] sm:text-xs">
                  {item.price}
                </span>
                <span
                  className={`inline-flex items-center gap-0.5 whitespace-nowrap rounded px-1 py-0.5 font-mono text-[9px] font-bold sm:px-1.5 sm:text-[11px] ${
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
