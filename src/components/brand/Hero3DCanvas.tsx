import React, { useRef, useEffect, useState } from "react";
import { Sparkles, TrendingUp, ShieldCheck } from "lucide-react";

interface Hero3DCanvasProps {
  className?: string;
}

export function Hero3DCanvas({ className }: Hero3DCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const scrollRef = useRef(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth ?? 520);
    let height = (canvas.height = canvas.parentElement?.clientHeight ?? 520);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      mouseRef.current.targetX = Math.max(-1, Math.min(1, x));
      mouseRef.current.targetY = Math.max(-1, Math.min(1, y));
    };

    const handleScroll = () => {
      scrollRef.current = window.scrollY;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove);

    // 3D Scene Parameters
    let time = 0;
    const fov = 480;
    const cameraDist = 480;

    // Orbiting coin configs
    const coins = [
      { radius: 140, speed: 0.8, tilt: 0.35, offset: 0, size: 22, label: "24K" },
      { radius: 180, speed: -0.6, tilt: -0.28, offset: Math.PI * 0.7, size: 26, label: "999.9" },
      { radius: 210, speed: 0.7, tilt: 0.45, offset: Math.PI * 1.4, size: 20, label: "8g" },
    ];

    // Bar chart data
    const bars = [
      { x: -90, targetH: 70, color: "#10B981" },
      { x: -45, targetH: 95, color: "#059669" },
      { x: 0, targetH: 130, color: "#0F9D58" },
      { x: 45, targetH: 165, color: "#047857" },
      { x: 90, targetH: 200, color: "#059669" },
    ];

    // Main 3D Render Loop
    const render = () => {
      time += 0.016;

      // Mouse lerping for buttery smooth parallax
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.06;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.06;

      const scrollOffset = scrollRef.current * 0.0012;
      const rotY = mouseRef.current.x * 0.4 + Math.sin(time * 0.4) * 0.15 + scrollOffset;
      const rotX = -mouseRef.current.y * 0.3 + 0.18 + Math.cos(time * 0.5) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2 + 10;

      // Draw subtle shadow on floor
      const shadowGrad = ctx.createRadialGradient(cx, cy + 180, 20, cx, cy + 180, 160);
      shadowGrad.addColorStop(0, "rgba(11, 42, 74, 0.12)");
      shadowGrad.addColorStop(0.6, "rgba(11, 42, 74, 0.04)");
      shadowGrad.addColorStop(1, "transparent");
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 180, 160, 45, 0, 0, Math.PI * 2);
      ctx.fill();

      // Collect renderable 3D entities for depth sorting
      type Entity =
        | { type: "rupee"; z: number }
        | {
            type: "coin";
            z: number;
            x: number;
            y: number;
            size: number;
            label: string;
            angle: number;
          }
        | { type: "chart"; z: number }
        | { type: "badge"; z: number; x: number; y: number };

      const entities: Entity[] = [];

      // 1. Rupee Symbol in center
      const rupeeZ = 0;
      entities.push({ type: "rupee", z: rupeeZ });

      // 2. Orbiting Coins
      coins.forEach((c) => {
        const angle = time * c.speed + c.offset;
        const rawX = Math.cos(angle) * c.radius;
        const rawY = Math.sin(angle) * c.radius * c.tilt;
        const rawZ = Math.sin(angle) * c.radius;

        // Apply global scene rotations
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);

        // Y-axis rotation
        const x1 = rawX * cosY - rawZ * sinY;
        const z1 = rawX * sinY + rawZ * cosY;

        // X-axis rotation
        const y2 = rawY * cosX - z1 * sinX;
        const z2 = rawY * sinX + z1 * cosX;

        // 3D Perspective Projection
        const scale = fov / (cameraDist + z2);
        const projX = cx + x1 * scale;
        const projY = cy + y2 * scale - 15;

        entities.push({
          type: "coin",
          z: z2,
          x: projX,
          y: projY,
          size: c.size * scale,
          label: c.label,
          angle: angle + time,
        });
      });

      // 3. 3D Rising Bar Chart behind/beside
      entities.push({ type: "chart", z: 40 });

      // 4. Growth pill badge
      entities.push({ type: "badge", z: -60, x: cx + 110, y: cy - 120 });

      // Sort back-to-front (painter's algorithm)
      entities.sort((a, b) => b.z - a.z);

      // Render each entity in sorted order
      entities.forEach((entity) => {
        if (entity.type === "chart") {
          // Render 3D rising bars in isometric projection
          ctx.save();
          bars.forEach((b, idx) => {
            const barProgress = Math.min(
              1,
              Math.max(0.3, Math.sin(time * 1.5 + idx * 0.4) * 0.15 + 0.85),
            );
            const currentH = b.targetH * barProgress;
            const barW = 20;
            const barD = 14;

            const baseBx = cx + b.x * 1.1;
            const baseBy = cy + 130 - idx * 6;

            // Bar front face
            const frontGrad = ctx.createLinearGradient(baseBx, baseBy - currentH, baseBx, baseBy);
            frontGrad.addColorStop(0, "#34D399");
            frontGrad.addColorStop(1, "rgba(5, 150, 105, 0.2)");
            ctx.fillStyle = frontGrad;
            ctx.beginPath();
            ctx.roundRect(baseBx - barW / 2, baseBy - currentH, barW, currentH, [3, 3, 0, 0]);
            ctx.fill();

            // Bar Top Face (Isometric 3D cap)
            ctx.fillStyle = "#A7F3D0";
            ctx.beginPath();
            ctx.moveTo(baseBx - barW / 2, baseBy - currentH);
            ctx.lineTo(baseBx - barW / 2 + barD, baseBy - currentH - barD * 0.6);
            ctx.lineTo(baseBx + barW / 2 + barD, baseBy - currentH - barD * 0.6);
            ctx.lineTo(baseBx + barW / 2, baseBy - currentH);
            ctx.closePath();
            ctx.fill();

            // Bar Right Side Face (3D depth)
            ctx.fillStyle = "#047857";
            ctx.beginPath();
            ctx.moveTo(baseBx + barW / 2, baseBy - currentH);
            ctx.lineTo(baseBx + barW / 2 + barD, baseBy - currentH - barD * 0.6);
            ctx.lineTo(baseBx + barW / 2 + barD, baseBy - barD * 0.6);
            ctx.lineTo(baseBx + barW / 2, baseBy);
            ctx.closePath();
            ctx.fill();
          });

          // Trend Line across tops of bars
          ctx.strokeStyle = "#10B981";
          ctx.lineWidth = 3;
          ctx.beginPath();
          bars.forEach((b, idx) => {
            const barProgress = Math.min(
              1,
              Math.max(0.3, Math.sin(time * 1.5 + idx * 0.4) * 0.15 + 0.85),
            );
            const currentH = b.targetH * barProgress;
            const px = cx + b.x * 1.1;
            const py = cy + 130 - idx * 6 - currentH - 7;
            if (idx === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.stroke();

          // Glowing point at peak
          const lastBar = bars[bars.length - 1]!;
          const lastH = lastBar.targetH * (Math.sin(time * 1.5 + 4 * 0.4) * 0.15 + 0.85);
          const peakX = cx + lastBar.x * 1.1;
          const peakY = cy + 130 - 4 * 6 - lastH - 7;

          ctx.fillStyle = "#059669";
          ctx.beginPath();
          ctx.arc(peakX, peakY, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#FFFFFF";
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.restore();
        } else if (entity.type === "rupee") {
          // Render Centerpiece: Floating 3D Golden Rupee Medal
          ctx.save();
          const bobY = cy - 25 + Math.sin(time * 1.4) * 12;

          // 3D Rupee Shadow
          ctx.shadowColor = "rgba(212, 175, 55, 0.35)";
          ctx.shadowBlur = 35;
          ctx.shadowOffsetY = 15;

          // Gold Medallion Outer Bevel (3D Ring)
          const medalR = 86;
          const goldRing = ctx.createRadialGradient(cx - 20, bobY - 25, 10, cx, bobY, medalR);
          goldRing.addColorStop(0, "#FEF3C7");
          goldRing.addColorStop(0.35, "#F59E0B");
          goldRing.addColorStop(0.7, "#D97706");
          goldRing.addColorStop(1, "#92400E");

          ctx.fillStyle = goldRing;
          ctx.beginPath();
          ctx.arc(cx, bobY, medalR, 0, Math.PI * 2);
          ctx.fill();

          // Reeded Milled Rim Beads
          ctx.shadowColor = "transparent";
          ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
          ctx.lineWidth = 2;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.arc(cx, bobY, medalR - 6, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);

          // Inner Luster Core
          const innerCore = ctx.createLinearGradient(cx - 40, bobY - 40, cx + 40, bobY + 40);
          innerCore.addColorStop(0, "#FDE68A");
          innerCore.addColorStop(0.5, "#F59E0B");
          innerCore.addColorStop(1, "#B45309");
          ctx.fillStyle = innerCore;
          ctx.beginPath();
          ctx.arc(cx, bobY, medalR - 12, 0, Math.PI * 2);
          ctx.fill();

          // 3D Extruded Rupee Symbol (₹)
          // 3D Depth under-layer
          ctx.font = "900 78px 'DM Sans', serif, system-ui";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";

          ctx.fillStyle = "#78350F";
          ctx.fillText("₹", cx + 3, bobY + 4);

          // Front Gold Face
          const textGrad = ctx.createLinearGradient(cx - 20, bobY - 30, cx + 20, bobY + 30);
          textGrad.addColorStop(0, "#FFFFFF");
          textGrad.addColorStop(0.3, "#FEF08A");
          textGrad.addColorStop(0.7, "#FBBF24");
          textGrad.addColorStop(1, "#D97706");
          ctx.fillStyle = textGrad;
          ctx.fillText("₹", cx, bobY);

          // Dynamic light sweep highlight across the coin
          const sweepX = cx + Math.sin(time * 1.8) * 70;
          const sweepGrad = ctx.createLinearGradient(
            sweepX - 25,
            bobY - medalR,
            sweepX + 25,
            bobY + medalR,
          );
          sweepGrad.addColorStop(0, "transparent");
          sweepGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.35)");
          sweepGrad.addColorStop(1, "transparent");
          ctx.fillStyle = sweepGrad;
          ctx.beginPath();
          ctx.arc(cx, bobY, medalR - 12, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        } else if (entity.type === "coin") {
          // Render Orbiting 3D Gold Coin
          ctx.save();
          const r = entity.size;

          // Coin Shadow
          ctx.shadowColor = "rgba(217, 119, 6, 0.3)";
          ctx.shadowBlur = 12;
          ctx.shadowOffsetY = 6;

          // Outer Gold Bevel
          const coinGrad = ctx.createRadialGradient(
            entity.x - r * 0.3,
            entity.y - r * 0.3,
            r * 0.1,
            entity.x,
            entity.y,
            r,
          );
          coinGrad.addColorStop(0, "#FEF3C7");
          coinGrad.addColorStop(0.4, "#F59E0B");
          coinGrad.addColorStop(1, "#B45309");

          ctx.fillStyle = coinGrad;
          ctx.beginPath();
          ctx.arc(entity.x, entity.y, r, 0, Math.PI * 2);
          ctx.fill();

          // Coin Rim Detail
          ctx.shadowColor = "transparent";
          ctx.strokeStyle = "rgba(255, 255, 255, 0.6)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(entity.x, entity.y, r - 3, 0, Math.PI * 2);
          ctx.stroke();

          // Coin Micro Label
          ctx.font = `bold ${Math.max(8, r * 0.55)}px system-ui, sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "#78350F";
          ctx.fillText(entity.label, entity.x, entity.y);

          ctx.restore();
        } else if (entity.type === "badge") {
          // Render floating 3D Growth badge
          ctx.save();
          const bx = entity.x + Math.sin(time * 1.6) * 6;
          const by = entity.y + Math.cos(time * 1.4) * 6;

          ctx.shadowColor = "rgba(11, 42, 74, 0.08)";
          ctx.shadowBlur = 16;
          ctx.shadowOffsetY = 8;

          // Pill background
          ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
          ctx.strokeStyle = "rgba(16, 185, 129, 0.3)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(bx - 60, by - 16, 120, 32, 16);
          ctx.fill();
          ctx.stroke();

          // Green trend icon & label
          ctx.fillStyle = "#0F9D58";
          ctx.font = "bold 11px system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("▲ +24.8% GROWTH", bx, by);

          ctx.restore();
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isClient]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full aspect-square max-w-125 mx-auto flex items-center justify-center select-none ${className ?? ""}`}
    >
      {/* Animated Subtle Gradient Mesh Background (Light Blue, Mint Green, Warm Gold) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none rounded-full overflow-hidden opacity-75 blur-3xl"
      >
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-linear-to-tr from-[#E0F2FE] via-[#BAE6FD] to-transparent animate-pulse" />
        <div
          className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-linear-to-bl from-[#DCFCE7] via-[#BBF7D0] to-transparent animate-float-slow"
          style={{ animationDuration: "8s" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 rounded-full bg-linear-to-r from-[#FEF3C7] to-[#FDE68A] opacity-60" />
      </div>

      {/* HTML5 3D WebGL/Canvas */}
      <canvas
        ref={canvasRef}
        className="relative z-10 w-full h-full max-w-full max-h-full cursor-grab active:cursor-grabbing"
      />

      {/* Floating Trust Pills */}
      <div className="absolute bottom-3 left-4 z-20 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-emerald-200 text-xs font-semibold text-emerald-800 shadow-sm animate-float-slow">
        <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
        <span>Market Insights · 60fps 3D</span>
      </div>

      <div className="absolute top-4 right-4 z-20 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-amber-200 text-xs font-semibold text-amber-800 shadow-sm animate-float-reverse">
        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
        <span>24K Sovereign · 999.9 Gold</span>
      </div>
    </div>
  );
}
