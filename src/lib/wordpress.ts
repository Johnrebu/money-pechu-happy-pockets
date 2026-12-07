import { useQuery } from "@tanstack/react-query";
import { fetchWpArticleBySlugFn, fetchWpLibraryPostsFn } from "@/lib/wp-server-fn";
import {
  FALLBACK_LIBRARY_ARTICLES,
  articleSlugKey,
  type LibraryArticle,
  type LibrarySection,
} from "@/lib/wp-shared";

export {
  FALLBACK_LIBRARY_ARTICLES,
  articleSlugKey,
  mapWpPost,
  toLibraryArticle,
  type BookCoverVariant,
  type LibraryArticle,
  type LibrarySection,
  type WPPostRaw,
} from "@/lib/wp-shared";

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
