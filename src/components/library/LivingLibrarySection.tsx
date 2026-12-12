import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { BookOpen, ChevronLeft, ChevronRight, Compass, Library, Sparkles } from "lucide-react";
import {
  LIBRARY_SECTIONS,
  articleSlugKey,
  matchesLibrarySection,
  useLibraryArticles,
  type LibraryArticle,
  type LibrarySection,
} from "@/lib/wordpress";
import { BookCoverCard } from "@/components/library/BookCoverCard";
import { usePrefersReducedMotion } from "@/hooks/useVisualEffects";
import { cn } from "@/lib/utils";

const LIBRARY_STATE_KEY = "mp_living_library_state_v1";

interface SavedLibraryState {
  sectionId: string;
  scrollY: number;
}

export function LivingLibrarySection() {
  const navigate = useNavigate();
  const reducedMotion = usePrefersReducedMotion();
  const { data } = useLibraryArticles();
  const articles = data.articles;

  const [activeSection, setActiveSection] = useState<string>("all");
  const [hoveredSection, setHoveredSection] = useState<LibrarySection | null>(null);
  const [pickingUp, setPickingUp] = useState<{
    article: LibraryArticle;
    rect: DOMRect;
    expanded: boolean;
  } | null>(null);
  const shelfNavRef = useRef<HTMLDivElement>(null);

  // Restore previous library section & scroll position when returning from an article
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = sessionStorage.getItem(LIBRARY_STATE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as SavedLibraryState;
      if (saved.sectionId) setActiveSection(saved.sectionId);
      if (typeof saved.scrollY === "number" && saved.scrollY > 0) {
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: saved.scrollY, behavior: "auto" });
        });
      }
      sessionStorage.removeItem(LIBRARY_STATE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  const currentSectionObj =
    hoveredSection ?? LIBRARY_SECTIONS.find((s) => s.id === activeSection) ?? LIBRARY_SECTIONS[0]!;

  const shelfArticles = useMemo(() => {
    return articles.filter((art) => matchesLibrarySection(art, activeSection));
  }, [articles, activeSection]);
  const isComingSoonAisle =
    shelfArticles.length === 0 && (activeSection === "economy" || activeSection === "real-estate");

  const featuredArticle = shelfArticles[0];
  const restShelfArticles = shelfArticles.slice(1);

  const handlePickUp = (article: LibraryArticle, rect: DOMRect) => {
    if (typeof window !== "undefined") {
      try {
        sessionStorage.setItem(
          LIBRARY_STATE_KEY,
          JSON.stringify({
            sectionId: activeSection,
            scrollY: window.scrollY,
          } satisfies SavedLibraryState),
        );
      } catch {
        // ignore storage errors
      }
    }

    const slugParam = articleSlugKey(article.slug);

    if (reducedMotion) {
      navigate({ to: "/article/$slug", params: { slug: slugParam } });
      return;
    }

    setPickingUp({ article, rect, expanded: false });
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setPickingUp((prev) => (prev ? { ...prev, expanded: true } : null));
      });
    });

    window.setTimeout(() => {
      navigate({ to: "/article/$slug", params: { slug: slugParam } });
    }, 320);
  };

  const scrollShelves = (dir: "left" | "right") => {
    if (!shelfNavRef.current) return;
    shelfNavRef.current.scrollBy({
      left: dir === "left" ? -260 : 260,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="living-library"
      aria-label="The Living Financial Library"
      className="relative overflow-hidden border-b border-[#E5DEC9] bg-linear-to-b from-[#FBF9F4] via-[#F5F1E6] to-[#F9F8F4] py-14 sm:py-20"
    >
      {/* Subtle architectural paper grain & warm ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 12%, rgba(57,181,74,0.08), transparent 42%), radial-gradient(circle at 82% 18%, rgba(212,175,55,0.10), transparent 45%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Library Entrance Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFD8C6]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-white/85 px-3.5 py-1 text-xs font-bold text-[#13865C] shadow-2xs">
              <Library className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="font-tamil">நிதி அறிவு நூலகம்</span>
              <span className="text-stone-300">•</span>
              <span className="font-sans tracking-wide text-[#1E293B]">
                The Living Financial Library
              </span>
            </div>

            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#1E293B] leading-[1.15]">
              Discover today&apos;s financial stories.
            </h2>
            <p className="mt-2 font-tamil text-sm sm:text-base text-slate-600 leading-relaxed">
              ஒவ்வொரு செய்தியும் ஒரு புத்தகம் — பிரிவுகளைப் பார்வையிட்டு, உங்களுக்குத் தேவையான பொருளாதாரக் கதையை
              எடுத்துப் படியுங்கள்.
            </p>
          </div>

          {/* Live CMS Status & Shelf Count */}
          <div className="flex items-center gap-3 self-start lg:self-end">
            <div className="rounded-xl border border-[#DFD8C6] bg-white/80 px-4 py-2.5 text-xs shadow-2xs">
              <div className="flex items-center gap-2 font-semibold text-[#1E293B]">
                <span className="h-2 w-2 rounded-full bg-[#39B54A]" />
                <span>
                  {data.source === "wordpress" ? "WordPress Live Shelf" : "Editorial Archive Shelf"}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] font-mono text-slate-500">
                {isComingSoonAisle
                  ? `Coming Soon · ${currentSectionObj.shelfCode}`
                  : `${shelfArticles.length} Volumes in ${currentSectionObj.shelfCode}`}
              </p>
            </div>
          </div>
        </div>

        {/* Horizontal Library Sections Navigator */}
        <div className="mt-7">
          <div className="flex items-center justify-between gap-4 mb-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500">
              <Compass className="w-3.5 h-3.5 text-[#13865C]" />
              <span>Library Aisles &amp; Sections</span>
            </div>

            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollShelves("left")}
                aria-label="Scroll library sections left"
                className="p-1.5 rounded-full border border-[#DFD8C6] bg-white text-slate-600 hover:text-[#1E293B] hover:border-slate-400 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollShelves("right")}
                aria-label="Scroll library sections right"
                className="p-1.5 rounded-full border border-[#DFD8C6] bg-white text-slate-600 hover:text-[#1E293B] hover:border-slate-400 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={shelfNavRef}
            role="tablist"
            aria-label="Financial Library Sections"
            className="-mx-4 flex snap-x snap-mandatory items-stretch gap-2.5 overflow-x-auto overscroll-x-contain px-4 pb-3 scroll-smooth scrollbar-none sm:mx-0 sm:px-0"
          >
            {LIBRARY_SECTIONS.map((sec) => {
              const isSelected = activeSection === sec.id;
              const count = articles.filter((a) => matchesLibrarySection(a, sec.id)).length;
              return (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSection(sec.id)}
                  onMouseEnter={() => setHoveredSection(sec)}
                  onMouseLeave={() => setHoveredSection(null)}
                  onFocus={() => setHoveredSection(sec)}
                  onBlur={() => setHoveredSection(null)}
                  className={cn(
                    "group min-h-11 shrink-0 snap-start rounded-xl border px-4 py-2.5 text-left transition-all cursor-pointer",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39B54A]",
                    isSelected
                      ? "bg-[#1E293B] text-white border-[#1E293B] shadow-md -translate-y-0.5"
                      : "bg-white/90 text-[#1E293B] border-[#DFD8C6] hover:border-[#39B54A]/60 hover:bg-white",
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={cn(
                        "text-[10px] font-mono tracking-widest",
                        isSelected ? "text-emerald-300" : "text-slate-400",
                      )}
                    >
                      {sec.shelfCode}
                    </span>
                    <span
                      className={cn(
                        "whitespace-nowrap rounded-full px-1.5 py-0.5 text-[10px] font-mono font-bold",
                        isSelected ? "bg-white/15 text-white" : "bg-stone-100 text-slate-600",
                      )}
                    >
                      {count === 0 && (sec.id === "economy" || sec.id === "real-estate")
                        ? "Coming Soon"
                        : count}
                    </span>
                  </div>
                  <p className="mt-1 font-tamil text-xs sm:text-sm font-bold whitespace-nowrap">
                    {sec.labelTa}
                  </p>
                  <p
                    className={cn(
                      "text-[11px] font-sans whitespace-nowrap",
                      isSelected ? "text-stone-300" : "text-slate-500",
                    )}
                  >
                    {sec.labelEn}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Section Description Placard (updates on hover or selection) */}
          <div className="mt-2 rounded-xl border border-[#E5DEC9] bg-white/75 backdrop-blur-xs px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-start sm:items-center gap-2.5">
              <span
                className="mt-1 sm:mt-0 h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: currentSectionObj.accent }}
              />
              <div>
                <p className="font-tamil text-xs sm:text-sm font-semibold text-[#1E293B]">
                  {currentSectionObj.descriptionTa}
                </p>
                <p className="text-[11px] text-slate-500 font-sans">
                  {currentSectionObj.descriptionEn}
                </p>
              </div>
            </div>
            <span className="text-[11px] font-mono text-slate-400 shrink-0">
              Click any cover to open &amp; read
            </span>
          </div>
        </div>

        {/* Bookshelf Display */}
        {shelfArticles.length > 0 ? (
          <div className="mt-10 space-y-10">
            {/* Shelf 1: Featured Special Edition + First Trio */}
            <div className="relative">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
                {featuredArticle && (
                  <div className="lg:col-span-5 flex">
                    <BookCoverCard
                      article={{ ...featuredArticle, variant: "featured" }}
                      onPickUp={handlePickUp}
                      isPickingUp={pickingUp?.article.id === featuredArticle.id}
                      isDimmed={Boolean(pickingUp && pickingUp.article.id !== featuredArticle.id)}
                    />
                  </div>
                )}

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {restShelfArticles.slice(0, 2).map((art) => (
                    <BookCoverCard
                      key={art.id}
                      article={art}
                      onPickUp={handlePickUp}
                      isPickingUp={pickingUp?.article.id === art.id}
                      isDimmed={Boolean(pickingUp && pickingUp.article.id !== art.id)}
                    />
                  ))}
                </div>
              </div>

              {/* Architectural wooden/stone shelf ledge on desktop */}
              <div
                aria-hidden="true"
                className="hidden lg:block mt-4 h-3 w-full rounded-full bg-linear-to-b from-[#DDD4C0] to-[#C8BCA4] shadow-[0_8px_16px_-6px_rgba(30,41,59,0.25)]"
              />
            </div>

            {/* Shelf 2: Remaining Editions */}
            {restShelfArticles.length > 2 && (
              <div className="relative">
                <div className="flex items-center gap-2 mb-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>More Volumes on This Shelf</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {restShelfArticles.slice(2, 6).map((art) => (
                    <BookCoverCard
                      key={art.id}
                      article={art}
                      onPickUp={handlePickUp}
                      isPickingUp={pickingUp?.article.id === art.id}
                      isDimmed={Boolean(pickingUp && pickingUp.article.id !== art.id)}
                    />
                  ))}
                </div>
                <div
                  aria-hidden="true"
                  className="hidden lg:block mt-4 h-3 w-full rounded-full bg-linear-to-b from-[#DDD4C0] to-[#C8BCA4] shadow-[0_8px_16px_-6px_rgba(30,41,59,0.25)]"
                />
              </div>
            )}
          </div>
        ) : isComingSoonAisle ? (
          <div className="mt-10 rounded-2xl border border-dashed border-[#C8DCCB] bg-white/70 px-6 py-12 text-center">
            <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-[#13865C]">
              Coming Soon · விரைவில்
            </span>
            <p className="mt-3 text-sm font-semibold text-[#1E293B]">
              This aisle is being prepared for the library.
            </p>
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-[#D6CEBA] bg-white/60 py-14 text-center">
            <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="mt-3 font-tamil text-sm text-slate-600">
              இந்தப் பிரிவில் தற்சமயம் புத்தகங்கள் இல்லை.
            </p>
            <button
              type="button"
              onClick={() => setActiveSection("all")}
              className="mt-3 text-xs font-bold text-[#13865C] hover:underline cursor-pointer"
            >
              முழு நூலகத்தையும் பார்க்க (View All Shelves)
            </button>
          </div>
        )}
      </div>

      {/* Pick-Up-A-Book Shared Expansion Transition Overlay */}
      {pickingUp && !reducedMotion && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-50 pointer-events-none transition-colors duration-300"
          style={{
            backgroundColor: pickingUp.expanded
              ? "rgba(250, 248, 243, 0.96)"
              : "rgba(250, 248, 243, 0)",
          }}
        >
          <div
            className="fixed overflow-hidden rounded-xl bg-white shadow-2xl border border-[#DFD8C6] transition-all duration-300 ease-out flex flex-col justify-center items-center p-6 text-center"
            style={
              pickingUp.expanded
                ? {
                    left: "50%",
                    top: "50%",
                    width: "min(92vw, 760px)",
                    height: "min(84vh, 620px)",
                    transform: "translate(-50%, -50%) scale(1)",
                    opacity: 1,
                  }
                : {
                    left: `${pickingUp.rect.left}px`,
                    top: `${pickingUp.rect.top}px`,
                    width: `${pickingUp.rect.width}px`,
                    height: `${pickingUp.rect.height}px`,
                    transform: "translate(0, 0) scale(1)",
                    opacity: 0.95,
                  }
            }
          >
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#13865C]">
              Opening Volume · {pickingUp.article.editionNumber}
            </span>
            <h3 className="mt-3 font-tamil text-xl sm:text-2xl font-bold text-[#1E293B] max-w-xl">
              {pickingUp.article.title}
            </h3>
          </div>
        </div>
      )}
    </section>
  );
}
