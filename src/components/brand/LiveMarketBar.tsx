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

interface LiveMarketBarProps {
  onOpenMarketModal?: () => void;
  lang?: "ta" | "en";
}

export function LiveMarketBar({ onOpenMarketModal, lang = "ta" }: LiveMarketBarProps = {}) {
  const nowIst = new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  return (
    <div className="border-b border-[#E4DFD3] bg-[#FAF8F3] text-[#142333] text-xs overflow-hidden select-none py-2.5">
      <div className="mx-auto max-w-[1200px] flex items-center px-4 sm:px-6 lg:px-8">
        {/* Live Badge - Clickable to open Market Info Modal */}
        <button
          type="button"
          onClick={onOpenMarketModal}
          className="z-10 flex shrink-0 items-center gap-2 pr-4 border-r border-[#E4DFD3] bg-[#FAF8F3] hover:opacity-80 transition-opacity cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13865C] rounded-xs"
          aria-label={lang === "ta" ? "சந்தை விவரங்கள்" : "Open full market overview"}
        >
          <span className="h-2 w-2 rounded-full bg-[#13865C]" aria-hidden="true" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#142333] font-sans group-hover:text-[#13865C] transition-colors">
            {lang === "ta" ? "சந்தை நேரலை" : "LIVE MARKETS"}
          </span>
        </button>

        {/* Marquee Track (pauses on hover via .animate-marquee:hover) */}
        <div
          className="overflow-hidden flex-1 ml-4 cursor-pointer"
          onClick={onOpenMarketModal}
        >
          <div className="animate-marquee flex items-center gap-8 py-0.5">
            {[...marketItems, ...marketItems].map((item, idx) => {
              const isFlat = item.pct === "0.00%" || item.pct === "0%";
              return (
                <div
                  key={`${item.symbol}-${idx}`}
                  className="flex items-center gap-2 shrink-0 group"
                >
                  {item.isGold ? (
                    <FloatingCoin size="xs" animate={false} className="shrink-0" />
                  ) : (
                    <span className="text-stone-300 text-[10px]" aria-hidden="true">•</span>
                  )}
                  <span className="font-bold text-[#142333] font-sans">
                    {item.symbol}
                  </span>
                  <span className="font-mono text-[#142333] font-bold tabular-nums">{item.price}</span>
                  <span
                    className={`inline-flex items-center gap-0.5 font-mono text-[11px] font-bold px-1.5 py-0.5 rounded tabular-nums ${
                      isFlat
                        ? "text-slate-600 bg-slate-100 border border-slate-200"
                        : item.up
                          ? "text-emerald-800 bg-emerald-50 border border-emerald-200"
                          : "text-rose-800 bg-rose-50 border border-rose-200"
                    }`}
                  >
                    {!isFlat &&
                      (item.up ? (
                        <TrendingUp className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <TrendingDown className="h-3 w-3" aria-hidden="true" />
                      ))}
                    {item.pct}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Timestamp & Details Trigger */}
        <div className="hidden lg:flex shrink-0 items-center gap-3 pl-4 border-l border-[#E4DFD3] text-[11px]">
          <span className="font-mono text-slate-500 tabular-nums">
            as of {nowIst} IST
          </span>
          {onOpenMarketModal && (
            <button
              type="button"
              onClick={onOpenMarketModal}
              className="px-2.5 py-1 rounded-md text-[11px] font-bold text-[#13865C] bg-emerald-50 hover:bg-[#13865C] hover:text-white border border-emerald-200 transition-colors cursor-pointer"
            >
              {lang === "ta" ? "விவரங்கள் →" : "Details →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
