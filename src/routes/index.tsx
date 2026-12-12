import { useState, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Compass, Clock, User, Filter, CheckCircle2 } from "lucide-react";
import { ModernNavbar } from "@/components/brand/ModernNavbar";
import { LiveMarketBar } from "@/components/brand/LiveMarketBar";
import { FinancialNewsroomJourney } from "@/components/brand/FinancialNewsroomJourney";
import { MoneyBasicsGrid } from "@/components/brand/MoneyBasicsGrid";
import { InteractiveFinancialTools } from "@/components/brand/InteractiveFinancialTools";
import { MarketInsightsSection } from "@/components/brand/MarketInsightsSection";
import { ExplainerVideoSection } from "@/components/brand/ExplainerVideoSection";
import { FeaturedGuidesHorizontal } from "@/components/brand/FeaturedGuidesHorizontal";
import { AboutMissionSection } from "@/components/brand/AboutMissionSection";
import { NewsletterLightSection } from "@/components/brand/NewsletterLightSection";
import { ModernLightFooter } from "@/components/brand/ModernLightFooter";
import { TiltCard3D } from "@/components/brand/TiltCard3D";
import { TabbedFinancialShowcase } from "@/components/brand/TabbedFinancialShowcase";
import { ArticleReaderModal } from "@/components/brand/ArticleReaderModal";
import { FinancialJournalBook } from "@/components/book/FinancialJournalBook";
import { MoneyPechuQuartoBook } from "@/components/book/MoneyPechuQuartoBook";
import { SpotlightSearchModal } from "@/components/brand/SpotlightSearchModal";
import { FinancialAIToolsSuite } from "@/components/brand/FinancialAIToolsSuite";
import { MarketInfoModal } from "@/components/brand/MarketInfoModal";
import { VideoPreviewModal, type VideoData } from "@/components/brand/VideoPreviewModal";
import { LiquidLogoIntro } from "@/components/brand/LiquidLogoIntro";
import { articlesData, type Article } from "@/data/articles";
import { LivingLibrarySection } from "@/components/library/LivingLibrarySection";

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
        content: "பணத்தை புரிந்துகொள்ள எளிமையான வழி. Trust. Growth. Wealth for every Tamil family.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: IndexPage,
});

export function IndexPage() {
  const [viewMode, setViewMode] = useState<"book" | "standard">("standard");
  const [language, setLanguage] = useState<"ta" | "en">("ta");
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

  const otherArticles = articlesData;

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
    if (activeCategory === "Stocks")
      return (
        item.category.toLowerCase().includes("stock") ||
        item.category.toLowerCase().includes("corporate")
      );
    if (activeCategory === "Mutual Funds")
      return (
        item.category.toLowerCase().includes("mutual") ||
        item.category.toLowerCase().includes("invest")
      );
    if (activeCategory === "Insurance") return item.category.toLowerCase().includes("insurance");
    if (activeCategory === "Economy")
      return item.category.toLowerCase().includes("economy") || item.isDomestic;
    if (activeCategory === "Global Markets")
      return !item.isDomestic || item.category.toLowerCase().includes("global");
    if (activeCategory === "Personal Finance")
      return (
        item.category.toLowerCase().includes("finance") ||
        item.category.toLowerCase().includes("tax")
      );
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
        <ArticleReaderModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />

        {/* Spotlight Command Palette Modal */}
        <SpotlightSearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectArticle={(a) => setSelectedArticle(a)}
        />

        {/* Market Info Modal */}
        <MarketInfoModal isOpen={marketModalOpen} onClose={() => setMarketModalOpen(false)} />

        {/* Video Preview Modal */}
        <VideoPreviewModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9F9F9] text-[#1E293B] selection:bg-emerald-100 selection:text-emerald-900 font-sans">
      {/* Floating Pill Button to switch back to Book View from anywhere */}
      <div className="fixed bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] right-3 z-40 max-w-[calc(100vw-1.5rem)] md:bottom-6 md:right-6">
        <button
          type="button"
          onClick={() => {
            setViewMode("book");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-white/50 bg-[#13865C] px-3 py-2.5 text-white shadow-xl transition-all hover:bg-[#0F6F4C] hover:shadow-2xl group md:gap-2.5 md:px-4 md:py-3"
          title="புத்தக வடிவம் (Read Financial Journal Book)"
        >
          <BookOpen className="w-4 h-4 text-emerald-100 group-hover:scale-110 transition-transform" />
          <span className="font-tamil text-[10px] font-bold sm:text-xs">
            நிதி நாளிதழ் (Book View)
          </span>
        </button>
      </div>

      {/* Optional Liquid Metal Brand Logo Reveal */}
      <LiquidLogoIntro isOpen={showLiquidIntro} onComplete={() => setShowLiquidIntro(false)} />

      {/* 1. Sticky Glass Navbar with Ivory Light Blur & Scroll Progress Bar */}
      <ModernNavbar
        onSearchClick={() => setSearchOpen(true)}
        onToggleJournal={() => setViewMode("book")}
        language={language}
        onLanguageChange={setLanguage}
      />

      {/* 2. Live Market Ticker with NIFTY, SENSEX, USD/INR, Gold, Bitcoin, and Top Movers */}
      <LiveMarketBar onOpenMarketModal={() => setMarketModalOpen(true)} />

      <main id="main-content">
        {/* Scroll-guided 3D journey through the Money Pechu financial newsroom */}
        <FinancialNewsroomJourney
          onOpenArticle={setSelectedArticle}
          onOpenVideo={setSelectedVideo}
          language={language}
          onOpenMarket={() => setMarketModalOpen(true)}
        />

        {/* The Living Financial Library: Interactive Bookstore Discovery & Reading Experience */}
        <LivingLibrarySection />

        {/* 5. Reelipse-Style Interactive Financial AI Decision Suite */}
        <FinancialAIToolsSuite />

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
                    : "bg-white text-gray-700 border border-[#E5E5DF] hover:bg-gray-50",
                )}
              >
                <span className="font-tamil">{cat.labelTa}</span>
                <span className="hidden sm:inline text-[11px] opacity-70 ml-1">
                  ({cat.labelEn})
                </span>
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

        <TabbedFinancialShowcase />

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
      <MarketInfoModal isOpen={marketModalOpen} onClose={() => setMarketModalOpen(false)} />

      {/* Reelipse-Style Video Preview Modal */}
      <VideoPreviewModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />

      {/* 14. Modern Light Footer */}
      <ModernLightFooter />
    </div>
  );
}
