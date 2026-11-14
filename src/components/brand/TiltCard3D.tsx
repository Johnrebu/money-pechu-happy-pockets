import React, { useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";

interface TiltCard3DProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string | undefined;
  maxTilt?: number | undefined;
  scaleOnHover?: number | undefined;
  glare?: boolean | undefined;
  glowColor?: string | undefined;
  disabled?: boolean | undefined;
}

export function TiltCard3D({
  children,
  className,
  maxTilt = 10,
  scaleOnHover = 1.02,
  glare = true,
  glowColor,
  disabled = false,
  ...props
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});
  const [glareStyle, setGlareStyle] = useState<React.CSSProperties>({ opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (disabled || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const clientX = e.clientX;
      const clientY = e.clientY;

      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const xPct = (x / rect.width - 0.5) * 2; // -1 to 1
      const yPct = (y / rect.height - 0.5) * 2; // -1 to 1

      const rotateY = xPct * maxTilt;
      const rotateX = -yPct * maxTilt;

      setStyle({
        transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scaleOnHover}, ${scaleOnHover}, 1)`,
        transition: "transform 100ms ease-out",
        boxShadow: glowColor
          ? `${-xPct * 12}px ${-yPct * 12}px 32px ${glowColor}, 0 20px 30px -10px rgba(11, 25, 44, 0.15)`
          : undefined,
      });

      if (glare) {
        setGlareStyle({
          opacity: 1,
          background: `radial-gradient(circle at ${(x / rect.width) * 100}% ${(y / rect.height) * 100}%, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0.08) 35%, transparent 70%)`,
          transition: "opacity 150ms ease-out",
        });
      }
    },
    [disabled, maxTilt, scaleOnHover, glare, glowColor]
  );

  const handleMouseEnter = () => {
    if (disabled) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      transition: "transform 500ms cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 500ms ease-out",
      boxShadow: undefined,
    });
    setGlareStyle({
      opacity: 0,
      transition: "opacity 400ms ease-out",
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={cn(
        "relative rounded-sm preserve-3d will-change-transform",
        isHovered ? "z-10" : "z-0",
        className
      )}
      {...props}
    >
      {children}
      {glare && (
        <div
          aria-hidden="true"
          style={glareStyle}
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] overflow-hidden mix-blend-overlay"
        />
      )}
    </div>
  );
}
