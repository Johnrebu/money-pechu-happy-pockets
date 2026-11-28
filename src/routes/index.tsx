import React, { useState, useEffect, Suspense } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  PlayCircle,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  BookOpen,
  Box,
  Compass,
  Clock,
  User,
  Filter,
  CheckCircle2,
  ChevronRight,
  Flame,
} from "lucide-react";
import { ModernNavbar } from "@/components/brand/ModernNavbar";
import { LiveMarketBar } from "@/components/brand/LiveMarketBar";
import { Hero3DCanvas } from "@/components/brand/Hero3DCanvas";
import { MoneyBasicsGrid } from "@/components/brand/MoneyBasicsGrid";
import { InteractiveFinancialTools } from "@/components/brand/InteractiveFinancialTools";
import { MarketInsightsSection } from "@/components/brand/MarketInsightsSection";
import { ExplainerVideoSection } from "@/components/brand/ExplainerVideoSection";
import { FeaturedGuidesHorizontal } from "@/components/brand/FeaturedGuidesHorizontal";
import { AboutMissionSection } from "@/components/brand/AboutMissionSection";
import { NewsletterLightSection } from "@/components/brand/NewsletterLightSection";
import { ModernLightFooter } from "@/components/brand/ModernLightFooter";
import { TiltCard3D } from "@/components/brand/TiltCard3D";
import { Viewer360 } from "@/components/brand/Viewer360";
import { Scroll3DShowcase } from "@/components/brand/Scroll3DShowcase";
import { ArticleReaderModal } from "@/components/brand/ArticleReaderModal";
import { FinancialJournalBook } from "@/components/book/FinancialJournalBook";
import { MoneyPechuQuartoBook } from "@/components/book/MoneyPechuQuartoBook";
import { HeroBullBear3D } from "@/components/brand/HeroBullBear3D";
import { InteractiveWealthHeroCard } from "@/components/brand/InteractiveWealthHeroCard";
import { SpotlightSearchModal } from "@/components/brand/SpotlightSearchModal";
import { FinancialAIToolsSuite } from "@/components/brand/FinancialAIToolsSuite";
import { MarketInfoModal } from "@/components/brand/MarketInfoModal";
import { VideoPreviewModal, type VideoData } from "@/components/brand/VideoPreviewModal";
import { FloatingMarketGlassWidget } from "@/components/brand/FloatingMarketGlassWidget";
import { LiquidLogoIntro } from "@/components/brand/LiquidLogoIntro";
import { articlesData, type Article } from "@/data/articles";
import {
  MoneyPechuStoryRail,
  articleToStoryItem,
  type StoryItem,
} from "@/components/ui/money-pechu-story-rail";
import { LivingLibrarySection } from "@/components/library/LivingLibrarySection";

const HeroR3FMarketScene = React.lazy(() =>
  import("@/components/brand/HeroR3FMarketScene").then((m) => ({ default: m.HeroR3FMarketScene }))
);
const HeroShaderGradient = React.lazy(() =>
  import("@/components/brand/HeroShaderGradient").then((m) => ({ default: m.HeroShaderGradient }))
);
import { booksData } from "@/data/books";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Money Pechu | தமிழ் நிதி இதழியல் & முதலீட்டுக் கல்வி" },
      {
        name: "description",
        content:
          "Clear, practical financial literacy in Tamil for every generation. Domestic and global market news, SIP calculators, and Anand Srinivasan's bestselling books.",
      },
      { property: "og:title", content: "Money Pechu — Tamil Financial Literacy & Investment News" },
      {
        property: "og:description",
        content:
          "பணத்தை புரிந்துகொள்ள எளிமையான வழி. Trust. Growth. Wealth for every Tamil family.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: IndexPage,
});

