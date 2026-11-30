import { createServerFn } from "@tanstack/react-start";
import {
  FALLBACK_LIBRARY_ARTICLES,
  mapWpPost,
  type LibraryArticle,
  type WPPostRaw,
} from "@/lib/wordpress";

const WP_API_BASE = "https://moneypechu.com/wp-json/wp/v2";

export const fetchWpLibraryPostsFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<{
    articles: LibraryArticle[];
    source: "wordpress" | "editorial-archive";
  }> => {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(`${WP_API_BASE}/posts?_embed&per_page=12`, {
        signal: controller.signal,
        headers: { Accept: "application/json" },
      });
      clearTimeout(timer);

      if (!res.ok) {
        return { articles: FALLBACK_LIBRARY_ARTICLES, source: "editorial-archive" };
      }

      const json = (await res.json()) as WPPostRaw[];
      if (!Array.isArray(json) || json.length === 0) {
        return { articles: FALLBACK_LIBRARY_ARTICLES, source: "editorial-archive" };
      }

      return {
        articles: json.map((post, idx) => mapWpPost(post, idx)),
        source: "wordpress",
      };
    } catch {
      return { articles: FALLBACK_LIBRARY_ARTICLES, source: "editorial-archive" };
    }
  }
);

export const fetchWpArticleBySlugFn = createServerFn({ method: "GET" })
  .inputValidator((slug: string) => slug)
  .handler(async ({ data: slug }): Promise<LibraryArticle | null> => {
    try {
      const cleanSlug = decodeURIComponent(slug).replace(/^\/+|\/+$/g, "");
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(
        `${WP_API_BASE}/posts?_embed&slug=${encodeURIComponent(cleanSlug)}`,
        {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        }
      );
      clearTimeout(timer);

      if (!res.ok) return null;
      const json = (await res.json()) as WPPostRaw[];
      const first = json[0];
      if (!first) return null;
      return mapWpPost(first, 0);
    } catch {
      return null;
    }
  });
