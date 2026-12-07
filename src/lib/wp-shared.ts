import { articlesData, type Article } from "@/data/articles";

export type BookCoverVariant =
  | "featured"
  | "breaking"
  | "business"
  | "analysis"
  | "longform";

export interface LibraryArticle extends Article {
  author: string;
  contentHtml?: string;
  externalUrl: string;
  variant: BookCoverVariant;
  editionNumber: string;
  isFeatured?: boolean;
}

export interface LibrarySection {
  id: string;
  slug: string;
  labelTa: string;
  labelEn: string;
  descriptionTa: string;
  descriptionEn: string;
  accent: string;
  shelfCode: string;
}

export interface WPPostRaw {
  id: number;
  slug: string;
  link: string;
  date: string;
  title?: { rendered?: string };
  excerpt?: { rendered?: string };
  content?: { rendered?: string };
  _embedded?: {
    author?: Array<{ name?: string }>;
    "wp:featuredmedia"?: Array<{ source_url?: string }>;
    "wp:term"?: Array<Array<{ name?: string; slug?: string }>>;
  };
}

export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, "—")
    .replace(/&#8216;/g, "'")
    .replace(/&#8217;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&#038;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

export function estimateReadTime(text: string): string {
  const words = stripHtml(text).split(/\s+/).filter(Boolean).length;
  const mins = Math.max(2, Math.ceil(words / 180));
  return `${mins} min read`;
}

export function inferVariant(article: Article, index: number): BookCoverVariant {
  if (index === 0) return "featured";
  const cat = article.category.toLowerCase();
  if (cat.includes("global") || cat.includes("stock")) return "analysis";
  if (cat.includes("rbi") || cat.includes("gold")) return "breaking";
  if (cat.includes("value") || cat.includes("real estate")) return "longform";
  return "business";
}

export function articleSlugKey(slug: string): string {
  const clean = slug.replace(/^\/+|\/+$/g, "");
  const parts = clean.split("/");
  return parts[parts.length - 1] || clean;
}

export function toLibraryArticle(
  article: Article,
  index: number,
  extra?: Partial<LibraryArticle>
): LibraryArticle {
  return {
    ...article,
    author: extra?.author || "ஆனந்த் சீனிவாசன் & Money Pechu Desk",
    externalUrl:
      extra?.externalUrl ||
      `https://moneypechu.com${article.slug.startsWith("/") ? article.slug : `/${article.slug}`}`,
    variant: extra?.variant || inferVariant(article, index),
    editionNumber: `VOL. ${String(index + 1).padStart(2, "0")}`,
    isFeatured: index === 0,
    ...(extra?.contentHtml ? { contentHtml: extra.contentHtml } : {}),
  };
}

export const FALLBACK_LIBRARY_ARTICLES: LibraryArticle[] = articlesData.map((a, idx) =>
  toLibraryArticle(a, idx)
);

export function mapWpPost(post: WPPostRaw, index: number): LibraryArticle {
  const title = stripHtml(post.title?.rendered || "Money Pechu Story");
  const excerpt = stripHtml(post.excerpt?.rendered || "");
  const contentHtml = post.content?.rendered || "";
  const categoryTerm = post._embedded?.["wp:term"]?.[0]?.[0];
  const categoryName = categoryTerm?.name || "Financial News";
  const image =
    post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
    FALLBACK_LIBRARY_ARTICLES[index % FALLBACK_LIBRARY_ARTICLES.length]?.image ||
    "/site-assets/dad2b653c52d6531.webp";
  const author = post._embedded?.author?.[0]?.name || "ஆனந்த் சீனிவாசன் & Money Pechu Desk";
  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
  });

  const base: Article = {
    id: String(post.id),
    slug: `/${post.slug}`,
    title,
    excerpt: excerpt || stripHtml(contentHtml).slice(0, 160),
    category: categoryName,
    categoryTa: categoryName,
    date: formattedDate,
    image,
    readTime: estimateReadTime(contentHtml || excerpt),
    isDomestic: !categoryName.toLowerCase().includes("global"),
  };

  return toLibraryArticle(base, index, {
    author,
    contentHtml,
    externalUrl: post.link || `https://moneypechu.com/${post.slug}`,
  });
}
