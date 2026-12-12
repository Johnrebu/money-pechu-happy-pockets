import React, { useState } from "react";
import { TrendingUp, TrendingDown, ChevronDown, ChevronUp, Maximize2 } from "lucide-react";
import { LiquidGlassSurface } from "@/components/brand/LiquidGlass";

interface FloatingMarketGlassWidgetProps {
  onOpenMarketModal?: () => void;
  placement?: "floating" | "embedded";
}

const SNAPSHOT_QUOTES = [
  { label: "NIFTY 50", value: "24,480.25", pct: "+0.58%", up: true },
  { label: "SENSEX", value: "80,518.35", pct: "+0.58%", up: true },
  { label: "24K GOLD", value: "₹62,480", pct: "+0.68%", up: true },
  { label: "USD/INR", value: "₹84.42", pct: "-0.06%", up: false },
];

/**
 * Floating Liquid Glass market snapshot widget positioned cleanly in the corner.
 * Collapsible on mobile/desktop so it never obstructs editorial reading.
 */
export function FloatingMarketGlassWidget({
  onOpenMarketModal,
  placement = "floating",
}: FloatingMarketGlassWidgetProps) {
  const [collapsed, setCollapsed] = useState(true);
  const placementClass =
    placement === "embedded"
      ? "relative z-20 w-full max-w-xs"
      : "fixed bottom-20 right-6 z-30 hidden sm:block max-w-xs";

  return (
    <div className={placementClass}>
      <LiquidGlassSurface
        intensity="medium"
        className="rounded-2xl border border-emerald-200/70 p-2.5 sm:p-3"
      >
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="flex min-h-11 items-center gap-2 text-left group"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39B54A] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#39B54A]" />
            </span>
            <span className="text-[11px] font-black uppercase tracking-wider text-[#1E293B] group-hover:text-[#39B54A] transition-colors">
              Market Glass
            </span>
            {collapsed ? (
              <ChevronUp className="w-3.5 h-3.5 text-gray-500" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
            )}
          </button>

          {onOpenMarketModal && (
            <button
              type="button"
              onClick={onOpenMarketModal}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-lg text-[#15803D] transition-colors hover:bg-emerald-50"
              title="Open Full Market Snapshot"
              aria-label="Open Full Market Snapshot"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {!collapsed && (
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {SNAPSHOT_QUOTES.map((q) => (
              <button
                key={q.label}
                type="button"
                onClick={onOpenMarketModal}
                className="flex min-h-11 flex-col justify-center rounded-xl border border-[#E5EDE7] bg-white/70 px-2.5 py-1.5 text-left transition-colors hover:bg-white/95"
              >
                <span className="text-[10px] font-bold text-[#64748B]">{q.label}</span>
                <span className="text-xs font-extrabold font-mono text-[#1E293B] mt-0.5">
                  {q.value}
                </span>
                <span
                  className={`inline-flex items-center gap-0.5 text-[10px] font-bold font-mono mt-0.5 ${
                    q.up ? "text-[#39B54A]" : "text-[#E31C24]"
                  }`}
                >
                  {q.up ? (
                    <TrendingUp className="w-2.5 h-2.5" />
                  ) : (
                    <TrendingDown className="w-2.5 h-2.5" />
                  )}
                  {q.pct}
                </span>
              </button>
            ))}
          </div>
        )}
      </LiquidGlassSurface>
    </div>
  );
}
