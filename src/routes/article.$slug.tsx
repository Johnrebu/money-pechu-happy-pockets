import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Share2,
  User,
} from "lucide-react";
import {
  FALLBACK_LIBRARY_ARTICLES,
  articleSlugKey,
  findLibraryArticleBySlug,
  useLibraryArticleBySlug,
  useLibraryArticles,
} from "@/lib/wordpress";
import { BookCoverCard } from "@/components/library/BookCoverCard";
import { CategoryTag } from "@/components/brand/ArticleCard";

export const Route = createFileRoute("/article/$slug")({
  head: ({ params }) => {
    const found = findLibraryArticleBySlug(FALLBACK_LIBRARY_ARTICLES, params.slug);
    return {
      meta: [
        {
          title: found
            ? `${found.title} | Money Pechu Library`
            : "Money Pechu — Financial Library Reader",
        },
        {
          name: "description",
          content: found?.excerpt || "Money Pechu financial journalism and market insights.",
        },
      ],
    };
  },
  component: ArticleReadingRoomPage,
});

function ArticleReadingRoomPage() {
  const { slug } = Route.useParams();
  const navigate = useNavigate();
  const { data } = useLibraryArticles();
  const { data: singleArticle } = useLibraryArticleBySlug(slug);
  const articles = data.articles;

  const article =
    singleArticle ??
    findLibraryArticleBySlug(articles, slug) ??
    findLibraryArticleBySlug(FALLBACK_LIBRARY_ARTICLES, slug) ??
    articles[0];

  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg">("base");
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);

  // Scroll reading progress indicator (bookmark ribbon)
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.scrollTo({ top: 0, behavior: "auto" });

    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setProgress(100);
        return;
      }
      setProgress(Math.min(100, Math.max(0, Math.round((window.scrollY / total) * 100))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [slug]);

  if (!article) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="font-display text-2xl font-bold text-[#1E293B]">Article Not Found</h1>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#13865C] px-4 py-2 text-xs font-bold text-white"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Library
        </Link>
      </div>
    );
  }

  const currentIdx = articles.findIndex((a) => a.id === article.id);
  const prevArticle = currentIdx > 0 ? articles[currentIdx - 1] : undefined;
  const nextArticle =
    currentIdx >= 0 && currentIdx < articles.length - 1 ? articles[currentIdx + 1] : undefined;

  const relatedArticles = articles
    .filter((a) => a.id !== article.id && (a.category === article.category || a.isDomestic === article.isDomestic))
    .slice(0, 3);

  const handleCopyLink = () => {
    if (typeof window === "undefined") return;
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1E293B] selection:bg-emerald-100 selection:text-emerald-900">
      {/* Bookmark Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-stone-200/70">
        <div
          className="h-full bg-[#39B54A] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Quiet Reading Header */}
      <header className="sticky top-1 z-40 mx-auto max-w-5xl px-4 pt-3">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E5DEC9] bg-white/90 backdrop-blur-md px-4 py-2.5 shadow-sm">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-[#13865C] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="font-tamil">நூலகத்திற்குத் திரும்புக</span>
            <span className="hidden sm:inline font-sans text-slate-400">(Back to Library)</span>
          </Link>

          <div className="flex items-center gap-2">
            {/* Bookmark percentage pill */}
            <span className="hidden md:inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-1 text-[11px] font-mono font-semibold text-amber-900">
              <Bookmark className="w-3 h-3 text-[#D4AF37]" />
              {progress}% Read
            </span>

            {/* Font size controls */}
            <div className="hidden sm:flex items-center rounded-lg border border-stone-200 overflow-hidden text-[11px]">
              {(["sm", "base", "lg"] as const).map((sz, i) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFontSize(sz)}
                  className={`px-2 py-1 cursor-pointer ${
                    fontSize === sz ? "bg-[#1E293B] text-white font-bold" : "text-slate-600 hover:bg-stone-100"
                  }`}
                >
                  {i === 0 ? "A-" : i === 1 ? "A" : "A+"}
                </button>
              ))}
            </div>

            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(article.title + " " + article.externalUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-[#25D366] px-2.5 py-1.5 text-xs font-bold text-white hover:opacity-90"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Share</span>
            </a>

            <button
              type="button"
              onClick={handleCopyLink}
              aria-label="Copy article link"
              className="rounded-lg border border-stone-200 p-1.5 text-slate-600 hover:text-[#1E293B] cursor-pointer"
            >
              {copied ? <Check className="h-4 w-4 text-[#39B54A]" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Quiet Reading Canvas */}
      <main className="mx-auto max-w-3xl px-4 sm:px-6 pt-10 pb-20">
        <article>
          {/* Edition & Category Metadata */}
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <CategoryTag tone="bull">{article.categoryTa}</CategoryTag>
            <span className="font-mono text-[11px] text-slate-400">{article.editionNumber}</span>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1 text-slate-500 font-mono">
              <Clock className="w-3.5 h-3.5 text-[#13865C]" />
              {article.readTime}
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500 font-sans">{article.date}</span>
          </div>

          <h1 className="mt-5 font-tamil text-2xl sm:text-4xl font-extrabold text-[#1E293B] leading-[1.3]">
            {article.title}
          </h1>

          <p className="mt-5 border-l-4 border-[#39B54A] pl-4 font-tamil text-base sm:text-lg text-slate-600 leading-relaxed italic">
            {article.excerpt}
          </p>

          {/* Author Strip */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-[#E5DEC9] py-3.5 text-xs">
            <div className="flex items-center gap-2.5">
              <img
                src="/anand-srinivasan.jpg"
                onError={(e) => {
                  e.currentTarget.src = "/site-assets/anand-srinivasan.jpg";
                }}
                alt={article.author}
                className="h-9 w-9 rounded-full object-cover object-top border border-[#39B54A]"
              />
              <div>
                <p className="font-tamil font-bold text-[#1E293B] flex items-center gap-1">
                  <User className="w-3 h-3 text-[#13865C]" />
                  {article.author}
                </p>
                <p className="text-[11px] text-slate-500">Money Pechu Financial Library</p>
              </div>
            </div>

            <a
              href={article.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#13865C] hover:underline"
            >
              Original WordPress Edition <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Featured Cover Artwork */}
          <figure className="mt-8 overflow-hidden rounded-2xl border border-[#DFD8C6] bg-white shadow-md">
            <img
              src={article.image}
              alt={article.title}
              onError={(e) => {
                e.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
              }}
              className="aspect-video w-full object-cover"
            />
          </figure>

          {/* Article Body */}
          {article.contentHtml ? (
            <div
              className={`mt-10 font-tamil text-[#1E293B]/90 leading-[1.9] space-y-5 prose prose-slate max-w-none ${
                fontSize === "sm" ? "text-sm" : fontSize === "lg" ? "text-lg" : "text-base"
              }`}
              dangerouslySetInnerHTML={{ __html: article.contentHtml }}
            />
          ) : (
            <div
              className={`mt-10 font-tamil text-[#1E293B]/90 leading-[1.9] space-y-6 ${
                fontSize === "sm" ? "text-sm" : fontSize === "lg" ? "text-lg sm:text-xl" : "text-base sm:text-[17px]"
              }`}
            >
              <p>
                நடப்பு நிதியாண்டில் இந்திய சந்தைகள் மற்றும் சர்வதேச வர்த்தகத்தில் ஏற்பட்டுள்ள மாற்றங்கள்
                பெரும் தாக்கத்தை ஏற்படுத்தி வருகின்றன. பண்டிகைக் கால நுகர்வு மற்றும் நிறுவனங்களின்
                நிதிநிலை அறிக்கைகள் முதலீட்டாளர்களுக்கு புதிய நம்பிக்கையை அளித்துள்ளன.
              </p>
              <p>
                மேக்ரோ பொருளாதாரக் குறியீடுகள் சீரான வளர்ச்சியை சுட்டிக்காட்டுகின்றன. பணவீக்கம்
                ரிசர்வ் வங்கியின் இலக்கு வரம்பிற்குள் தங்கியுள்ள நிலையில், தொழில்துறை உற்பத்தி மற்றும்
                சில்லறை நுகர்வு வலுவடைந்துள்ளது. குறிப்பாக கிராமப்புற மற்றும் இரண்டாம் நிலை நகரங்களில்
                இருந்து வரும் தேவைகள் பெருநிறுவனங்களின் விற்பனை வளர்ச்சியை உந்துகின்றன.
              </p>

              <blockquote className="my-8 rounded-2xl border border-[#DFD8C6] bg-white p-6 text-center shadow-xs">
                <span className="block text-[11px] font-bold uppercase tracking-widest text-[#13865C] mb-2">
                  ஆனந்த் சீனிவாசன் வழிகாட்டல்
                </span>
                <p className="font-display text-lg sm:text-2xl font-bold text-[#1E293B] italic leading-relaxed">
                  &ldquo;சந்தை உயர்வில் பேராசை கொள்ளாமலும், சந்தை சரிவில் பீதியடையாமலும் இருப்புநிலை
                  உறுதியான நிறுவனங்களில் நீண்டகால நோக்கில் முதலீடு செய்வதே செல்வத்தை காக்கும் ஒரே வழி.&rdquo;
                </p>
              </blockquote>

              <p>
                பங்குச் சந்தையில் முதலீடு செய்பவர்கள் குறுகிய கால ஏற்ற இறக்கங்களைக் கண்டு அச்சமடையாமல்,
                முறையான மதிப்பீட்டு விதிகளின்படி முதலீடுகளை மறுசீரமைக்க வேண்டும். பணப்புழக்கத்தை
                கையில் வைத்திருப்பதும், தங்கம் போன்ற பாதுகாப்பான மாற்று முதலீடுகளில் ஒரு குறிப்பிட்ட
                சதவீதத்தை முதலீடு செய்வதும் இடர் மேலாண்மைக்கு இன்றியமையாதது.
              </p>
              <p>
                சர்வதேச காரணிகளான அமெரிக்க பெடரல் வட்டி விகித நகர்வுகள், கச்சா எண்ணெய் விலை மற்றும்
                புவிசார் அரசியல் பதற்றங்கள் ஆகியவற்றையும் தொடர்ச்சியாகக் கண்காணித்து விழிப்புணர்வுடன்
                முடிவுகளை எடுக்க வேண்டும்.
              </p>
            </div>
          )}

          {/* Previous / Next Volume Navigation */}
          <nav
            aria-label="Previous and Next Articles"
            className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#E5DEC9] pt-8"
          >
            {prevArticle ? (
              <Link
                to="/article/$slug"
                params={{ slug: articleSlugKey(prevArticle.slug) }}
                className="group rounded-xl border border-[#DFD8C6] bg-white p-4 hover:border-[#39B54A] transition-colors"
              >
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400">
                  <ArrowLeft className="w-3 h-3" /> Previous Volume
                </span>
                <p className="mt-1.5 font-tamil text-sm font-bold text-[#1E293B] group-hover:text-[#13865C] line-clamp-2">
                  {prevArticle.title}
                </p>
              </Link>
            ) : (
              <div />
            )}

            {nextArticle && (
              <Link
                to="/article/$slug"
                params={{ slug: articleSlugKey(nextArticle.slug) }}
                className="group rounded-xl border border-[#DFD8C6] bg-white p-4 text-right hover:border-[#39B54A] transition-colors"
              >
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400">
                  Next Volume <ArrowRight className="w-3 h-3" />
                </span>
                <p className="mt-1.5 font-tamil text-sm font-bold text-[#1E293B] group-hover:text-[#13865C] line-clamp-2">
                  {nextArticle.title}
                </p>
              </Link>
            )}
          </nav>

          {/* Related Volumes Shelf */}
          {relatedArticles.length > 0 && (
            <section className="mt-14 border-t border-[#E5DEC9] pt-10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-xl font-bold text-[#1E293B]">
                  தொடர்புடைய நூல்கள் (Related Volumes)
                </h2>
                <Link to="/" className="text-xs font-bold text-[#13865C] hover:underline">
                  Full Library &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {relatedArticles.map((rel) => (
                  <BookCoverCard
                    key={rel.id}
                    article={rel}
                    onPickUp={(picked) =>
                      navigate({
                        to: "/article/$slug",
                        params: { slug: articleSlugKey(picked.slug) },
                      })
                    }
                  />
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
    </div>
  );
}
