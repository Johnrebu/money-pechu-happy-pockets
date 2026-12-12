import React, { useId, useState, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/useVisualEffects";
import { cn } from "@/lib/utils";

interface LiquidGlassSurfaceProps {
  children: React.ReactNode;
  className?: string;
  intensity?: "subtle" | "medium";
  refraction?: boolean;
  onClick?: () => void;
}

/**
 * Apple-inspired Liquid Glass UI surface:
 * Combines SVG optical displacement refraction, multi-layer backdrop blur,
 * specular rim reflections, and subtle pointer-tracked glare while keeping
 * Paper White contrast high for Tamil & English typography.
 */
export function LiquidGlassSurface({
  children,
  className,
  intensity = "subtle",
  refraction = true,
  onClick,
}: LiquidGlassSurfaceProps) {
  const rawId = useId();
  const filterId = `liquid-glass-${rawId.replace(/:/g, "")}`;
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [glare, setGlare] = useState({ x: 50, y: 20, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlare({ x, y, active: true });
  };

  const handlePointerLeave = () => {
    setGlare((prev) => ({ ...prev, active: false }));
  };

  const blurClass = intensity === "medium" ? "backdrop-blur-xl" : "backdrop-blur-md";

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "relative overflow-hidden border border-white/70 bg-white/75 shadow-[0_8px_32px_rgba(18,48,74,0.08)]",
        blurClass,
        "transition-shadow duration-300",
        className,
      )}
      style={{
        WebkitBackdropFilter:
          intensity === "medium" ? "blur(24px) saturate(180%)" : "blur(12px) saturate(160%)",
        backdropFilter:
          intensity === "medium" ? "blur(24px) saturate(180%)" : "blur(12px) saturate(160%)",
      }}
    >
      {/* Hidden SVG Optical Refraction Filter */}
      {refraction && !reducedMotion && (
        <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
          <defs>
            <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.015 0.02"
                numOctaves="2"
                seed="7"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="4"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      {/* Specular Rim Reflection + Pointer Glare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          background: glare.active
            ? `radial-gradient(circle 180px at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.65), rgba(57,181,74,0.06) 45%, transparent 75%)`
            : "linear-gradient(135deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.08) 48%, rgba(57,181,74,0.05) 100%)",
          filter: refraction && !reducedMotion ? `url(#${filterId})` : undefined,
        }}
      />

      {/* Crisp Top Inner Bevel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white to-transparent opacity-90"
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}
