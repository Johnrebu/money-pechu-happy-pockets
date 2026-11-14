import React from "react";
import type { Article } from "@/data/articles";

export function CategoryTag({ children, tone = "bull" }: { children: React.ReactNode; tone?: "bull" | "bear" | "ink" }) {
  const cls = tone === "bear" ? "bg-secondary text-secondary-foreground" : tone === "ink" ? "bg-ink text-ink-foreground" : "bg-primary text-primary-foreground";
  return <span className={`inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${cls}`}>{children}</span>;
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
        className="group flex gap-4 border-b border-border py-4 last:border-0 cursor-pointer"
      >
        <img src={article.image} alt="" loading="lazy" className="h-20 w-28 shrink-0 bg-muted object-cover" />
        <div className="min-w-0">
          <CategoryTag>{article.categoryTa}</CategoryTag>
          <h3 className="mt-1.5 font-tamil text-sm font-semibold leading-snug group-hover:text-primary line-clamp-2 transition-colors">
            {article.title}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground font-mono">{article.date} · {article.readTime}</p>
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
      className="group block cursor-pointer"
    >
      <div className="aspect-16/10 overflow-hidden bg-muted">
        <img
          src={article.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="mt-3">
        <CategoryTag>{article.categoryTa}</CategoryTag>
      </div>
      <h3 className="mt-2 font-tamil text-lg font-bold leading-snug group-hover:text-primary line-clamp-3 transition-colors">
        {article.title}
      </h3>
      <p className="mt-2 font-tamil text-sm text-muted-foreground line-clamp-2 leading-relaxed">
        {article.excerpt}
      </p>
      <p className="mt-3 text-xs font-medium text-muted-foreground font-mono">
        {article.date} · {article.readTime}
      </p>
    </a>
  );
}
