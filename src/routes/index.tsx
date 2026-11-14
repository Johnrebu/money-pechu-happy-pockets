import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, PlayCircle, ShieldCheck, Sprout, TrendingUp } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArticleCard, CategoryTag } from "@/components/brand/ArticleCard";
import { ArticleReaderModal } from "@/components/brand/ArticleReaderModal";
import { FinancialCalculators } from "@/components/brand/FinancialCalculators";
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
        <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-widest text-secondary">Money Pechu · மணி பேச்சு</p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.1] md:text-5xl">
              Simplify Finance in <span className="text-primary">Tamil</span> and English
            </h1>
            <p className="mt-5 font-tamil text-base text-muted-foreground">
              சுயாதீனமான நிதி இதழியல் மற்றும் பாரபட்சமற்ற ஆய்வு — சிறு முதலீட்டாளர்கள், தொழில்முனைவோர் மற்றும் குடும்பங்களுக்காக.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/national-news" className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                சமீபத்திய செய்திகள் <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/youtube-channels" className="inline-flex items-center gap-2 border border-foreground px-5 py-3 text-sm font-semibold hover:bg-foreground hover:text-background">
                <PlayCircle className="h-4 w-4" /> Watch Market Update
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
            <div onClick={() => setSelectedArticle(lead)} className="group lg:col-span-7 cursor-pointer">
              <div className="aspect-16/10 overflow-hidden bg-muted">
                <img src={lead.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="mt-4 flex items-center gap-2"><CategoryTag tone="bear">Top Story</CategoryTag><CategoryTag>{lead.categoryTa}</CategoryTag></div>
              <h2 className="mt-3 font-tamil text-2xl font-bold leading-snug group-hover:text-primary md:text-3xl">{lead.title}</h2>
              <p className="mt-2 font-tamil text-muted-foreground line-clamp-2">{lead.excerpt}</p>
              <p className="mt-2 text-xs text-muted-foreground">{lead.date} · {lead.readTime}</p>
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
        <section className="bg-ink text-ink-foreground">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary">Premium Financial Analysis</p>
              <h2 className="mt-3 font-display text-4xl font-bold leading-tight">ஆழமான ஆய்வு. <span className="text-primary">தெளிவான முடிவுகள்.</span></h2>
              <p className="mt-4 font-tamil text-ink-foreground/70">பிரத்யேக கட்டுரைகள், சந்தை அறிக்கைகள் மற்றும் நிபுணர் கருத்துகள் — விளம்பரமின்றி.</p>
            </div>
            <div className="border border-ink-foreground/15 p-8">
              <ul className="space-y-3">
                {["Ad-free reading experience", "Premium articles & in-depth analysis", "Early access to market reports", "Exclusive member webinars"].map((b) => (
                  <li key={b} className="flex items-center gap-3 text-sm"><Check className="h-4 w-4 text-primary" /> {b}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/pricing" className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">View Plans <ArrowRight className="h-4 w-4" /></Link>
                <Link to="/premium" className="inline-flex items-center gap-2 border border-ink-foreground/30 px-5 py-3 text-sm font-semibold hover:border-primary">Premium Articles</Link>
              </div>
            </div>
          </div>
        </section>

        {/* Books */}
        <section className="mx-auto max-w-7xl px-4 py-16">
          <SectionHead ta="Money Pechu புத்தகங்கள்" en="Books" to="/books" />
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {books.map((b) => (
              <Link key={b.id} to="/books" className="group">
                <div className="flex aspect-3/4 items-center justify-center bg-muted p-6">
                  <img src={b.image} alt={b.title} loading="lazy" className="max-h-full object-contain shadow-md transition-transform group-hover:-translate-y-1" />
                </div>
                <h3 className="mt-3 font-tamil text-sm font-bold leading-snug line-clamp-2 group-hover:text-primary">{b.titleTa ?? b.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{b.author}</p>
                <p className="mt-2 font-bold">₹{b.price}{b.originalPrice && <span className="ml-2 text-xs font-normal text-muted-foreground line-through">₹{b.originalPrice}</span>}</p>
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
