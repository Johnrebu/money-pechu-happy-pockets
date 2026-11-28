import React, { useRef, useState } from "react";
import { ArrowUpRight, BookOpen, Clock, Sparkles, TrendingUp } from "lucide-react";
import type { LibraryArticle } from "@/lib/wordpress";
import { usePrefersReducedMotion } from "@/hooks/useVisualEffects";
import { cn } from "@/lib/utils";

interface BookCoverCardProps {
  article: LibraryArticle;
  onPickUp: (article: LibraryArticle, rect: DOMRect) => void;
  isPickingUp?: boolean;
  isDimmed?: boolean;
  className?: string;
}

export function BookCoverCard({
  article,
  onPickUp,
  isPickingUp = false,
  isDimmed = false,
  className,
}: BookCoverCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || e.pointerType !== "mouse" || !cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
      hovered: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  };

  const handleClick = () => {
    if (!cardRef.current) return;
    onPickUp(article, cardRef.current.getBoundingClientRect());
  };

  const variant = article.variant;

  // Spine + page-edge realism shared across every cover
  const spineOverlay = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-linear-to-r from-black/20 via-white/15 to-transparent z-10"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-1.5 right-0 w-[3px] rounded-r bg-linear-to-b from-amber-50/80 via-stone-200/70 to-amber-50/80 opacity-80 z-10"
      />
    </>
  );

  // Subtle specular sheen following cursor
  const cursorSheen = !reducedMotion && tilt.hovered && (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
      style={{
        background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.22), transparent 55%)`,
      }}
    />
  );

  const transformStyle: React.CSSProperties = reducedMotion
    ? {}
    : {
        transform: isPickingUp
          ? "perspective(1100px) translateY(-18px) scale(1.05) rotateX(0deg) rotateY(0deg)"
          : tilt.hovered
            ? `perspective(1100px) translateY(-8px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`
            : "perspective(1100px) translateY(0px) rotateX(0deg) rotateY(0deg)",
        transition:
          "transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease, box-shadow 380ms ease",
      };

  const baseButtonCls = cn(
    "group relative text-left rounded-r-xl rounded-l-[4px] overflow-hidden cursor-pointer select-none",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39B54A] focus-visible:ring-offset-2",
    "shadow-[4px_8px_20px_-6px_rgba(18,48,74,0.18),1px_2px_4px_rgba(18,48,74,0.08)]",
    "hover:shadow-[10px_22px_36px_-10px_rgba(18,48,74,0.28)]",
    isDimmed && "opacity-35 scale-[0.97]",
    isPickingUp && "z-30 shadow-[0_28px_60px_-12px_rgba(18,48,74,0.45)]",
    className
  );

  /* 1. FEATURED EDITION COVER */
  if (variant === "featured") {
    return (
      <button
        ref={cardRef}
        type="button"
        onClick={handleClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={transformStyle}
        aria-label={`Open featured story: ${article.title}`}
        className={cn(
          baseButtonCls,
          "w-full bg-[#172822] text-white border border-[#2C473C] min-h-[380px] sm:min-h-[420px] flex flex-col justify-between"
        )}
      >
        {spineOverlay}
        {cursorSheen}

        {/* Gold bookmark ribbon */}
        <span
          aria-hidden="true"
          className="absolute top-0 right-6 z-20 w-5 h-9 bg-linear-to-b from-[#D4AF37] to-[#B08A1E] shadow-md [clip-path:polygon(0_0,100%_0,100%_100%,50%_76%,0_100%)]"
        />

        {/* Background cover art */}
        <div className="relative h-52 sm:h-60 w-full overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
            }}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#172822] via-[#172822]/40 to-transparent" />
          <div className="absolute top-4 left-5 flex items-center gap-2 z-10">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#172822]">
              <Sparkles className="w-3 h-3" /> Special Edition
            </span>
            <span className="text-[10px] font-mono text-amber-100/80 tracking-widest">
              {article.editionNumber}
            </span>
          </div>
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-6 pt-2">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-tamil text-emerald-300 font-semibold">
              <span>{article.categoryTa}</span>
              <span className="opacity-50">•</span>
              <span className="font-mono text-stone-300">{article.date}</span>
            </div>
            <h3 className="mt-2 font-tamil text-xl sm:text-2xl font-bold leading-snug text-white group-hover:text-emerald-200 transition-colors line-clamp-3">
              {article.title}
            </h3>
            <p className="mt-2.5 font-tamil text-xs sm:text-sm text-stone-300/90 line-clamp-2 leading-relaxed">
              {article.excerpt}
            </p>
          </div>

          <div className="mt-5 pt-3 border-t border-white/15 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 text-stone-300 font-mono text-[11px]">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              {article.readTime}
            </span>
            <span className="inline-flex items-center gap-1.5 font-tamil font-bold text-emerald-300 group-hover:translate-x-1 transition-transform">
              <BookOpen className="w-3.5 h-3.5" />
              புத்தகத்தைத் திறக்க
            </span>
          </div>
        </div>
      </button>
    );
  }

  /* 2. BREAKING / NEWSPAPER EDITION COVER */
  if (variant === "breaking") {
    return (
      <button
        ref={cardRef}
        type="button"
        onClick={handleClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={transformStyle}
        aria-label={`Open story: ${article.title}`}
        className={cn(
          baseButtonCls,
          "w-full bg-[#FBF9F4] text-[#1E293B] border border-[#DFD8C8] flex flex-col justify-between min-h-[340px]"
        )}
      >
        {spineOverlay}
        {cursorSheen}

        {/* Newspaper Masthead Strip */}
        <div className="bg-[#E31C24] px-4 py-2 pl-5 flex items-center justify-between text-white">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em]">
            Money Pechu Dispatch
          </span>
          <span className="text-[10px] font-mono opacity-90">{article.editionNumber}</span>
        </div>

        <div className="p-4 pl-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 border-b border-stone-300 pb-1.5 mb-3">
              <span className="font-tamil font-bold text-[#E31C24]">{article.categoryTa}</span>
              <span>{article.date}</span>
            </div>

            <h3 className="font-tamil text-base font-extrabold leading-snug text-[#1E293B] group-hover:text-[#E31C24] transition-colors line-clamp-3">
              {article.title}
            </h3>

            <div className="mt-3 aspect-16/10 overflow-hidden rounded-sm border border-stone-300 bg-stone-100">
              <img
                src={article.image}
                alt={article.title}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
                }}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <p className="mt-2.5 font-tamil text-xs text-slate-600 line-clamp-2 leading-relaxed">
              {article.excerpt}
            </p>
          </div>

          <div className="mt-4 pt-2.5 border-t border-stone-200 flex items-center justify-between text-[11px]">
            <span className="font-mono text-slate-500">{article.readTime}</span>
            <span className="inline-flex items-center gap-1 font-bold text-[#1E293B] group-hover:text-[#E31C24]">
              Read <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </button>
    );
  }

  /* 3. MARKET ANALYSIS COVER (Chart-inspired) */
  if (variant === "analysis") {
    return (
      <button
        ref={cardRef}
        type="button"
        onClick={handleClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={transformStyle}
        aria-label={`Open analysis: ${article.title}`}
        className={cn(
          baseButtonCls,
          "w-full bg-[#0F1E2E] text-white border border-slate-700/80 flex flex-col justify-between min-h-[340px]"
        )}
      >
        {spineOverlay}
        {cursorSheen}

        <div className="p-4 pl-5 pb-3 border-b border-white/10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#39B54A]">
            <TrendingUp className="w-3.5 h-3.5" />
            Market Brief
          </span>
          <span className="text-[10px] font-mono text-slate-400">{article.editionNumber}</span>
        </div>

        <div className="p-4 pl-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="relative aspect-16/9 overflow-hidden rounded-md border border-white/10 mb-3">
              <img
                src={article.image}
                alt={article.title}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
                }}
                className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
              />
              {/* Subtle sparkline motif */}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 28"
                className="absolute bottom-1.5 right-2 w-20 h-6 opacity-85 drop-shadow"
              >
                <polyline
                  fill="none"
                  stroke="#39B54A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points="2,24 22,19 42,22 64,11 86,14 116,3"
                />
              </svg>
            </div>

            <span className="text-[10px] font-tamil font-semibold text-emerald-300">
              {article.categoryTa}
            </span>
            <h3 className="mt-1 font-tamil text-base font-bold leading-snug text-white group-hover:text-emerald-300 transition-colors line-clamp-3">
              {article.title}
            </h3>
            <p className="mt-2 font-tamil text-xs text-slate-300/90 line-clamp-2 leading-relaxed">
              {article.excerpt}
            </p>
          </div>

          <div className="mt-4 pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-300">
            <span className="font-mono">{article.readTime}</span>
            <span className="inline-flex items-center gap-1 font-tamil font-bold text-[#39B54A]">
              பகுப்பாய்வு <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </button>
    );
  }

  /* 4. LONGFORM MAGAZINE COVER */
  if (variant === "longform") {
    return (
      <button
        ref={cardRef}
        type="button"
        onClick={handleClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={transformStyle}
        aria-label={`Open magazine essay: ${article.title}`}
        className={cn(
          baseButtonCls,
          "w-full bg-[#F5F2EA] text-[#1E293B] border border-[#DDD5C3] flex flex-col justify-between min-h-[340px]"
        )}
      >
        {spineOverlay}
        {cursorSheen}

        <div className="p-4 pl-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-amber-800/80 mb-2">
              <span>Editorial Essay</span>
              <span>{article.editionNumber}</span>
            </div>

            <div className="aspect-16/10 overflow-hidden rounded-sm mb-3 shadow-xs">
              <img
                src={article.image}
                alt={article.title}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
                }}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <span className="inline-block font-tamil text-[10px] font-bold text-[#13865C] bg-emerald-100/70 px-2 py-0.5 rounded">
              {article.categoryTa}
            </span>
            <h3 className="mt-2 font-display text-base font-bold leading-snug text-[#1E293B] group-hover:text-[#13865C] transition-colors line-clamp-3">
              {article.title}
            </h3>
            <p className="mt-2 font-tamil text-xs text-slate-600 line-clamp-2 leading-relaxed">
              {article.excerpt}
            </p>
          </div>

          <div className="mt-4 pt-2.5 border-t border-amber-900/10 flex items-center justify-between text-[11px] text-slate-500">
            <span className="font-mono">{article.date}</span>
            <span className="font-mono font-semibold text-[#13865C]">{article.readTime}</span>
          </div>
        </div>
      </button>
    );
  }

  /* 5. BUSINESS / MINIMAL FINANCIAL COVER (default) */
  return (
    <button
      ref={cardRef}
      type="button"
      onClick={handleClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={transformStyle}
      aria-label={`Open business story: ${article.title}`}
      className={cn(
        baseButtonCls,
        "w-full bg-white text-[#1E293B] border border-[#E2E8F0] flex flex-col justify-between min-h-[340px]"
      )}
    >
      {spineOverlay}
      {cursorSheen}

      <div className="p-4 pl-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="inline-block rounded bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold font-tamil text-[#13865C]">
              {article.categoryTa}
            </span>
            <span className="text-[10px] font-mono text-slate-400">{article.editionNumber}</span>
          </div>

          <h3 className="font-tamil text-base font-bold leading-snug text-[#1E293B] group-hover:text-[#39B54A] transition-colors line-clamp-3">
            {article.title}
          </h3>

          <div className="mt-3 aspect-16/10 overflow-hidden rounded-md bg-slate-100">
            <img
              src={article.image}
              alt={article.title}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
              }}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <p className="mt-2.5 font-tamil text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {article.excerpt}
          </p>
        </div>

        <div className="mt-4 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
          <span className="font-mono">{article.date}</span>
          <span className="inline-flex items-center gap-1 font-bold text-[#39B54A]">
            {article.readTime} <BookOpen className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </button>
  );
}
