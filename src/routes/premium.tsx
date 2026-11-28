import React, { useState, Suspense } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Lock, Search, Sparkles, TrendingUp } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CategoryTag } from "@/components/brand/ArticleCard";
import { TiltCard3D } from "@/components/brand/TiltCard3D";
import { FloatingCoin } from "@/components/brand/FloatingCoin";
import { LiquidGlassSurface } from "@/components/brand/LiquidGlass";

const HeroShaderGradient = React.lazy(() =>
  import("@/components/brand/HeroShaderGradient").then((m) => ({ default: m.HeroShaderGradient }))
);

export const Route = createFileRoute("/premium")({
  head: () => ({
    meta: [
      { title: "Money Pechu Premium – Exclusive Stock & Wealth Insights" },
      {
        name: "description",
        content:
          "In-depth market research, equity valuation analyses, and Anand Srinivasan's premium columns in Tamil and English.",
      },
    ],
  }),
  component: PremiumPage,
});

interface PremiumArticle {
  id: string;
  slug: string;
  title: string;
  titleEn?: string;
  excerpt: string;
  date: string;
  category: string;
  categoryTa: string;
  image: string;
  readTime: string;
  lang: "ta" | "en";
}

const premiumArticles: PremiumArticle[] = [
  {
    id: "p1",
    slug: "/premium-ta/beyond-wooden-clogs-the-next-stage-in-crocs-evolution",
    title: "மரக்காலணிகளுக்கு அப்பால்: க்ராக்ஸின் அடுத்த கட்ட வளர்ச்சி",
    titleEn: "Beyond Clogs: Crocs Builds Its Next Growth Story",
    excerpt: "சாதாரண பிளாஸ்டிக் பாதணிகளாக அறியப்பட்ட க்ராக்ஸ் எவ்வாறு உலகளாவிய பிரீமியம் பிராண்டாக உருவெடுத்து, முதலீட்டாளர்களுக்கு தொடர் வருவாய் வழங்கி வருகிறது?",
    date: "November 11, 2026",
    category: "Global Stocks",
    categoryTa: "சர்வதேச பங்குகள்",
    image: "/site-assets/1fecbd59f950bcc5.webp",
    readTime: "5 min read",
    lang: "ta",
  },
  {
    id: "p2",
    slug: "/premium-ta/the-story-of-ai-development-is-microsoft-spending-too-much",
    title: "AI வளர்ச்சிக் கதை: மைக்ரோசாப்ட் அதிகமாகச் செலவு செய்கிறதா?",
    titleEn: "The Story of AI Development: Is Microsoft Overspending on Capex?",
    excerpt: "ஆர்ட்டிஃபிஷியல் இன்டெலிஜென்ஸ் உள்கட்டமைப்புக்காக பில்லியன் கணக்கான டாலர்களை முதலீடு செய்யும் மைக்ரோசாப்ட் — இது அடுத்த புரட்சியா அல்லது வருவாய் சுமையா?",
    date: "November 09, 2026",
    category: "Tech Analysis",
    categoryTa: "தொழில்நுட்ப ஆய்வு",
    image: "/site-assets/83ce878c91d7adac.webp",
    readTime: "6 min read",
    lang: "ta",
  },
  {
    id: "p3",
    slug: "/premium-ta/a-major-turning-point-for-tmb-in-the-banking-sector-whats-next",
    title: "TMB-யின் மாபெரும் வங்கித்துறை திருப்புமுனை – அடுத்து என்ன?",
    titleEn: "A Major Turning Point for TMB in the Banking Sector: What Next?",
    excerpt: "தமிழ்நாடு மெர்கன்டைல் வங்கியின் சமீபத்திய நிர்வாக மாற்றங்கள், வரவு-செலவு அறிக்கையின் தரம் மற்றும் புதிய வளர்ச்சிக்கான வாய்ப்புகள் ஒரு பார்வை.",
    date: "November 07, 2026",
    category: "Banking Sector",
    categoryTa: "வங்கித்துறை",
    image: "/site-assets/09440b4386cf93c0.png",
    readTime: "4 min read",
    lang: "ta",
  },
  {
    id: "p4",
    slug: "/premium-ta/the-fmcg-business-serves-as-the-driving-force-behind-itcs-robust-growth",
    title: "ஐடிசியின் வலுவான வளர்ச்சிக்கு உந்துசக்தியாக விளங்கும் எஃப்எம்சிஜி வணிகம்",
    titleEn: "FMCG Business Drives Robust Sustainable Growth for ITC",
    excerpt: "புகையிலைத் தொழிலைத் தாண்டி உணவு, தனிநபர் பராமரிப்பு மற்றும் ஸ்டேஷனரி பிரிவுகளில் ஐடிசி நிலைநிறுத்தும் சந்தைப் பங்களிப்பு மற்றும் பங்கு மதிப்பீடு.",
    date: "November 05, 2026",
    category: "FMCG & Value",
    categoryTa: "மதிப்பு முதலீடு",
    image: "/site-assets/79de75d3b459c701.webp",
    readTime: "5 min read",
    lang: "ta",
  },
  {
    id: "p5",
    slug: "/premium-ta/reserve-bank-raises-interest-rates-twice-in-a-single-month-once-openly-and-once-quietly",
    title: "ஒரே மாதத்தில் இரு முறை வட்டிகளை உயர்த்திய ரிசர்வ் வங்கி — ஒருமுறை வெளிப்படையாக, ஒருமுறை அமைதியாக",
    titleEn: "RBI Hikes Rates Twice in a Single Month: Liquidity & Impact",
    excerpt: "பணவீக்கத்தைக் கட்டுப்படுத்த ரிசர்வ் வங்கி மேற்கொண்ட வட்டி விகித அதிகரிப்பு மற்றும் சந்தை பணப்புழக்கக் கட்டுப்பாடு முதலீட்டாளர்களை எவ்வாறு பாதிக்கும்?",
    date: "November 03, 2026",
    category: "RBI & Economy",
    categoryTa: "பொருளாதாரம்",
    image: "/site-assets/4c43c81c19880b3e.webp",
    readTime: "7 min read",
    lang: "ta",
  },
  {
    id: "p6",
    slug: "/premium-ta/lt-shares-rise-on-record-level-new-orders-and-33-profit-growth",
    title: "சாதனை அளவிலான புதிய ஆர்டர்கள், 33% லாப வளர்ச்சியால் உயரும் L&T பங்குகள்",
    titleEn: "L&T Shares Rally on Record Order Inflow and 33% Net Profit Surge",
    excerpt: "இந்தியாவின் முன்னணி பொறியியல் மற்றும் உள்கட்டமைப்பு நிறுவனமான L&T-ன் சர்வதேச ஆர்டர் புக் விரிவடைவதோடு, உள்நாட்டு உற்பத்தியில் அதன் தாக்கம்.",
    date: "November 01, 2026",
    category: "Infrastructure",
    categoryTa: "உள்கட்டமைப்பு",
    image: "/site-assets/c3130f6f59e34ad3.webp",
    readTime: "4 min read",
    lang: "ta",
  },
];

