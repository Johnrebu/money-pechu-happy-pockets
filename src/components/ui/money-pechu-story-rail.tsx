"use client";

import * as React from "react";
import { Link } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  User,
  ArrowUpRight,
  TrendingUp,
  TrendingDown,
  Lock,
  Sparkles,
  ExternalLink,
  BookOpen,
  Share2,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { usePrefersReducedMotion } from "@/hooks/useVisualEffects";
import type { Article } from "@/data/articles";

export interface StoryItem {
  id: string;
  title: string;
  description: string;
  category: string;
  categoryTa?: string | undefined;
  image: string;
  publishedAt: string;
  author?: string | undefined;
  readTime: string;
  href: string;
  isPremium?: boolean | undefined;
  marketLabel?: string | undefined;
  badgeType?: ("bull" | "bear" | "neutral" | "gold") | undefined;
}

export interface MoneyPechuStoryRailProps {
  items: StoryItem[];
  title?: string;
  titleTa?: string;
  subtitle?: string;
  badgeText?: string;
  showMarketHighlights?: boolean;
  onSelectStory?: (story: StoryItem) => void;
  className?: string;
}

/**
 * Utility helper to convert existing Article data into StoryItem shape.
 */
export function articleToStoryItem(article: Article, overrides?: Partial<StoryItem>): StoryItem {
  return {
    id: article.id,
    title: article.title,
    description: article.excerpt,
    category: article.category,
    categoryTa: article.categoryTa,
    image: article.image,
    publishedAt: article.date,
    author: "Anand Srinivasan",
    readTime: article.readTime,
    href: article.slug,
    isPremium: false,
    ...overrides,
  };
}

interface MarketStat {
  symbol: string;
  nameTa: string;
  value: string;
  change: string;
  isUp: boolean;
}

const defaultMarketStats: MarketStat[] = [
  { symbol: "NIFTY 50", nameTa: "நிஃப்டி", value: "24,480.25", change: "+0.58%", isUp: true },
  { symbol: "SENSEX", nameTa: "சென்செக்ஸ்", value: "80,518.35", change: "+0.58%", isUp: true },
  { symbol: "24K GOLD", nameTa: "தங்கம் (பவுன்)", value: "₹62,480", change: "+0.68%", isUp: true },
  { symbol: "SILVER", nameTa: "வெள்ளி (1kg)", value: "₹94,500", change: "+1.12%", isUp: true },
  { symbol: "USD / INR", nameTa: "டாலர்/ரூபாய்", value: "₹84.42", change: "-0.06%", isUp: false },
];

