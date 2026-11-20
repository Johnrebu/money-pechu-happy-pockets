import React, { useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Flame,
  Clock,
  ArrowRight,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { articlesData, type Article } from "@/data/articles";
import { FinancialVerdictBadge } from "@/components/brand/ArticleCard";
import { cn } from "@/lib/utils";

interface ContentCarouselSectionProps {
  onSelectArticle: (article: Article) => void;
}

export function ContentCarouselSection({ onSelectArticle }: ContentCarouselSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<string>("All");

  const tabs = [
    { id: "All", labelTa: "அனைத்தும்", labelEn: "All Stories" },
    { id: "Stocks", labelTa: "பங்குச் சந்தை", labelEn: "Stocks" },
    { id: "Gold", labelTa: "தங்கம் & கமாடிட்டி", labelEn: "Gold & Commodity" },
    { id: "Mutual Funds", labelTa: "மியூச்சுவல் ஃபண்ட்", labelEn: "Mutual Funds" },
    { id: "Economy", labelTa: "பொருளாதாரம் & கொள்கை", labelEn: "Economy & Budget" },
  ];

  const filteredArticles = articlesData.filter((art) => {
    if (activeTab === "All") return true;
    if (activeTab === "Stocks")
      return art.category.toLowerCase().includes("stock") || art.category.toLowerCase().includes("corporate");
    if (activeTab === "Gold")
      return art.category.toLowerCase().includes("gold") || art.title.includes("தங்கம்");
    if (activeTab === "Mutual Funds")
      return art.category.toLowerCase().includes("mutual") || art.category.toLowerCase().includes("sip");
    if (activeTab === "Economy")
      return art.category.toLowerCase().includes("economy") || art.isDomestic;
    return true;
  });

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const offset = direction === "left" ? -400 : 400;
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <section className="py-14 sm:py-20 bg-[#F8FAF8] border-b border-[#E5EDE7] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0FDF4] text-[#15803D] text-xs font-bold border border-[#22C55E]/30">
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              <span>பிரபலமான நிதிச் செய்திகள் • Trending Stories Carousel</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-tamil text-[#26352D] mt-3">
              முக்கிய முதலீட்டுச் செய்திகள் & சந்தைப் பார்வைகள்
            </h2>
            <p className="text-[#64748B] font-tamil mt-1 text-sm sm:text-base">
              கிளிக் செய்து கட்டுரையின் முக்கிய குறிப்புகள் மற்றும் விரிவான அலசல்களை வாசியுங்கள்.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scroll("left")}
              aria-label="Previous articles"
              className="w-10 h-10 rounded-full border border-[#E5EDE7] bg-white hover:bg-[#F0FDF4] hover:border-[#16A34A] text-[#26352D] hover:text-[#16A34A] flex items-center justify-center transition-all shadow-2xs cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              aria-label="Next articles"
              className="w-10 h-10 rounded-full border border-[#E5EDE7] bg-white hover:bg-[#F0FDF4] hover:border-[#16A34A] text-[#26352D] hover:text-[#16A34A] flex items-center justify-center transition-all shadow-2xs cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-bold font-tamil transition-all cursor-pointer",
                activeTab === tab.id
                  ? "bg-[#16A34A] text-white shadow-xs"
                  : "bg-white text-[#64748B] border border-[#E5EDE7] hover:border-[#16A34A] hover:text-[#16A34A]"
              )}
            >
              {tab.labelTa}
            </button>
          ))}
        </div>

        {/* Horizontal Carousel Track */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth pb-4 pt-1 snap-x snap-mandatory"
        >
          {filteredArticles.map((article) => (
            <div
              key={article.id}
              onClick={() => onSelectArticle(article)}
              className="group shrink-0 w-[300px] sm:w-[350px] snap-start rounded-3xl border border-[#E5EDE7] bg-white p-5 shadow-sm hover:shadow-xl hover:border-[#16A34A]/50 transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Image Banner with Zoom */}
                <div className="relative aspect-16/10 rounded-2xl overflow-hidden bg-slate-100 mb-4 border border-[#E5EDE7]">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
                    }}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-[#26352D]/85 text-white font-mono text-[10px] font-bold">
                    {article.readTime}
                  </span>
                </div>

                {/* Verdict Badge & Category Tag */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-bold font-tamil text-[#15803D] bg-[#F0FDF4] px-2.5 py-0.5 rounded-full border border-[#22C55E]/30">
                    {article.categoryTa}
                  </span>
                  <FinancialVerdictBadge category={article.category} />
                </div>

                {/* Headline */}
                <h3 className="font-tamil text-base font-bold text-[#26352D] group-hover:text-[#16A34A] transition-colors line-clamp-2 leading-snug">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="font-tamil text-xs text-[#64748B] mt-2 line-clamp-2 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              {/* Bottom Card Action */}
              <div className="mt-5 pt-3 border-t border-[#E5EDE7] flex items-center justify-between text-xs">
                <span className="font-sans text-[11px] text-stone-400 font-semibold">{article.date}</span>
                <span className="font-tamil font-bold text-[#16A34A] group-hover:text-[#15803D] inline-flex items-center gap-1">
                  <span>முழுவதும் வாசிக்க</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
