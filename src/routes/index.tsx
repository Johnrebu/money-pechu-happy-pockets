import React, { useState, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import { ModernNavbar } from "@/components/brand/ModernNavbar";
import { LiveMarketBar } from "@/components/brand/LiveMarketBar";
import { EditorialNewsSection } from "@/components/brand/EditorialNewsSection";
import { UnifiedWealthCalculator } from "@/components/brand/UnifiedWealthCalculator";
import { MarketInsightsSection } from "@/components/brand/MarketInsightsSection";
import { AboutMissionSection } from "@/components/brand/AboutMissionSection";
import { NewsletterLightSection } from "@/components/brand/NewsletterLightSection";
import { ModernLightFooter } from "@/components/brand/ModernLightFooter";
import { ArticleReaderModal } from "@/components/brand/ArticleReaderModal";
import { MoneyPechuQuartoBook } from "@/components/book/MoneyPechuQuartoBook";
import { SpotlightSearchModal } from "@/components/brand/SpotlightSearchModal";
import { MarketInfoModal } from "@/components/brand/MarketInfoModal";
import { articlesData, type Article } from "@/data/articles";

const LANG_STORAGE_KEY = "mp_lang";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Money Pechu | தமிழ் நிதி இதழியல் & முதலீட்டுக் கல்வி" },
      {
        name: "description",
        content:
          "Independent financial journalism and practical wealth literacy in Tamil and English. Live market briefs, SIP calculators, and Anand Srinivasan's books.",
      },
      { property: "og:title", content: "Money Pechu — Financial Literacy & Market Journalism" },
      {
        property: "og:description",
        content: "Trust. Growth. Wealth. Clear financial journalism in Tamil and English.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: IndexPage,
});

