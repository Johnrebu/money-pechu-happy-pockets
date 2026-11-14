import React from "react";
import { cn } from "@/lib/utils";

interface FloatingCoinProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
  animate?: boolean;
  interactive?: boolean;
  weightLabel?: string;
}

export function FloatingCoin({
  size = "md",
  className,
  animate = true,
  interactive = true,
  weightLabel = "8g",
}: FloatingCoinProps) {
  const sizeMap = {
    xs: "w-6 h-6 text-[7px]",
    sm: "w-8 h-8 text-[8px]",
    md: "w-12 h-12 text-[10px]",
    lg: "w-24 h-24 text-xs",
    xl: "w-36 h-36 text-sm",
  };

  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center rounded-full select-none preserve-3d",
        animate && "animate-float-slow",
        interactive && "transition-transform duration-300 hover:scale-110 cursor-pointer",
        sizeMap[size],
        className
      )}
      style={{
        boxShadow:
          "0 10px 25px -5px rgba(217, 119, 6, 0.45), 0 8px 10px -6px rgba(217, 119, 6, 0.25), inset 0 2px 4px rgba(255, 255, 255, 0.6)",
      }}
    >
      {/* Outer Coin Edge Rim with milled ridges */}
      <div
        className="absolute inset-0 rounded-full border border-amber-300/80 p-[2px]"
        style={{
          background:
            "linear-gradient(135deg, #FDE68A 0%, #D97706 25%, #FEF3C7 50%, #B45309 75%, #F59E0B 100%)",
        }}
      >
        {/* Inner Coin Face with Embossed Radial Luster */}
        <div
          className="h-full w-full rounded-full flex flex-col items-center justify-center text-center relative overflow-hidden border border-amber-500/40"
          style={{
            background:
              "radial-gradient(circle at 35% 30%, #FEF08A 0%, #F59E0B 45%, #D97706 75%, #92400E 100%)",
          }}
        >
          {/* Circular Relief Beads */}
          <div className="absolute inset-[3px] rounded-full border border-dashed border-amber-200/50 pointer-events-none" />

          {/* Shimmer Sheen Layer */}
          <div
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent pointer-events-none opacity-70 animate-gold-sheen"
            style={{ backgroundSize: "200% 200%" }}
          />

          {/* Coin Center Motif */}
          {size === "xs" || size === "sm" ? (
            <span className="font-black text-amber-950 font-serif tracking-tighter drop-shadow-xs">
              24K
            </span>
          ) : (
            <div className="flex flex-col items-center justify-center leading-none text-amber-950 px-1 z-10">
              <span className="text-[0.6em] font-extrabold uppercase tracking-wider text-amber-900/90 drop-shadow-xs">
                Money Pechu
              </span>
              <div className="my-0.5 flex items-center gap-0.5">
                <span className="text-[0.9em] font-black tracking-tight drop-shadow-sm font-serif">
                  24K
                </span>
                <span className="text-[0.6em] font-bold text-amber-900">•</span>
                <span className="text-[0.65em] font-black tracking-tighter font-sans">
                  999.9
                </span>
              </div>
              <span className="text-[0.55em] font-bold uppercase tracking-widest text-amber-900/90">
                {weightLabel} SOVEREIGN
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

