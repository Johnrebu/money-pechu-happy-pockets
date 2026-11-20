import React, { useEffect } from "react";
import {
  X,
  TrendingUp,
  TrendingDown,
  Coins,
  ShieldCheck,
  ExternalLink,
  ArrowRight,
  Clock,
  Layers,
} from "lucide-react";
import { FloatingCoin } from "@/components/brand/FloatingCoin";
import { cn } from "@/lib/utils";

interface MarketInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MarketInfoModal({ isOpen, onClose }: MarketInfoModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const indices = [
    {
      name: "NIFTY 50",
      nameTa: "நிஃப்டி 50",
      value: "24,480.25",
      change: "+142.50",
      pct: "+0.58%",
      up: true,
      high: "24,510.40",
      low: "24,380.10",
      anandNote: "24,200 ஆதரவு நிலை (Support Level). புதிய முதலீட்டாளர்கள் தவணை முறையில் முதலீடு செய்யலாம்.",
    },
    {
      name: "BSE SENSEX",
      nameTa: "சென்செக்ஸ்",
      value: "80,518.35",
      change: "+468.20",
      pct: "+0.58%",
      up: true,
      high: "80,620.00",
      low: "80,240.50",
      anandNote: "இந்திய நுகர்வு நிறுவனங்களின் விற்பனை வளர்ச்சி காரணமாக சந்தை வலுவாக உள்ளது.",
    },
    {
      name: "24K GOLD (8g / பவுன்)",
      nameTa: "தங்கம் (24 கேரட்)",
      value: "₹62,480",
      change: "+₹420",
      pct: "+0.68%",
      up: true,
      high: "₹62,600",
      low: "₹62,100",
      anandNote: "பணவீக்கத்திற்கு எதிரான மிகச்சிறந்த பாதுகாப்பு. போர்ட்ஃபோலியோவில் 20-30% தங்கம் அவசியம்.",
      isGold: true,
    },
    {
      name: "USD / INR",
      nameTa: "அமெரிக்க டாலர் மதிப்பு",
      value: "₹84.42",
      change: "-0.05",
      pct: "-0.06%",
      up: false,
      high: "₹84.48",
      low: "₹84.38",
      anandNote: "ரூபாயின் மதிப்பு ஸ்திரமாக உள்ளது. இறக்குமதி செலவினங்களை ஆர்பிஐ தீவிரமாக கண்காணித்து வருகிறது.",
    },
  ];

  const topMovers = [
    { symbol: "TATA MOTORS", nameTa: "டாடா மோட்டார்ஸ்", price: "₹982.40", pct: "+2.30%", up: true },
    { symbol: "HDFC BANK", nameTa: "ஹெச்டிஎஃப்சி வங்கி", price: "₹1,745.50", pct: "+0.82%", up: true },
    { symbol: "INFOSYS", nameTa: "இன்போசிஸ்", price: "₹1,890.00", pct: "+1.15%", up: true },
    { symbol: "RELIANCE", nameTa: "ரிலையன்ஸ்", price: "₹1,288.00", pct: "-0.37%", up: false },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Market Overview Modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#26352D]/40 backdrop-blur-sm animate-in fade-in-0 duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#E5EDE7] bg-white shadow-2xl flex flex-col max-h-[90vh]">
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[#E5EDE7] bg-[#F8FAF8]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#16A34A]" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#26352D]">
                சந்தை நிலவரம் · Market Intelligence
              </h3>
              <p className="text-[11px] text-[#64748B] font-mono">
                NSE / BSE / MCX Real-Time Indicators
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-[#64748B] hover:text-[#26352D] hover:bg-stone-100 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* 4 Main Indices */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {indices.map((item) => (
              <div
                key={item.name}
                className="p-4 rounded-2xl border border-[#E5EDE7] bg-white hover:border-[#16A34A] transition-all shadow-xs"
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="font-bold text-xs text-[#26352D] block">
                      {item.name}
                    </span>
                    <span className="text-[10px] text-[#64748B] font-tamil">
                      {item.nameTa}
                    </span>
                  </div>
                  <span
                    className={cn(
                      "inline-flex items-center gap-0.5 text-xs font-mono font-bold px-2 py-0.5 rounded-full",
                      item.up
                        ? "bg-[#F0FDF4] text-[#15803D] border border-[#DCFCE7]"
                        : "bg-rose-50 text-rose-700 border border-rose-200"
                    )}
                  >
                    {item.up ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {item.pct}
                  </span>
                </div>

                <div className="flex items-baseline justify-between pt-1 border-t border-[#E5EDE7]">
                  <span className="text-xl sm:text-2xl font-black font-mono text-[#26352D]">
                    {item.value}
                  </span>
                  <span className="text-xs font-mono font-semibold text-[#64748B]">
                    H: {item.high} | L: {item.low}
                  </span>
                </div>

                <div className="mt-2.5 p-2 rounded-lg bg-[#F8FAF8] border border-[#E5EDE7] text-[11px] text-[#26352D] font-tamil leading-relaxed">
                  💡 <strong className="text-[#15803D]">ஆனந்த் சீனிவாசன் பார்வை:</strong>{" "}
                  {item.anandNote}
                </div>
              </div>
            ))}
          </div>

          {/* Top Movers Strip */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748B] font-sans mb-3">
              முக்கிய பங்குகள் நிலவரம் · Key Movers
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono">
              {topMovers.map((m) => (
                <div
                  key={m.symbol}
                  className="p-3 rounded-xl border border-[#E5EDE7] bg-[#F8FAF8]"
                >
                  <span className="text-[11px] font-bold text-[#26352D] block truncate">
                    {m.symbol}
                  </span>
                  <span className="text-xs font-black text-[#26352D] block mt-0.5">
                    {m.price}
                  </span>
                  <span
                    className={cn(
                      "text-[10px] font-bold",
                      m.up ? "text-[#16A34A]" : "text-rose-600"
                    )}
                  >
                    {m.pct}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 border-t border-[#E5EDE7] bg-[#F8FAF8] flex items-center justify-between text-xs text-[#64748B]">
          <span className="font-tamil">
            நடுநிலையான நிதித் தகவல்கள் · மணி பேச்சு
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-[#16A34A] text-white font-bold hover:bg-[#15803D] transition-colors cursor-pointer"
          >
            சரி (Close)
          </button>
        </div>
      </div>
    </div>
  );
}
