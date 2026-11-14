import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, PlayCircle, ShieldCheck, Sprout, TrendingUp, Sparkles, Box } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArticleCard, CategoryTag } from "@/components/brand/ArticleCard";
import { ArticleReaderModal } from "@/components/brand/ArticleReaderModal";
import { FinancialCalculators } from "@/components/brand/FinancialCalculators";
import { TiltCard3D } from "@/components/brand/TiltCard3D";
import { Viewer360 } from "@/components/brand/Viewer360";
import { FloatingCoin } from "@/components/brand/FloatingCoin";
import { articlesData, type Article } from "@/data/articles";
import { booksData } from "@/data/books";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Money Pechu | தமிழ் நிதிச் செய்திகள் & நிதி விழிப்புணர்வு" },
      { name: "description", content: "Independent Tamil financial journalism: domestic and global business news, market analysis, premium insights and books by Money Pechu." },
      { property: "og:title", content: "Money Pechu — Tamil Financial Journalism" },
      { property: "og:description", content: "Domestic & global business news, market analysis and financial literacy in Tamil and English." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: IndexPage,
});

const globalCats = ["Global Markets", "Gold & Commodities"];

function SectionHead({ ta, en, to }: { ta: string; en: string; to?: string }) {
  return (
    <div className="mb-8 flex items-end justify-between border-b-2 border-foreground pb-3">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-primary">{en}</p>
        <h2 className="mt-1 font-display text-3xl font-bold">{ta}</h2>
      </div>
      {to && <Link to={to} className="inline-flex items-center gap-1 text-sm font-semibold hover:text-primary">அனைத்தும் <ArrowRight className="h-4 w-4" /></Link>}
    </div>
  );
}

