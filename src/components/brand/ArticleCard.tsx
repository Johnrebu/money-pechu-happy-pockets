import React from "react";
import type { Article } from "@/data/articles";

export function CategoryTag({
  children,
  tone = "bull",
}: {
  children: React.ReactNode;
  tone?: "bull" | "bear" | "ink";
}) {
  const cls =
    tone === "bear"
      ? "bg-[#D92D20] text-white"
      : tone === "ink"
        ? "bg-[#142333] text-white"
        : "bg-[#13865C] text-white";
  return (
    <span
      className={`inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-xs ${cls}`}
    >
      {children}
    </span>
  );
}

export function FinancialVerdictBadge({ category }: { category: string }) {
  const cat = category.toLowerCase();
  if (cat.includes("gold") || cat.includes("தங்கம்")) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-semibold rounded-xs bg-amber-50 text-amber-900 border border-amber-200">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" />
        தங்கப் பாதுகாப்பு
      </span>
    );
  }
  if (cat.includes("stock") || cat.includes("fmcg") || cat.includes("பங்கு")) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-semibold rounded-xs bg-emerald-50 text-emerald-900 border border-emerald-200">
        <span className="h-1.5 w-1.5 rounded-full bg-[#13865C]" aria-hidden="true" />
        நீண்டகால முதலீடு
      </span>
    );
  }
  if (cat.includes("loan") || cat.includes("rbi") || cat.includes("கடன்")) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-semibold rounded-xs bg-rose-50 text-rose-900 border border-rose-200">
        <span className="h-1.5 w-1.5 rounded-full bg-[#D92D20]" aria-hidden="true" />
        வட்டித் தாக்கம்
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-semibold rounded-xs bg-slate-100 text-slate-700 border border-slate-200">
      <span className="h-1.5 w-1.5 rounded-full bg-slate-500" aria-hidden="true" />
      ஆரம்ப நிலை நட்பு
    </span>
  );
}

export function ArticleCard({
  article,
  variant = "default",
  onSelect,
}: {
  article: Article;
  variant?: "default" | "row";
  onSelect?: (article: Article) => void;
}) {
  const href = `https://moneypechu.com${article.slug}`;

  const handleClick = (e: React.MouseEvent) => {
    if (onSelect) {
      e.preventDefault();
      onSelect(article);
    }
  };

  if (variant === "row") {
    return (
      <a
        href={href}
        onClick={handleClick}
        target={onSelect ? undefined : "_blank"}
        rel={onSelect ? undefined : "noopener noreferrer"}
        className="group flex gap-4 border-b border-border py-4 last:border-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
      >
        <img
          src={article.image}
          alt={article.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
          }}
          className="h-20 w-28 shrink-0 rounded-xs bg-muted object-cover"
        />
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <CategoryTag>{article.categoryTa}</CategoryTag>
            <FinancialVerdictBadge category={article.category + " " + article.title} />
          </div>
          <h3 className="mt-1.5 font-tamil text-sm font-bold leading-snug text-foreground group-hover:text-primary line-clamp-2 transition-colors">
            {article.title}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground font-mono tabular-nums">
            {article.date} · {article.readTime}
          </p>
        </div>
      </a>
    );
  }

  return (
    <a
      href={href}
      onClick={handleClick}
      target={onSelect ? undefined : "_blank"}
      rel={onSelect ? undefined : "noopener noreferrer"}
      className="group flex flex-col justify-between border border-border bg-card p-4 rounded-lg hover:border-foreground/25 hover:shadow-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div>
        <div className="aspect-16/10 overflow-hidden rounded-sm bg-muted">
          <img
            src={article.image}
            alt={article.title}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
            }}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
          />
        </div>
        <div className="mt-3.5 flex items-center gap-1.5 flex-wrap">
          <CategoryTag>{article.categoryTa}</CategoryTag>
          <FinancialVerdictBadge category={article.category + " " + article.title} />
        </div>
        <h3 className="mt-2.5 font-tamil text-lg font-bold leading-snug text-foreground group-hover:text-primary line-clamp-3 transition-colors">
          {article.title}
        </h3>
        <p className="mt-2 font-tamil text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {article.excerpt}
        </p>
      </div>
      <p className="mt-4 pt-3 border-t border-border/70 text-xs font-medium text-muted-foreground font-mono tabular-nums">
        {article.date} · {article.readTime}
      </p>
    </a>
  );
}
