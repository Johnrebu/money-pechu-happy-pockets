import { useQuery } from "@tanstack/react-query";
import { articlesData, type Article } from "@/data/articles";
import { fetchWpArticleBySlugFn, fetchWpLibraryPostsFn } from "@/lib/wp-server-fn";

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

export const LIBRARY_SECTIONS: LibrarySection[] = [
  {
    id: "all",
    slug: "all",
    labelTa: "முழு நூலகம்",
    labelEn: "All Shelves",
    descriptionTa: "இன்றைய அனைத்து நிதி, சந்தை மற்றும் பொருளாதாரப் பதிப்புகள் ஒரே இடத்தில்.",
    descriptionEn: "Every edition across Indian markets, global macro, and personal wealth.",
    accent: "#13865C",
    shelfCode: "MP-00",
  },
  {
    id: "indian-markets",
    slug: "indian-markets",
    labelTa: "இந்தியச் சந்தை",
    labelEn: "Indian Markets",
    descriptionTa: "NIFTY, SENSEX, பங்குச் சந்தை நகர்வுகள் மற்றும் சில்லறை முதலீட்டாளர் போக்குகள்.",
    descriptionEn: "NSE/BSE momentum, Diwali Muhurat trends, and retail participation.",
    accent: "#39B54A",
    shelfCode: "MP-01",
  },
  {
    id: "global-markets",
    slug: "global-markets",
    labelTa: "உலகச் சந்தைகள்",
    labelEn: "Global Markets",
    descriptionTa: "அமெரிக்க டவ், பெடரல் ரிசர்வ், கச்சா எண்ணெய் மற்றும் சர்வதேச வர்த்தகம்.",
    descriptionEn: "Wall Street indices, Fed rate cycles, semiconductors, and macro shifts.",
    accent: "#1E293B",
    shelfCode: "MP-02",
  },
  {
    id: "economy",
    slug: "economy",
    labelTa: "பொருளாதாரம்",
    labelEn: "Economy",
    descriptionTa: "இந்திய மேக்ரோ பொருளாதாரம், நுகர்வு வளர்ச்சி மற்றும் பணவீக்க ஆய்வுகள்.",
    descriptionEn: "Macro indicators, festive consumption, and FMCG demand cycles.",
    accent: "#0F6F4C",
    shelfCode: "MP-03",
  },
  {
    id: "business",
    slug: "business",
    labelTa: "நிறுவனங்கள்",
    labelEn: "Business",
    descriptionTa: "டாடா, டைட்டன் மற்றும் முன்னணி இந்திய நிறுவனங்களின் வியூக நகர்வுகள்.",
    descriptionEn: "Corporate leadership, quarterly results, and brand expansion.",
    accent: "#B45309",
    shelfCode: "MP-04",
  },
  {
    id: "investment",
    slug: "investment",
    labelTa: "முதலீடு & தங்கம்",
    labelEn: "Investment & Gold",
    descriptionTa: "மதிப்பு முதலீடு, வாரன் பஃபெட் உத்திகள் மற்றும் 24K தங்கப் பாதுகாப்பு.",
    descriptionEn: "Value investing principles, share buybacks, and bullion hedging.",
    accent: "#D4AF37",
    shelfCode: "MP-05",
  },
  {
    id: "banking",
    slug: "banking",
    labelTa: "வங்கி & கடன்",
    labelEn: "Banking & RBI",
    descriptionTa: "ரிசர்வ் வங்கி கொள்கை, வட்டி விகிதங்கள் மற்றும் வீட்டுக் கடன் வழிகாட்டிகள்.",
    descriptionEn: "RBI monetary policy, repo rates, and housing loan outlooks.",
    accent: "#E31C24",
    shelfCode: "MP-06",
  },
  {
    id: "real-estate",
    slug: "real-estate",
    labelTa: "தமிழ்நாடு & ரியல் எஸ்டேட்",
    labelEn: "TN & Real Estate",
    descriptionTa: "சென்னை, பெங்களூரு சொத்து சந்தை மற்றும் பிராந்திய வணிக வளர்ச்சி.",
    descriptionEn: "Metro residential demand, rental yields, and regional commerce.",
    accent: "#0369A1",
    shelfCode: "MP-07",
  },
];

