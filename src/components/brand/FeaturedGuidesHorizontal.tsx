import React, { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, BookOpen, Clock, ArrowRight, Sparkles } from "lucide-react";
import { TiltCard3D } from "@/components/brand/TiltCard3D";

interface GuideItem {
  id: string;
  series: string;
  titleTa: string;
  titleEn: string;
  readTime: string;
  level: string;
  image: string;
  color: string;
  summaryTa: string;
}

const guides: GuideItem[] = [
  {
    id: "g1",
    series: "முதலீடு 101",
    titleTa: "பங்குச் சந்தையில் முதல் அடி: தொடக்கநிலையாளர்களுக்கான முழு கையேடு",
    titleEn: "Stock Market for Complete Beginners",
    readTime: "8 நிமிடங்கள்",
    level: "தொடக்க நிலை",
    image: "/site-assets/875086d77366938a.webp",
    color: "from-emerald-50 to-teal-50",
    summaryTa: "டிமேட் கணக்கு தொடங்குவது முதல் முதல் பங்கை தேர்வு செய்வது வரையிலான 7 அத்தியாவசிய விதிகள்.",
  },
  {
    id: "g2",
    series: "பணவீக்க பாதுகாப்பு",
    titleTa: "பணவீக்கத்தை வெல்வது எப்படி? 2026ல் உங்கள் பணத்தை பாதுகாக்கும் 4 வழிகள்",
    titleEn: "Beating Inflation: Strategic Asset Allocation",
    readTime: "10 நிமிடங்கள்",
    level: "இடைநிலை",
    image: "/site-assets/1f9e2b10df111776.jpg",
    color: "from-amber-50 to-orange-50",
    summaryTa: "வங்கி வட்டி விகிதங்களை விட பணவீக்கம் அதிகரிக்கும் போது சேமிப்பை எவ்வாறு முதலீடாக மாற்றுவது?",
  },
  {
    id: "g3",
    series: "தங்க முதலீடு",
    titleTa: "ஆபரணத் தங்கம் vs 24K தங்கக் காசு vs சவரன் தங்கப் பத்திரம் (SGB)",
    titleEn: "Physical Gold vs Sovereign Gold Bonds",
    readTime: "7 நிமிடங்கள்",
    level: "அனைவருக்கும்",
    image: "/site-assets/4a1614f8ea559a40.webp",
    color: "from-yellow-50 to-amber-50",
    summaryTa: "செய்கூலி, சேதாரம் போன்ற இழப்புகளின்றி தங்கத்தில் புத்திசாலித்தனமாக சேமிக்கும் நடைமுறை வழிகள்.",
  },
  {
    id: "g4",
    series: "மியூச்சுவல் ஃபண்ட்",
    titleTa: "சரியான மியூச்சுவல் ஃபண்டை தேர்வு செய்வது எப்படி? 5 முக்கிய அளவுகோல்கள்",
    titleEn: "Selecting the Right Mutual Funds",
    readTime: "9 நிமிடங்கள்",
    level: "இடைநிலை",
    image: "/site-assets/6f130b9ee27b089d.jpg",
    color: "from-blue-50 to-indigo-50",
    summaryTa: "Expense ratio, Alpha, Beta மற்றும் ஃபண்ட் மேனேஜரின் வரலாற்றை ஆய்வு செய்யும் முறை.",
  },
  {
    id: "g5",
    series: "குழந்தைகள் நிதி",
    titleTa: "குழந்தைகளின் உயர் கல்விக்கு 15x15x15 விதியின் மூலம் ₹1 கோடி சேர்ப்பது எப்படி?",
    titleEn: "The 15x15x15 Compounding Rule",
    readTime: "6 நிமிடங்கள்",
    level: "குடும்ப நிதி",
    image: "/site-assets/72d25088eb8817a0.png",
    color: "from-purple-50 to-pink-50",
    summaryTa: "மாதம் ₹15,000, 15% வருமானம், 15 ஆண்டுகள் — கூட்டு வட்டியின் உண்மையான வலிமை.",
  },
];

export function FeaturedGuidesHorizontal() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = 360;
    scrollContainerRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-slate-50/70 border-y border-[#E5E5DF] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header with Navigation Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-300">
              <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
              <span>பிரத்யேக தொடர் வழிகாட்டிகள் • Guided Learning Tracks</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-tamil text-[#1E293B] mt-3">
              படிப்படியாக நிதி சுதந்திரம் அடையுங்கள்
            </h2>
            <p className="text-gray-600 font-tamil mt-2 text-sm sm:text-base">
              ஆனந்த் சீனிவாசன் மற்றும் மணி பேச்சு ஆசிரியர் குழு தயாரித்த பிரத்யேக விரிவான கட்டுரைகள்.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scroll("left")}
              aria-label="Scroll left"
              className="p-2.5 rounded-full border border-gray-200 bg-white text-gray-700 hover:bg-gray-100 hover:text-[#1E293B] shadow-xs transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              aria-label="Scroll right"
              className="p-2.5 rounded-full border border-gray-200 bg-white text-gray-700 hover:bg-gray-100 hover:text-[#1E293B] shadow-xs transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrolling Track */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory"
          style={{ scrollBehavior: "smooth" }}
        >
          {guides.map((guide) => (
            <div
              key={guide.id}
              className="min-w-[300px] sm:min-w-[340px] max-w-[340px] shrink-0 snap-start"
            >
              <TiltCard3D
                maxTilt={6}
                scaleOnHover={1.02}
                glowColor="rgba(11, 42, 74, 0.1)"
                className="h-full flex flex-col justify-between rounded-2xl bg-white border border-[#E5E5DF] p-5 shadow-sm hover:shadow-lg transition-all"
              >
                <div>
                  {/* Thumbnail */}
                  <div className="relative aspect-16/10 rounded-xl overflow-hidden bg-gray-100 mb-4">
                    <img
                      src={guide.image}
                      alt={guide.titleTa}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
                      }}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-[#39B54A] text-white text-[10px] font-bold uppercase tracking-wider font-sans shadow-sm">
                      {guide.series}
                    </div>
                  </div>

                  {/* Level & Read Time */}
                  <div className="flex items-center gap-3 text-[11px] text-gray-500 font-semibold mb-2">
                    <span className="text-emerald-700 font-tamil bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                      {guide.level}
                    </span>
                    <span className="flex items-center gap-1 font-tamil">
                      <Clock className="w-3 h-3 text-gray-400" />
                      {guide.readTime}
                    </span>
                  </div>

                  {/* Headline */}
                  <h3 className="text-base font-bold font-tamil text-[#1E293B] leading-snug line-clamp-2">
                    {guide.titleTa}
                  </h3>
                  <p className="text-[11px] text-gray-400 font-sans mt-0.5">{guide.titleEn}</p>

                  {/* Summary */}
                  <p className="text-xs text-gray-600 font-tamil mt-2 line-clamp-2 leading-relaxed">
                    {guide.summaryTa}
                  </p>
                </div>

                {/* Footer Link */}
                <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <Link
                    to="/national-news"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F9D58] hover:underline font-tamil"
                  >
                    <span>முழு வழிகாட்டியை படிக்க</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <BookOpen className="w-4 h-4 text-gray-300" />
                </div>
              </TiltCard3D>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
