import React, { useState } from "react";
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
import { ArticleReaderModal } from "@/components/brand/ArticleReaderModal";
import { FinancialJournalBook } from "@/components/book/FinancialJournalBook";
import { articlesData, type Article } from "@/data/articles";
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
  const [viewMode, setViewMode] = useState<"book" | "standard">("book");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const [leadStory, ...otherArticles] = articlesData;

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
        <FinancialJournalBook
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
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#111827] selection:bg-emerald-100 selection:text-emerald-900 font-sans">
      {/* Top Banner to switch back to Book View */}
      <div className="bg-[#12304A] text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs border-b border-[#B78B36]/30">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#B78B36]" />
          <span className="font-tamil font-medium">
            மணி பேச்சு பிரத்யேக நிதி நாளிதழ் (Physical Journal Book) வடிவில் வாசிக்க:
          </span>
        </div>
        <button
          type="button"
          onClick={() => setViewMode("book")}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#13865C] text-white font-tamil font-bold hover:bg-[#0F6F4C] transition-colors shadow-2xs cursor-pointer"
        >
          <span>📖 புத்தக வடிவம் (Open Book Journal)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Floating Pill Button to switch back to Book View from anywhere */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          type="button"
          onClick={() => {
            setViewMode("book");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#12304A] text-white shadow-xl hover:shadow-2xl hover:bg-[#163B5C] border border-[#B78B36]/50 transition-all cursor-pointer group"
        >
          <BookOpen className="w-4 h-4 text-[#B78B36] group-hover:scale-110 transition-transform" />
          <span className="font-tamil font-bold text-xs">புத்தக வடிவம் (Book Mode)</span>
        </button>
      </div>

      {/* 1. Sticky Glass Navbar with Ivory Light Blur & Scroll Progress Bar */}
      <ModernNavbar />

      {/* 2. Live Market Ticker with NIFTY, SENSEX, USD/INR, Gold, Bitcoin, and Top Movers */}
      <LiveMarketBar />

      <main>
        {/* 3. Hero Section: Full-screen light hero with large Tamil headline & 3D Interactive Scene */}
        <section className="relative overflow-hidden pt-8 pb-16 lg:py-20 border-b border-[#E5E5DF]">
          {/* Subtle Ambient Radial Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full opacity-60"
            style={{
              background:
                "radial-gradient(ellipse at 50% 20%, rgba(224, 242, 254, 0.4) 0%, rgba(220, 252, 231, 0.3) 40%, transparent 75%)",
            }}
          />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Headlines, Subheading & CTAs */}
              <div className="lg:col-span-7 space-y-6 text-left">
                {/* Brand Badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200 shadow-2xs">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="font-tamil">நம்பிக்கை · வளர்ச்சி · செல்வம்</span>
                  <span className="text-gray-300">•</span>
                  <span className="font-sans text-[11px] font-semibold text-gray-600">
                    Trust. Growth. Wealth.
                  </span>
                </div>

                {/* Primary Large Tamil Headline */}
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0B2A4A] tracking-tight leading-[1.15] font-tamil">
                  பணத்தை புரிந்துகொள்ள{" "}
                  <span className="text-[#0F9D58] underline decoration-emerald-300 decoration-wavy underline-offset-8">
                    எளிமையான
                  </span>{" "}
                  வழி
                </h1>

                {/* English Subheadline */}
                <p className="font-sans text-lg sm:text-xl font-medium text-gray-700 leading-relaxed">
                  Clear, practical financial literacy for every generation.
                </p>

                {/* Tamil descriptive support */}
                <p className="font-tamil text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl">
                  சுயாதீனமான நிதி இதழியல், நடுநிலையான பங்குச் சந்தை ஆய்வு மற்றும் எளிய தமிழில்
                  முதலீட்டுக் கல்வி — நடுத்தர குடும்பங்கள் மற்றும் சிறு முதலீட்டாளர்களுக்காக.
                </p>

                {/* CTAs */}
                <div className="pt-2 flex flex-wrap gap-3 sm:gap-4">
                  <Link
                    to="/archives"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#0B2A4A] text-white text-sm font-bold font-tamil hover:bg-[#0F9D58] transition-all shadow-md hover:shadow-lg cursor-pointer hover:-translate-y-0.5"
                  >
                    <span>இலவசமாக கற்றுக்கொள்ளுங்கள்</span>
                    <ArrowRight className="w-4 h-4 text-emerald-300" />
                  </Link>

                  <Link
                    to="/national-news"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl border border-gray-300 bg-white text-sm font-bold font-tamil text-[#0B2A4A] hover:bg-gray-50 transition-all shadow-xs hover:border-[#0B2A4A] cursor-pointer hover:-translate-y-0.5"
                  >
                    <Compass className="w-4 h-4 text-[#0F9D58]" />
                    <span>சந்தை பார்வைகளைப் பார்க்கவும்</span>
                  </Link>
                </div>

                {/* Trust Indicators */}
                <div className="pt-6 border-t border-[#E5E5DF] grid grid-cols-3 gap-4">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#0F9D58] shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-[#0B2A4A] font-tamil leading-tight">
                        Tamil Financial
                      </p>
                      <p className="text-[11px] text-gray-500 font-sans">Education</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#0F9D58] shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-[#0B2A4A] font-tamil leading-tight">
                        Market Insights
                      </p>
                      <p className="text-[11px] text-gray-500 font-sans">Unbiased Research</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0F9D58] shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-[#0B2A4A] font-tamil leading-tight">
                        Beginner Friendly
                      </p>
                      <p className="text-[11px] text-gray-500 font-sans">Zero Jargon</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: 3D Interactive Scene (Golden Rupee, Orbiting Coins, Rising Chart) */}
              <div className="lg:col-span-5 flex justify-center">
                <Hero3DCanvas />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Featured Story Section: Large editorial card with author, tag, reading time, CTA */}
        {leadStory && (
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8 pb-3 border-b border-[#E5E5DF]">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-500" />
                <h2 className="text-xl sm:text-2xl font-bold font-tamil text-[#0B2A4A]">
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
              glowColor="rgba(11, 42, 74, 0.12)"
              onClick={() => setSelectedArticle(leadStory)}
              className="group cursor-pointer rounded-3xl border border-[#E5E5DF] bg-white p-6 sm:p-8 lg:p-10 shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 aspect-16/10 rounded-2xl overflow-hidden bg-gray-100 relative shadow-inner">
                  <img
                    src={leadStory.image}
                    alt={leadStory.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-bold font-sans uppercase tracking-wider shadow-sm">
                    Lead Analysis
                  </div>
                  <div className="absolute bottom-4 right-4 z-10 px-3 py-1 rounded-full bg-[#0B2A4A]/80 backdrop-blur-xs text-white text-xs font-mono font-semibold">
                    {leadStory.readTime}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <span className="text-[#0F9D58] bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 font-tamil">
                      {leadStory.categoryTa}
                    </span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-500 font-sans">{leadStory.date}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold font-tamil text-[#0B2A4A] leading-snug group-hover:text-[#0F9D58] transition-colors">
                    {leadStory.title}
                  </h3>

                  <p className="text-sm text-gray-600 font-tamil leading-relaxed line-clamp-3">
                    {leadStory.excerpt}
                  </p>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
                        AS
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#0B2A4A]">ஆனந்த் சீனிவாசன்</p>
                        <p className="text-[10px] text-gray-400 font-sans">Lead Market Analyst</p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F9D58] group-hover:translate-x-1 transition-transform font-tamil">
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                <Compass className="w-3.5 h-3.5 text-emerald-600" />
                <span>சமீபத்திய நிதிச் செய்திகள் • Financial Newsdesk</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-tamil text-[#0B2A4A] mt-3">
                சந்தை, முதலீடு மற்றும் நிறுவனச் செய்திகள்
              </h2>
            </div>

            <Link
              to="/national-news"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F9D58] hover:underline font-tamil w-fit"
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
                    ? "bg-[#0B2A4A] text-white shadow-xs"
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
                glowColor="rgba(15, 157, 88, 0.1)"
                onClick={() => setSelectedArticle(article)}
                className="group cursor-pointer flex flex-col justify-between rounded-2xl bg-white border border-[#E5E5DF] p-5 shadow-xs hover:shadow-xl transition-all"
              >
                <div>
                  <div className="aspect-16/10 rounded-xl overflow-hidden bg-gray-100 mb-4 relative">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/70 text-white font-mono text-[10px] font-semibold">
                      {article.readTime}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-2">
                    <span className="text-emerald-700 font-bold font-tamil bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                      {article.categoryTa}
                    </span>
                    <span>•</span>
                    <span className="font-sans text-[11px]">{article.date}</span>
                  </div>

                  <h3 className="text-base font-bold font-tamil text-[#0B2A4A] leading-snug line-clamp-2 group-hover:text-[#0F9D58] transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-xs text-gray-600 font-tamil mt-2 line-clamp-2 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-emerald-700 font-bold font-tamil">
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
        <ExplainerVideoSection />

        {/* 10. Horizontal Scrolling Curated Learning Series */}
        <FeaturedGuidesHorizontal />

        {/* 11. 360° Interactive Asset & Book Viewer Section */}
        <section className="bg-white border-y border-[#E5E5DF] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-bold border border-amber-200">
                <Box className="w-3.5 h-3.5 text-amber-600" />
                <span>3D Interactive Inspection • 360° பிரத்யேக பார்வை</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-tamil text-[#0B2A4A] mt-3">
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

      {/* 14. Modern Light Footer */}
      <ModernLightFooter />
    </div>
  );
}
