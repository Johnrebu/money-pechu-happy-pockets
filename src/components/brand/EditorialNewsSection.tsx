import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import { articleSlugKey, useLibraryArticles } from "@/lib/wordpress";
import { cn } from "@/lib/utils";

interface EditorialNewsSectionProps {
  lang: "ta" | "en";
}

export function EditorialNewsSection({ lang }: EditorialNewsSectionProps) {
  const { data } = useLibraryArticles();
  const [activeCat, setActiveCat] = useState<string>("all");

  // Deduplicate stories by normalized headline
  const uniqueArticles = useMemo(() => {
    const seen = new Set<string>();
    return data.articles.filter((art) => {
      const key = art.title.trim().toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [data.articles]);

  const categories = [
    { id: "all", labelTa: "அனைத்தும்", labelEn: "All" },
    { id: "domestic", labelTa: "இந்தியச் சந்தை", labelEn: "India" },
    { id: "global", labelTa: "உலகச் சந்தை", labelEn: "Global" },
    { id: "gold", labelTa: "தங்கம் & கடன்", labelEn: "Gold & RBI" },
  ];

  const filtered = useMemo(() => {
    return uniqueArticles.filter((art) => {
      if (activeCat === "all") return true;
      if (activeCat === "domestic") return art.isDomestic !== false;
      if (activeCat === "global") return art.isDomestic === false || art.category.toLowerCase().includes("global");
      if (activeCat === "gold") {
        const c = `${art.category} ${art.title}`.toLowerCase();
        return c.includes("gold") || c.includes("rbi") || c.includes("தங்கம்");
      }
      return true;
    });
  }, [uniqueArticles, activeCat]);

  const featured = filtered[0] ?? uniqueArticles[0];
  const compactList = filtered.slice(1, 7);

  return (
    <section
      id="editorial-news"
      aria-labelledby="news-heading"
      className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 border-b border-[#E4DFD3]"
    >
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7414]">
            {lang === "ta" ? "நிதி இதழியல்" : "EDITORIAL DESK"}
          </p>
          <h2
            id="news-heading"
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#142333] sm:text-4xl"
          >
            {lang === "ta" ? "இன்றைய முக்கியச் செய்திகள்" : "Today's Financial Stories"}
          </h2>
        </div>

        <Link
          to="/national-news"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#13865C] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13865C] rounded-xs"
        >
          <span>{lang === "ta" ? "அனைத்து செய்திகள்" : "All Dispatches"}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label={lang === "ta" ? "செய்திப் பிரிவுகள்" : "News categories"}
        className="mb-8 flex flex-wrap gap-4 border-b border-[#E4DFD3] pb-3"
      >
        {categories.map((cat) => {
          const active = activeCat === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCat(cat.id)}
              className={cn(
                "border-b-2 pb-2 text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13865C]",
                active
                  ? "border-[#C9A227] text-[#142333] font-bold"
                  : "border-transparent text-slate-600 hover:text-[#142333]"
              )}
            >
              <span className={lang === "ta" ? "font-tamil" : "font-sans"}>
                {lang === "ta" ? cat.labelTa : cat.labelEn}
              </span>
            </button>
          );
        })}
      </div>

      {/* One Featured Story + Compact List */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {featured && (
          <Link
            to="/article/$slug"
            params={{ slug: articleSlugKey(featured.slug) }}
            className="group lg:col-span-7 flex flex-col overflow-hidden rounded-[12px] border border-[#E4DFD3] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13865C]"
          >
            <div className="aspect-video w-full overflow-hidden bg-stone-100">
              <img
                src={featured.image}
                alt={featured.title}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
                }}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
              />
            </div>
            <div className="p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="rounded-xs bg-[#0E1A16] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#F5F0E1]">
                  {lang === "ta" ? featured.categoryTa : featured.category}
                </span>
                <span className="font-mono">{featured.date}</span>
                <span className="inline-flex items-center gap-1 font-mono">
                  <Clock className="h-3 w-3 text-[#13865C]" aria-hidden="true" />
                  {featured.readTime}
                </span>
              </div>
              <h3 className="mt-3 font-tamil text-xl sm:text-2xl font-bold leading-[1.6] text-[#142333] group-hover:text-[#13865C] transition-colors">
                {featured.title}
              </h3>
              <p className="mt-2 font-tamil text-sm text-slate-600 line-clamp-3 leading-[1.7]">
                {featured.excerpt}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#13865C]">
                <span>{lang === "ta" ? "முழுவதும் படிக்க" : "Read Story"}</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </span>
            </div>
          </Link>
        )}

        {/* Compact List */}
        <div className="lg:col-span-5 divide-y divide-[#E4DFD3] rounded-[12px] border border-[#E4DFD3] bg-white px-5 shadow-sm">
          {compactList.map((art) => (
            <Link
              key={art.id}
              to="/article/$slug"
              params={{ slug: articleSlugKey(art.slug) }}
              className="group flex items-start gap-4 py-4 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13865C] rounded-xs"
            >
              <img
                src={art.image}
                alt={art.title}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
                }}
                className="h-16 w-24 shrink-0 rounded-[8px] bg-stone-100 object-cover"
              />
              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-bold text-[#9A7414]">
                  {lang === "ta" ? art.categoryTa : art.category}
                </span>
                <h4 className="mt-0.5 font-tamil text-sm font-bold leading-[1.6] text-[#142333] line-clamp-2 group-hover:text-[#13865C] transition-colors">
                  {art.title}
                </h4>
                <p className="mt-1 font-mono text-[11px] text-slate-500">
                  {art.date} · {art.readTime}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