export function MoneyPechuStoryRail({
  items,
  title = "Interactive Story Rail",
  titleTa = "முக்கிய நிதிச் செய்திகள் & சந்தைப் பார்வை",
  subtitle = "Drag, swipe or use arrows to explore market moves, macro trends, and investment wisdom curated by Money Pechu.",
  badgeText = "Market Highlights · நேரலைத் தொகுப்பு",
  showMarketHighlights = true,
  onSelectStory,
  className,
}: MoneyPechuStoryRailProps) {
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(true);
  const [activeStory, setActiveStory] = React.useState<StoryItem | null>(null);
  const [copiedLink, setCopiedLink] = React.useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Mouse drag-to-scroll state
  const isDraggingRef = React.useRef(false);
  const startXRef = React.useRef(0);
  const scrollLeftRef = React.useRef(0);
  const dragDistanceRef = React.useRef(0);

  // Update button enabled states
  const checkScroll = React.useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  }, []);

  React.useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll, items]);

  const scrollByAmount = (direction: "left" | "right") => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const cardWidth = 360; // Approximate card + gap width
    const scrollAmount = direction === "left" ? -cardWidth * 1.5 : cardWidth * 1.5;
    el.scrollBy({
      left: scrollAmount,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollByAmount("left");
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollByAmount("right");
    }
  };

  // Drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    startXRef.current = e.pageX - el.offsetLeft;
    scrollLeftRef.current = el.scrollLeft;
    dragDistanceRef.current = 0;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    const el = scrollContainerRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startXRef.current) * 1.5;
    dragDistanceRef.current = Math.abs(walk);
    el.scrollLeft = scrollLeftRef.current - walk;
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const handleCardClick = (story: StoryItem) => {
    // If the mouse was dragged more than 5px, don't trigger click
    if (dragDistanceRef.current > 6) return;
    if (onSelectStory) {
      onSelectStory(story);
    } else {
      setActiveStory(story);
    }
  };

  const handleCopyLink = (href: string) => {
    if (typeof window !== "undefined" && navigator?.clipboard) {
      const fullUrl = window.location.origin + href;
      navigator.clipboard.writeText(fullUrl).then(() => {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
      });
    }
  };

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label="Money Pechu Story Rail"
      className={cn(
        "relative py-12 bg-linear-to-b from-white via-[#F9FBF9] to-white border-y border-[#E5EDE7] select-none",
        className
      )}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Block with Brand Badge and Nav Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-[#39B54A] text-xs font-bold border border-emerald-200 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{badgeText}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0C0C0C] font-display">
              {titleTa}
            </h2>
            <p className="text-sm sm:text-base text-gray-600 font-sans mt-1 max-w-2xl">
              {subtitle}
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3 self-end md:self-auto shrink-0">
            <span className="text-xs text-gray-400 font-sans hidden sm:inline mr-2">
              ← Drag or use arrows →
            </span>
            <button
              type="button"
              onClick={() => scrollByAmount("left")}
              disabled={!canScrollLeft}
              aria-label="Previous stories"
              className={cn(
                "w-10 h-10 rounded-full border border-gray-300 bg-white flex items-center justify-center text-gray-700 shadow-sm transition-all cursor-pointer",
                canScrollLeft
                  ? "hover:border-[#39B54A] hover:text-[#39B54A] hover:shadow-md active:scale-95"
                  : "opacity-40 cursor-not-allowed border-gray-200 text-gray-300"
              )}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount("right")}
              disabled={!canScrollRight}
              aria-label="Next stories"
              className={cn(
                "w-10 h-10 rounded-full border border-gray-300 bg-white flex items-center justify-center text-gray-700 shadow-sm transition-all cursor-pointer",
                canScrollRight
                  ? "hover:border-[#39B54A] hover:text-[#39B54A] hover:shadow-md active:scale-95"
                  : "opacity-40 cursor-not-allowed border-gray-200 text-gray-300"
              )}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Optional Market Highlights Ticker Strip */}
        {showMarketHighlights && (
          <div className="mb-6 p-3 rounded-2xl bg-[#F0F7F1] border border-emerald-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#1E3A24]">
              <span className="inline-block w-2 h-2 rounded-full bg-[#39B54A] animate-pulse" />
              <span>சந்தை சுருக்கம் (Market Pulse):</span>
            </div>
            <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto py-1 scrollbar-none text-xs font-mono">
              {defaultMarketStats.map((stat) => (
                <div key={stat.symbol} className="flex items-center gap-1.5 shrink-0">
                  <span className="font-sans font-semibold text-gray-700">{stat.symbol}</span>
                  <span className="font-bold text-[#0C0C0C]">{stat.value}</span>
                  <span
                    className={cn(
                      "flex items-center text-[11px] font-bold px-1.5 py-0.5 rounded",
                      stat.isUp
                        ? "text-[#39B54A] bg-emerald-100/70"
                        : "text-[#E31C24] bg-red-100/70"
                    )}
                  >
                    {stat.isUp ? (
                      <TrendingUp className="w-3 h-3 mr-0.5" />
                    ) : (
                      <TrendingDown className="w-3 h-3 mr-0.5" />
                    )}
                    {stat.change}
                  </span>
                </div>
              ))}
            </div>
            <span className="text-[10px] text-gray-500 font-sans hidden lg:inline">
              * Indicative snapshot for reference
            </span>
          </div>
        )}

        {/* Story Rail Horizontal Scroll Container */}
        <div
          ref={scrollContainerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="flex gap-5 overflow-x-auto pb-6 pt-2 cursor-grab active:cursor-grabbing snap-x snap-mandatory scrollbar-thin scrollbar-thumb-emerald-200 scrollbar-track-transparent -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollBehavior: prefersReducedMotion ? "auto" : "smooth" }}
        >
          {items.map((story, index) => {
            const isBullish = story.badgeType === "bull" || (story.marketLabel && story.marketLabel.includes("+"));
            const isBearish = story.badgeType === "bear" || (story.marketLabel && story.marketLabel.includes("-"));

            return (
              <div
                key={story.id}
                onClick={() => handleCardClick(story)}
                className="w-70 sm:w-80 lg:w-87.5 shrink-0 snap-start rounded-2xl border border-gray-200 bg-white shadow-xs hover:shadow-xl hover:border-emerald-300 transition-all duration-300 overflow-hidden flex flex-col group cursor-pointer"
              >
                {/* Image Container with Zoom effect */}
                <div className="relative aspect-16/10 bg-gray-100 overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    loading={index < 3 ? "eager" : "lazy"}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Gradient Overlay for Text Readability */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-70 group-hover:opacity-80 transition-opacity" />

                  {/* Category Pill */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold font-sans tracking-wide bg-white/95 text-[#0C0C0C] backdrop-blur-xs shadow-xs border border-white/60">
                      {story.categoryTa || story.category}
                    </span>
                    {story.isPremium && (
                      <span className="px-2 py-1 rounded-full text-[10px] font-bold font-sans bg-amber-500 text-white flex items-center gap-1 shadow-xs">
                        <Lock className="w-3 h-3" />
                        PREMIUM
                      </span>
                    )}
                  </div>

                  {/* Market Label Badge if present */}
                  {story.marketLabel && (
                    <div className="absolute top-3 right-3">
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded-md text-[10px] font-mono font-bold flex items-center gap-0.5 shadow-xs backdrop-blur-xs",
                          isBullish && "bg-emerald-600 text-white",
                          isBearish && "bg-[#E31C24] text-white",
                          !isBullish && !isBearish && "bg-gray-900/80 text-white"
                        )}
                      >
                        {isBullish && <TrendingUp className="w-2.5 h-2.5" />}
                        {isBearish && <TrendingDown className="w-2.5 h-2.5" />}
                        {story.marketLabel}
                      </span>
                    </div>
                  )}

                  {/* Read time pill at bottom */}
                  <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5 text-white/90 text-xs font-sans">
                    <Clock className="w-3 h-3" />
                    <span>{story.readTime}</span>
                  </div>
                </div>

                {/* Content Container */}
                <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <h3 className="font-bold text-base sm:text-lg font-tamil text-[#0C0C0C] line-clamp-2 group-hover:text-[#39B54A] transition-colors leading-snug mb-2">
                      {story.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 font-tamil line-clamp-3 leading-relaxed">
                      {story.description}
                    </p>
                  </div>

                  {/* Meta Footer */}
                  <div className="pt-4 mt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 font-sans">
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-gray-400" />
                      <span className="truncate max-w-30">{story.author || "Money Pechu"}</span>
                    </div>

                    <div className="inline-flex items-center gap-1 font-semibold text-[#39B54A] group-hover:translate-x-0.5 transition-transform">
                      <span>விரைவு பார்வை</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick-Look Modal / Story Detail Dialog */}
      <Dialog open={!!activeStory} onOpenChange={(open) => !open && setActiveStory(null)}>
        {activeStory && (
          <DialogContent className="max-w-2xl bg-white p-0 overflow-hidden rounded-3xl border border-gray-200 shadow-2xl">
            {/* Modal Header Cover Image */}
            <div className="relative aspect-video w-full bg-gray-100 overflow-hidden">
              <img
                src={activeStory.image}
                alt={activeStory.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />

              {/* Category & Badge */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-white text-[#0C0C0C] shadow-md">
                  {activeStory.categoryTa || activeStory.category}
                </span>
                {activeStory.isPremium && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500 text-white flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5" /> Premium Article
                  </span>
                )}
              </div>

              {/* Title & Metadata on Image */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="font-extrabold text-lg sm:text-2xl font-tamil leading-snug drop-shadow-md">
                  {activeStory.title}
                </h3>
                <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-white/90 font-sans">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5" /> {activeStory.author || "Money Pechu Desk"}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {activeStory.readTime}
                  </span>
                  <span>•</span>
                  <span>{activeStory.publishedAt}</span>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              <DialogHeader className="sr-only">
                <DialogTitle>{activeStory.title}</DialogTitle>
                <DialogDescription>{activeStory.description}</DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F4F9F5] border border-emerald-100">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#39B54A] font-sans mb-1">
                    செய்தி சுருக்கம் • Editorial Summary
                  </p>
                  <p className="text-sm sm:text-base font-tamil text-gray-800 leading-relaxed">
                    {activeStory.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => handleCopyLink(activeStory.href)}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 text-xs font-sans text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-600 font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5" />
                        <span>பகிர் (Share)</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveStory(null)}
                      className="px-4 py-2 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                    >
                      மூடு (Close)
                    </button>
                    <Link
                      to={activeStory.href}
                      onClick={() => setActiveStory(null)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#39B54A] hover:bg-[#2fa03f] text-white font-tamil font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>முழு கட்டுரையை வாசிக்க</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