export function IndexPage() {
  const [viewMode, setViewMode] = useState<"book" | "standard">(() => {
    if (typeof window !== "undefined") {
      try {
        if (sessionStorage.getItem("mp_living_library_state_v1")) return "standard";
      } catch {
        // ignore
      }
    }
    return "book";
  });
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchOpen, setSearchOpen] = useState(false);
  const [marketModalOpen, setMarketModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<VideoData | null>(null);
  const [showLiquidIntro, setShowLiquidIntro] = useState(false);

  // Global keyboard shortcut: Press "/" or "Cmd+K" / "Ctrl+K" to open Spotlight Search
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

  const [leadStory, ...otherArticles] = articlesData;

  const storyRailItems: StoryItem[] = articlesData.map((art, idx) => {
    const marketLabels: Record<string, { label: string; badge: "bull" | "bear" | "neutral" | "gold" }> = {
      "1": { label: "+2.4% FMCG", badge: "bull" },
      "2": { label: "+1,100 pts Dow", badge: "bull" },
      "3": { label: "Corporate Pulse", badge: "neutral" },
      "4": { label: "+0.68% Gold", badge: "gold" },
      "5": { label: "Buffett Buybacks", badge: "neutral" },
      "6": { label: "Muhurat Special", badge: "bull" },
      "7": { label: "+₹4.25L Cr Retail", badge: "bull" },
    };
    const extra = marketLabels[art.id];
    const overrides: Partial<StoryItem> = {
      isPremium: idx === 4 || idx === 1,
    };
    if (extra) {
      overrides.marketLabel = extra.label;
      overrides.badgeType = extra.badge;
    }
    return articleToStoryItem(art, overrides);
  });

  const categories = [
    { id: "All", labelTa: "அனைத்தும்", labelEn: "All" },
    { id: "Stocks", labelTa: "பங்குச் சந்தை", labelEn: "Stocks" },
    { id: "Mutual Funds", labelTa: "மியூச்சுவல் ஃபண்ட்", labelEn: "Mutual Funds" },
    { id: "Insurance", labelTa: "காப்பீடு", labelEn: "Insurance" },
    { id: "Economy", labelTa: "பொருளாதாரம்", labelEn: "Economy" },
    { id: "Global Markets", labelTa: "உலகச் சந்தை", labelEn: "Global" },
    { id: "Personal Finance", labelTa: "தனிநபர் நிதி", labelEn: "Personal Finance" },
  ];

  const filteredNews = otherArticles.filter((item) => {
    if (activeCategory === "All") return true;
    if (activeCategory === "Stocks") return item.category.toLowerCase().includes("stock") || item.category.toLowerCase().includes("corporate");
    if (activeCategory === "Mutual Funds") return item.category.toLowerCase().includes("mutual") || item.category.toLowerCase().includes("invest");
    if (activeCategory === "Insurance") return item.category.toLowerCase().includes("insurance");
    if (activeCategory === "Economy") return item.category.toLowerCase().includes("economy") || item.isDomestic;
    if (activeCategory === "Global Markets") return !item.isDomestic || item.category.toLowerCase().includes("global");
    if (activeCategory === "Personal Finance") return item.category.toLowerCase().includes("finance") || item.category.toLowerCase().includes("tax");
    return true;
  });

  if (viewMode === "book") {
    return (
      <div className="min-h-screen bg-[#F5F2EA] text-[#12304A] selection:bg-emerald-100 selection:text-emerald-900 font-sans">
        <MoneyPechuQuartoBook
          onOpenArticle={(articleId) => {
            const found = articlesData.find((a) => a.id === articleId) ?? (articlesData[0] || null);
            setSelectedArticle(found);
          }}
          onSwitchToStandard={() => setViewMode("standard")}
        />

        {/* Article Reader Modal */}
        <ArticleReaderModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
        />

        {/* Spotlight Command Palette Modal */}
        <SpotlightSearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectArticle={(a) => setSelectedArticle(a)}
        />

        {/* Market Info Modal */}
        <MarketInfoModal
          isOpen={marketModalOpen}
          onClose={() => setMarketModalOpen(false)}
        />

        {/* Video Preview Modal */}
        <VideoPreviewModal
          video={selectedVideo}
          onClose={() => setSelectedVideo(null)}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9F9F9] text-[#1E293B] selection:bg-emerald-100 selection:text-emerald-900 font-sans">
      {/* Floating Pill Button to switch back to Book View from anywhere */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          type="button"
          onClick={() => {
            setViewMode("book");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#13865C] text-white shadow-xl hover:shadow-2xl hover:bg-[#0F6F4C] border border-white/50 transition-all cursor-pointer group"
          title="புத்தக வடிவம் (Read Financial Journal Book)"
        >
          <BookOpen className="w-4 h-4 text-emerald-100 group-hover:scale-110 transition-transform" />
          <span className="font-tamil font-bold text-xs">நிதி நாளிதழ் (Book View)</span>
        </button>
      </div>

      {/* Liquid Glass Floating Market Snapshot Widget */}
      <FloatingMarketGlassWidget onOpenMarketModal={() => setMarketModalOpen(true)} />

      {/* Optional Liquid Metal Brand Logo Reveal */}
      <LiquidLogoIntro
        isOpen={showLiquidIntro}
        onComplete={() => setShowLiquidIntro(false)}
      />

      {/* 1. Sticky Glass Navbar with Ivory Light Blur & Scroll Progress Bar */}
      <ModernNavbar
        onSearchClick={() => setSearchOpen(true)}
        onToggleJournal={() => setViewMode("book")}
      />

      {/* 2. Live Market Ticker with NIFTY, SENSEX, USD/INR, Gold, Bitcoin, and Top Movers */}
      <LiveMarketBar onOpenMarketModal={() => setMarketModalOpen(true)} />

      <main id="main-content">
        {/* 3. Hero Section: Shader Gradient Backdrop + R3F 3D Financial Visual */}
        <section className="relative overflow-hidden pt-8 pb-16 lg:py-20 border-b border-[#E5E5DF] bg-white">
          {/* Animated Shader Gradient Background (Client-Lazy + CSS Fallback) */}
          <Suspense fallback={null}>
            <HeroShaderGradient variant="hero" />
          </Suspense>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Official Brand Headline, Subhead, CTAs & Trust Marks */}
              <div className="lg:col-span-7 space-y-6 text-left">
                {/* Brand Badge + Optional Liquid Logo Intro Trigger */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50/90 text-[#39B54A] text-xs font-bold border border-emerald-200 shadow-2xs">
                    <Sparkles className="w-3.5 h-3.5 text-[#39B54A]" />
                    <span className="font-tamil">நம்பிக்கை · வளர்ச்சி · செல்வம்</span>
                    <span className="text-gray-300">•</span>
                    <span className="font-sans text-[11px] font-semibold text-gray-700">
                      Trust. Growth. Wealth.
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowLiquidIntro(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/85 hover:bg-emerald-50 text-[11px] font-bold text-[#26352D] hover:text-[#15803D] border border-[#E5EDE7] shadow-2xs transition-colors cursor-pointer font-tamil"
                    title="Watch optional Liquid Metal Logo reveal"
                  >
                    <Sparkles className="w-3 h-3 text-[#39B54A]" />
                    <span>பிராண்ட் அறிமுகம் (Logo Intro)</span>
                  </button>
                </div>

                {/* Primary Headline Matching Official Brand Guide */}
                <div className="space-y-1">
                  <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1E293B] tracking-tight leading-[1.12]">
                    Simplify Finance <br className="hidden sm:inline" />
                    in Tamil and English
                  </h1>
                  <p className="font-tamil text-xl sm:text-2xl font-bold text-[#39B54A] pt-1">
                    பணத்தை புரிந்துகொள்ள எளிமையான வழி
                  </p>
                </div>

                {/* Subheadlines Matching Brand Guide */}
                <p className="font-sans text-base sm:text-lg font-medium text-gray-600 leading-relaxed max-w-xl">
                  Unbiased financial journalism and independent analysis for retail investors and entrepreneurs.
                </p>

                <p className="font-tamil text-sm text-gray-500 leading-relaxed max-w-xl">
                  சுயாதீனமான நிதி இதழியல் மற்றும் நடுநிலையான முதலீட்டுக் கல்வி — நடுத்தர குடும்பங்கள் மற்றும் சிறு முதலீட்டாளர்களுக்காக.
                </p>

                {/* CTAs: Book View Toggle + Latest News + Calculators */}
                <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setViewMode("book");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#13865C] text-white text-sm font-bold font-tamil hover:bg-[#0F6F4C] transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-emerald-100" />
                    <span>நிதி நாளிதழைப் படிக்க (Read Journal)</span>
                  </button>

                  <Link
                    to="/archives"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#13865C] text-white text-sm font-bold font-sans hover:bg-[#0F6F4C] transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>Explore Latest News</span>
                    <ArrowRight className="w-4 h-4 text-emerald-100" />
                  </Link>

                  <a
                    href="#financial-tools"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-gray-200 bg-white text-sm font-bold font-tamil text-[#1E293B] hover:bg-gray-50 transition-all shadow-2xs hover:border-[#39B54A] cursor-pointer"
                  >
                    <span>முதலீட்டுக் கருவிகள் (SIP & Tools)</span>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </a>
                </div>

                {/* Trust Metrics Pill Strip */}
                <div className="pt-4 border-t border-gray-200/60 grid grid-cols-3 gap-4">
                  <div className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#39B54A] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-[#1E293B] font-sans leading-tight">
                        Trust.
                      </p>
                      <p className="text-[11px] text-gray-500 font-sans leading-tight mt-0.5">
                        Verified editorial
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-[#39B54A] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-[#1E293B] font-sans leading-tight">
                        Growth.
                      </p>
                      <p className="text-[11px] text-gray-500 font-sans leading-tight mt-0.5">
                        Insights that compound
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-[#1E293B] font-sans leading-tight">
                        Wealth.
                      </p>
                      <p className="text-[11px] text-gray-500 font-sans leading-tight mt-0.5">
                        For every investor
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Lazy-Loaded React Three Fiber 3D Market Growth Visual */}
              <div className="lg:col-span-5 flex justify-center">
                <Suspense fallback={<HeroBullBear3D />}>
                  <HeroR3FMarketScene />
                </Suspense>
              </div>
            </div>
          </div>
        </section>

        {/* The Living Financial Library: Interactive Bookstore Discovery & Reading Experience */}
        <LivingLibrarySection />

        {/* Interactive Story Rail (Reelipse-Inspired Editorial Carousel) */}
        <MoneyPechuStoryRail
          items={storyRailItems}
          titleTa="முக்கிய நிதிச் செய்திகள் & சந்தைப் பார்வை"
          subtitle="தொடர் நகர்வு, சர்வதேச சந்தை நிலவரங்கள் மற்றும் ஆனந்த் சீனிவாசனின் பிரத்யேக நிதிப் பார்வைகளை கிடைமட்டமாக இழுத்து அல்லது அம்புக்குறிகள் மூலம் பாருங்கள்."
          badgeText="Breaking & Market Stories · நேரலைச் செய்தித் தொகுப்பு"
        />

        {/* 4. Interactive Wealth Studio: SIP Compounding, 24K Gold & Stock Analysis */}
        <section className="py-12 sm:py-16 bg-[#F9F9F9] border-b border-[#E5E5DF]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-[#39B54A] text-xs font-bold border border-emerald-200">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Interactive Wealth Studio · ஊடாடும் நிதி ஆய்வகம்</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E293B] font-display mt-3">
                கூட்டு வட்டி, தங்கம் & சந்தைப் பார்வைகளை நீங்களே பரிசோதிக்கவும்
              </h2>
              <p className="text-gray-600 font-tamil mt-2 text-sm sm:text-base">
                மியூச்சுவல் ஃபண்ட் SIP-யின் 10-20 ஆண்டு கூட்டு வளர்ச்சி மற்றும் 24K தங்கத்தின் பணவீக்கப்
                பாதுகாப்பை கீழே நேரடியாக மாற்றி கணக்கிடுங்கள்.
              </p>
            </div>

            <InteractiveWealthHeroCard />
          </div>
        </section>

        {/* 5. Reelipse-Style Interactive Financial AI Decision Suite */}
        <FinancialAIToolsSuite />

        {/* 4. Featured Story Section: Large editorial card with author, tag, reading time, CTA */}
        {leadStory && (
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8 pb-3 border-b border-[#E5E5DF]">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-500" />
                <h2 className="text-xl sm:text-2xl font-bold font-tamil text-[#1E293B]">
                  இன்றைய தலைப்புச் செய்தி • Featured Editorial Story
                </h2>
              </div>
              <span className="text-xs font-bold text-gray-500 font-sans hidden sm:inline">
                Curated by Anand Srinivasan
              </span>
            </div>

            <TiltCard3D
              maxTilt={6}
              scaleOnHover={1.01}
              glowColor="rgba(57, 181, 74, 0.15)"
              onClick={() => setSelectedArticle(leadStory)}
              className="group cursor-pointer rounded-3xl border border-[#E5E5DF] bg-white p-6 sm:p-8 lg:p-10 shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 aspect-16/10 rounded-2xl overflow-hidden bg-gray-100 relative shadow-inner">
                  <img
                    src={leadStory.image}
                    alt={leadStory.title}
                    onError={(e) => {
                      e.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
                    }}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#E31C24] text-white text-xs font-bold font-sans uppercase tracking-wider shadow-sm">
                    Lead Analysis
                  </div>
                  <div className="absolute bottom-4 right-4 z-10 px-3 py-1 rounded-full bg-slate-800/85 backdrop-blur-xs text-white text-xs font-mono font-semibold">
                    {leadStory.readTime}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <span className="text-[#39B54A] bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 font-tamil">
                      {leadStory.categoryTa}
                    </span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-500 font-sans">{leadStory.date}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold font-tamil text-[#1E293B] leading-snug group-hover:text-[#39B54A] transition-colors">
                    {leadStory.title}
                  </h3>

                  <p className="text-sm text-gray-600 font-tamil leading-relaxed line-clamp-3">
                    {leadStory.excerpt}
                  </p>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img
                        src="/anand-srinivasan.jpg"
                        onError={(e) => {
                          e.currentTarget.src = "/site-assets/anand-srinivasan.jpg";
                        }}
                        alt="ஆனந்த் சீனிவாசன்"
                        className="w-9 h-9 rounded-full object-cover object-top border-2 border-[#39B54A] shadow-sm"
                      />
                      <div>
                        <p className="text-xs font-bold text-[#1E293B]">ஆனந்த் சீனிவாசன்</p>
                        <p className="text-[10px] text-gray-400 font-sans">Lead Market Analyst</p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#39B54A] group-hover:translate-x-1 transition-transform font-tamil">
                      <span>முழுமையாக வாசிக்க</span>
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </section>
        )}

        {/* 5. Latest Financial News Grid with Category Filter Tabs */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 border-t border-[#E5E5DF]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-[#39B54A] text-xs font-bold border border-emerald-200">
                <Compass className="w-3.5 h-3.5 text-[#39B54A]" />
                <span>சமீபத்திய நிதிச் செய்திகள் • Financial Newsdesk</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-tamil text-[#1E293B] mt-3">
                சந்தை, முதலீடு மற்றும் நிறுவனச் செய்திகள்
              </h2>
            </div>

            <Link
              to="/national-news"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#39B54A] hover:underline font-tamil w-fit"
            >
              <span>அனைத்து செய்திகளையும் பார்க்க (View All)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer",
                  activeCategory === cat.id
                    ? "bg-[#39B54A] text-white shadow-xs"
                    : "bg-white text-gray-700 border border-[#E5E5DF] hover:bg-gray-50"
                )}
              >
                <span className="font-tamil">{cat.labelTa}</span>
                <span className="hidden sm:inline text-[11px] opacity-70 ml-1">({cat.labelEn})</span>
              </button>
            ))}
          </div>

          {/* 3-Column News Article Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredNews.slice(0, 6).map((article) => (
              <TiltCard3D
                key={article.id}
                maxTilt={6}
                scaleOnHover={1.02}
                glowColor="rgba(57, 181, 74, 0.15)"
                onClick={() => setSelectedArticle(article)}
                className="group cursor-pointer flex flex-col justify-between rounded-2xl bg-white border border-[#E5E5DF] p-5 shadow-xs hover:shadow-xl transition-all"
              >
                <div>
                  <div className="aspect-16/10 rounded-xl overflow-hidden bg-gray-100 mb-4 relative">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
                      }}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-slate-800/80 text-white font-mono text-[10px] font-semibold">
                      {article.readTime}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-2">
                    <span className="text-[#39B54A] font-bold font-tamil bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                      {article.categoryTa}
                    </span>
                    <span>•</span>
                    <span className="font-sans text-[11px]">{article.date}</span>
                  </div>

                  <h3 className="text-base font-bold font-tamil text-[#1E293B] leading-snug line-clamp-2 group-hover:text-[#39B54A] transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-xs text-gray-600 font-tamil mt-2 line-clamp-2 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-[#39B54A] font-bold font-tamil">
                  <span>முழுவதும் வாசிக்க</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </TiltCard3D>
            ))}
          </div>
        </section>

        {/* 6. “Money Basics” 6 Learning Pillars Section */}
        <MoneyBasicsGrid />

        {/* 7. Interactive Financial Tools Suite (SIP, EMI, Compound Interest, Goal Planner) */}
        <InteractiveFinancialTools />

        {/* 8. Market Insights Section (Sector heatmap, Anand Srinivasan commentary, Asset Allocation) */}
        <MarketInsightsSection />

        {/* 9. Video Explainer Masterclasses Section */}
        <ExplainerVideoSection onSelectVideo={(v) => setSelectedVideo(v)} />

        {/* 10. Horizontal Scrolling Curated Learning Series */}
        <FeaturedGuidesHorizontal />

        {/* 11. Cinematic Scroll-Scrubbed 3D Motion Showcase (Turntable, Exploded Layers & Specs) */}
        <Scroll3DShowcase videoUrl="/videos/turntable.mp4" />

        {/* 12. 360° Interactive Asset & Book Viewer Section */}
        <section className="bg-white border-y border-[#E5E5DF] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-bold border border-amber-200">
                <Box className="w-3.5 h-3.5 text-amber-600" />
                <span>3D Interactive Inspection • 360° பிரத்யேக பார்வை</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-tamil text-[#1E293B] mt-3">
                24K தங்கக் காசு & ஆனந்த் சீனிவாசன் நூல்கள் — நேரடி 360° ஆய்வு
              </h2>
              <p className="text-gray-600 font-tamil mt-2 text-sm sm:text-base">
                தங்கத்தின் தூய்மை, விளிம்பின் reeded milled serrations மற்றும் புத்தக அட்டைகளை உங்கள்
                திரையிலேயே சுழற்றி ஆய்வு செய்யுங்கள்.
              </p>
            </div>

            <Viewer360 initialMode="coin" />
          </div>
        </section>

        {/* 12. About Money Pechu Section */}
        <AboutMissionSection />

        {/* 13. Newsletter Light Section */}
        <NewsletterLightSection />
      </main>

      {/* Reader Modal for Articles */}
      <ArticleReaderModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />

      {/* Reelipse-Style Spotlight Command Palette Modal */}
      <SpotlightSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectArticle={(a) => setSelectedArticle(a)}
      />

      {/* Reelipse-Style Market Information Modal */}
      <MarketInfoModal
        isOpen={marketModalOpen}
        onClose={() => setMarketModalOpen(false)}
      />

      {/* Reelipse-Style Video Preview Modal */}
      <VideoPreviewModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />

      {/* 14. Modern Light Footer */}
      <ModernLightFooter />
    </div>
  );
}