export function IndexPage() {
  const [viewMode, setViewMode] = useState<"standard" | "book">("standard");
  const [lang, setLang] = useState<"ta" | "en">("ta");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [marketModalOpen, setMarketModalOpen] = useState(false);

  // Hydrate persisted language preference and sync <html lang>
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "en" || saved === "ta") {
        setLang(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  // Global keyboard shortcut: "/" or "Cmd/Ctrl+K" for Spotlight Search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        (e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key === "k")) &&
        !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleLang = () => setLang((prev) => (prev === "ta" ? "en" : "ta"));

  if (viewMode === "book") {
    return (
      <div className="min-h-screen bg-[#F5F2EA] text-[#12304A] selection:bg-emerald-100 selection:text-emerald-900 font-sans">
        <MoneyPechuQuartoBook
          onOpenArticle={(articleId) => {
            const found = articlesData.find((a) => a.id === articleId) ?? articlesData[0] ?? null;
            setSelectedArticle(found);
          }}
          onSwitchToStandard={() => setViewMode("standard")}
        />
        <ArticleReaderModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
        <SpotlightSearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectArticle={(a) => setSelectedArticle(a)}
        />
        <MarketInfoModal isOpen={marketModalOpen} onClose={() => setMarketModalOpen(false)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#142333] selection:bg-emerald-100 selection:text-emerald-900 font-sans">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#C9A227] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#0E1A16]"
      >
        {lang === "ta" ? "முக்கியப் பகுதிக்குச் செல்ல" : "Skip to main content"}
      </a>

      {/* 1. Sticky Editorial Navbar */}
      <ModernNavbar
        lang={lang}
        onToggleLang={toggleLang}
        onSearchClick={() => setSearchOpen(true)}
      />

      <main id="main-content">
        {/* 2. Dark Cinematic Editorial Hero */}
        <section
          aria-label={lang === "ta" ? "முகப்பு அறிமுகம்" : "Hero"}
          className="relative overflow-hidden bg-linear-to-br from-[#0E1A16] via-[#11201B] to-[#14251F] text-[#F5F0E1]"
        >
          {/* Subtle radial depth glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 75% 35%, rgba(201,162,39,0.14), transparent 48%), radial-gradient(circle at 18% 80%, rgba(19,134,92,0.18), transparent 50%)",
            }}
          />

          <div className="relative z-10 mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
              {/* Left Copy Column (~55%) */}
              <div className="w-full lg:w-[54%] space-y-6">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#C9A227]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {lang === "ta"
                      ? "நம்பிக்கை · வளர்ச்சி · செல்வம்"
                      : "TRUST · GROWTH · WEALTH"}
                  </span>
                </p>

                <h1
                  className={
                    lang === "ta"
                      ? "font-tamil text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F5F0E1] leading-[1.35]"
                      : "font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#F5F0E1] leading-[1.12]"
                  }
                >
                  {lang === "ta" ? (
                    <>
                      பணத்தைப் புரிந்துகொள்ள{" "}
                      <span className="text-[#C9A227]">எளிமையான வழி</span>
                    </>
                  ) : (
                    <>
                      Clarity on Wealth,{" "}
                      <span className="text-[#C9A227]">Every Single Day</span>
                    </>
                  )}
                </h1>

                <p
                  className={
                    lang === "ta"
                      ? "font-tamil text-base sm:text-lg text-stone-300 leading-[1.7] max-w-xl"
                      : "font-sans text-base sm:text-lg text-stone-300 leading-relaxed max-w-xl"
                  }
                >
                  {lang === "ta"
                    ? "சுயாதீனமான நிதி இதழியல், தினசரி சந்தை ஆய்வுகள் மற்றும் நடுத்தரக் குடும்பங்களுக்கான நீண்டகால முதலீட்டு வழிகாட்டல்."
                    : "Unbiased financial journalism, daily market briefs, and long-term wealth education by Anand Srinivasan."}
                </p>

                {/* Primary Gold CTA + Ghost Gold-Border CTA + Text Link */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setViewMode("book");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-2 rounded-[12px] bg-[#C9A227] px-6 py-3.5 text-sm font-extrabold text-[#0E1A16] shadow-md transition-all hover:bg-[#D9B43A] hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E1A16]"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span className={lang === "ta" ? "font-tamil" : "font-sans"}>
                      {lang === "ta" ? "நாளிதழைப் படிக்க" : "Read Journal"}
                    </span>
                  </button>

                  <a
                    href="#wealth-calculator"
                    className="inline-flex items-center gap-2 rounded-[12px] border border-[#C9A227]/70 bg-transparent px-6 py-3.5 text-sm font-bold text-[#F5F0E1] transition-all hover:border-[#C9A227] hover:bg-[#C9A227]/10 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227]"
                  >
                    <span className={lang === "ta" ? "font-tamil" : "font-sans"}>
                      {lang === "ta" ? "கருவிகளைப் பார்க்க" : "Explore Tools"}
                    </span>
                  </a>

                  <Link
                    to="/national-news"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-300 hover:text-[#C9A227] transition-colors focus-visible:outline-none focus-visible:underline"
                  >
                    <span className={lang === "ta" ? "font-tamil" : "font-sans"}>
                      {lang === "ta" ? "சமீபத்திய செய்திகள்" : "Latest News"}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                {/* Editorial Trust Strip */}
                <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 text-xs">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#C9A227] shrink-0" aria-hidden="true" />
                    <span className="font-semibold text-stone-200">
                      {lang === "ta" ? "நடுநிலை ஆய்வு" : "Unbiased Research"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-[#C9A227] shrink-0" aria-hidden="true" />
                    <span className="font-semibold text-stone-200">
                      {lang === "ta" ? "நீண்டகால வளர்ச்சி" : "Long-Term Focus"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-[#C9A227] shrink-0" aria-hidden="true" />
                    <span className="font-semibold text-stone-200">
                      {lang === "ta" ? "50,000+ வாசகர்கள்" : "50,000+ Readers"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Visual Anchor (~42% width): 24K Gold Bullion & Editorial Balance */}
              <div className="w-full lg:w-[43%]">
                <div className="overflow-hidden rounded-[12px] border border-[#C9A227]/30 bg-[#0A1410] shadow-2xl">
                  <img
                    src="/site-assets/4a1614f8ea559a40.webp"
                    alt={
                      lang === "ta"
                        ? "24 காரட் தங்கக் காசுகள் மற்றும் நிதித் தராசு"
                        : "24K fine gold bullion bars, gold coins, and editorial brass balance scale"
                    }
                    width={640}
                    height={360}
                    loading="eager"
                    className="aspect-video w-full object-cover"
                  />
                  <div className="flex items-center justify-between border-t border-white/10 px-4 py-3 text-xs">
                    <span className="font-mono uppercase tracking-wider text-[#C9A227]">
                      {lang === "ta" ? "24K தங்கம் & சந்தை" : "24K GOLD & BULLION"}
                    </span>
                    <span className="font-mono text-stone-300">Money Pechu Desk</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Live Markets Ticker (Below Hero) */}
        <LiveMarketBar lang={lang} onOpenMarketModal={() => setMarketModalOpen(true)} />

        {/* 4. Canonical Editorial News Section (1 Featured + Compact List) */}
        <EditorialNewsSection lang={lang} />

        {/* 5. Canonical Tabbed Wealth Calculator (SIP / Lump Sum / Goal) */}
        <UnifiedWealthCalculator lang={lang} />

        {/* 6. Market Insights & Guarded Bullion Snapshot */}
        <MarketInsightsSection />

        {/* 7. About & Newsletter */}
        <AboutMissionSection />
        <NewsletterLightSection />
      </main>

      <ModernLightFooter />

      <ArticleReaderModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
      <SpotlightSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectArticle={(a) => setSelectedArticle(a)}
      />
      <MarketInfoModal isOpen={marketModalOpen} onClose={() => setMarketModalOpen(false)} />
    </div>
  );
}
