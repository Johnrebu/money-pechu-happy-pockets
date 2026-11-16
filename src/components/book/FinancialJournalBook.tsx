import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Share2,
  Maximize2,
  Minimize2,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowRight,
  RotateCcw,
  VolumeX,
  Volume2,
  Play,
  HelpCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
export { MoneyPechuQuartoBook } from "./MoneyPechuQuartoBook";

interface FinancialJournalBookProps {
  onOpenArticle?: (articleId: string) => void;
  onSwitchToStandard?: () => void;
}

export function FinancialJournalBook({
  onOpenArticle,
  onSwitchToStandard,
}: FinancialJournalBookProps) {
  // Book open/closed state
  const [isOpen, setIsOpen] = useState(false);
  const [currentSpread, setCurrentSpread] = useState(0); // 0 = Cover, 1 = Chapter 1, 2 = Chapter 2, etc.
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState<"next" | "prev" | null>(null);
  const [flipProgress, setFlipProgress] = useState(0);
  const [immersiveMode, setImmersiveMode] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Chapter 2 Quiz state
  const [quizSelected, setQuizSelected] = useState<number | null>(null);

  // Chapter 3 SIP Calculator state
  const [sipMonthly, setSipMonthly] = useState(10000);
  const [sipRate, setSipRate] = useState(12);
  const [sipYears, setSipYears] = useState(12);

  // Announce for accessibility
  const [announcement, setAnnouncement] = useState("");

  const bookContainerRef = useRef<HTMLDivElement>(null);

  // SIP Math
  const sipMonths = sipYears * 12;
  const sipMonthlyRate = sipRate / 100 / 12;
  const sipTotalInvested = sipMonthly * sipMonths;
  const sipFutureValue =
    sipMonthly *
    ((Math.pow(1 + sipMonthlyRate, sipMonths) - 1) / sipMonthlyRate) *
    (1 + sipMonthlyRate);
  const sipReturns = Math.max(0, sipFutureValue - sipTotalInvested);
  const wealthMultiplier = (sipFutureValue / sipTotalInvested).toFixed(1);

  const formatINR = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Math.round(val));
  };

  const totalSpreads = 6; // Spreads 1 through 6

  const chapters = [
    { spread: 1, titleTa: "இன்றைய பதிப்பு", titleEn: "Today's Edition" },
    { spread: 2, titleTa: "நிதி அறிவு", titleEn: "Money Basics" },
    { spread: 3, titleTa: "நிதி கால்குலேட்டர்", titleEn: "SIP Calculator" },
    { spread: 4, titleTa: "நிபுணர் பார்வை", titleEn: "Expert Column" },
    { spread: 5, titleTa: "வீடியோ பாடங்கள்", titleEn: "Watch & Learn" },
    { spread: 6, titleTa: "தொடர் கற்றல்", titleEn: "Books & More" },
  ];

  // Check user prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Turn page logic with real paper curl
  const turnPage = useCallback(
    (direction: "next" | "prev") => {
      if (isFlipping) return;

      if (direction === "next" && currentSpread < totalSpreads) {
        if (reducedMotion) {
          setCurrentSpread((prev) => prev + 1);
          setAnnouncement(`அத்தியாயம் ${currentSpread + 1}`);
          return;
        }

        setIsFlipping(true);
        setFlipDirection("next");
        const startTime = performance.now();
        const duration = 650; // ms

        const animate = (time: number) => {
          const elapsed = time - startTime;
          const p = Math.min(1, elapsed / duration);
          // Ease in-out cubic
          const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
          setFlipProgress(eased);

          if (p < 1) {
            requestAnimationFrame(animate);
          } else {
            setCurrentSpread((prev) => prev + 1);
            setIsFlipping(false);
            setFlipDirection(null);
            setFlipProgress(0);
            setAnnouncement(`அத்தியாயம் ${currentSpread + 1}`);
          }
        };

        requestAnimationFrame(animate);
      } else if (direction === "prev" && currentSpread > 1) {
        if (reducedMotion) {
          setCurrentSpread((prev) => prev - 1);
          setAnnouncement(`அத்தியாயம் ${currentSpread - 1}`);
          return;
        }

        setIsFlipping(true);
        setFlipDirection("prev");
        const startTime = performance.now();
        const duration = 650; // ms

        const animate = (time: number) => {
          const elapsed = time - startTime;
          const p = Math.min(1, elapsed / duration);
          const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
          setFlipProgress(eased);

          if (p < 1) {
            requestAnimationFrame(animate);
          } else {
            setCurrentSpread((prev) => prev - 1);
            setIsFlipping(false);
            setFlipDirection(null);
            setFlipProgress(0);
            setAnnouncement(`அத்தியாயம் ${currentSpread - 1}`);
          }
        };

        requestAnimationFrame(animate);
      }
    },
    [currentSpread, isFlipping, reducedMotion, totalSpreads]
  );

  // Keyboard navigation: Left/Right arrows
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if inside an input or textarea
      const target = e.target as HTMLElement | null;
      if (
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.getAttribute("data-no-flip") === "true"
      ) {
        return;
      }

      if (e.key === "ArrowRight") {
        turnPage("next");
      } else if (e.key === "ArrowLeft") {
        turnPage("prev");
      } else if (e.key === "Escape" && immersiveMode) {
        setImmersiveMode(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, turnPage, immersiveMode]);

  // Jump directly to chapter tab
  const jumpToChapter = (spreadNum: number) => {
    if (isFlipping) return;
    setCurrentSpread(spreadNum);
    setAnnouncement(`அத்தியாயம் ${spreadNum}`);
  };

  return (
    <div
      ref={bookContainerRef}
      className={cn(
        "relative min-h-[92vh] book-surface text-[#12304A] transition-all select-none overflow-x-hidden",
        immersiveMode
          ? "fixed inset-0 z-50 overflow-y-auto bg-[#F5F2EA] flex flex-col justify-between py-4"
          : "py-6 sm:py-10"
      )}
    >
      {/* Hidden Accessibility Announcement */}
      <div aria-live="polite" className="sr-only">
        {announcement}
      </div>

      {/* Top Header & Reading Controls Strip */}
      <header className="mx-auto max-w-6xl w-full px-4 sm:px-6 mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#12304A]/10 pb-4">
        {/* Left: Brand Identity & Title */}
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/site-assets/311a9e9da1ba3adb.png"
              alt="Money Pechu"
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </Link>
          <div className="hidden sm:block border-l border-[#12304A]/15 pl-3">
            <h1 className="font-display text-sm font-bold text-[#12304A] leading-tight">
              மணி பேச்சு நிதி நாளிதழ்
            </h1>
            <p className="text-[11px] text-[#12304A]/70 font-sans">
              Financial Journal Edition · Trust. Growth. Wealth.
            </p>
          </div>
        </div>

        {/* Center: Chapter Bookmark Ribbon Tabs (Desktop) */}
        {isOpen && (
          <nav aria-label="Book Chapters" className="hidden lg:flex items-center gap-1.5 bg-[#FFFEFA]/80 px-2 py-1 rounded-xl border border-[#12304A]/10 shadow-2xs">
            {chapters.map((ch) => {
              const isActive = currentSpread === ch.spread;
              return (
                <button
                  key={ch.spread}
                  type="button"
                  onClick={() => jumpToChapter(ch.spread)}
                  className={cn(
                    "px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer",
                    isActive
                      ? "bg-[#13865C] text-white shadow-2xs"
                      : "text-[#12304A]/75 hover:text-[#12304A] hover:bg-slate-200/50"
                  )}
                >
                  <span className="font-tamil">{ch.titleTa}</span>
                </button>
              );
            })}
          </nav>
        )}

        {/* Right Controls: Mode Toggle & Immersive Mode */}
        <div className="flex items-center gap-2 text-xs">
          {/* Switch to Conventional Standard Scroll View */}
          {onSwitchToStandard && (
            <button
              type="button"
              onClick={onSwitchToStandard}
              className="px-3 py-1.5 rounded-lg border border-[#12304A]/20 bg-[#FFFEFA] text-[#12304A] font-tamil font-bold hover:bg-white transition-colors shadow-2xs cursor-pointer"
            >
              <span>வழக்கமான தளப் பார்வை (Standard View)</span>
            </button>
          )}

          {/* Fullscreen / Immersive Toggle */}
          {isOpen && (
            <button
              type="button"
              onClick={() => setImmersiveMode(!immersiveMode)}
              className="p-2 rounded-lg border border-[#12304A]/20 bg-[#FFFEFA] text-[#12304A] hover:bg-white transition-colors cursor-pointer"
              title={immersiveMode ? "வெளியேறு (Exit Immersive)" : "முழுத்திரை வாசிப்பு (Immersive View)"}
            >
              {immersiveMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          )}
        </div>
      </header>

      {/* Main Reading Stage */}
      <div className="mx-auto max-w-6xl w-full px-3 sm:px-6 flex-1 flex flex-col justify-center items-center">
        {!isOpen ? (
          /* =====================================================================
           * CLOSED BOOK COVER PRESENTATION (The Opening Experience)
           * ===================================================================== */
          <div className="w-full max-w-xl my-auto py-8 text-center animate-in fade-in zoom-in-95 duration-500">
            {/* 3D Closed Hardbound Journal Card */}
            <div className="relative mx-auto w-full max-w-105 aspect-[1/1.38] rounded-r-2xl rounded-l-xs bg-linear-to-br from-[#12304A] via-[#163B5C] to-[#0A1E2F] text-white p-8 sm:p-10 shadow-2xl flex flex-col justify-between border-y border-r border-[#B78B36]/40 preserve-3d">
              {/* Gold Bookmark Ribbon hanging down */}
              <div
                aria-hidden="true"
                className="absolute top-0 right-10 w-6 h-28 bg-[#B78B36] shadow-md z-10 [clip-path:polygon(0_0,100%_0,100%_100%,50%_80%,0_100%)] animate-float-slow"
              />

              {/* Book Spine Edge with layered realistic stitch indentation */}
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-0 w-8 bg-linear-to-r from-black/40 via-black/10 to-transparent border-r border-white/10"
              />

              {/* Gold Foil Border Frame */}
              <div className="absolute inset-4 rounded-r-xl rounded-l-xs border border-[#B78B36]/50 pointer-events-none" />
              <div className="absolute inset-5 rounded-r-lg rounded-l-xs border border-[#B78B36]/20 pointer-events-none" />

              {/* Cover Header */}
              <div className="relative z-10 text-center pt-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#B78B36] font-sans">
                  Special Financial Edition · 2026
                </span>
                <div className="my-3 flex justify-center">
                  <div className="w-14 h-14 rounded-full border border-[#B78B36]/60 bg-white/5 flex items-center justify-center backdrop-blur-xs">
                    <span className="font-serif text-2xl font-black text-[#B78B36]">MP</span>
                  </div>
                </div>
                <p className="text-xs font-tamil text-slate-300">மணி பேச்சு பிரத்யேக பதிப்பு</p>
              </div>

              {/* Cover Main Title */}
              <div className="relative z-10 text-center space-y-3">
                <h2 className="text-3xl sm:text-4xl font-extrabold font-tamil leading-tight text-white drop-shadow-sm">
                  பணம் பற்றிய தெளிவு.
                  <span className="block text-[#10B981] text-2xl sm:text-3xl mt-1">
                    பக்கம் பக்கமாக.
                  </span>
                </h2>
                <div className="w-12 h-0.5 bg-[#B78B36] mx-auto opacity-75" />
                <p className="font-tamil text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xs mx-auto">
                  எளிய தமிழில் செய்திகள், நிதிப் பாடங்கள், சந்தைப் பார்வைகள்.
                </p>
              </div>

              {/* Cover Footer */}
              <div className="relative z-10 text-center pt-2 border-t border-white/10">
                <p className="text-[11px] text-slate-400 font-sans">
                  Edited by Anand Srinivasan & Editorial Desk
                </p>
                <p className="text-[10px] text-[#B78B36] font-tamil font-bold mt-0.5">
                  நம்பிக்கை · வளர்ச்சி · செல்வம்
                </p>
              </div>
            </div>

            {/* Book Opening Call to Actions */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(true);
                  setCurrentSpread(1);
                  setAnnouncement("புத்தகம் திறக்கப்பட்டது. அத்தியாயம் 1.");
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#13865C] text-white text-base font-bold font-tamil hover:bg-[#0F6F4C] transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
              >
                <BookOpen className="w-5 h-5 text-emerald-200" />
                <span>வாசிக்கத் தொடங்குங்கள் (Open Journal)</span>
                <ArrowRight className="w-4 h-4 text-emerald-200" />
              </button>

              {onSwitchToStandard && (
                <button
                  type="button"
                  onClick={onSwitchToStandard}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-[#12304A]/20 bg-[#FFFEFA] text-xs font-bold text-[#12304A] hover:bg-white transition-all shadow-xs cursor-pointer"
                >
                  <span>வழக்கமான தளத்தைப் பார்க்கவும்</span>
                </button>
              )}
            </div>
            <p className="mt-3 text-xs text-[#12304A]/60 font-tamil">
              பக்கங்களை மாற்ற அம்புக்குறி அல்லது Previous / Next பொத்தான்களைப் பயன்படுத்தவும்.
            </p>
          </div>
        ) : (
          /* =====================================================================
           * OPEN BOOK TWO-PAGE SPREAD WITH GENUINE PAPER CURL ANIMATION
           * ===================================================================== */
          <div className="w-full max-w-5xl my-auto relative">
            {/* Book Spine and Exterior Depth Frame */}
            <div
              className={cn(
                "relative mx-auto w-full rounded-2xl bg-[#F7EEDC] border border-[#12304A]/6 shadow-lg transition-all",
                "book-stack-left book-stack-right"
              )}
              style={{ minHeight: "580px" }}
            >
              {/* Center Binding Crease & Gutter Shadow (Desktop) */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-12 book-spine-crease z-20 pointer-events-none"
              />

              {/* Gold Silk Ribbon Bookmark Top Tab */}
              <div
                aria-hidden="true"
                className="absolute -top-3 left-1/2 -translate-x-1/2 w-5 h-10 bg-[#B78B36] rounded-t-xs shadow-md z-30 [clip-path:polygon(0_0,100%_0,100%_100%,50%_80%,0_100%)]"
              />

              {/* ================= SPREAD CONTENT PAGES ================= */}
              <div className="grid grid-cols-1 lg:grid-cols-2 min-h-145 divide-y lg:divide-y-0 lg:divide-x divide-[#12304A]/10 relative z-10 select-text">
                {/* ---------------- LEFT PAGE ---------------- */}
                <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-between book-paper relative overflow-hidden">
                  {currentSpread === 1 && <Spread1Left onOpenArticle={onOpenArticle} />}
                  {currentSpread === 2 && <Spread2Left />}
                  {currentSpread === 3 && (
                    <Spread3Left
                      sipMonthly={sipMonthly}
                      setSipMonthly={setSipMonthly}
                      sipRate={sipRate}
                      setSipRate={setSipRate}
                      sipYears={sipYears}
                      setSipYears={setSipYears}
                      sipTotalInvested={sipTotalInvested}
                      sipFutureValue={sipFutureValue}
                      sipReturns={sipReturns}
                      formatINR={formatINR}
                    />
                  )}
                  {currentSpread === 4 && <Spread4Left />}
                  {currentSpread === 5 && <Spread5Left />}
                  {currentSpread === 6 && <Spread6Left />}

                  {/* Left Page Footer Indicator */}
                  <div className="pt-4 mt-6 border-t border-[#12304A]/10 flex items-center justify-between text-[11px] text-[#12304A]/60 font-mono">
                    <span>MONEY PECHU JOURNAL</span>
                    <span className="font-bold">பக்கம் {currentSpread * 2 - 1}</span>
                  </div>
                </div>

                {/* ---------------- RIGHT PAGE ---------------- */}
                <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-between book-paper relative overflow-hidden">
                  {currentSpread === 1 && <Spread1Right onOpenArticle={onOpenArticle} />}
                  {currentSpread === 2 && (
                    <Spread2Right
                      quizSelected={quizSelected}
                      setQuizSelected={setQuizSelected}
                    />
                  )}
                  {currentSpread === 3 && (
                    <Spread3Right
                      sipTotalInvested={sipTotalInvested}
                      sipFutureValue={sipFutureValue}
                      sipReturns={sipReturns}
                      wealthMultiplier={wealthMultiplier}
                      sipYears={sipYears}
                      formatINR={formatINR}
                    />
                  )}
                  {currentSpread === 4 && <Spread4Right />}
                  {currentSpread === 5 && <Spread5Right />}
                  {currentSpread === 6 && <Spread6Right />}

                  {/* Right Page Footer Indicator */}
                  <div className="pt-4 mt-6 border-t border-[#12304A]/10 flex items-center justify-between text-[11px] text-[#12304A]/60 font-mono">
                    <span className="font-bold">பக்கம் {currentSpread * 2}</span>
                    <span className="font-tamil">நவம்பர் 2026</span>
                  </div>
                </div>
              </div>

              {/* ================= REALISTIC SOFT PAPER-CURL OVERLAY ================= */}
              {isFlipping && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-40 overflow-hidden rounded-2xl preserve-3d"
                >
                  {/* Moving Fold Gradient Shadow Sweeping Across */}
                  <div
                    className="absolute top-0 bottom-0 w-24 z-50 transition-opacity"
                    style={{
                      left:
                        flipDirection === "next"
                          ? `${(1 - flipProgress) * 50 + 50}%`
                          : `${flipProgress * 50}%`,
                      transform: "translateX(-50%)",
                      background:
                        "linear-gradient(to right, rgba(18, 48, 74, 0.02) 0%, rgba(18, 48, 74, 0.18) 45%, rgba(255, 255, 255, 0.45) 55%, rgba(18, 48, 74, 0.05) 100%)",
                      boxShadow: "0 0 25px rgba(18, 48, 74, 0.15)",
                    }}
                  />

                  {/* Underlying Reveal Page Cast Shadow */}
                  <div
                    className="absolute top-0 bottom-0 w-1/2"
                    style={{
                      left: flipDirection === "next" ? "50%" : "0%",
                      backgroundColor: "rgba(18, 48, 74, 0.12)",
                      opacity: Math.sin(flipProgress * Math.PI) * 0.45,
                    }}
                  />
                </div>
              )}

              {/* Bottom Right Corner Peel Hint (Inviting Reader to Turn) */}
              {currentSpread < totalSpreads && !isFlipping && (
                <div
                  onClick={() => turnPage("next")}
                  className="absolute bottom-0 right-0 w-12 h-12 z-30 cursor-pointer group"
                  title="அடுத்த பக்கம் திருப்ப கிளிக் செய்யவும் (Turn to Next Page)"
                >
                  <div className="absolute bottom-0 right-0 w-8 h-8 bg-linear-to-tl from-[#E4D8C3] via-[#F7EEDC] to-transparent rounded-tl-lg shadow-2xs border-t border-l border-[#12304A]/6 transition-transform group-hover:scale-125" />
                </div>
              )}

              {/* Bottom Left Corner Peel Hint (Turn Backward) */}
              {currentSpread > 1 && !isFlipping && (
                <div
                  onClick={() => turnPage("prev")}
                  className="absolute bottom-0 left-0 w-12 h-12 z-30 cursor-pointer group"
                  title="முந்தைய பக்கம் திருப்ப கிளிக் செய்யவும் (Turn to Previous Page)"
                >
                  <div className="absolute bottom-0 left-0 w-8 h-8 bg-linear-to-tr from-[#E4D8C3] via-[#F7EEDC] to-transparent rounded-tr-lg shadow-2xs border-t border-r border-[#12304A]/6 transition-transform group-hover:scale-125" />
                </div>
              )}
            </div>

            {/* Navigation Buttons: Previous / Next & Chapter Pills */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => turnPage("prev")}
                disabled={currentSpread <= 1 || isFlipping}
                className={cn(
                  "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#12304A]/20 bg-[#FFFEFA] text-xs font-bold font-tamil transition-all shadow-2xs",
                  currentSpread <= 1 || isFlipping
                    ? "opacity-40 cursor-not-allowed"
                    : "hover:bg-white hover:border-[#12304A] cursor-pointer"
                )}
              >
                <ChevronLeft className="w-4 h-4 text-[#13865C]" />
                <span>முந்தைய பக்கம் (Previous Page)</span>
              </button>

              {/* Spread Indicator Indicator */}
              <div className="flex items-center gap-2 text-xs font-bold font-tamil text-[#12304A]">
                <span>
                  அத்தியாயம் {currentSpread} / {totalSpreads}
                </span>
                <span className="text-[#12304A]/30">•</span>
                <span className="text-[#13865C]">
                  {chapters.find((c) => c.spread === currentSpread)?.titleTa}
                </span>
              </div>

              <button
                type="button"
                onClick={() => turnPage("next")}
                disabled={currentSpread >= totalSpreads || isFlipping}
                className={cn(
                  "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#12304A]/20 bg-[#FFFEFA] text-xs font-bold font-tamil transition-all shadow-2xs",
                  currentSpread >= totalSpreads || isFlipping
                    ? "opacity-40 cursor-not-allowed"
                    : "hover:bg-white hover:border-[#12304A] cursor-pointer"
                )}
              >
                <span>அடுத்த பக்கம் (Next Page)</span>
                <ChevronRight className="w-4 h-4 text-[#13865C]" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
 * SPREAD 1: TODAY'S EDITION (Chapter 1)
 * ========================================================================= */
function Spread1Left({ onOpenArticle }: { onOpenArticle?: ((id: string) => void) | undefined }) {
  return (
    <div className="space-y-4">
      {/* Chapter Marker */}
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#13865C] font-sans">
          Chapter 01 · நாளிதழ் பார்வை
        </span>
        <span className="text-[10px] text-[#B78B36] font-serif font-bold">Issue #24</span>
      </div>

      <div className="space-y-2">
        <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-50 text-[#13865C] border border-emerald-200">
          தலைப்புச் செய்தி · Lead Story
        </span>
        <h2 className="text-xl sm:text-2xl font-bold font-tamil text-[#12304A] leading-snug">
          பொருளாதார சூழல் மேம்பாட்டினால் FMCG துறையில் விளம்பர செலவுகள் அதிகரிப்பு
        </h2>
        <p className="text-[11px] text-[#12304A]/60 font-sans">
          FMCG sector advertising expenditure rebounds amid festive consumer demand.
        </p>
      </div>

      {/* Drop-cap opening editorial paragraph */}
      <div className="text-xs sm:text-sm text-[#12304A]/85 font-tamil leading-relaxed space-y-3">
        <p>
          <span className="drop-cap-tamil">செ</span>ப்டம்பர் மாதத்துடன் முடிவடைந்த நடப்பு
          காலாண்டில், இந்தியாவின் முன்னணி நுகர்பொருள் (FMCG) தயாரிப்பு நிறுவனங்கள் தங்களது விளம்பரச்
          செலவினங்களை குறிப்பிடத்தக்க அளவில் அதிகரித்துள்ளன. கிராமப்புற வாங்கும் திறன் மீண்டெழுந்து,
          பண்டிகைக் கால விற்பனை சூடுபிடித்துள்ள சூழலில் இந்த மாற்றம் நிகழ்ந்துள்ளது.
        </p>
        <p className="hidden sm:block">
          "நிறுவனங்கள் மீண்டும் தங்களது பிராண்டுகளின் தெரிவுநிலையை வலுப்படுத்தத் தொடங்கியிருப்பது
          உள்நாட்டு பொருளாதாரத்தில் நுகர்வு சுழற்சி வேகம் பிடிப்பதற்கான தெளிவான அறிகுறி," என ஆனந்த்
          சீனிவாசன் குறிப்பிடுகிறார்.
        </p>
      </div>

      {/* Read Full Article Button */}
      <div className="pt-2">
        <button
          type="button"
          data-no-flip="true"
          onClick={() => onOpenArticle?.("1")}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#13865C] hover:underline font-tamil cursor-pointer"
        >
          <span>முழு கட்டுரையை வாசிக்க (Read Article)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

function Spread1Right({ onOpenArticle }: { onOpenArticle?: ((id: string) => void) | undefined }) {
  return (
    <div className="space-y-4">
      {/* Chapter Marker */}
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#12304A]/70 font-sans">
          Market Pulse & Headlines
        </span>
        <span className="text-[10px] text-[#12304A]/50 font-mono">Delayed Data</span>
      </div>

      {/* 3 Concise Headlines */}
      <div className="space-y-3">
        <div className="p-3 rounded-lg bg-slate-50/70 border border-[#12304A]/8">
          <span className="text-[10px] font-bold text-[#13865C] font-sans">01 · GLOBAL MARKETS</span>
          <h4 className="font-tamil font-bold text-xs text-[#12304A] mt-0.5 leading-snug">
            கச்சா எண்ணெய் விலைச் சரிவினால் அமெரிக்க டவ் 1,100 புள்ளிகள் உயர்வு
          </h4>
          <p className="text-[11px] text-[#12304A]/70 font-tamil mt-1 line-clamp-1">
            பிரெண்ட் கச்சா எண்ணெய் $74-க்கு கீழ் குறைந்ததால் பணவீக்க கவலைகள் தணிந்தன.
          </p>
        </div>

        <div className="p-3 rounded-lg bg-slate-50/70 border border-[#12304A]/8">
          <span className="text-[10px] font-bold text-[#B78B36] font-sans">02 · CORPORATE</span>
          <h4 className="font-tamil font-bold text-xs text-[#12304A] mt-0.5 leading-snug">
            டாடா குழுமம்: என். சந்திரசேகரனும் மெஹ்லி மிஸ்திரியும் முக்கிய சந்திப்பு
          </h4>
          <p className="text-[11px] text-[#12304A]/70 font-tamil mt-1 line-clamp-1">
            மின்னணு உற்பத்தி மற்றும் எதிர்கால வணிக முதலீடுகள் குறித்து கலந்தாலோசனை.
          </p>
        </div>

        <div className="p-3 rounded-lg bg-slate-50/70 border border-[#12304A]/8">
          <span className="text-[10px] font-bold text-blue-700 font-sans">03 · RBI POLICY</span>
          <h4 className="font-tamil font-bold text-xs text-[#12304A] mt-0.5 leading-snug">
            ஆர்பிஐ ரெப்போ வட்டி விகிதம்: வீட்டுக் கடன் வாங்கியவர்களுக்கு எப்போது நிம்மதி?
          </h4>
          <p className="text-[11px] text-[#12304A]/70 font-tamil mt-1 line-clamp-1">
            வங்கி வட்டி விகிதங்களில் மாற்றத்திற்கான வாய்ப்புகள் குறித்து விரிவான பார்வை.
          </p>
        </div>
      </div>

      {/* Compact Market Snapshot Box */}
      <div className="mt-4 p-3.5 rounded-xl border border-[#B78B36]/30 bg-linear-to-br from-amber-50/40 via-white to-transparent">
        <div className="flex items-center justify-between text-[11px] font-bold mb-2">
          <span className="text-[#12304A] font-tamil">சந்தை நிலவரம் (Market Snapshot)</span>
          <span className="text-[10px] text-gray-400 font-mono">*முந்தைய வர்த்தக முடிவு</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs font-mono">
          <div className="flex justify-between p-1.5 rounded bg-white/70 border border-gray-100">
            <span className="text-gray-600">NIFTY:</span>
            <span className="font-bold text-emerald-700">24,480 (+0.58%)</span>
          </div>
          <div className="flex justify-between p-1.5 rounded bg-white/70 border border-gray-100">
            <span className="text-gray-600">SENSEX:</span>
            <span className="font-bold text-emerald-700">80,518 (+0.58%)</span>
          </div>
          <div className="flex justify-between p-1.5 rounded bg-white/70 border border-gray-100">
            <span className="text-gray-600">தங்கம் 8g:</span>
            <span className="font-bold text-amber-700">₹62,480 (+0.68%)</span>
          </div>
          <div className="flex justify-between p-1.5 rounded bg-white/70 border border-gray-100">
            <span className="text-gray-600">USD/INR:</span>
            <span className="font-bold text-slate-700">₹84.42 (-0.06%)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
 * SPREAD 2: MONEY BASICS & QUIZ (Chapter 2)
 * ========================================================================= */
function Spread2Left() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#13865C] font-sans">
          Chapter 02 · நிதி அறிவு
        </span>
        <span className="text-[10px] text-[#B78B36] font-serif font-bold">பாடம் 01</span>
      </div>

      <div className="space-y-1.5">
        <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-50 text-[#13865C] border border-emerald-200">
          Core Financial Foundation
        </span>
        <h2 className="text-xl sm:text-2xl font-bold font-tamil text-[#12304A] leading-snug">
          அவசரகால நிதி (Emergency Fund) — குடும்பத்திற்கான முதல் கவசம்
        </h2>
      </div>

      <p className="text-xs sm:text-sm text-[#12304A]/85 font-tamil leading-relaxed">
        பெரும்பாலான நடுத்தரக் குடும்பங்கள் முதலீட்டில் செய்யும் மிகப்பெரிய தவறு: அவசரகால நிதி
        சேர்க்கும் முன்பே பங்குச் சந்தை அல்லது நிலத்தில் மொத்த பணத்தையும் முதலீடு செய்வது.
      </p>

      {/* The 50:30:20 Rule Breakdown Diagram */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3">
        <h4 className="font-bold text-xs text-[#12304A] font-tamil">
          ஆனந்த் சீனிவாசன் 50 : 30 : 20 வரவு-செலவு விதி:
        </h4>
        <div className="space-y-2 text-xs font-tamil">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[#12304A]">50% அத்தியாவசிய செலவுகள் (Needs):</span>
            <span className="text-[11px] text-gray-500">வாடகை, மளிகை, கல்வி, EMI</span>
          </div>
          <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-[#12304A] w-1/2" />
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="font-bold text-[#B78B36]">30% விருப்பச் செலவுகள் (Wants):</span>
            <span className="text-[11px] text-gray-500">சுற்றுலா, பொழுதுபோக்கு</span>
          </div>
          <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-[#B78B36] w-[30%]" />
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="font-bold text-[#13865C]">20% சேமிப்பு & முதலீடு (Savings):</span>
            <span className="text-[11px] text-emerald-800 font-bold">SIP, அவசரகால நிதி, தங்கம்</span>
          </div>
          <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-[#13865C] w-[20%]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Spread2Right({
  quizSelected,
  setQuizSelected,
}: {
  quizSelected: number | null;
  setQuizSelected: (idx: number) => void;
}) {
  const quizOptions = [
    { id: 0, text: "₹1,00,000 (சுமார் 2.5 மாத செலவு)" },
    { id: 1, text: "₹2,40,000 (குறைந்தபட்சம் 6 மாத அத்தியாவசிய செலவு)" },
    { id: 2, text: "₹10,00,000 (நிலத்தில் முதலீடு)" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#12304A]/70 font-sans">
          Knowledge Check · சுய பரிசோதனை
        </span>
        <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
      </div>

      <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200/80 space-y-3">
        <h4 className="font-bold text-xs sm:text-sm text-[#12304A] font-tamil leading-snug">
          ❓ கேள்வி: ஒரு குடும்பத்தின் மாதாந்திர அத்தியாவசிய செலவு ₹40,000 எனில், அவசரகால நிதியாக
          குறைந்தபட்சம் எவ்வளவு வைத்திருக்க வேண்டும்?
        </h4>

        {/* Options */}
        <div className="space-y-2" data-no-flip="true">
          {quizOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              data-no-flip="true"
              onClick={(e) => {
                e.stopPropagation();
                setQuizSelected(opt.id);
              }}
              className={cn(
                "w-full text-left p-2.5 rounded-lg border text-xs font-tamil transition-all cursor-pointer",
                quizSelected === opt.id
                  ? opt.id === 1
                    ? "bg-emerald-100 border-emerald-600 text-emerald-900 font-bold"
                    : "bg-rose-50 border-rose-400 text-rose-900 font-bold"
                  : "bg-white border-gray-200 hover:bg-gray-50 text-gray-700"
              )}
            >
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full border border-current flex items-center justify-center text-[10px] shrink-0">
                  {String.fromCharCode(65 + opt.id)}
                </span>
                <span>{opt.text}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Explanation Feedback */}
        {quizSelected !== null && (
          <div
            className={cn(
              "p-3 rounded-lg text-xs font-tamil mt-2",
              quizSelected === 1
                ? "bg-emerald-100 text-emerald-900 border border-emerald-300"
                : "bg-amber-100 text-amber-900 border border-amber-300"
            )}
          >
            {quizSelected === 1 ? (
              <p>
                ✅ <strong>மிகச் சரி!</strong> ₹40,000 x 6 மாதங்கள் = ₹2,40,000. வேலை இழப்பு
                அல்லது அவசர மருத்துவச் செலவின் போது கடனில் சிக்காமல் இருக்க குறைந்தபட்சம் 6 மாத
                செலவு வங்கி FD அல்லது லிக்விட் ஃபண்டில் இருக்க வேண்டும்.
              </p>
            ) : (
              <p>
                ⚠️ <strong>மறுபரிசீலனை செய்க:</strong> குறைந்தபட்சம் 6 மாத குடும்ப செலவான
                ₹2,40,000 இருப்பது அவசியம். குறைவான தொகை பாதுகாப்பற்றது; அதிக தொகை பணவீக்கத்தால்
                மதிப்பிழக்கும்.
              </p>
            )}
          </div>
        )}
      </div>

      {/* 3 Golden Rules Summary */}
      <div className="p-3.5 rounded-xl border border-gray-200 bg-white space-y-2">
        <h5 className="font-bold text-xs text-[#12304A] font-tamil">ஆனந்த் சீனிவாசன் 3 பொன்மொழிகள்:</h5>
        <ul className="text-[11px] text-gray-700 font-tamil space-y-1 list-disc pl-4">
          <li>அவசரகால நிதியை பங்குச் சந்தையில் போடாதீர்கள்.</li>
          <li>கடன் வாங்குவதற்கு முன் திருப்பிச் செலுத்தும் திட்டத்தை வகுத்துக் கொள்ளுங்கள்.</li>
          <li>பணவீக்கத்தை விட அதிக வருமானம் தரும் முதலீடுகளைத் தேர்வு செய்யுங்கள்.</li>
        </ul>
      </div>
    </div>
  );
}

/* =========================================================================
 * SPREAD 3: FINANCIAL TOOLS & SIP CALCULATOR (Chapter 3)
 * ========================================================================= */
function Spread3Left({
  sipMonthly,
  setSipMonthly,
  sipRate,
  setSipRate,
  sipYears,
  setSipYears,
  sipTotalInvested,
  sipFutureValue,
  sipReturns,
  formatINR,
}: {
  sipMonthly: number;
  setSipMonthly: (v: number) => void;
  sipRate: number;
  setSipRate: (v: number) => void;
  sipYears: number;
  setSipYears: (v: number) => void;
  sipTotalInvested: number;
  sipFutureValue: number;
  sipReturns: number;
  formatINR: (v: number) => string;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#13865C] font-sans">
          Chapter 03 · திட்டமிடல்
        </span>
        <span className="text-[10px] text-[#B78B36] font-serif font-bold">Interactive Tool</span>
      </div>

      <div>
        <h2 className="text-xl sm:text-2xl font-bold font-tamil text-[#12304A] leading-snug">
          மியூச்சுவல் ஃபண்ட் SIP கூட்டு வட்டி கால்குலேட்டர்
        </h2>
        <p className="text-[11px] text-gray-500 font-tamil mt-1">
          *கணக்கீடுகள் விளக்க நோக்கத்திற்காக மட்டுமே; உறுதிசெய்யப்பட்ட வருமானம் அல்ல.
        </p>
      </div>

      {/* Sliders Container (Stops Page Flip Propagation) */}
      <div className="space-y-4" data-no-flip="true">
        <div>
          <div className="flex justify-between items-center text-xs font-bold font-tamil mb-1">
            <span>மாதாந்திர SIP தொகை:</span>
            <span className="font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              {formatINR(sipMonthly)}
            </span>
          </div>
          <input
            type="range"
            min="1000"
            max="100000"
            step="1000"
            value={sipMonthly}
            data-no-flip="true"
            onChange={(e) => setSipMonthly(Number(e.target.value))}
            className="w-full accent-[#13865C] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between items-center text-xs font-bold font-tamil mb-1">
            <span>எதிர்பார்க்கப்படும் வருமானம்:</span>
            <span className="font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              {sipRate}% p.a.
            </span>
          </div>
          <input
            type="range"
            min="8"
            max="18"
            step="0.5"
            value={sipRate}
            data-no-flip="true"
            onChange={(e) => setSipRate(Number(e.target.value))}
            className="w-full accent-[#13865C] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between items-center text-xs font-bold font-tamil mb-1">
            <span>முதலீட்டுக் காலம்:</span>
            <span className="font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              {sipYears} ஆண்டுகள்
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="30"
            step="1"
            value={sipYears}
            data-no-flip="true"
            onChange={(e) => setSipYears(Number(e.target.value))}
            className="w-full accent-[#13865C] cursor-pointer"
          />
        </div>
      </div>

      {/* Summary Box */}
      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs font-tamil">
        <div className="flex justify-between">
          <span className="text-gray-600">நீங்கள் முதலீடு செய்த தொகை:</span>
          <span className="font-mono font-bold text-[#12304A]">{formatINR(sipTotalInvested)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-emerald-800 font-bold">கூட்டு வட்டி லாபம்:</span>
          <span className="font-mono font-bold text-[#13865C]">{formatINR(sipReturns)}</span>
        </div>
      </div>
    </div>
  );
}

function Spread3Right({
  sipTotalInvested,
  sipFutureValue,
  sipReturns,
  wealthMultiplier,
  sipYears,
  formatINR,
}: {
  sipTotalInvested: number;
  sipFutureValue: number;
  sipReturns: number;
  wealthMultiplier: string;
  sipYears: number;
  formatINR: (v: number) => string;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#12304A]/70 font-sans">
          Compounding Horizon Chart
        </span>
        <span className="text-[10px] text-[#B78B36] font-bold">{wealthMultiplier}x Multiplier</span>
      </div>

      {/* Big Maturity Result */}
      <div className="p-4 rounded-xl bg-linear-to-br from-emerald-50/60 via-white to-transparent border border-emerald-200">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#13865C] font-tamil block">
          மதிப்பிடப்பட்ட முதிர்வுத் தொகை
        </span>
        <h3 className="text-2xl sm:text-3xl font-black text-[#12304A] mt-1 font-mono">
          {formatINR(sipFutureValue)}
        </h3>

        {/* Visual Stack Bar */}
        <div className="mt-3">
          <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden flex">
            <div
              style={{
                width: `${Math.round((sipTotalInvested / sipFutureValue) * 100)}%`,
              }}
              className="bg-[#12304A]"
            />
            <div
              style={{
                width: `${Math.round((sipReturns / sipFutureValue) * 100)}%`,
              }}
              className="bg-[#13865C]"
            />
          </div>
          <div className="flex justify-between text-[10px] text-gray-500 font-bold mt-1 font-tamil">
            <span>முதலீடு ({Math.round((sipTotalInvested / sipFutureValue) * 100)}%)</span>
            <span>லாபம் ({Math.round((sipReturns / sipFutureValue) * 100)}%)</span>
          </div>
        </div>
      </div>

      {/* Editorial Rule Commentary */}
      <div className="p-3.5 rounded-xl border border-gray-200 bg-white space-y-2 text-xs font-tamil leading-relaxed">
        <h4 className="font-bold text-[#12304A]">ஆனந்த் சீனிவாசன் 12x12x12 செல்வ விதி:</h4>
        <p className="text-gray-700">
          "மாதம் ₹12,000, 12% எதிர்பார்க்கப்படும் வருமானம், 12 ஆண்டுகள் தொடர்ந்து முதலீடு செய்தால்
          நீங்கள் செலுத்திய அசலை விட வட்டி வருமானம் இருமடங்காக உயரும்."
        </p>
      </div>

      {/* Link to Full Tools */}
      <div className="pt-2">
        <Link
          to="/national-news"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#13865C] hover:underline font-tamil"
        >
          <span>அனைத்து கால்குலேட்டர்களையும் பார்க்க</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}

/* =========================================================================
 * SPREAD 4: EXPERT PERSPECTIVE & AUTHOR (Chapter 4)
 * ========================================================================= */
function Spread4Left() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#13865C] font-sans">
          Chapter 04 · நிபுணர் பார்வை
        </span>
        <span className="text-[10px] text-[#B78B36] font-serif font-bold">Author Bio</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-[#13865C] shrink-0 bg-gray-100 shadow-sm">
          <img
            src="/anand-srinivasan.jpg"
            onError={(e) => {
              e.currentTarget.src = "/site-assets/anand-srinivasan.jpg";
            }}
            alt="Anand Srinivasan"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#13865C] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
            தலைமை ஆசிரியர்
          </span>
          <h3 className="text-lg font-bold font-tamil text-[#12304A] mt-1">
            ஆனந்த் சீனிவாசன்
          </h3>
          <p className="text-[11px] text-gray-500 font-sans">
            Economist & Author · 30+ Years Market Experience
          </p>
        </div>
      </div>

      <blockquote className="p-3.5 rounded-xl border-l-4 border-[#13865C] bg-emerald-50/40 text-xs font-tamil text-[#12304A] italic leading-relaxed">
        "பணம் சம்பாதிப்பதை விட, சம்பாதித்த பணத்தை பணவீக்கத்திலிருந்து பாதுகாத்து வளரச் செய்வதே
        குடும்பத்தின் உண்மையான நிதி விடுதலை."
      </blockquote>

      <p className="text-xs text-gray-700 font-tamil leading-relaxed">
        பங்குத் தரகர்களிடம் கமிஷன் பெறாமல், 100% நேர்மையான நிதி விழிப்புணர்வை தமிழ் பேசும்
        மக்களிடம் கொண்டு சேர்ப்பதே எங்களின் நோக்கம்.
      </p>
    </div>
  );
}

function Spread4Right() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#12304A]/70 font-sans">
          Editorial Column · தலையங்கம்
        </span>
        <span className="text-[10px] text-[#12304A]/50">Asset Allocation</span>
      </div>

      <h3 className="text-base sm:text-lg font-bold font-tamil text-[#12304A] leading-snug">
        "2026-ல் சொத்து ஒதுக்கீடு: 100 கழித்தல் வயது விதியை எவ்வாறு பயன்படுத்துவது?"
      </h3>

      <div className="text-xs text-gray-700 font-tamil space-y-2.5 leading-relaxed">
        <p>
          உங்கள் வயதை 100-லிருந்து கழித்தால் வரும் சதவீதத்தை மட்டுமே ஈக்விட்டியிலும், மீதத்தை
          பாதுகாப்பான தங்கம் மற்றும் டெப்ட் ஃபண்டுகளிலும் வைத்திருக்க வேண்டும்.
        </p>
        <div className="p-3 rounded-lg bg-amber-50/60 border border-amber-200 text-amber-950 font-sans text-xs">
          <strong>30 வயது முதலீட்டாளர்:</strong> 70% ஈக்விட்டி + 20% 24K தங்கம் + 10% வங்கி FD.
        </div>
        <p>
          அனைத்து முட்டைகளையும் ஒரே கூடையில் வைக்காமல் பரவலாக்கம் செய்வதே சந்தை சரிவுகளில் இருந்து
          உங்களை காப்பாற்றும்.
        </p>
      </div>
    </div>
  );
}

/* =========================================================================
 * SPREAD 5: WATCH & LEARN (Chapter 5)
 * ========================================================================= */
function Spread5Left() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#13865C] font-sans">
          Chapter 05 · வீடியோ பாடங்கள்
        </span>
        <span className="text-[10px] text-rose-600 font-bold">YouTube Masterclass</span>
      </div>

      <div className="space-y-2">
        <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
          Featured Video
        </span>
        <h3 className="text-base sm:text-lg font-bold font-tamil text-[#12304A] leading-snug">
          2026-ல் தங்கம் வாங்கலாமா? விலை குறையுமா அல்லது கூடுமா?
        </h3>
      </div>

      <a
        href="https://www.youtube.com/@MoneyPechu"
        target="_blank"
        rel="noopener noreferrer"
        data-no-flip="true"
        className="group block aspect-video rounded-xl overflow-hidden bg-slate-900 relative shadow-sm"
      >
        <img
          src="/site-assets/4a1614f8ea559a40.webp"
          alt="Video thumbnail"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </div>
        </div>
        <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-slate-800/85 text-white text-[10px] font-mono">
          18:42
        </span>
      </a>

      <p className="text-xs text-gray-600 font-tamil leading-relaxed">
        உலகளாவிய பணவீக்கம் மற்றும் சர்வதேச போர்களுக்கு மத்தியில் தங்கத்தின் விலை எத்திசையை நோக்கி
        செல்லும் என்ற விரிவான கணிப்பு.
      </p>
    </div>
  );
}

function Spread5Right() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#12304A]/70 font-sans">
          More Video Lessons
        </span>
        <span className="text-[10px] text-gray-500 font-sans">Money Pechu Tamil</span>
      </div>

      {/* Video Item 1 */}
      <a
        href="https://www.youtube.com/@MoneyPechu"
        target="_blank"
        rel="noopener noreferrer"
        data-no-flip="true"
        className="flex gap-3 p-2.5 rounded-xl border border-gray-200 hover:border-[#13865C] transition-colors group cursor-pointer"
      >
        <div className="w-24 aspect-video rounded-lg overflow-hidden bg-slate-900 shrink-0 relative">
          <img
            src="/site-assets/1f9e2b10df111776.jpg"
            alt="Thumbnail"
            className="w-full h-full object-cover"
          />
          <span className="absolute bottom-1 right-1 px-1 rounded bg-slate-800/85 text-white text-[9px] font-mono">
            22:15
          </span>
        </div>
        <div>
          <h4 className="font-bold text-xs font-tamil text-[#12304A] group-hover:text-[#13865C] leading-snug line-clamp-2">
            வீட்டுக் கடன் வாங்குபவர்கள் செய்யும் 5 பெரிய தவறுகள்!
          </h4>
          <p className="text-[10px] text-gray-500 mt-1 font-sans">312K views · 5 Mistakes</p>
        </div>
      </a>

      {/* Video Item 2 */}
      <a
        href="https://www.youtube.com/@MoneyPechu"
        target="_blank"
        rel="noopener noreferrer"
        data-no-flip="true"
        className="flex gap-3 p-2.5 rounded-xl border border-gray-200 hover:border-[#13865C] transition-colors group cursor-pointer"
      >
        <div className="w-24 aspect-video rounded-lg overflow-hidden bg-slate-900 shrink-0 relative">
          <img
            src="/site-assets/6f130b9ee27b089d.jpg"
            alt="Thumbnail"
            className="w-full h-full object-cover"
          />
          <span className="absolute bottom-1 right-1 px-1 rounded bg-slate-800/85 text-white text-[9px] font-mono">
            15:30
          </span>
        </div>
        <div>
          <h4 className="font-bold text-xs font-tamil text-[#12304A] group-hover:text-[#13865C] leading-snug line-clamp-2">
            மாதம் ₹5,000 முதலீட்டில் ₹1 கோடி சாத்தியமா?
          </h4>
          <p className="text-[10px] text-gray-500 mt-1 font-sans">480K views · Compounding Math</p>
        </div>
      </a>

      <div className="pt-2">
        <a
          href="https://www.youtube.com/@MoneyPechu"
          target="_blank"
          rel="noopener noreferrer"
          data-no-flip="true"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:underline font-tamil cursor-pointer"
        >
          <span>YouTube சேனலுக்குச் செல்ல (Visit Channel)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}

/* =========================================================================
 * SPREAD 6: CONTINUE LEARNING & BOOKS (Chapter 6)
 * ========================================================================= */
function Spread6Left() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#13865C] font-sans">
          Chapter 06 · நூல்கள் & அங்காடி
        </span>
        <span className="text-[10px] text-[#B78B36] font-serif font-bold">Author Bookstore</span>
      </div>

      <div>
        <h3 className="text-lg font-bold font-tamil text-[#12304A]">
          ஆனந்த் சீனிவாசன் அதிகாரப்பூர்வ நூல்கள்
        </h3>
        <p className="text-xs text-gray-600 font-tamil mt-1">
          வீட்டிற்கே அஞ்சல் மூலம் அனுப்பி வைக்கப்படும் அசல் வெளியீடுகள்.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs font-tamil" data-no-flip="true">
        <div className="p-3 rounded-xl border border-gray-200 bg-white">
          <span className="text-[10px] font-bold text-[#13865C] block">Bestseller</span>
          <h5 className="font-bold text-[#12304A] mt-0.5 line-clamp-1">எளிய தமிழில் பங்குச் சந்தை</h5>
          <p className="font-mono font-bold text-emerald-800 mt-1">₹399</p>
        </div>

        <div className="p-3 rounded-xl border border-gray-200 bg-white">
          <span className="text-[10px] font-bold text-[#B78B36] block">Popular</span>
          <h5 className="font-bold text-[#12304A] mt-0.5 line-clamp-1">பணப் புழக்கம்</h5>
          <p className="font-mono font-bold text-emerald-800 mt-1">₹349</p>
        </div>
      </div>

      <div className="pt-2 flex flex-wrap gap-2">
        <Link
          to="/books"
          data-no-flip="true"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#12304A] text-white text-xs font-bold font-tamil hover:bg-[#13865C] transition-colors"
        >
          <span>அனைத்து நூல்கள் (View Books)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          to="/books"
          hash="book-quiz"
          data-no-flip="true"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-100 text-[#13865C] border border-emerald-300 text-xs font-bold font-tamil hover:bg-emerald-200 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI இலக்கு வினாடி வினா (Book Quiz)</span>
        </Link>
      </div>
    </div>
  );
}

function Spread6Right() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#12304A]/70 font-sans">
          Newsletter & Navigation
        </span>
        <span className="text-[10px] text-[#13865C] font-bold">Stay Connected</span>
      </div>

      <div className="p-4 rounded-xl bg-linear-to-br from-emerald-50/50 via-white to-transparent border border-emerald-200 space-y-2">
        <h4 className="font-bold text-xs text-[#12304A] font-tamil">
          வாராந்திர நிதி மடல்கள் (Weekly Dispatch):
        </h4>
        <p className="text-[11px] text-gray-600 font-tamil leading-relaxed">
          பங்குச் சந்தை சுருக்கம் மற்றும் புதிய கட்டுரைகளை உங்கள் மின்னஞ்சலில் இலவசமாகப் பெறுங்கள்.
        </p>
        <Link
          to="/pricing"
          data-no-flip="true"
          className="inline-block mt-2 text-xs font-bold text-[#13865C] hover:underline font-tamil"
        >
          <span>சந்தாதாரராக இணைய (Join 50K+ Readers) &rarr;</span>
        </Link>
      </div>

      {/* Directory Links */}
      <div className="pt-2 border-t border-gray-100 grid grid-cols-2 gap-2 text-xs font-tamil text-gray-700">
        <Link to="/national-news" className="hover:text-[#13865C]">
          • உள்நாட்டு செய்திகள்
        </Link>
        <Link to="/international-news" className="hover:text-[#13865C]">
          • சர்வதேச வணிகம்
        </Link>
        <Link to="/archives" className="hover:text-[#13865C]">
          • கட்டுரைகள் காப்பகம்
        </Link>
        <Link to="/privacy-policy" className="hover:text-[#13865C]">
          • தனியுரிமைக் கொள்கை
        </Link>
      </div>

      <p className="text-[10px] text-gray-400 font-sans pt-2 border-t border-gray-100">
        © 2026 Money Pechu (moneypechu.com). Trust. Growth. Wealth.
      </p>
    </div>
  );
}
