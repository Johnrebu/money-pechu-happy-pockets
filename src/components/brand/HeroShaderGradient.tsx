import React, { useRef, Suspense } from "react";
import { ShaderGradientCanvas, ShaderGradient } from "@shadergradient/react";
import {
  usePrefersReducedMotion,
  useWebGLSupport,
  useIsMobileViewport,
  useInViewport,
} from "@/hooks/useVisualEffects";

interface HeroShaderGradientProps {
  variant?: "hero" | "premium";
  className?: string;
}

/**
 * Subtle animated Shader Gradient background using Money Pechu brand colors.
 * Automatically pauses when offscreen and falls back to lightweight CSS gradients
 * on mobile, reduced-motion, or non-WebGL environments.
 */
export function HeroShaderGradient({ variant = "hero", className = "" }: HeroShaderGradientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();
  const isMobile = useIsMobileViewport();
  const inViewport = useInViewport(containerRef);

  const canRenderShader = webglSupported && !reducedMotion && !isMobile;

  // Money Pechu palette tailored per section
  const colors =
    variant === "premium"
      ? { color1: "#39B54A", color2: "#0F6F4C", color3: "#F0FDF4" }
      : { color1: "#39B54A", color2: "#F9F9F9", color3: "#DCFCE7" };

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Static CSS Fallback Always Present Behind Canvas (Prevents Layout Shift) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            variant === "premium"
              ? "radial-gradient(ellipse at 25% 20%, rgba(57, 181, 74, 0.22) 0%, rgba(240, 253, 244, 0.9) 45%, rgba(255, 255, 255, 1) 100%)"
              : "radial-gradient(ellipse at 70% 25%, rgba(57, 181, 74, 0.14) 0%, rgba(249, 249, 249, 0.95) 55%, rgba(255, 255, 255, 1) 100%)",
        }}
      />

      {canRenderShader && inViewport && (
        <Suspense fallback={null}>
          <div className="absolute inset-0 opacity-45">
            <ShaderGradientCanvas
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
              }}
              pixelDensity={1}
              fov={45}
            >
              <ShaderGradient
                animate="on"
                type="waterPlane"
                color1={colors.color1}
                color2={colors.color2}
                color3={colors.color3}
                uSpeed={0.18}
                uStrength={1.6}
                uDensity={1.2}
                uFrequency={3.2}
                uAmplitude={1.1}
                lightType="3d"
                brightness={1.15}
                grain="off"
                cDistance={3.4}
                cPolarAngle={90}
                cAzimuthAngle={180}
              />
            </ShaderGradientCanvas>
          </div>
        </Suspense>
      )}
    </div>
  );
}