function IndexPage() {
  const [lead, ...rest] = articlesData;
  const domestic = articlesData.filter((a) => !globalCats.includes(a.category));
  const global = articlesData.filter((a) => globalCats.includes(a.category));
  const books = booksData.slice(0, 4);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-12 lg:py-16 items-center">
          <div className="lg:col-span-5 flex flex-col justify-center">
            {/* Top pill with floating 3D micro gold coin */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200/80 w-fit mb-2">
              <FloatingCoin size="xs" animate={true} />
              <span className="font-tamil">Trust. Growth. Wealth. · நம்பிக்கை. வளர்ச்சி. செல்வம்</span>
            </div>

            <h1 className="mt-2 font-display text-4xl font-bold leading-[1.1] md:text-5xl">
              Simplify Finance in <span className="text-primary">Tamil</span> and English
            </h1>
            <p className="mt-5 font-tamil text-base text-muted-foreground leading-relaxed">
              சுயாதீனமான நிதி இதழியல் மற்றும் பாரபட்சமற்ற ஆய்வு — சிறு முதலீட்டாளர்கள், தொழில்முனைவோர் மற்றும் குடும்பங்களுக்காக.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/national-news" className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-transform hover:-translate-y-0.5">
                சமீபத்திய செய்திகள் <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/youtube-channels" className="inline-flex items-center gap-2 border border-foreground/30 px-5 py-3 text-sm font-semibold hover:bg-primary hover:text-white hover:border-primary transition-all hover:-translate-y-0.5">
                <PlayCircle className="h-4 w-4 text-emerald-600" /> Watch Market Update
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-6">
              {[[ShieldCheck, "Trust.", "Independent"], [TrendingUp, "Growth.", "Insights that compound"], [Sprout, "Wealth.", "For every investor"]].map(([I, t, s]) => {
                const Icon = I as typeof ShieldCheck;
                return <div key={t as string}><Icon className="h-5 w-5 text-primary" /><p className="mt-2 text-sm font-bold">{t as string}</p><p className="text-xs text-muted-foreground">{s as string}</p></div>;
              })}
            </div>
          </div>
          {lead && (
            <div className="lg:col-span-7">
              <TiltCard3D
                maxTilt={8}
                scaleOnHover={1.015}
                glowColor="rgba(5, 150, 105, 0.2)"
                onClick={() => setSelectedArticle(lead)}
                className="group cursor-pointer rounded-xl border border-slate-200/80 bg-white p-3 shadow-md"
              >
                <div className="aspect-16/10 overflow-hidden bg-muted rounded-lg relative">
                  <img src={lead.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute top-3 right-3 bg-[#0B192C]/80 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-1 rounded-md flex items-center gap-1.5 shadow-sm">
                    <Sparkles className="h-3 w-3 text-amber-400" />
                    <span>3D Interactive Card</span>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 px-1">
                  <CategoryTag tone="bear">Top Story</CategoryTag>
                  <CategoryTag>{lead.categoryTa}</CategoryTag>
                </div>
                <h2 className="mt-3 font-tamil text-2xl font-bold leading-snug group-hover:text-primary md:text-3xl px-1">{lead.title}</h2>
                <p className="mt-2 font-tamil text-muted-foreground line-clamp-2 px-1">{lead.excerpt}</p>
                <p className="mt-2 text-xs text-muted-foreground px-1">{lead.date} · {lead.readTime}</p>
              </TiltCard3D>
            </div>
          )}
        </section>

        {/* Domestic */}
        <section className="mx-auto max-w-7xl px-4 py-12">
          <SectionHead ta="உள்நாட்டு செய்திகள்" en="Domestic News" to="/national-news" />
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {domestic.slice(0, 6).map((a) => <ArticleCard key={a.id} article={a} onSelect={setSelectedArticle} />)}
          </div>
        </section>

        {/* International + Markets */}
        <section className="mx-auto grid max-w-7xl gap-12 px-4 py-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionHead ta="சர்வதேச செய்திகள்" en="International News" to="/international-news" />
            <div className="grid gap-8 sm:grid-cols-2">
              {(global.length ? global : rest).slice(0, 2).map((a) => <ArticleCard key={a.id} article={a} onSelect={setSelectedArticle} />)}
            </div>
          </div>
          <aside>
            <SectionHead ta="சந்தை நிலவரம்" en="Markets" />
            <ul className="divide-y divide-border border border-border bg-card">
              {["Sensex", "Nifty 50", "Gold 24K (10g)", "Silver (1kg)", "USD / INR"].map((m) => (
                <li key={m} className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="font-semibold">{m}</span>
                  <span className="text-muted-foreground">— —</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs italic text-muted-foreground">Placeholder — live market data source not yet connected.</p>
            <div className="mt-8">
              {rest.slice(0, 3).map((a) => <ArticleCard key={a.id} article={a} variant="row" onSelect={setSelectedArticle} />)}
            </div>
          </aside>
        </section>

        {/* Premium */}
        <section className="bg-linear-to-br from-[#0B192C] via-[#0F2942] to-[#0A3D2E] text-white border-y border-[#1E293B]">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">Premium Financial Analysis</p>
              <h2 className="mt-3 font-display text-4xl font-bold leading-tight">ஆழமான ஆய்வு. <span className="text-emerald-400">தெளிவான முடிவுகள்.</span></h2>
              <p className="mt-4 font-tamil text-slate-300">பிரத்யேக கட்டுரைகள், சந்தை அறிக்கைகள் மற்றும் நிபுணர் கருத்துகள் — விளம்பரமின்றி.</p>
            </div>
            <div className="border border-white/15 bg-white/5 p-8 backdrop-blur-sm rounded-sm">
              <ul className="space-y-3">
                {["Ad-free reading experience", "Premium articles & in-depth analysis", "Early access to market reports", "Exclusive member webinars"].map((b) => (
                  <li key={b} className="flex items-center gap-3 text-sm text-slate-200"><Check className="h-4 w-4 text-emerald-400" /> {b}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/pricing" className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">View Plans <ArrowRight className="h-4 w-4" /></Link>
                <Link to="/premium" className="inline-flex items-center gap-2 border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:border-emerald-400 hover:text-emerald-300">Premium Articles</Link>
              </div>
            </div>
          </div>
        </section>

        {/* 360° Interactive Wealth & Books 3D Showcase */}
        <section className="bg-slate-50 border-y border-slate-200 py-16">
          <div className="mx-auto max-w-7xl px-4">
            <div className="max-w-3xl mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-300">
                <Box className="w-3.5 h-3.5 text-emerald-700" />
                <span>3D Interactive Inspection • 360° பார்வை</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-tamil text-[#0B192C] mt-3">
                முதலீட்டுச் சொத்துக்கள் & நூல்கள் — நேரடி 360° பார்வை
              </h2>
              <p className="text-slate-600 font-tamil mt-2 text-sm sm:text-base">
                24 காரட் சான்றளிக்கப்பட்ட தங்கக் காசின் இருபுறங்கள் மற்றும் ஆனந்த் சீனிவாசன் அவர்களின்
                முக்கிய நிதி நூல்களை 360 கோணத்தில் சுழற்றிப் பாருங்கள்.
              </p>
            </div>

            <Viewer360 initialMode="coin" />
          </div>
        </section>

        {/* Books with 3D Card Tilts */}
        <section className="mx-auto max-w-7xl px-4 py-16">
          <SectionHead ta="Money Pechu புத்தகங்கள்" en="Books" to="/books" />
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {books.map((b) => (
              <Link key={b.id} to="/books" className="group block">
                <TiltCard3D
                  maxTilt={12}
                  scaleOnHover={1.03}
                  glowColor="rgba(5, 150, 105, 0.15)"
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs hover:shadow-lg transition-shadow"
                >
                  <div className="flex aspect-3/4 items-center justify-center bg-slate-50 p-4 rounded-lg overflow-hidden">
                    <img src={b.image} alt={b.title} loading="lazy" className="max-h-full object-contain shadow-md transition-transform duration-300 group-hover:scale-105" />
                  </div>
                  <h3 className="mt-3 font-tamil text-sm font-bold leading-snug line-clamp-2 group-hover:text-primary transition-colors">{b.titleTa ?? b.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{b.author}</p>
                  <p className="mt-2 font-bold font-sans">₹{b.price}{b.originalPrice && <span className="ml-2 text-xs font-normal text-muted-foreground line-through">₹{b.originalPrice}</span>}</p>
                </TiltCard3D>
              </Link>
            ))}
          </div>
        </section>

        {/* Interactive Financial Calculators */}
        <FinancialCalculators />

        {/* Newsletter */}
        <section className="border-y border-border bg-accent">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold">Weekly Market Wrap</h2>
              <p className="mt-1 font-tamil text-sm text-muted-foreground">வாரந்தோறும் முக்கிய சந்தை நிகழ்வுகள் உங்கள் மின்னஞ்சலில்.</p>
            </div>
            {subscribed ? (
              <p className="font-semibold text-accent-foreground">நன்றி! Thanks — we'll be in touch.</p>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); if (email) setSubscribed(true); }} className="flex w-full max-w-md">
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="min-w-0 flex-1 border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
                <button className="bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Subscribe</button>
              </form>
            )}
          </div>
        </section>
      </main>
      <ArticleReaderModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
      <Footer />
    </div>
  );
}
