import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  HelpCircle,
  ArrowRight,
  Play,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Volume2,
  VolumeX,
} from "lucide-react";
import { playPageRustle } from "./paperSound";

const MP_LOGO = "/site-assets/311a9e9da1ba3adb.png";
import { cn } from "@/lib/utils";

export interface MoneyPechuQuartoBookProps {
  onOpenArticle?: ((articleId: string) => void) | undefined;
  onSwitchToStandard?: (() => void) | undefined;
}

export function MoneyPechuQuartoBook({
  onOpenArticle,
  onSwitchToStandard,
}: MoneyPechuQuartoBookProps) {
  // Total physical sheets in the Quarto Book (0 = Cover, 1..6 = Chapters 1..6, 7 = Back Cover)
  const totalSheets = 7;

  // Active spread sheet index (0 = Closed Front Cover, 1..6 = Spreads 1..6, 7 = Closed Back Cover)
  const [currentSheet, setCurrentSheet] = useState(0);
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(false);
  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  // Dragging state machine
  const [isDragging, setIsDragging] = useState(false);
  const [activeDragBoard, setActiveDragBoard] = useState<number | null>(null);
  const [dragDirection, setDragDirection] = useState<"forward" | "backward" | null>(null);
  const [dragAngle, setDragAngle] = useState(0);
  const [dragProgress, setDragProgress] = useState(0);

  // Fullscreen / Immersive & Reduced Motion
  const [immersiveMode, setImmersiveMode] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  // Content states
  const [quizSelected, setQuizSelected] = useState<number | null>(null);
  const [sipMonthly, setSipMonthly] = useState(10000);
  const [sipRate, setSipRate] = useState(12);
  const [sipYears, setSipYears] = useState(12);

  // Refs for 60fps zero-latency pointer dragging
  const bookContainerRef = useRef<HTMLDivElement>(null);
  const bookStageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({
    isDragging: false,
    activeDragBoard: null as number | null,
    dragDirection: null as "forward" | "backward" | null,
    startX: 0,
    startTime: 0,
    deltaX: 0,
    rawProgress: 0,
    dragAngle: 0,
  });

  // Dynamic board width measurement
  const getBoardWidth = useCallback(() => {
    if (bookStageRef.current) {
      const rect = bookStageRef.current.getBoundingClientRect();
      return Math.max(280, rect.width / 2);
    }
    return 360; // Fallback
  }, []);

  // Check prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // SIP Math Calculations
  const sipMonths = sipYears * 12;
  const sipMonthlyRate = sipRate / 100 / 12;
  const sipTotalInvested = sipMonthly * sipMonths;
  const sipFutureValue =
    sipMonthly *
    ((Math.pow(1 + sipMonthlyRate, sipMonths) - 1) / sipMonthlyRate) *
    (1 + sipMonthlyRate);
  const sipReturns = Math.max(0, sipFutureValue - sipTotalInvested);
  const wealthMultiplier = (sipFutureValue / Math.max(1, sipTotalInvested)).toFixed(1);

  const formatINR = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Math.round(val));
  };

  const chapters = [
    { sheet: 1, titleTa: "இன்றைய பதிப்பு", titleEn: "Today's Edition" },
    { sheet: 2, titleTa: "நிதி அறிவு", titleEn: "Money Basics" },
    { sheet: 3, titleTa: "SIP கால்குலேட்டர்", titleEn: "SIP Calculator" },
    { sheet: 4, titleTa: "நிபுணர் பார்வை", titleEn: "Expert Column" },
    { sheet: 5, titleTa: "வீடியோ பாடங்கள்", titleEn: "Watch & Learn" },
    { sheet: 6, titleTa: "நூல்கள் & தொடர்", titleEn: "Books & More" },
  ];

  // Turn to specific sheet with boundary checks
  const turnToSheet = useCallback(
    (targetSheet: number) => {
      const clamped = Math.max(0, Math.min(totalSheets, targetSheet));
      if (!mutedRef.current) playPageRustle();
      setCurrentSheet(clamped);
      setAnnouncement(
        clamped === 0
          ? "புத்தகம் மூடப்பட்டது (Front Cover)"
          : clamped >= totalSheets
          ? "புத்தகம் நிறைவடைந்தது (Back Cover)"
          : `அத்தியாயம் ${clamped}`
      );
    },
    [totalSheets]
  );

  // =========================================================================
  // 1. POINTER CAPTURE & DRAG STATE MACHINE
  // =========================================================================
  const handlePointerDown = (
    sheetIndex: number,
    direction: "forward" | "backward",
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    // Interactive element guard: don't start dragging if user is touching a button, slider, or link
    const target = e.target as HTMLElement;
    if (
      target.closest("input") ||
      target.closest("textarea") ||
      target.closest("button") ||
      target.closest("a") ||
      target.getAttribute("data-no-flip") === "true" ||
      target.closest('[data-no-flip="true"]')
    ) {
      return;
    }

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // safe fallback
    }

    const startAngle = direction === "forward" ? 0 : -180;
    dragRef.current = {
      isDragging: true,
      activeDragBoard: sheetIndex,
      dragDirection: direction,
      startX: e.clientX,
      startTime: performance.now(),
      deltaX: 0,
      rawProgress: 0,
      dragAngle: startAngle,
    };

    setIsDragging(true);
    setActiveDragBoard(sheetIndex);
    setDragDirection(direction);
    setDragAngle(startAngle);
    setDragProgress(0);
  };

  // =========================================================================
  // 2. REAL-TIME HORIZONTAL SCRUBBING MATH (`rotateY` MAPPING)
  // =========================================================================
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.isDragging || dragRef.current.activeDragBoard === null) return;

    const boardWidth = getBoardWidth();
    const scrubDistance = boardWidth * 1.15;
    const deltaX = e.clientX - dragRef.current.startX;
    dragRef.current.deltaX = deltaX;

    let rawProgress = 0;
    let computedAngle = 0;

    if (dragRef.current.dragDirection === "forward") {
      // Forward scrubbing: Leftward pointer motion (deltaX < 0) mapped from 0deg to -180deg
      rawProgress = Math.max(0, Math.min(1, -deltaX / scrubDistance));
      computedAngle = -(rawProgress * 180);
    } else if (dragRef.current.dragDirection === "backward") {
      // Backward scrubbing: Rightward pointer motion (deltaX > 0) mapped from -180deg back to 0deg
      rawProgress = Math.max(0, Math.min(1, deltaX / scrubDistance));
      computedAngle = -180 + rawProgress * 180;
    }

    dragRef.current.rawProgress = rawProgress;
    dragRef.current.dragAngle = computedAngle;

    setDragProgress(rawProgress);
    setDragAngle(computedAngle);
  };

  // =========================================================================
  // 3. POINTER RELEASE & SNAP RESOLUTION PHYSICS
  // =========================================================================
  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.isDragging || dragRef.current.activeDragBoard === null) return;

    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // safe fallback
    }

    const { activeDragBoard, dragDirection, startTime, deltaX, rawProgress } =
      dragRef.current;
    const elapsed = Math.max(1, performance.now() - startTime);
    const absDeltaX = Math.abs(deltaX);

    // TAP DETECTION: travel < 8px & duration < 250ms -> Immediate Tap-to-flip!
    if (absDeltaX < 8 && elapsed < 250) {
      dragRef.current.isDragging = false;
      dragRef.current.activeDragBoard = null;
      setIsDragging(false);
      setActiveDragBoard(null);
      setDragDirection(null);
      setDragProgress(0);

      if (dragDirection === "forward") {
        turnToSheet(currentSheet + 1);
      } else if (dragDirection === "backward") {
        turnToSheet(currentSheet - 1);
      }
      return;
    }

    // FLICK VELOCITY & SNAP THRESHOLD
    const velocity = absDeltaX / elapsed; // px/ms
    const shouldCommit =
      rawProgress > 0.38 || (velocity > 0.45 && rawProgress > 0.12);

    dragRef.current.isDragging = false;
    dragRef.current.activeDragBoard = null;
    setIsDragging(false);
    setActiveDragBoard(null);
    setDragDirection(null);
    setDragProgress(0);

    if (shouldCommit) {
      if (dragDirection === "forward") {
        turnToSheet(currentSheet + 1);
      } else if (dragDirection === "backward") {
        turnToSheet(currentSheet - 1);
      }
    }
  };

  const handlePointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    handlePointerUp(e);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.getAttribute("data-no-flip") === "true"
      ) {
        return;
      }

      if (e.key === "ArrowRight") {
        turnToSheet(currentSheet + 1);
      } else if (e.key === "ArrowLeft") {
        turnToSheet(currentSheet - 1);
      } else if (e.key === "Escape" && immersiveMode) {
        setImmersiveMode(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSheet, turnToSheet, immersiveMode]);

  // Dynamic Camera / Spine centering shift (`translateX`)
  const boardWidth = getBoardWidth();
  let cameraTranslateX = 0;
  if (currentSheet === 0) {
    if (isDragging && activeDragBoard === 0) {
      cameraTranslateX = -(1 - dragProgress) * (boardWidth / 2);
    } else {
      cameraTranslateX = -(boardWidth / 2);
    }
  } else if (currentSheet >= totalSheets) {
    cameraTranslateX = boardWidth / 2;
  } else if (currentSheet === totalSheets - 1 && isDragging && activeDragBoard === totalSheets - 1) {
    cameraTranslateX = dragProgress * (boardWidth / 2);
  }

  return (
    <div
      ref={bookContainerRef}
      className={cn(
        "relative min-h-[92vh] book-surface text-[#12304A] transition-all select-none overflow-x-hidden",
        immersiveMode
          ? "fixed inset-0 z-50 overflow-y-auto bg-[#F5F2EA] flex flex-col justify-between py-4"
          : "py-6 sm:py-8"
      )}
    >
      {/* Screen reader live announcement */}
      <div aria-live="polite" className="sr-only">
        {announcement}
      </div>

      {/* Top Header Controls Bar */}
      <header className="mx-auto max-w-6xl w-full px-4 sm:px-6 mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#12304A]/10 pb-3">
        {/* Brand identity */}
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
              மணி பேச்சு நிதி நாளிதழ் (Quarto Edition)
            </h1>
            <p className="text-[11px] text-[#12304A]/70 font-sans">
              3D Physical Journal · Real-Time Drag-To-Turn Physics
            </p>
          </div>
        </div>

        {/* Chapter Ribbon Bookmark Tabs */}
        <nav
          aria-label="Book Chapters"
          className="hidden md:flex items-center gap-1 bg-[#FFFEFA]/90 px-2 py-1 rounded-xl border border-[#12304A]/10 shadow-2xs"
        >
          {chapters.map((ch) => {
            const isActive = currentSheet === ch.sheet;
            return (
              <button
                key={ch.sheet}
                type="button"
                onClick={() => turnToSheet(ch.sheet)}
                className={cn(
                  "px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer font-tamil",
                  isActive
                    ? "bg-[#13865C] text-white shadow-2xs"
                    : "text-[#12304A]/75 hover:text-[#12304A] hover:bg-black/5"
                )}
              >
                <span>{ch.titleTa}</span>
              </button>
            );
          })}
        </nav>

        {/* View mode toggle & Fullscreen */}
        <div className="flex items-center gap-2 text-xs">
          {onSwitchToStandard && (
            <button
              type="button"
              onClick={onSwitchToStandard}
              className="px-3 py-1.5 rounded-lg border border-[#12304A]/20 bg-[#FFFEFA] text-[#12304A] font-tamil font-bold hover:bg-white transition-colors shadow-2xs cursor-pointer"
            >
              <span>வழக்கமான பார்வை (Standard View)</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="p-2 rounded-lg border border-[#12304A]/20 bg-[#FFFEFA] text-[#12304A] hover:bg-white transition-colors cursor-pointer"
            title={muted ? "ஒலி இயக்கு (Sound on)" : "ஒலி நிறுத்து (Mute)"}
            aria-label={muted ? "Turn page sound on" : "Mute page sound"}
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setImmersiveMode(!immersiveMode)}
            className="p-2 rounded-lg border border-[#12304A]/20 bg-[#FFFEFA] text-[#12304A] hover:bg-white transition-colors cursor-pointer"
            title={immersiveMode ? "வெளியேறு (Exit)" : "முழுத்திரை (Immersive)"}
          >
            {immersiveMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main 3D Reading Stage Container */}
      <div className="mx-auto max-w-5xl w-full px-3 sm:px-6 flex-1 flex flex-col justify-center items-center">
        {/* Subtle Tactile Hint Pill */}
        <div className="mb-3 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/80 border border-[#12304A]/10 text-xs text-[#12304A]/70 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#13865C] animate-pulse" />
            <span className="font-tamil font-medium">
              Drag page edge or tap to turn boards • பக்கங்களை திருப்ப இழுக்கவும் அல்லது தட்டவும்
            </span>
          </div>
        </div>

        {/* 3D BOOK STAGE WITH PERSPECTIVE */}
        <div
          ref={bookStageRef}
          className="relative w-full max-w-4xl aspect-[1.38/1] min-h-130 sm:min-h-145 select-none perspective-[2400px]"
          style={{
            transform: `translateX(${cameraTranslateX}px)`,
            transition: isDragging ? "none" : "transform 680ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {/* Ambient Base Shadow underneath the entire book */}
          <div
            aria-hidden="true"
            className="absolute -bottom-4 left-4 right-4 h-8 bg-black/15 blur-xl rounded-full pointer-events-none"
          />

          {/* Book Spine Crease & Hinge Shadow */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 book-spine-crease z-30 pointer-events-none"
          />

          {/* Gold Silk Ribbon Bookmark */}
          <div
            aria-hidden="true"
            className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-12 bg-[#B78B36] rounded-t-xs shadow-md z-40 book-ribbon [clip-path:polygon(0_0,100%_0,100%_100%,50%_80%,0_100%)] pointer-events-none"
          />

          {/* BASE RESTING UNDERLAY - LEFT SIDE */}
          <div
            className={cn(
              "absolute top-0 bottom-0 left-0 w-1/2 rounded-l-2xl bg-[#F7EEDC] border-y border-l border-[#12304A]/6 shadow-md overflow-hidden book-stack-left",
              currentSheet === 0 && "opacity-0 pointer-events-none"
            )}
          />

          {/* BASE RESTING UNDERLAY - RIGHT SIDE */}
          <div
            className={cn(
              "absolute top-0 bottom-0 left-1/2 w-1/2 rounded-r-2xl bg-[#F7EEDC] border-y border-r border-[#12304A]/6 shadow-md overflow-hidden book-stack-right",
              currentSheet >= totalSheets && "opacity-0 pointer-events-none"
            )}
          />

          {/* =====================================================================
           * PHYSICAL 3D BOARDS (SHEETS 0 TO 6)
           * ===================================================================== */}
          {Array.from({ length: totalSheets }).map((_, sheetIdx) => {
            const isTurned = sheetIdx < currentSheet;
            const isCurrentlyDragging = isDragging && activeDragBoard === sheetIdx;

            // Rest rotation angle: -180deg if turned to left, 0deg if resting on right
            let rotationAngle = isTurned ? -180 : 0;
            if (isCurrentlyDragging) {
              rotationAngle = dragAngle;
            }

            // Progress for lighting & elevation
            let progress = isTurned ? 1 : 0;
            if (isCurrentlyDragging) {
              progress = dragProgress;
            }

            // Mid-turn extra Z elevation (+8px to +12px) to prevent Z-fighting
            const midTurnLiftZ = Math.sin(progress * Math.PI) * 10;
            const baseZ = isTurned ? sheetIdx * 1.5 : (totalSheets - sheetIdx) * 1.5;
            const currentTranslateZ = baseZ + midTurnLiftZ;

            // Z-Index Stacking
            let zIndex = isTurned ? sheetIdx + 1 : totalSheets - sheetIdx;
            if (isCurrentlyDragging) {
              zIndex = 50; // elevated top
            }

            // Mid-turn specular sheen (active between -45deg and -135deg)
            const sheenOpacity = Math.max(0, Math.sin(progress * Math.PI) * 0.35);

            // Active draggable board check
            const isDraggableRight = sheetIdx === currentSheet;
            const isDraggableLeft = sheetIdx === currentSheet - 1;
            const isBoardDraggable = isDraggableRight || isDraggableLeft;

            return (
              <div
                key={sheetIdx}
                onPointerDown={(e) => {
                  if (isDraggableRight) {
                    handlePointerDown(sheetIdx, "forward", e);
                  } else if (isDraggableLeft) {
                    handlePointerDown(sheetIdx, "backward", e);
                  }
                }}
                onPointerMove={isCurrentlyDragging ? handlePointerMove : undefined}
                onPointerUp={isCurrentlyDragging ? handlePointerUp : undefined}
                onPointerCancel={isCurrentlyDragging ? handlePointerCancel : undefined}
                style={{
                  transform: `rotateY(${rotationAngle}deg) translateZ(${currentTranslateZ}px)`,
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                  transition: isCurrentlyDragging
                    ? "none"
                    : reducedMotion
                    ? "none"
                    : "transform 680ms cubic-bezier(0.22, 1, 0.36, 1)",
                  zIndex,
                }}
                className={cn(
                  "absolute top-0 bottom-0 left-1/2 w-1/2 will-change-transform touch-none",
                  isBoardDraggable &&
                    (isDragging ? "cursor-grabbing" : "cursor-grab")
                )}
              >
                {/* Dynamic Drop Shadow Cast Onto Underlying Page */}
                {isCurrentlyDragging && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-40 transition-opacity"
                    style={{
                      boxShadow: `0 0 ${Math.sin(progress * Math.PI) * 35}px rgba(18, 48, 74, ${
                        Math.sin(progress * Math.PI) * 0.28
                      })`,
                    }}
                  />
                )}

                {/* Mid-Turn Specular Sheen (Overhead Studio Lighting) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 transition-opacity bg-linear-to-tr from-transparent via-white/25 to-transparent rounded-r-xl"
                  style={{ opacity: sheenOpacity }}
                />

                {/* ---------------- FRONT FACE (Visible at 0deg) ---------------- */}
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                  className={cn(
                    "absolute inset-0 w-full h-full rounded-r-2xl overflow-hidden border-y border-r border-[#12304A]/6 bg-[#F7EEDC] shadow-none select-text",
                    sheetIdx === 0 && "rounded-r-2xl book-leather text-white border-[#B78B36]/40"
                  )}
                >
                  {sheetIdx === 0 ? (
                    <CoverFront onOpen={() => turnToSheet(1)} />
                  ) : (
                    <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between h-full book-paper overflow-y-auto">
                      {sheetIdx === 1 && <Spread1Right onOpenArticle={onOpenArticle} />}
                      {sheetIdx === 2 && (
                        <Spread2Right
                          quizSelected={quizSelected}
                          setQuizSelected={setQuizSelected}
                        />
                      )}
                      {sheetIdx === 3 && (
                        <Spread3Right
                          sipTotalInvested={sipTotalInvested}
                          sipFutureValue={sipFutureValue}
                          sipReturns={sipReturns}
                          wealthMultiplier={wealthMultiplier}
                          sipYears={sipYears}
                          formatINR={formatINR}
                        />
                      )}
                      {sheetIdx === 4 && <Spread4Right />}
                      {sheetIdx === 5 && <Spread5Right />}
                      {sheetIdx === 6 && <Spread6Right />}

                      {/* Right Page Footer Indicator */}
                      <div className="pt-3 mt-4 border-t border-[#12304A]/10 flex items-center justify-between text-[11px] text-[#12304A]/60 font-mono">
                        <span className="font-bold">பக்கம் {sheetIdx * 2}</span>
                        <span className="font-tamil">நவம்பர் 2026</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* ---------------- BACK FACE (Visible at -180deg) ---------------- */}
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                  className={cn(
                    "absolute inset-0 w-full h-full rounded-l-2xl overflow-hidden border-y border-l border-[#12304A]/6 bg-[#F7EEDC] shadow-none select-text",
                    sheetIdx === totalSheets - 1 &&
                      "book-leather text-white border-[#B78B36]/40"
                  )}
                >
                  {sheetIdx === totalSheets - 1 ? (
                    <CoverBack onRestart={() => turnToSheet(0)} />
                  ) : (
                    <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between h-full book-paper overflow-y-auto">
                      {sheetIdx === 0 && <Spread1Left onOpenArticle={onOpenArticle} />}
                      {sheetIdx === 1 && <Spread2Left />}
                      {sheetIdx === 2 && (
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
                      {sheetIdx === 3 && <Spread4Left />}
                      {sheetIdx === 4 && <Spread5Left />}
                      {sheetIdx === 5 && <Spread6Left />}

                      {/* Left Page Footer Indicator */}
                      <div className="pt-3 mt-4 border-t border-[#12304A]/10 flex items-center justify-between text-[11px] text-[#12304A]/60 font-mono">
                        <span>MONEY PECHU JOURNAL</span>
                        <span className="font-bold">பக்கம் {sheetIdx * 2 + 1}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Sticky Frosted-Glass Bottom Navigation Bar */}
        <div className="sticky bottom-4 z-40 mt-6 mx-auto w-full max-w-4xl p-2.5 sm:px-5 rounded-2xl bg-white/85 backdrop-blur-md border border-[#12304A]/15 shadow-xl flex flex-wrap items-center justify-between gap-2.5">
          {/* Previous Board Button */}
          <button
            type="button"
            onClick={() => turnToSheet(currentSheet - 1)}
            disabled={currentSheet <= 0 || isDragging}
            className={cn(
              "group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#12304A]/15 bg-white text-xs font-bold font-tamil transition-all shadow-2xs",
              currentSheet <= 0 || isDragging
                ? "opacity-30 cursor-not-allowed"
                : "hover:bg-[#13865C] hover:text-white hover:border-[#13865C] cursor-pointer"
            )}
            title="Previous Board"
          >
            <ChevronLeft className="w-4 h-4 text-[#13865C] group-hover:text-white transition-colors" />
            <span className="hidden sm:inline">&lt; Previous Board</span>
            <span className="sm:hidden">&lt; முந்தைய</span>
          </button>

          {/* Center Navigation & Front Cover Quick-Jump Button */}
          <div className="flex items-center gap-1.5 sm:gap-3 text-xs font-bold font-tamil text-[#12304A]">
            <button
              type="button"
              onClick={() => turnToSheet(0)}
              className={cn(
                "px-2.5 py-1 rounded-lg transition-all cursor-pointer text-xs font-mono border",
                currentSheet === 0
                  ? "bg-[#12304A] text-white border-[#12304A] shadow-xs"
                  : "bg-black/5 hover:bg-black/10 border-transparent text-[#12304A]"
              )}
              title="Return to Front Cover"
            >
              Front Cover (அட்டை)
            </button>
            <span className="text-[#12304A]/30">•</span>
            <span className="font-mono text-[11px] text-[#13865C] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              {currentSheet === 0
                ? "Front Cover"
                : currentSheet >= totalSheets
                ? "Back Cover"
                : `Board ${currentSheet} of 6`}
            </span>
            {currentSheet > 0 && currentSheet < totalSheets && (
              <span className="hidden md:inline text-xs text-[#12304A]/70 font-tamil font-semibold">
                ({chapters.find((c) => c.sheet === currentSheet)?.titleTa})
              </span>
            )}
          </div>

          {/* Right Section: Standard View & Next Board */}
          <div className="flex items-center gap-2">
            {onSwitchToStandard && (
              <button
                type="button"
                onClick={onSwitchToStandard}
                className="hidden md:inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-[11px] font-bold font-tamil text-[#12304A] shadow-2xs transition-all cursor-pointer"
                title="Switch to Standard Scrolling Website"
              >
                <span>வழக்கமான பார்வை (Standard View)</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => turnToSheet(currentSheet + 1)}
              disabled={currentSheet >= totalSheets || isDragging}
              className={cn(
                "group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#12304A]/15 bg-white text-xs font-bold font-tamil transition-all shadow-2xs",
                currentSheet >= totalSheets || isDragging
                  ? "opacity-30 cursor-not-allowed"
                  : "hover:bg-[#13865C] hover:text-white hover:border-[#13865C] cursor-pointer"
              )}
              title="Next Board"
            >
              <span className="hidden sm:inline">Next Board &gt;</span>
              <span className="sm:hidden">அடுத்த &gt;</span>
              <ChevronRight className="w-4 h-4 text-[#13865C] group-hover:text-white transition-colors" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
 * FRONT COVER BOARD COMPONENT
 * ========================================================================= */
function CoverFront({ onOpen }: { onOpen: () => void }) {
  const [glare, setGlare] = useState({ x: 50, y: 30 });
  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setGlare({
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
        });
      }}
      className="relative w-full h-full p-8 sm:p-10 flex flex-col justify-between text-center preserve-3d"
    >
      {/* Cursor-following foil glare */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none mix-blend-soft-light transition-[background] duration-150"
        style={{
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,236,190,0.16), transparent 38%)`,
        }}
      />
      {/* Brass corners */}
      {["top-2 left-2", "top-2 right-2 rotate-90", "bottom-2 right-2 rotate-180", "bottom-2 left-2 -rotate-90"].map((pos) => (
        <span key={pos} aria-hidden="true" className={`absolute ${pos} w-7 h-7 border-t-2 border-l-2 border-[#C9A04E] rounded-tl-md opacity-80 pointer-events-none`} />
      ))}
      {/* Wax seal */}
      <div
        aria-hidden="true"
        className="absolute top-[44%] right-5 z-20 w-13 h-13 rounded-full book-wax-seal flex items-center justify-center -rotate-12 shadow-xl border border-red-950/40"
      >
        <span className="font-serif italic font-black text-xs text-[#FBE3D0] drop-shadow-sm tracking-wider">
          A.S.
        </span>
      </div>
      {/* Gold Ribbon bookmark */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-8 w-5 h-24 bg-[#B78B36] shadow-md z-10 book-ribbon [clip-path:polygon(0_0,100%_0,100%_100%,50%_80%,0_100%)]"
      />

      {/* Classic Double-Border Framing */}
      <div className="absolute inset-4 rounded-r-xl border border-[#B78B36]/60 pointer-events-none" />
      <div className="absolute inset-5 rounded-r-lg border border-[#B78B36]/30 pointer-events-none" />

      {/* Cover Header */}
      <div className="relative z-10 pt-2">
        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#B78B36] font-sans">
          Quarto Financial Edition · 2026
        </span>
        <div className="my-2.5 flex justify-center">
          <div className="book-foil-plate px-4 py-2.5 rounded-md">
            <img
              src={MP_LOGO}
              alt="Money Pechu"
              className="h-9 sm:h-10 w-auto object-contain drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]"
              draggable={false}
            />
          </div>
        </div>
        <p className="text-[11px] font-tamil text-slate-300">மணி பேச்சு பிரத்யேக நிதி நாளிதழ்</p>
      </div>

      {/* Cover Title */}
      <div className="relative z-10 space-y-2">
        <h2 className="text-2xl sm:text-3xl font-extrabold font-tamil leading-tight text-white drop-shadow-sm">
          பணம் பற்றிய தெளிவு.
          <span className="block text-[#10B981] text-xl sm:text-2xl mt-1">பக்கம் பக்கமாக.</span>
        </h2>
        <div className="w-10 h-0.5 bg-[#B78B36] mx-auto opacity-75" />
        <p className="font-tamil text-xs text-slate-300 leading-relaxed max-w-xs mx-auto">
          எளிய தமிழில் செய்திகள், நிதிப் பாடங்கள், சந்தைப் பார்வைகள்.
        </p>
      </div>

      {/* Cover Footer & Action */}
      <div className="relative z-10 pt-2 border-t border-white/10 space-y-2">
        <button
          type="button"
          onClick={onOpen}
          data-no-flip="true"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-linear-to-r from-[#13865C] via-[#10B981] to-[#0F6F4C] text-white text-xs sm:text-sm font-extrabold font-tamil hover:shadow-lg hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer border-t border-emerald-300/60"
        >
          <BookOpen className="w-4 h-4 text-emerald-200" />
          <span>வாசிக்கத் தொடங்குங்கள் (Open) -&gt;</span>
        </button>
        <p className="font-hand text-sm text-[#E9D3A1]/90 -rotate-2">
          அன்புடன், ஆனந்த் சீனிவாசன்
        </p>
        <p className="text-[10px] text-slate-400 font-sans">
          Edited by Anand Srinivasan &amp; Editorial Desk
        </p>
      </div>
    </div>
  );
}

/* =========================================================================
 * BACK COVER BOARD COMPONENT
 * ========================================================================= */
function CoverBack({ onRestart }: { onRestart: () => void }) {
  return (
    <div className="relative w-full h-full p-8 sm:p-10 flex flex-col justify-between text-center preserve-3d">
      <div className="absolute inset-4 rounded-l-xl border border-[#B78B36]/50 pointer-events-none" />

      <div className="relative z-10 pt-4">
        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#B78B36] font-sans">
          Statutory Disclosure
        </span>
        <h3 className="text-lg font-bold font-tamil text-white mt-2">
          நம்பிக்கை · வளர்ச்சி · செல்வம்
        </h3>
      </div>

      <div className="relative z-10 space-y-2 text-xs text-slate-300 font-tamil max-w-xs mx-auto leading-relaxed">
        <p>
          மணி பேச்சு தளத்தில் உள்ள அனைத்து கட்டுரைகளும், கால்குலேட்டர்களும் பொதுவான நிதி
          விழிப்புணர்விற்காக மட்டுமே வழங்கப்படுகின்றன.
        </p>
        <p className="text-[10px] text-slate-400 font-sans">
          Investment in securities market are subject to market risks. Read all the related documents
          carefully before investing.
        </p>
      </div>

      <div className="relative z-10 pt-3 border-t border-white/10">
        <button
          type="button"
          onClick={onRestart}
          data-no-flip="true"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/20 bg-white/10 text-white text-xs font-bold font-tamil hover:bg-white/20 transition-all cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-emerald-400" />
          <span>மீண்டும் முதல் பக்கத்திற்கு (Back to Cover)</span>
        </button>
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
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#13865C] font-sans">
          Chapter 01 · நாளிதழ் பார்வை
        </span>
        <span className="text-[10px] text-[#B78B36] font-serif font-bold">Issue #24</span>
      </div>

      <div className="space-y-1.5">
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

      <div className="text-xs sm:text-sm text-[#12304A]/85 font-tamil leading-relaxed space-y-2">
        <p>
          <span className="drop-cap-tamil">செ</span>ப்டம்பர் மாதத்துடன் முடிவடைந்த நடப்பு காலாண்டில்,
          இந்தியாவின் முன்னணி நுகர்பொருள் (FMCG) தயாரிப்பு நிறுவனங்கள் தங்களது விளம்பரச் செலவினங்களை
          குறிப்பிடத்தக்க அளவில் அதிகரித்துள்ளன.
        </p>
        <p className="hidden sm:block">
          "நிறுவனங்கள் மீண்டும் தங்களது பிராண்டுகளின் தெரிவுநிலையை வலுப்படுத்தத் தொடங்கியிருப்பது
          உள்நாட்டு பொருளாதாரத்தில் நுகர்வு சுழற்சி வேகம் பிடிப்பதற்கான தெளிவான அறிகுறி," என ஆனந்த்
          சீனிவாசன் குறிப்பிடுகிறார்.
        </p>
      </div>

      <div className="pt-1">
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
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#12304A]/70 font-sans">
          Market Pulse & Headlines
        </span>
        <span className="text-[10px] text-[#12304A]/50 font-mono">Delayed Data</span>
      </div>

      <div className="space-y-2.5">
        <div className="p-2.5 rounded-lg bg-black/2 border border-[#12304A]/8">
          <span className="text-[10px] font-bold text-[#13865C] font-sans">01 · GLOBAL MARKETS</span>
          <h4 className="font-tamil font-bold text-xs text-[#12304A] mt-0.5 leading-snug">
            கச்சா எண்ணெய் விலைச் சரிவினால் அமெரிக்க டவ் 1,100 புள்ளிகள் உயர்வு
          </h4>
        </div>

        <div className="p-2.5 rounded-lg bg-black/2 border border-[#12304A]/8">
          <span className="text-[10px] font-bold text-[#B78B36] font-sans">02 · CORPORATE</span>
          <h4 className="font-tamil font-bold text-xs text-[#12304A] mt-0.5 leading-snug">
            டாடா குழுமம்: என். சந்திரசேகரனும் மெஹ்லி மிஸ்திரியும் முக்கிய சந்திப்பு
          </h4>
        </div>

        <div className="p-2.5 rounded-lg bg-black/2 border border-[#12304A]/8">
          <span className="text-[10px] font-bold text-blue-700 font-sans">03 · RBI POLICY</span>
          <h4 className="font-tamil font-bold text-xs text-[#12304A] mt-0.5 leading-snug">
            ஆர்பிஐ ரெப்போ வட்டி விகிதம்: வீட்டுக் கடன் வாங்கியவர்களுக்கு எப்போது நிம்மதி?
          </h4>
        </div>
      </div>

      <div className="p-3 rounded-xl border border-[#B78B36]/30 bg-linear-to-br from-amber-50/40 via-white to-transparent">
        <div className="flex items-center justify-between text-[11px] font-bold mb-1.5">
          <span className="text-[#12304A] font-tamil">சந்தை நிலவரம் (Market Snapshot)</span>
          <span className="text-[10px] text-gray-400 font-mono">*Delayed</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 text-xs font-mono">
          <div className="flex justify-between p-1.5 rounded bg-white/80 border border-gray-100">
            <span className="text-gray-600">NIFTY:</span>
            <span className="font-bold text-emerald-700">24,480 (+0.58%)</span>
          </div>
          <div className="flex justify-between p-1.5 rounded bg-white/80 border border-gray-100">
            <span className="text-gray-600">தங்கம் 8g:</span>
            <span className="font-bold text-amber-700">₹62,480 (+0.68%)</span>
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

      <div className="space-y-1">
        <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-50 text-[#13865C] border border-emerald-200">
          Core Financial Foundation
        </span>
        <h2 className="text-xl sm:text-2xl font-bold font-tamil text-[#12304A] leading-snug">
          அவசரகால நிதி — குடும்பத்தின் முதல் கவசம்
        </h2>
      </div>

      <p className="text-xs sm:text-sm text-[#12304A]/85 font-tamil leading-relaxed">
        பெரும்பாலான நடுத்தரக் குடும்பங்கள் செய்யும் தவறு: அவசரகால நிதி சேர்க்கும் முன்பே பங்குச்
        சந்தையில் மொத்த பணத்தையும் முதலீடு செய்வது.
      </p>

      {/* The 50:30:20 Rule Breakdown Diagram */}
      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
        <h4 className="font-bold text-xs text-[#12304A] font-tamil">
          ஆனந்த் சீனிவாசன் 50 : 30 : 20 வரவு-செலவு விதி:
        </h4>
        <div className="space-y-1.5 text-xs font-tamil">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[#12304A]">50% தேவைகள் (Needs):</span>
            <span className="text-[11px] text-gray-500">வாடகை, மளிகை, EMI</span>
          </div>
          <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-[#12304A] w-1/2" />
          </div>

          <div className="flex items-center justify-between pt-0.5">
            <span className="font-bold text-[#B78B36]">30% விருப்பங்கள் (Wants):</span>
            <span className="text-[11px] text-gray-500">சுற்றுலா, பொழுதுபோக்கு</span>
          </div>
          <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-[#B78B36] w-[30%]" />
          </div>

          <div className="flex items-center justify-between pt-0.5">
            <span className="font-bold text-[#13865C]">20% முதலீடு (Savings):</span>
            <span className="text-[11px] text-emerald-800 font-bold">SIP, தங்கம்</span>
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
    <div className="space-y-3.5">
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#12304A]/70 font-sans">
          Knowledge Check · சுய பரிசோதனை
        </span>
        <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
      </div>

      <div className="p-3.5 rounded-xl bg-emerald-50/50 border border-emerald-200/80 space-y-2.5">
        <h4 className="font-bold text-xs sm:text-sm text-[#12304A] font-tamil leading-snug">
          ❓ கேள்வி: ஒரு குடும்பத்தின் மாதாந்திர செலவு ₹40,000 எனில், அவசரகால நிதியாக எவ்வளவு
          வைத்திருக்க வேண்டும்?
        </h4>

        {/* Options */}
        <div className="space-y-1.5" data-no-flip="true">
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
                "w-full text-left p-2 rounded-lg border text-xs font-tamil transition-all cursor-pointer",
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

        {/* Feedback */}
        {quizSelected !== null && (
          <div
            className={cn(
              "p-2.5 rounded-lg text-xs font-tamil mt-1",
              quizSelected === 1
                ? "bg-emerald-100 text-emerald-900 border border-emerald-300"
                : "bg-amber-100 text-amber-900 border border-amber-300"
            )}
          >
            {quizSelected === 1 ? (
              <p>
                ✅ <strong>மிகச் சரி!</strong> ₹40,000 x 6 மாதங்கள் = ₹2,40,000 அவசரகால நிதியாக
                இருக்க வேண்டும்.
              </p>
            ) : (
              <p>
                ⚠️ <strong>மறுபரிசீலனை செய்க:</strong> குறைந்தபட்சம் 6 மாத குடும்ப செலவான ₹2,40,000
                இருப்பது அவசியம்.
              </p>
            )}
          </div>
        )}
      </div>

      <div className="p-3 rounded-xl border border-gray-200 bg-white space-y-1.5">
        <h5 className="font-bold text-xs text-[#12304A] font-tamil">3 பொன்மொழிகள்:</h5>
        <ul className="text-[11px] text-gray-700 font-tamil space-y-1 list-disc pl-4">
          <li>அவசரகால நிதியை பங்குச் சந்தையில் போடாதீர்கள்.</li>
          <li>பணவீக்கத்தை விட அதிக வருமானம் தரும் முதலீடுகளைத் தேர்வு செய்யுங்கள்.</li>
        </ul>
      </div>
    </div>
  );
}

/* =========================================================================
 * SPREAD 3: SIP CALCULATOR (Chapter 3)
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
    <div className="space-y-3.5">
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#13865C] font-sans">
          Chapter 03 · திட்டமிடல்
        </span>
        <span className="text-[10px] text-[#B78B36] font-serif font-bold">Interactive Tool</span>
      </div>

      <div>
        <h2 className="text-xl font-bold font-tamil text-[#12304A] leading-snug">
          SIP கூட்டு வட்டி கால்குலேட்டர்
        </h2>
        <p className="text-[10px] text-gray-500 font-tamil mt-0.5">
          *கணக்கீடுகள் விளக்க நோக்கத்திற்காக மட்டுமே.
        </p>
      </div>

      {/* Sliders Container (Guarded against Page Drag) */}
      <div className="space-y-3" data-no-flip="true">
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

      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-xs font-tamil">
        <div className="flex justify-between">
          <span className="text-gray-600">நீங்கள் செலுத்தும் அசல்:</span>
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

      {/* Result Box */}
      <div className="p-4 rounded-xl bg-linear-to-br from-emerald-50/60 via-white to-transparent border border-emerald-200">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#13865C] font-tamil block">
          மதிப்பிடப்பட்ட முதிர்வுத் தொகை
        </span>
        <h3 className="text-2xl font-black text-[#12304A] mt-1 font-mono">
          {formatINR(sipFutureValue)}
        </h3>

        <div className="mt-3">
          <div className="h-2.5 w-full bg-gray-200 rounded-full overflow-hidden flex">
            <div
              style={{
                width: `${Math.round((sipTotalInvested / Math.max(1, sipFutureValue)) * 100)}%`,
              }}
              className="bg-[#12304A]"
            />
            <div
              style={{
                width: `${Math.round((sipReturns / Math.max(1, sipFutureValue)) * 100)}%`,
              }}
              className="bg-[#13865C]"
            />
          </div>
          <div className="flex justify-between text-[10px] text-gray-500 font-bold mt-1 font-tamil">
            <span>அசல் ({Math.round((sipTotalInvested / Math.max(1, sipFutureValue)) * 100)}%)</span>
            <span>லாபம் ({Math.round((sipReturns / Math.max(1, sipFutureValue)) * 100)}%)</span>
          </div>
        </div>
      </div>

      <div className="p-3 rounded-xl border border-gray-200 bg-white text-xs font-tamil leading-relaxed">
        <h4 className="font-bold text-[#12304A]">ஆனந்த் சீனிவாசன் 12x12x12 செல்வ விதி:</h4>
        <p className="text-gray-700 mt-1">
          "மாதம் ₹12,000, 12% வருமானம், 12 ஆண்டுகள் தொடர்ந்து முதலீடு செய்தால் நீங்கள் செலுத்திய
          அசலை விட வட்டி வருமானம் இருமடங்காகும்."
        </p>
      </div>
    </div>
  );
}

/* =========================================================================
 * SPREAD 4: EXPERT COLUMN (Chapter 4)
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

      <div className="flex items-center gap-3">
        <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-[#13865C] shrink-0 bg-gray-100 shadow-sm">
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
          <h3 className="text-base font-bold font-tamil text-[#12304A] mt-0.5">
            ஆனந்த் சீனிவாசன்
          </h3>
          <p className="text-[10px] text-gray-500 font-sans">Economist · 30+ Yrs Market Veteran</p>
        </div>
      </div>

      <blockquote className="p-3 rounded-xl border-l-4 border-[#13865C] bg-emerald-50/40 text-xs font-tamil text-[#12304A] italic leading-relaxed">
        "பணம் சம்பாதிப்பதை விட, சம்பாதித்த பணத்தை பணவீக்கத்திலிருந்து பாதுகாத்து வளரச் செய்வதே
        குடும்பத்தின் உண்மையான நிதி விடுதலை."
      </blockquote>
    </div>
  );
}

function Spread4Right() {
  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#12304A]/70 font-sans">
          Editorial Column
        </span>
        <span className="text-[10px] text-[#12304A]/50 font-mono">Asset Allocation</span>
      </div>

      <h3 className="text-base font-bold font-tamil text-[#12304A] leading-snug">
        "100 கழித்தல் வயது விதியை எவ்வாறு சரியாகப் பயன்படுத்துவது?"
      </h3>

      <div className="text-xs text-gray-700 font-tamil space-y-2 leading-relaxed">
        <p>
          உங்கள் வயதை 100-லிருந்து கழித்தால் வரும் சதவீதத்தை மட்டுமே ஈக்விட்டியிலும், மீதத்தை
          தங்கம் மற்றும் டெப்ட் ஃபண்டுகளிலும் வைத்திருக்க வேண்டும்.
        </p>
        <div className="p-2.5 rounded-lg bg-amber-50/60 border border-amber-200 text-amber-950 font-sans text-xs">
          <strong>30 வயது நபர்:</strong> 70% ஈக்விட்டி + 20% 24K தங்கம் + 10% வங்கி FD.
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
 * SPREAD 5: WATCH & LEARN (Chapter 5)
 * ========================================================================= */
function Spread5Left() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#13865C] font-sans">
          Chapter 05 · வீடியோ
        </span>
        <span className="text-[10px] text-rose-600 font-bold">YouTube Masterclass</span>
      </div>

      <h3 className="text-sm sm:text-base font-bold font-tamil text-[#12304A] leading-snug">
        2026-ல் தங்கம் வாங்கலாமா? விலை குறையுமா அல்லது கூடுமா?
      </h3>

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
          <div className="w-10 h-10 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <Play className="w-4 h-4 fill-current ml-0.5" />
          </div>
        </div>
        <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 text-white text-[9px] font-mono">
          18:42
        </span>
      </a>
    </div>
  );
}

function Spread5Right() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#12304A]/70 font-sans">
          More Video Lessons
        </span>
        <span className="text-[10px] text-gray-500 font-sans">Money Pechu</span>
      </div>

      <a
        href="https://www.youtube.com/@MoneyPechu"
        target="_blank"
        rel="noopener noreferrer"
        data-no-flip="true"
        className="flex gap-2.5 p-2 rounded-xl border border-gray-200 hover:border-[#13865C] transition-colors group cursor-pointer"
      >
        <div className="w-20 aspect-video rounded-lg overflow-hidden bg-slate-900 shrink-0 relative">
          <img
            src="/site-assets/1f9e2b10df111776.jpg"
            alt="Thumbnail"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div>
          <h4 className="font-bold text-xs font-tamil text-[#12304A] group-hover:text-[#13865C] leading-snug line-clamp-2">
            வீட்டுக் கடன் வாங்குபவர்கள் செய்யும் 5 தவறுகள்!
          </h4>
          <p className="text-[10px] text-gray-500 mt-0.5 font-sans">312K views</p>
        </div>
      </a>

      <a
        href="https://www.youtube.com/@MoneyPechu"
        target="_blank"
        rel="noopener noreferrer"
        data-no-flip="true"
        className="flex gap-2.5 p-2 rounded-xl border border-gray-200 hover:border-[#13865C] transition-colors group cursor-pointer"
      >
        <div className="w-20 aspect-video rounded-lg overflow-hidden bg-slate-900 shrink-0 relative">
          <img
            src="/site-assets/6f130b9ee27b089d.jpg"
            alt="Thumbnail"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div>
          <h4 className="font-bold text-xs font-tamil text-[#12304A] group-hover:text-[#13865C] leading-snug line-clamp-2">
            மாதம் ₹5,000 முதலீட்டில் ₹1 கோடி சாத்தியமா?
          </h4>
          <p className="text-[10px] text-gray-500 mt-0.5 font-sans">480K views</p>
        </div>
      </a>
    </div>
  );
}

/* =========================================================================
 * SPREAD 6: BOOKS & DISPATCH (Chapter 6)
 * ========================================================================= */
function Spread6Left() {
  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#13865C] font-sans">
          Chapter 06 · நூல்கள்
        </span>
        <span className="text-[10px] text-[#B78B36] font-serif font-bold">Author Books</span>
      </div>

      <div>
        <h3 className="text-base font-bold font-tamil text-[#12304A]">
          ஆனந்த் சீனிவாசன் அதிகாரப்பூர்வ நூல்கள்
        </h3>
        <p className="text-xs text-gray-600 font-tamil mt-0.5">
          அஞ்சல் மூலம் அனுப்பி வைக்கப்படும் அசல் வெளியீடுகள்.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs font-tamil" data-no-flip="true">
        <div className="p-2.5 rounded-xl border border-gray-200 bg-white">
          <span className="text-[9px] font-bold text-[#13865C] block">Bestseller</span>
          <h5 className="font-bold text-[#12304A] mt-0.5 line-clamp-1">எளிய தமிழில் பங்குச் சந்தை</h5>
          <p className="font-mono font-bold text-emerald-800 mt-0.5">₹399</p>
        </div>

        <div className="p-2.5 rounded-xl border border-gray-200 bg-white">
          <span className="text-[9px] font-bold text-[#B78B36] block">Popular</span>
          <h5 className="font-bold text-[#12304A] mt-0.5 line-clamp-1">பணப் புழக்கம்</h5>
          <p className="font-mono font-bold text-emerald-800 mt-0.5">₹349</p>
        </div>
      </div>

      <div className="pt-1 flex flex-wrap gap-2">
        <Link
          to="/books"
          data-no-flip="true"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#12304A] text-white text-xs font-bold font-tamil hover:bg-[#13865C] transition-colors"
        >
          <span>அனைத்து நூல்கள்</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          to="/books"
          hash="book-quiz"
          data-no-flip="true"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-100 text-[#13865C] border border-emerald-300 text-xs font-bold font-tamil hover:bg-emerald-200 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI வினாடி வினா</span>
        </Link>
      </div>
    </div>
  );
}

function Spread6Right() {
  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between border-b border-[#12304A]/10 pb-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#12304A]/70 font-sans">
          Newsletter & Links
        </span>
        <span className="text-[10px] text-[#13865C] font-bold">Stay Connected</span>
      </div>

      <div className="p-3.5 rounded-xl bg-linear-to-br from-emerald-50/50 via-white to-transparent border border-emerald-200 space-y-1.5">
        <h4 className="font-bold text-xs text-[#12304A] font-tamil">
          வாராந்திர நிதி மடல்கள் (Weekly Dispatch):
        </h4>
        <p className="text-[11px] text-gray-600 font-tamil leading-relaxed">
          பங்குச் சந்தை சுருக்கம் மற்றும் புதிய கட்டுரைகளை மின்னஞ்சலில் இலவசமாகப் பெறுங்கள்.
        </p>
        <Link
          to="/pricing"
          data-no-flip="true"
          className="inline-block text-xs font-bold text-[#13865C] hover:underline font-tamil mt-1"
        >
          <span>சந்தாதாரராக இணைய (Join Readers) &rarr;</span>
        </Link>
      </div>

      <div className="pt-2 border-t border-gray-100 grid grid-cols-2 gap-1.5 text-xs font-tamil text-gray-700">
        <Link to="/national-news" className="hover:text-[#13865C]">
          • உள்நாட்டு செய்திகள்
        </Link>
        <Link to="/international-news" className="hover:text-[#13865C]">
          • சர்வதேச வணிகம்
        </Link>
      </div>
    </div>
  );
}
