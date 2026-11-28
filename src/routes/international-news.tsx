import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, DollarSign, Flame, Globe, Newspaper, PlayCircle, TrendingDown, TrendingUp, Youtube } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArticleCard, CategoryTag } from "@/components/brand/ArticleCard";
import { ArticleReaderModal } from "@/components/brand/ArticleReaderModal";
import { PeakChart } from "@/components/ui/peak-chart";
import { articlesData, type Article } from "@/data/articles";

export const Route = createFileRoute("/international-news")({
  head: () => ({
    meta: [
      { title: "சர்வதேச செய்திகள் | International Business & World Markets – Money Pechu" },
      {
        name: "description",
        content:
          "Global stock markets, US Federal Reserve decisions, crude oil prices, gold commodity trends, and international financial intelligence in Tamil.",
      },
    ],
  }),
  component: InternationalNewsPage,
});

const intlCategories = [
  { id: "all", label: "அனைத்தும்", labelEn: "All" },
  { id: "Global Markets", label: "உலக சந்தைகள்", labelEn: "World Markets" },
  { id: "Gold & Commodities", label: "தங்கம் & கமாடிட்டி", labelEn: "Gold & Commodities" },
  { id: "Value Investing", label: "முதலீட்டு உலகம்", labelEn: "Global Value" },
  { id: "Forex & Oil", label: "கச்சா எண்ணெய் & நாணயம்", labelEn: "Forex & Oil" },
];

const globalMarketPulse = [
  { name: "DOW JONES", value: "43,910.98", change: "+259.65 (+0.59%)", up: true },
  { name: "S&P 500", value: "5,983.99", change: "+22.44 (+0.38%)", up: true },
  { name: "NASDAQ", value: "19,281.40", change: "+17.32 (+0.09%)", up: true },
  { name: "BRENT CRUDE", value: "$73.87", change: "-1.76 (-2.33%)", up: false },
  { name: "GOLD (USD/oz)", value: "$2,684.50", change: "-11.20 (-0.42%)", up: false },
  { name: "US 10Y YIELD", value: "4.31%", change: "-0.03 (-0.69%)", up: false },
];

const GLOBAL_DEFAULT_PEAK = {
  data: [5690, 5740, 5785, 5760, 5820, 5895, 5960, 6012, 5990, 5984],
  labels: ["D1", "D4", "D8", "D12", "D16", "D20", "D24", "Peak", "D28", "Now"],
  value: 6012,
  caption: "S&P 500 30-Day Peak",
};

const GLOBAL_PEAK_SERIES: Record<string, { data: number[]; labels: string[]; value: number; caption: string }> = {
  Weekly: {
    data: [5890, 5915, 5902, 5948, 5984, 5971, 5984],
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Today"],
    value: 5984,
    caption: "Wall Street Weekly Peak",
  },
  Monthly: GLOBAL_DEFAULT_PEAK,
  Yearly: {
    data: [4780, 4950, 5120, 5040, 5280, 5460, 5590, 5640, 5760, 5850, 6012],
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
    value: 6012,
    caption: "52-Week Global High",
  },
};

function InternationalNewsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [chartPeriod, setChartPeriod] = useState("Monthly");
  const globalPeak = GLOBAL_PEAK_SERIES[chartPeriod] ?? GLOBAL_DEFAULT_PEAK;

  const internationalArticles = articlesData.filter(
    (a) => a.isDomestic === false || ["Global Markets", "Gold & Commodities", "Value Investing"].includes(a.category)
  );

  const filteredArticles = internationalArticles.filter((article) => {
    if (activeCategory === "all") return true;
    return article.category === activeCategory;
  });

  const leadArticle = internationalArticles[0];
  const gridArticles = filteredArticles.filter((a) => a.id !== leadArticle?.id);
  const trendingArticles = internationalArticles.slice(1, 4);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main-content">
        {/* Header Breadcrumb / Title Bar */}
        <section className="border-b border-border bg-[#F4EFE4]/60 py-10 px-4">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-primary">
                  <Globe className="h-3.5 w-3.5" /> World Financial Intelligence
                </span>
                <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
                  சர்வதேச வணிகச் செய்திகள்
                </h1>
                <p className="mt-1.5 font-tamil text-sm text-muted-foreground max-w-2xl">
                  அமெரிக்கப் பங்குச் சந்தை, கச்சா எண்ணெய், சர்வதேச தங்கம் விலை மற்றும் புவிசார் அரசியல் பொருளாதார மாற்றங்கள்.
                </p>
              </div>

              {/* Quick Jump to National */}
              <Link
                to="/national-news"
                className="inline-flex items-center gap-2 text-xs font-semibold text-foreground hover:text-primary transition-colors border border-border rounded-lg px-3.5 py-2 bg-card w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Newspaper className="h-3.5 w-3.5 text-primary" /> உள்நாட்டு செய்திகள் பார்க்க (India News) &rarr;
              </Link>
            </div>

            {/* Editorial Underline Category Tabs */}
            <div className="mt-7 flex flex-wrap gap-5 border-t border-border pt-3" role="tablist" aria-label="International news categories">
              {intlCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`border-b-2 pb-2 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-t-xs ${
                    activeCategory === cat.id
                      ? "border-primary text-foreground font-bold"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="font-tamil">{cat.label}</span>
                  <span className="ml-1 opacity-70 text-[10px]">({cat.labelEn})</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Lead Hero Story */}
        {leadArticle && (activeCategory === "all" || leadArticle.category === activeCategory) && (
          <section className="mx-auto max-w-7xl px-4 pt-10 pb-6">
            <div
              onClick={() => setSelectedArticle(leadArticle)}
              className="group grid gap-8 border border-border bg-card p-4 lg:grid-cols-12 lg:p-6 transition-all hover:border-foreground/30 hover:shadow-md cursor-pointer"
            >
              <div className="aspect-16/10 overflow-hidden bg-muted lg:col-span-7">
                <img
                  src={leadArticle.image}
                  alt={leadArticle.title}
                  onError={(e) => {
                    e.currentTarget.src = "/site-assets/585836d5cbcc3596.webp";
                  }}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center lg:col-span-5">
                <div className="flex items-center gap-2">
                  <CategoryTag tone="bull">Global Lead</CategoryTag>
                  <CategoryTag>{leadArticle.categoryTa}</CategoryTag>
                  <span className="text-xs text-muted-foreground ml-auto">{leadArticle.readTime}</span>
                </div>
                <h2 className="mt-4 font-tamil text-2xl font-bold leading-snug group-hover:text-primary transition-colors md:text-3xl">
                  {leadArticle.title}
                </h2>
                <p className="mt-3 font-tamil text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                  {leadArticle.excerpt}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                  <span>{leadArticle.date}</span>
                  <span className="font-semibold text-primary inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    முழுமையாக வாசிக்க &rarr;
                  </span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Main Content Layout: Grid + Sidebar */}
        <section className="mx-auto max-w-7xl px-4 py-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Articles Grid (8 cols) */}
            <div className="lg:col-span-8">
              <div className="mb-6 flex items-center justify-between border-b border-border pb-2">
                <h3 className="font-display text-xl font-bold">சர்வதேச தலைப்புச் செய்திகள்</h3>
                <span className="text-xs text-muted-foreground">
                  {gridArticles.length + (leadArticle ? 1 : 0)} செய்திகள்
                </span>
              </div>

              {gridArticles.length > 0 ? (
                <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
                  {gridArticles.map((article) => (
                    <ArticleCard key={article.id} article={article} onSelect={setSelectedArticle} />
                  ))}
                </div>
              ) : (
                <div className="border border-dashed border-border py-12 text-center">
                  <p className="font-tamil text-muted-foreground text-sm">
                    இந்தப் பிரிவில் தற்சமயம் கூடுதல் கட்டுரைகள் இல்லை.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveCategory("all")}
                    className="mt-3 text-xs font-bold text-primary hover:underline"
                  >
                    அனைத்து செய்திகளையும் பார்க்க (View All)
                  </button>
                </div>
              )}
            </div>

            {/* Right Sidebar (4 cols) */}
            <aside className="lg:col-span-4 space-y-8">
              {/* Global Market Pulse */}
              <div className="border border-border bg-card p-5">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <h4 className="font-display text-base font-bold flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-primary" /> உலக சந்தை நிலவரம் (World Indices)
                  </h4>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                </div>
                <ul className="divide-y divide-border mt-2">
                  {globalMarketPulse.map((item) => (
                    <li key={item.name} className="py-2.5 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-foreground block">{item.name}</span>
                        <span className="text-muted-foreground font-mono">{item.value}</span>
                      </div>
                      <span
                        className={`font-semibold inline-flex items-center gap-0.5 ${
                          item.up ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
                        }`}
                      >
                        {item.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                        {item.change}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>Wall Street / Commodities</span>
                  <Link to="/pricing" className="text-primary font-semibold hover:underline">
                    உலகளாவிய எச்சரிக்கைகள் &rarr;
                  </Link>
                </div>
              </div>

              {/* Interactive S&P 500 Peak Chart */}
              <div className="flex justify-center">
                <PeakChart
                  width={330}
                  accent="#1678ff"
                  data={globalPeak.data}
                  labels={globalPeak.labels}
                  value={globalPeak.value}
                  valueSuffix=""
                  decimals={0}
                  title="S&P 500 Peak"
                  caption={globalPeak.caption}
                  updatedText="Wall Street Live"
                  period={chartPeriod}
                  onPeriodChange={setChartPeriod}
                  formatValue={(v) => `${Math.round(v).toLocaleString("en-US")}`}
                />
              </div>

              {/* Trending Stories */}
              <div className="border border-border bg-card p-5">
                <h4 className="font-display text-base font-bold flex items-center gap-1.5 border-b border-border pb-3">
                  <Flame className="h-4 w-4 text-secondary" /> சர்வதேச ட்ரெண்டிங் (Top Global)
                </h4>
                <div className="mt-2 divide-y divide-border">
                  {trendingArticles.map((art) => (
                    <ArticleCard key={art.id} article={art} variant="row" onSelect={setSelectedArticle} />
                  ))}
                </div>
              </div>

              {/* YouTube Video Channel Showcase */}
              <div className="border border-border bg-linear-to-b from-red-950/20 to-card p-5">
                <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
                  <Youtube className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Money Pechu English & Global</span>
                </div>
                <h4 className="mt-2 font-display text-base font-bold">
                  Global Macro & Gold Outlook
                </h4>
                <div className="relative mt-3 aspect-video overflow-hidden bg-slate-900 flex items-center justify-center group cursor-pointer rounded-xs">
                  <img
                    src="/site-assets/585836d5cbcc3596.webp"
                    alt="Money Pechu Global Macro Video"
                    className="h-full w-full object-cover opacity-85 group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center group-hover:bg-slate-950/20 transition-colors">
                    <PlayCircle className="h-12 w-12 text-white fill-red-600/80 drop-shadow-md group-hover:scale-110 transition-transform" />
                  </div>
                </div>
                <p className="mt-3 font-tamil text-xs text-muted-foreground line-clamp-2">
                  அமெரிக்க தேர்தல், வட்டி குறைப்பு மற்றும் உலகப் பொருளாதாரத்தில் அதன் தாக்கம் — சர்வதேச பார்வை.
                </p>
                <div className="mt-4">
                  <Link
                    to="/youtube-channels"
                    className="inline-flex w-full items-center justify-center gap-2 bg-red-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-red-700 transition-colors"
                  >
                    YouTube வீடியோக்களைப் பார்க்க &rarr;
                  </Link>
                </div>
              </div>

              {/* Gold & Commodity Alert */}
              <div className="border border-amber-500/30 bg-amber-500/5 p-5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                  Commodity Tracker
                </span>
                <h4 className="mt-1 font-display text-base font-bold">தங்க முதலீட்டாளர்களுக்கான குறிப்புகள்</h4>
                <p className="mt-1 font-tamil text-xs text-muted-foreground">
                  மத்திய கிழக்கு பதற்றங்கள் மற்றும் உலகளாவிய கரன்சி மதிப்பிறக்க சூழலில் 24K தங்கத்தின் நீண்டகால வளர்ச்சி.
                </p>
                <Link
                  to="/premium"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline"
                >
                  தங்கக் கட்டுரைகளை வாசிக்க <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <ArticleReaderModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
      <Footer />
    </div>
  );
}