function stripHtml(html: string): string {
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

function estimateReadTime(text: string): string {
  const words = stripHtml(text).split(/\s+/).filter(Boolean).length;
  const mins = Math.max(2, Math.ceil(words / 180));
  return `${mins} min read`;
}

function inferVariant(article: Article, index: number): BookCoverVariant {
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

export function toLibraryArticle(article: Article, index: number, extra?: Partial<LibraryArticle>): LibraryArticle {
  return {
    ...article,
    author: extra?.author || "ஆனந்த் சீனிவாசன் & Money Pechu Desk",
    externalUrl: extra?.externalUrl || `https://moneypechu.com${article.slug.startsWith("/") ? article.slug : `/${article.slug}`}`,
    variant: extra?.variant || inferVariant(article, index),
    editionNumber: `VOL. ${String(index + 1).padStart(2, "0")}`,
    isFeatured: index === 0,
    ...(extra?.contentHtml ? { contentHtml: extra.contentHtml } : {}),
  };
}

export const FALLBACK_LIBRARY_ARTICLES: LibraryArticle[] = articlesData.map((a, idx) =>
  toLibraryArticle(a, idx)
);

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

export async function fetchLibraryArticles(): Promise<{
  articles: LibraryArticle[];
  source: "wordpress" | "editorial-archive";
}> {
  try {
    return await fetchWpLibraryPostsFn();
  } catch {
    return { articles: FALLBACK_LIBRARY_ARTICLES, source: "editorial-archive" };
  }
}

export function matchesLibrarySection(article: LibraryArticle, sectionId: string): boolean {
  if (sectionId === "all") return true;
  const cat = `${article.category} ${article.categoryTa} ${article.title}`.toLowerCase();
  switch (sectionId) {
    case "indian-markets":
      return cat.includes("stock") || cat.includes("பங்கு") || cat.includes("sensex") || cat.includes("nifty");
    case "global-markets":
      return article.isDomestic === false || cat.includes("global") || cat.includes("fed") || cat.includes("dow");
    case "economy":
      return cat.includes("economy") || cat.includes("பொருளாதாரம்") || cat.includes("fmcg");
    case "business":
      return cat.includes("corporate") || cat.includes("நிறுவன") || cat.includes("tata") || cat.includes("titan");
    case "investment":
      return cat.includes("value") || cat.includes("gold") || cat.includes("தங்கம்") || cat.includes("berkshire");
    case "banking":
      return cat.includes("rbi") || cat.includes("banking") || cat.includes("வங்கி") || cat.includes("loan");
    case "real-estate":
      return cat.includes("real estate") || cat.includes("ரியல் எஸ்டேட்") || cat.includes("chennai");
    default:
      return true;
  }
}

export function useLibraryArticles() {
  return useQuery({
    queryKey: ["money-pechu-library-articles"],
    queryFn: fetchLibraryArticles,
    initialData: { articles: FALLBACK_LIBRARY_ARTICLES, source: "editorial-archive" as const },
    staleTime: 1000 * 60 * 5,
    retry: false,
  });
}

export function useLibraryArticleBySlug(slug: string) {
  const { data } = useLibraryArticles();
  const cachedMatch = findLibraryArticleBySlug(data.articles, slug);

  return useQuery({
    queryKey: ["money-pechu-library-article", slug],
    queryFn: async () => {
      const wpArticle = await fetchWpArticleBySlugFn({ data: slug });
      return (
        wpArticle ??
        findLibraryArticleBySlug(FALLBACK_LIBRARY_ARTICLES, slug) ??
        FALLBACK_LIBRARY_ARTICLES[0]!
      );
    },
    initialData: cachedMatch,
    enabled: !cachedMatch,
    staleTime: 1000 * 60 * 10,
    retry: false,
  });
}

export function findLibraryArticleBySlug(articles: LibraryArticle[], slugParam: string): LibraryArticle | undefined {
  const normalized = decodeURIComponent(slugParam).replace(/^\/+|\/+$/g, "");
  return articles.find(
    (a) =>
      articleSlugKey(a.slug) === normalized ||
      a.id === normalized ||
      a.slug.replace(/^\/+|\/+$/g, "") === normalized
  );
}
