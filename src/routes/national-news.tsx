import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Flame, Globe, Newspaper, PlayCircle, TrendingDown, TrendingUp, Youtube } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArticleCard, CategoryTag } from "@/components/brand/ArticleCard";
import { ArticleReaderModal } from "@/components/brand/ArticleReaderModal";
import { PeakChart } from "@/components/ui/peak-chart";
import { articlesData, type Article } from "@/data/articles";

export const Route = createFileRoute("/national-news")({
  head: () => ({
    meta: [
      { title: "உள்நாட்டு செய்திகள் | National Business News – Money Pechu" },
      {
        name: "description",
        content:
          "Latest Indian economic headlines, corporate earnings, stock market updates, RBI announcements, and financial news in Tamil.",
      },
    ],
  }),
  component: NationalNewsPage,
});

const categories = [
  { id: "all", label: "அனைத்தும்", labelEn: "All" },
  { id: "Domestic Economy", label: "பொருளாதாரம்", labelEn: "Economy" },
  { id: "Stock Market", label: "பங்குச் சந்தை", labelEn: "Markets" },
  { id: "RBI & Banking", label: "RBI & வங்கி", labelEn: "Banking" },
  { id: "Corporate", label: "நிறுவனங்கள்", labelEn: "Corporate" },
  { id: "Real Estate", label: "ரியல் எஸ்டேட்", labelEn: "Real Estate" },
];

const marketPulse = [
  { name: "NIFTY 50", value: "24,480.85", change: "+125.40 (+0.52%)", up: true },
  { name: "BSE SENSEX", value: "80,378.10", change: "+418.20 (+0.52%)", up: true },
  { name: "GOLD 24K (10g)", value: "₹78,450", change: "-210 (-0.27%)", up: false },
  { name: "SILVER (1kg)", value: "₹94,200", change: "+650 (+0.69%)", up: true },
  { name: "USD / INR", value: "₹84.38", change: "+0.04 (+0.05%)", up: true },
];

const NIFTY_DEFAULT_PEAK = {
  data: [23680, 23790, 23910, 23840, 24020, 24180, 24390, 24620, 24510, 24480.85],
  labels: ["W1", "W1+", "W2", "W2+", "W3", "W3+", "W4", "Peak", "Now", "Close"],
  value: 24620,
  caption: "30-Day NSE Peak",
};

const NIFTY_PEAK_SERIES: Record<string, { data: number[]; labels: string[]; value: number; caption: string }> = {
  Weekly: {
    data: [24120, 24210, 24185, 24340, 24480, 24425, 24480.85],
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Today"],
    value: 24480,
    caption: "Weekly High Momentum",
  },
  Monthly: NIFTY_DEFAULT_PEAK,
  Yearly: {
    data: [21450, 21890, 22320, 22650, 22980, 23540, 24120, 24860, 25110, 24780, 24480],
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
    value: 25110,
    caption: "52-Week Peak Level",
  },
};

function NationalNewsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [chartPeriod, setChartPeriod] = useState("Monthly");
  const niftyPeak = NIFTY_PEAK_SERIES[chartPeriod] ?? NIFTY_DEFAULT_PEAK;

  const domesticArticles = articlesData.filter(
    (a) => a.isDomestic !== false && a.category !== "Global Markets"
  );

  const filteredArticles = domesticArticles.filter((article) => {
    if (activeCategory === "all") return true;
    return article.category === activeCategory;
  });

  const leadArticle = domesticArticles[0];
  const gridArticles = filteredArticles.filter((a) => a.id !== leadArticle?.id);
  const trendingArticles = domesticArticles.slice(1, 4);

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
                  <Newspaper className="h-3.5 w-3.5" /> India Financial Dispatch
                </span>
                <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
                  உள்நாட்டு வணிகச் செய்திகள்
                </h1>
                <p className="mt-1.5 font-tamil text-sm text-muted-foreground max-w-2xl">
                  இந்தியப் பொருளாதாரம், பெருநிறுவனங்களின் வர்த்தகம் மற்றும் நிதிச் சந்தையின் முக்கிய நகர்வுகள்.
                </p>
              </div>

              {/* Quick Jump to International */}
              <Link
                to="/international-news"
                className="inline-flex items-center gap-2 text-xs font-semibold text-foreground hover:text-primary transition-colors border border-border rounded-lg px-3.5 py-2 bg-card w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Globe className="h-3.5 w-3.5 text-primary" /> சர்வதேச செய்திகள் பார்க்க (World News) &rarr;
              </Link>
            </div>

            {/* Editorial Underline Category Tabs */}
            <div className="mt-7 flex flex-wrap gap-5 border-t border-border pt-3" role="tablist" aria-label="National news categories">
              {categories.map((cat) => (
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

        {/* Lead Hero Story (when on "all" or matching) */}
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
                    e.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
                  }}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center lg:col-span-5">
                <div className="flex items-center gap-2">
                  <CategoryTag tone="bear">Top Story</CategoryTag>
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
                <h3 className="font-display text-xl font-bold">சமீபத்திய கட்டுரைகள்</h3>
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
              {/* Market Pulse Summary */}
              <div className="border border-border bg-card p-5">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <h4 className="font-display text-base font-bold flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-primary" /> சந்தை நிலவரம் (Market Pulse)
                  </h4>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                </div>
                <ul className="divide-y divide-border mt-2">
                  {marketPulse.map((item) => (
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
                  <span>NSE / BSE Indices</span>
                  <Link to="/pricing" className="text-primary font-semibold hover:underline">
                    நேரலை எச்சரிக்கைகள் &rarr;
                  </Link>
                </div>
              </div>

              {/* Interactive NIFTY 50 Peak Chart */}
              <div className="flex justify-center">
                <PeakChart
                  width={330}
                  accent="#39B54A"
                  data={niftyPeak.data}
                  labels={niftyPeak.labels}
                  value={niftyPeak.value}
                  valueSuffix=""
                  decimals={0}
                  title="NIFTY 50 Peak"
                  caption={niftyPeak.caption}
                  updatedText="Live NSE"
                  period={chartPeriod}
                  onPeriodChange={setChartPeriod}
                  formatValue={(v) => `${Math.round(v).toLocaleString("en-IN")}`}
                />
              </div>

              {/* Trending Stories */}
              <div className="border border-border bg-card p-5">
                <h4 className="font-display text-base font-bold flex items-center gap-1.5 border-b border-border pb-3">
                  <Flame className="h-4 w-4 text-secondary" /> அதிக வாசிக்கப்பட்டவை (Trending)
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
                  <span className="text-xs font-bold uppercase tracking-wider">Money Pechu YouTube</span>
                </div>
                <h4 className="mt-2 font-display text-base font-bold">
                  சமீபத்திய சந்தை பகுப்பாய்வு வீடியோ
                </h4>
                <div className="relative mt-3 aspect-video overflow-hidden bg-slate-900 flex items-center justify-center group cursor-pointer rounded-xs">
                  <img
                    src="/site-assets/dad2b653c52d6531.webp"
                    alt="Money Pechu YouTube Video"
                    className="h-full w-full object-cover opacity-85 group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center group-hover:bg-slate-950/20 transition-colors">
                    <PlayCircle className="h-12 w-12 text-white fill-red-600/80 drop-shadow-md group-hover:scale-110 transition-transform" />
                  </div>
                </div>
                <p className="mt-3 font-tamil text-xs text-muted-foreground line-clamp-2">
                  இந்திய பங்குச் சந்தை சரிவா அல்லது உயர்வா? ஆனந்த் சீனிவாசன் விரிவான விளக்கம்.
                </p>
                <div className="mt-4">
                  <Link
                    to="/youtube-channels"
                    className="inline-flex w-full items-center justify-center gap-2 bg-red-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-red-700 transition-colors"
                  >
                    YouTube சேனலைப் பார்வையிட (Subscribe) &rarr;
                  </Link>
                </div>
              </div>

              {/* Books Promo Card */}
              <div className="border border-primary/30 bg-primary/5 p-5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Money Pechu Books</span>
                <h4 className="mt-1 font-display text-base font-bold">ஆனந்த் சீனிவாசன் புத்தகங்கள்</h4>
                <p className="mt-1 font-tamil text-xs text-muted-foreground">
                  பங்குச் சந்தை மற்றும் தனிநபர் நிதி மேலாண்மை குறித்த சிறந்த வழிகாட்டிகள்.
                </p>
                <Link
                  to="/books"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                >
                  புத்தகங்களை ஆர்டர் செய்ய <ArrowRight className="h-3 w-3" />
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