function PremiumPage() {
  const [selectedLang, setSelectedLang] = useState<"all" | "ta" | "en">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = premiumArticles.filter((article) => {
    const matchesLang = selectedLang === "all" || article.lang === selectedLang;
    const matchesSearch =
      searchQuery.trim() === "" ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (article.titleEn && article.titleEn.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesLang && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main-content">
        {/* Editorial Hero with Shader Gradient */}
        <section className="relative overflow-hidden bg-linear-to-br from-emerald-50 via-white to-emerald-100/50 text-[#1E293B] py-16 px-4 border-b border-[#E5E5DF]">
          <Suspense fallback={null}>
            <HeroShaderGradient variant="premium" />
          </Suspense>
          <div className="relative z-10 mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-[#39B54A] px-3 py-1 text-xs font-bold uppercase tracking-widest border border-emerald-300 rounded-full">
                  <Sparkles className="h-3.5 w-3.5" /> Money Pechu Premium
                </span>
                <h1 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl text-[#1E293B]">
                  ஆழமான ஆய்வு. <br className="hidden sm:inline" />
                  <span className="text-[#39B54A] font-tamil">தெளிவான முதலீட்டு முடிவுகள்.</span>
                </h1>
                <p className="mt-4 font-tamil text-base text-slate-600 max-w-xl">
                  அனுபவம் வாய்ந்த ஆய்வாளர்களின் பிரத்யேக சந்தைக் கட்டுரைகள், நிறுவனங்களின் இருப்புநிலை ஆய்வு மற்றும்
                  நீண்டகால செல்வத்தை உருவாக்கும் வழிமுறைகள்.
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <Link
                    to="/pricing"
                    className="inline-flex items-center gap-2 bg-[#39B54A] px-6 py-3 text-sm font-bold text-white hover:bg-[#2e943c] transition-colors rounded-xl shadow-md"
                  >
                    சந்தா திட்டங்கள் (Subscribe) <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href="#articles"
                    className="inline-flex items-center gap-2 border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#1E293B] hover:border-[#39B54A] hover:text-[#39B54A] transition-colors rounded-xl"
                  >
                    கட்டுரைகளைப் படிக்க
                  </a>
                </div>
              </div>

              <LiquidGlassSurface
                intensity="medium"
                className="lg:col-span-5 rounded-2xl border border-emerald-200/80 p-6 shadow-md"
              >
                <div className="flex items-center gap-2 text-[#39B54A] font-bold text-xs uppercase tracking-wider">
                  <Lock className="h-4 w-4" /> Subscriber-Only Access
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-[#1E293B]">
                  உறுப்பினர்களுக்கு கிடைக்கும் நன்மைகள்
                </h3>
                <ul className="mt-4 space-y-2.5 text-xs text-slate-600">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#39B54A] shrink-0" />
                    <span>முழுமையான விளம்பரமில்லா வாசிப்பு அனுபவம்</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#39B54A] shrink-0" />
                    <span>வாரந்தோறும் 2 புதிய ஆழமான பங்கு மதிப்பு பகுப்பாய்வுகள்</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#39B54A] shrink-0" />
                    <span>ஆனந்த் சீனிவாசனின் பிரத்யேக முதலீட்டாளர் வகுப்புகள்</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#39B54A] shrink-0" />
                    <span>தனிப்பட்ட டெலிகிராம் சமூகத்தில் நேரடி கலந்துரையாடல்</span>
                  </li>
                </ul>
                <div className="mt-6 pt-4 border-t border-emerald-200/60 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] text-slate-500">தொடங்கும் விலை</p>
                    <p className="text-xl font-bold text-[#1E293B]">
                      ₹499<span className="text-xs font-normal text-slate-500">/மாதம்</span>
                    </p>
                  </div>
                  <Link
                    to="/pricing"
                    className="rounded-xl bg-[#39B54A] hover:bg-[#2e943c] px-4 py-2 text-xs font-bold text-white transition-colors shadow-sm"
                  >
                    இப்போதே இணைவீர்
                  </Link>
                </div>
              </LiquidGlassSurface>
            </div>
          </div>
        </section>

        {/* Filter & Search Bar */}
        <section id="articles" className="border-b border-border bg-card py-6 px-4">
          <div className="mx-auto max-w-7xl flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground mr-1">
                மொழி (Language):
              </span>
              <button
                type="button"
                onClick={() => setSelectedLang("all")}
                className={`px-3 py-1.5 text-xs font-bold transition-colors ${
                  selectedLang === "all"
                    ? "bg-[#39B54A] text-white shadow-xs rounded-sm"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                அனைத்தும் (All)
              </button>
              <button
                type="button"
                onClick={() => setSelectedLang("ta")}
                className={`px-3 py-1.5 text-xs font-bold font-tamil transition-colors ${
                  selectedLang === "ta"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                தமிழ் Premium
              </button>
              <button
                type="button"
                onClick={() => setSelectedLang("en")}
                className={`px-3 py-1.5 text-xs font-bold transition-colors ${
                  selectedLang === "en"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                English Premium
              </button>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="கட்டுரைகளைத் தேடுக..."
                className="w-full bg-background border border-input pl-9 pr-4 py-1.5 text-sm outline-none focus:border-primary transition-colors font-tamil"
              />
            </div>
          </div>
        </section>

        {/* Premium Articles Grid */}
        <section className="mx-auto max-w-7xl px-4 py-12">
          <div className="mb-8 flex items-center justify-between border-b border-border pb-3">
            <h2 className="font-display text-2xl font-bold flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" /> சமீபத்திய பிரீமியம் பகுப்பாய்வுகள்
            </h2>
            <span className="text-xs font-semibold text-muted-foreground">
              {filteredArticles.length} கட்டுரைகள் காட்டப்படுகின்றன
            </span>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <TiltCard3D
                key={article.id}
                maxTilt={7}
                scaleOnHover={1.02}
                glowColor="rgba(5, 150, 105, 0.15)"
                className="group relative flex flex-col justify-between border border-border bg-card p-4 transition-all hover:border-foreground/30 hover:shadow-lg rounded-sm"
              >
                <div>
                  <div className="relative aspect-16/10 overflow-hidden bg-muted rounded-xs">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
                      }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-2 right-2 bg-slate-800/85 backdrop-blur-sm text-amber-400 p-1.5 shadow border border-amber-400/20 rounded-xs">
                      <Lock className="h-3.5 w-3.5" />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <CategoryTag tone="ink">{article.categoryTa}</CategoryTag>
                    <span className="text-[11px] font-medium text-muted-foreground">{article.readTime}</span>
                  </div>

                  <h3 className="mt-3 font-tamil text-lg font-bold leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>

                  <p className="mt-2 font-tamil text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-border flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground">{article.date}</span>
                  <Link
                    to="/pricing"
                    className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                  >
                    திறக்க (Unlock) <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </TiltCard3D>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="py-16 text-center border border-dashed border-border p-8">
              <p className="font-tamil text-base font-semibold text-muted-foreground">
                உங்கள் தேடலுக்கு ஏற்ற பிரீமியம் கட்டுரைகள் எதுவும் கிடைக்கவில்லை.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedLang("all");
                  setSearchQuery("");
                }}
                className="mt-4 text-xs font-bold text-primary hover:underline"
              >
                வடிகட்டிகளை அழிக்க (Reset Filters)
              </button>
            </div>
          )}

          {/* Simple Pagination */}
          <div className="mt-12 flex items-center justify-center gap-2">
            <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-bold">1</span>
            <span className="px-3 py-1 bg-muted text-muted-foreground text-xs font-bold hover:text-foreground cursor-pointer">2</span>
            <span className="px-3 py-1 bg-muted text-muted-foreground text-xs font-bold hover:text-foreground cursor-pointer">3</span>
            <span className="px-2 text-xs text-muted-foreground">…</span>
            <span className="px-3 py-1 bg-muted text-muted-foreground text-xs font-bold hover:text-foreground cursor-pointer">Next »</span>
          </div>
        </section>

        {/* Upgrade Banner */}
        <section className="bg-accent border-t border-border py-12 px-4 text-center">
          <div className="mx-auto max-w-2xl">
            <h3 className="font-display text-2xl font-bold">முழுமையான பகுப்பாய்வுகளை அணுக வேண்டுமா?</h3>
            <p className="mt-2 font-tamil text-sm text-muted-foreground">
              Money Pechu வருடாந்திர சந்தா மூலம் அனைத்து பிரீமியம் கட்டுரைகளையும், மாஸ்டர்கிளாஸ் காணொளிகளையும் பெறுங்கள்.
            </p>
            <div className="mt-6">
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90"
              >
                சந்தா திட்டங்களைப் பார்க்க (View Pricing) <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
