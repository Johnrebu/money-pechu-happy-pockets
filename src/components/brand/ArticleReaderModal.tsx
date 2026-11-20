import { useState, useEffect } from "react";
import { ArrowLeft, Bookmark, Check, Copy, Heart, MessageSquare, Share2, Sparkles, Twitter } from "lucide-react";
import type { Article } from "@/data/articles";
import { articlesData } from "@/data/articles";
import { CategoryTag } from "@/components/brand/ArticleCard";

interface ArticleReaderModalProps {
  article: Article | null;
  onClose: () => void;
}

export function ArticleReaderModal({ article, onClose }: ArticleReaderModalProps) {
  const [copied, setCopied] = useState(false);
  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg">("base");
  const [liked, setLiked] = useState(false);

  // Keyboard Escape listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && article) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.origin + article.slug);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const relatedArticles = articlesData
    .filter((a) => a.id !== article.id && (a.category === article.category || a.categoryTa === article.categoryTa))
    .slice(0, 3);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Article Preview"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#26352D]/40 backdrop-blur-sm flex justify-center p-0 sm:p-4 md:p-6 animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="relative w-full max-w-4xl bg-white border border-[#E5EDE7] rounded-none sm:rounded-3xl shadow-2xl flex flex-col min-h-screen sm:min-h-0 sm:my-auto overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Action Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#E5EDE7] bg-white/95 backdrop-blur px-4 py-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#64748B] hover:text-[#26352D] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>செய்திகளுக்குத் திரும்புக (Back)</span>
          </button>

          <div className="flex items-center gap-2">
            {/* Font Size Adjuster */}
            <div className="hidden sm:flex items-center border border-border rounded text-[11px] overflow-hidden mr-2">
              <button
                type="button"
                onClick={() => setFontSize("sm")}
                className={`px-2 py-1 ${fontSize === "sm" ? "bg-muted font-bold text-foreground" : "text-muted-foreground"}`}
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => setFontSize("base")}
                className={`px-2 py-1 ${fontSize === "base" ? "bg-muted font-bold text-foreground" : "text-muted-foreground"}`}
              >
                A
              </button>
              <button
                type="button"
                onClick={() => setFontSize("lg")}
                className={`px-2 py-1 ${fontSize === "lg" ? "bg-muted font-bold text-foreground" : "text-muted-foreground"}`}
              >
                A+
              </button>
            </div>

            {/* Like Button */}
            <button
              type="button"
              onClick={() => setLiked(!liked)}
              className={`p-2 border border-border rounded transition-colors ${liked ? "text-rose-600 border-rose-200 bg-rose-50 dark:bg-rose-950/30" : "text-muted-foreground hover:text-foreground"
                }`}
              title="Like Article"
            >
              <Heart className={`h-4 w-4 ${liked ? "fill-rose-600" : ""}`} />
            </button>

            {/* WhatsApp Share */}
            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(article.title + " " + "https://moneypechu.com" + article.slug)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1.5 bg-[#25D366] text-white rounded text-xs font-bold hover:opacity-90 inline-flex items-center gap-1"
            >
              <Share2 className="h-3.5 w-3.5" /> Share
            </a>

            {/* Copy Link */}
            <button
              type="button"
              onClick={handleCopyLink}
              className="p-2 border border-border rounded text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              title="Copy Link"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Article Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 md:p-10 space-y-8">
          {/* Header Metadata */}
          <div>
            <div className="flex items-center gap-2">
              <CategoryTag tone="bull">{article.categoryTa}</CategoryTag>
              <span className="text-xs text-muted-foreground">·</span>
              <span className="text-xs font-medium text-muted-foreground">{article.readTime}</span>
              <span className="text-xs text-muted-foreground">·</span>
              <span className="text-xs text-muted-foreground">{article.date}</span>
            </div>

            <h1 className="mt-4 font-tamil text-2xl sm:text-3xl md:text-4xl font-bold text-foreground leading-snug">
              {article.title}
            </h1>

            <p className="mt-4 font-tamil text-base sm:text-lg text-muted-foreground leading-relaxed border-l-4 border-primary pl-4 italic">
              {article.excerpt}
            </p>
          </div>

          {/* Featured Image */}
          <div className="aspect-video overflow-hidden bg-muted border border-border shadow-sm">
            <img
              src={article.image}
              alt={article.title}
              onError={(e) => {
                e.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
              }}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Article Full Editorial Content */}
          <div
            className={`font-tamil text-foreground/90 leading-[1.85] space-y-5 ${fontSize === "sm" ? "text-sm" : fontSize === "lg" ? "text-lg" : "text-base"
              }`}
          >
            <p>
              நடப்பு நிதியாண்டில் இந்திய சந்தைகள் மற்றும் சர்வதேச வர்த்தகத்தில் ஏற்பட்டுள்ள மாற்றங்கள் பெரும்
              தாக்கத்தை ஏற்படுத்தி வருகின்றன. பண்டிகைக் கால நுகர்வு மற்றும் நிறுவனங்களின் நிதிநிலை அறிக்கைகள் முதலீட்டாளர்களுக்கு
              புதிய நம்பிக்கையை அளித்துள்ளன.
            </p>
            <p>
              மேக்ரோ பொருளாதாரக் குறியீடுகள் சீரான வளர்ச்சியை சுட்டிக்காட்டுகின்றன. பணவீக்கம் ரிசர்வ் வங்கியின்
              இலக்கு வரம்பிற்குள் தங்கியுள்ள நிலையில், தொழில்துறை உற்பத்தி மற்றும் சில்லறை நுகர்வு வலுவடைந்துள்ளது.
              குறிப்பாக கிராமப்புற மற்றும் இரண்டாம் நிலை நகரங்களில் இருந்து வரும் தேவைகள் பெருநிறுவனங்களின் விற்பனை
              வளர்ச்சியை உந்துகின்றன.
            </p>

            {/* Editorial Highlight Quote */}
            <div className="my-8 border-y-2 border-foreground bg-card p-6 text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-primary block mb-2">
                ஆனந்த் சீனிவாசன் வழிகாட்டல்
              </span>
              <p className="font-display text-xl sm:text-2xl font-bold text-foreground leading-normal italic">
                "சந்தை உயர்வில் பேராசை கொள்ளாமலும், சந்தை சரிவில் பீதியடையாமலும் இருப்புநிலை உறுதியான நிறுவனங்களில்
                நீண்டகால நோக்கில் முதலீடு செய்வதே செல்வத்தை காக்கும் ஒரே வழி."
              </p>
            </div>

            <p>
              பங்குச் சந்தையில் முதலீடு செய்பவர்கள் குறுகிய கால ஏற்ற இறக்கங்களைக் கண்டு அச்சமடையாமல், முறையான
              மதிப்பீட்டு விதிகளின்படி முதலீடுகளை மறுசீரமைக்க வேண்டும். பணப்புழக்கத்தை கையில் வைத்திருப்பதும், தங்கம் போன்ற
              பாதுகாப்பான மாற்று முதலீடுகளில் ஒரு குறிப்பிட்ட சதவீதத்தை முதலீடு செய்வதும் இடர் மேலாண்மைக்கு இன்றியமையாதது.
            </p>
            <p>
              சர்வதேச காரணிகளான அமெரிக்க பெடரல் வட்டி விகித நகர்வுகள், கச்சா எண்ணெய் விலை மற்றும் புவிசார் அரசியல்
              பதற்றங்கள் ஆகியவற்றையும் தொடர்ச்சியாகக் கண்காணித்து விழிப்புணர்வுடன் முடிவுகளை எடுக்க வேண்டும்.
            </p>
          </div>

          {/* Author Card: Anand Srinivasan & Editorial Desk */}
          <div className="mt-12 border border-border bg-card p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <img
              src="/anand-srinivasan.jpg"
              onError={(e) => {
                e.currentTarget.src = "/site-assets/anand-srinivasan.jpg";
              }}
              alt="Anand Srinivasan & Money Pechu Editorial"
              className="h-20 w-20 rounded-full object-cover object-top border-2 border-primary shrink-0 shadow-sm"
            />
            <div className="text-center sm:text-left flex-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                Author & Editorial Insight
              </span>
              <h3 className="font-display text-lg font-bold text-foreground mt-0.5">
                ஆனந்த் சீனிவாசன் & Money Pechu ஆய்வுக் குழு
              </h3>
              <p className="mt-1 font-tamil text-xs text-muted-foreground leading-relaxed">
                30 ஆண்டுகளுக்கும் மேலான மூலதன சந்தை அனுபவம் வாய்ந்த முன்னணி நிதி ஆலோசகர் மற்றும் நூலாசிரியர்.
                சிறு முதலீட்டாளர்களுக்கான நிதி விழிப்புணர்வை தமிழிலும் ஆங்கிலத்திலும் பரப்பி வருகிறார்.
              </p>
              <div className="mt-3 flex flex-wrap justify-center sm:justify-start gap-3 text-xs">
                <a
                  href="https://x.com/PechuMoney"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <Twitter className="h-3 w-3" /> @PechuMoney
                </a>
                <span className="text-muted-foreground">·</span>
                <a
                  href="https://www.youtube.com/@MoneyPechu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-600 font-semibold hover:underline"
                >
                  YouTube சேனல்
                </a>
              </div>
            </div>
          </div>

          {/* Related Articles Section */}
          {relatedArticles.length > 0 && (
            <div className="mt-12 border-t border-border pt-8">
              <h4 className="font-display text-lg font-bold mb-4">தொடர்புடைய கட்டுரைகள் (Related Stories)</h4>
              <div className="grid gap-4 sm:grid-cols-3">
                {relatedArticles.map((rel) => (
                  <div
                    key={rel.id}
                    className="border border-border bg-card p-3 rounded-sm group hover:border-foreground/30 transition-all cursor-pointer"
                    onClick={() => {
                      onClose();
                      // In a single-page flow, could update active article
                    }}
                  >
                    <img
                      src={rel.image}
                      alt={rel.title}
                      className="aspect-16/10 w-full object-cover bg-muted mb-2 group-hover:scale-102 transition-transform"
                    />
                    <CategoryTag>{rel.categoryTa}</CategoryTag>
                    <h5 className="mt-2 font-tamil text-xs font-bold line-clamp-2 group-hover:text-primary transition-colors">
                      {rel.title}
                    </h5>
                    <p className="mt-1 text-[10px] text-muted-foreground">{rel.date}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

