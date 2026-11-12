import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { booksData } from "@/data/books";
import { articlesData } from "@/data/articles";
import {
  BookOpen,
  ShoppingBag,
  TrendingUp,
  Award,
  Star,
  ArrowRight,
  ShieldCheck,
  Youtube,
  Sparkles,
  PieChart,
  Coins,
  CheckCircle,
  ExternalLink,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Money Pechu | Clear, Practical Financial Literacy & Bestselling Books",
      },
      {
        name: "description",
        content:
          "Clear, practical financial literacy, stock market insights, and bestselling personal finance books in Tamil and English by Anand Srinivasan.",
      },
    ],
  }),
  component: IndexPage,
});

function IndexPage() {
  const featuredBooks = booksData.filter((b) => b.featured).slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-linear-to-b from-[#0b2b21] via-[#0f382b] to-background text-white pt-12 pb-16 md:pt-16 md:pb-24">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d4af37_1px,transparent_1px)] bg-size-[24px_24px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: Hero Text */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-semibold tracking-wide">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>நேர்மையான • எளிய • நடைமுறை நிதி விழிப்புணர்வு</span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight font-tamil leading-tight">
                  அனைத்து தலைமுறையினருக்கும்{" "}
                  <span className="text-accent underline decoration-accent/40 decoration-wavy underline-offset-8">
                    நடைமுறை நிதி அறிவு
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-emerald-100/90 font-tamil leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  பங்குச் சந்தை, மியூச்சுவல் ஃபண்ட், தங்கம் மற்றும் நீண்டகால முதலீடுகளை எளிய தமிழில் கற்றுக் கொள்ளுங்கள். பொருளாதார நிபுணர் <strong>ஆனந்த் சீனிவாசன்</strong> அவர்களின் 25+ ஆண்டுகால அனுபவ வழிகாட்டல்.
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
                  <Link
                    to="/books"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-accent text-emerald-950 font-bold hover:bg-accent/90 transition-all font-tamil shadow-lg hover:shadow-accent/20 cursor-pointer"
                  >
                    <BookOpen className="w-5 h-5" />
                    <span>புத்தகங்கள் வாங்க (Buy Books)</span>
                  </Link>

                  <a
                    href="#financial-content"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium border border-white/20 transition-all font-tamil cursor-pointer"
                  >
                    <span>சந்தை கட்டுரைகள் படிக்க</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                {/* Trust Metrics Bar */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-emerald-800/60 max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-accent font-sans">1M+</div>
                    <div className="text-xs text-emerald-200/80 font-tamil">சமூக வாசகர்கள்</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-accent font-sans">12+</div>
                    <div className="text-xs text-emerald-200/80 font-tamil">வெளியான நிதி நூல்கள்</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-accent font-sans">25+</div>
                    <div className="text-xs text-emerald-200/80 font-tamil">ஆண்டுகால அனுபவம்</div>
                  </div>
                </div>
              </div>

              {/* Right Column: Hero Spotlight Card */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-md bg-linear-to-br from-[#124233] to-[#0c3125] p-6 sm:p-8 rounded-3xl border border-emerald-700/50 shadow-2xl">
                  <div className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-accent text-emerald-950 text-xs font-bold uppercase tracking-wider shadow-sm">
                    Bestseller Bundle
                  </div>

                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src="/site-assets/bab42595798c9695.png"
                      alt="சாதாரண பங்கு, அசாதாரண லாபம்"
                      className="h-28 w-auto object-contain drop-shadow-md rounded"
                    />
                    <img
                      src="/site-assets/9d1d3f267e6656ce.png"
                      alt="Ordinary Stocks Extraordinary Profits"
                      className="h-28 w-auto object-contain drop-shadow-md rounded"
                    />
                  </div>

                  <h3 className="text-lg font-bold text-white font-tamil leading-snug">
                    சாதாரண பங்கு, அசாதாரண லாபம் & Ordinary Stocks
                  </h3>
                  <p className="text-xs text-emerald-200/80 mt-1 mb-4 font-tamil leading-relaxed">
                    பங்குச் சந்தையில் சாமானிய முதலீட்டாளர்கள் நிலையான செல்வத்தை ஈட்ட உதவும் இருமொழி வழிகாட்டி நூல்கள்.
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-emerald-700/50">
                    <div>
                      <span className="text-2xl font-black text-accent font-sans">₹400</span>
                      <span className="text-xs text-emerald-300 ml-1.5 font-tamil">அசல் பதிப்பு</span>
                    </div>
                    <Link
                      to="/books"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent text-emerald-950 font-bold text-xs hover:bg-accent/90 transition-colors font-tamil"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>இப்போதே வாங்க</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PILLAR 1: FEATURED BOOKSTORE */}
        <section className="py-14 md:py-20 bg-background border-b border-border/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-primary tracking-wide uppercase">
                  <BookOpen className="w-4 h-4 text-accent" />
                  <span>ஆனந்த் சீனிவாசன் புத்தகங்கள் • Author Storefront</span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground font-tamil tracking-tight">
                  பிரபலமான நிதி நூல்கள்
                </h2>
                <p className="text-sm text-muted-foreground font-tamil max-w-xl">
                  பங்குச் சந்தை மற்றும் சேமிப்பை முறையாகக் கற்றுத் தரும் புத்தகங்கள். உங்கள் வீட்டு முகவரிக்கே நேரடியாக டெலிவரி.
                </p>
              </div>

              <Link
                to="/books"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-primary/30 hover:bg-primary/5 text-primary text-sm font-bold font-tamil transition-all self-start md:self-auto"
              >
                <span>அனைத்து புத்தகங்களையும் பார்க்க</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Featured Book Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {featuredBooks.map((book) => (
                <div
                  key={book.id}
                  className="group flex flex-col justify-between rounded-2xl bg-card border border-border/80 p-5 shadow-xs hover:shadow-xl hover:border-primary/40 transition-all duration-300"
                >
                  <div>
                    {/* Book Cover */}
                    <div className="relative aspect-4/3 w-full rounded-xl overflow-hidden bg-secondary/30 mb-4 p-2 flex items-center justify-center">
                      {book.badge && (
                        <span className="absolute top-2.5 left-2.5 z-10 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-accent text-emerald-950 shadow-xs">
                          {book.badge}
                        </span>
                      )}
                      <img
                        src={book.image}
                        alt={book.title}
                        loading="lazy"
                        className="h-full w-auto max-h-43.75 object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <span className="text-[11px] font-semibold text-primary font-tamil">
                      {book.categoryTa}
                    </span>

                    <h3 className="text-base font-bold text-foreground font-tamil leading-snug line-clamp-2 min-h-11.5 mt-1 group-hover:text-primary transition-colors">
                      {book.title}
                    </h3>

                    <p className="text-xs text-muted-foreground mt-0.5 mb-2">By {book.author}</p>

                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
                      <div className="flex items-center text-accent">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span className="ml-1 font-bold text-foreground text-xs">{book.rating}</span>
                      </div>
                      <span>•</span>
                      <span className="text-[11px]">({book.reviewsCount} வாசகர்கள்)</span>
                    </div>

                    <p className="text-xs text-muted-foreground font-tamil leading-relaxed line-clamp-2 mb-4">
                      {book.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border/60">
                    <div className="flex items-baseline justify-between mb-3">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-black text-primary font-sans">
                          ₹{book.price}
                        </span>
                        {book.originalPrice && book.originalPrice > book.price && (
                          <span className="text-xs text-muted-foreground line-through font-sans">
                            ₹{book.originalPrice}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-emerald-600 font-semibold font-tamil">
                        இருப்பில் உள்ளது
                      </span>
                    </div>

                    <a
                      href={`/cart?add-to-cart=${book.cartId}`}
                      className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-primary text-primary-foreground font-bold text-xs sm:text-sm hover:bg-primary/90 transition-all font-tamil shadow-sm hover:shadow-md cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4 text-accent" />
                      <span>கார்ட்டில் சேர்க்க (Add to Cart)</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINANCIAL TOPICS GRID */}
        <section className="py-14 bg-secondary/30 border-b border-border/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <span className="text-xs font-bold text-primary uppercase tracking-wider">
                கற்றல் பிரிவுகள் • Core Topics
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground font-tamil">
                நிதி விழிப்புணர்வு பாடங்கள்
              </h2>
              <p className="text-sm text-muted-foreground font-tamil">
                உங்கள் வாழ்க்கைக்குத் தேவையான முக்கிய நிதிப் பாடங்களை முறைப்படி அறியுங்கள்.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-card p-6 rounded-2xl border border-border/80 shadow-xs hover:border-primary/50 transition-all space-y-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold font-tamil">பங்குச் சந்தை (Stocks)</h3>
                <p className="text-xs text-muted-foreground font-tamil leading-relaxed">
                  நீண்டகால முதலீடு, நிறுவனங்களின் பேலன்ஸ் ஷீட் ஆய்வு மற்றும் பங்குத் தேர்வு உத்திகள்.
                </p>
              </div>

              <div className="bg-card p-6 rounded-2xl border border-border/80 shadow-xs hover:border-primary/50 transition-all space-y-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <PieChart className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold font-tamil">மியூச்சுவல் ஃபண்ட் & SIP</h3>
                <p className="text-xs text-muted-foreground font-tamil leading-relaxed">
                  குறைந்த இடரில் சீரான செல்வ வளர்ச்சியை உருவாக்கும் மாதாந்திர முதலீட்டுத் திட்டங்கள்.
                </p>
              </div>

              <div className="bg-card p-6 rounded-2xl border border-border/80 shadow-xs hover:border-primary/50 transition-all space-y-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <Coins className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold font-tamil">தங்கம் & ரியல் எஸ்டேட்</h3>
                <p className="text-xs text-muted-foreground font-tamil leading-relaxed">
                  பணவீக்கத்திலிருந்து பாதுகாக்கும் முதலீடுகளான தங்கம் மற்றும் அசையா சொத்துகளின் உண்மை நிலவரம்.
                </p>
              </div>

              <div className="bg-card p-6 rounded-2xl border border-border/80 shadow-xs hover:border-primary/50 transition-all space-y-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold font-tamil">குழந்தைகளுக்கான நிதி</h3>
                <p className="text-xs text-muted-foreground font-tamil leading-relaxed">
                  சிறுவயதிலேயே சேமிப்பு மற்றும் பணப் பழக்கத்தை குழந்தைகளிடம் வளர்க்கும் சிறப்பு பயிற்சிகள்.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PILLAR 2: FINANCIAL CONTENT & LATEST INSIGHTS */}
        <section id="financial-content" className="py-14 md:py-20 bg-background border-b border-border/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-primary tracking-wide uppercase">
                  <TrendingUp className="w-4 h-4 text-accent" />
                  <span>சந்தை ஆய்வுகள் • Financial Intelligence</span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground font-tamil tracking-tight">
                  சமீபத்திய பொருளாதாரக் கட்டுரைகள்
                </h2>
                <p className="text-sm text-muted-foreground font-tamil max-w-xl">
                  உள்நாட்டு மற்றும் சர்வதேச பங்குச் சந்தை நிலவரங்கள் குறித்த எளிய, நேரடி தமிழ் அலசல்கள்.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  to="/national-news"
                  className="px-4 py-2 rounded-lg border border-border text-foreground hover:bg-secondary text-xs sm:text-sm font-semibold font-tamil transition-colors"
                >
                  உள்நாட்டு செய்திகள்
                </Link>
                <Link
                  to="/international-news"
                  className="px-4 py-2 rounded-lg border border-border text-foreground hover:bg-secondary text-xs sm:text-sm font-semibold font-tamil transition-colors"
                >
                  சர்வதேச செய்திகள்
                </Link>
              </div>
            </div>

            {/* Articles Grid - Properly Aligned Tamil Typography */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {articlesData.map((article) => (
                <article
                  key={article.id}
                  className="group flex flex-col justify-between bg-card rounded-2xl border border-border/80 overflow-hidden shadow-xs hover:shadow-xl hover:border-primary/40 transition-all duration-300"
                >
                  <div>
                    {/* Article Thumbnail */}
                    <div className="relative aspect-16/10 w-full overflow-hidden bg-secondary/40">
                      <img
                        src={article.image}
                        alt={article.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-primary/90 text-primary-foreground text-[11px] font-bold font-tamil shadow-xs">
                        {article.categoryTa}
                      </span>
                    </div>

                    {/* Content Details */}
                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center gap-2 text-[11px] text-muted-foreground font-sans">
                        <span>{article.date}</span>
                        <span>•</span>
                        <span>{article.readTime}</span>
                      </div>

                      {/* Title: Proper Tamil Font & Leading */}
                      <h3 className="text-base sm:text-lg font-bold text-foreground font-tamil leading-relaxed group-hover:text-primary transition-colors text-left line-clamp-2">
                        <Link to={article.slug}>{article.title}</Link>
                      </h3>

                      {/* Excerpt: Proper Tamil Font & Leading */}
                      <p className="text-xs sm:text-sm text-muted-foreground font-tamil leading-relaxed text-left line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Read More Link */}
                  <div className="px-5 pb-5 pt-2">
                    <Link
                      to={article.slug}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-accent transition-colors font-tamil"
                    >
                      <span>முழுமையாக படிக்க</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* YOUTUBE NETWORK SECTION */}
        <section className="py-14 bg-linear-to-b from-secondary/40 to-background border-b border-border/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 uppercase tracking-wider">
                <Youtube className="w-4 h-4" />
                இலவச நிதி வீடியோக்கள் • YouTube Ecosystem
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground font-tamil">
                Money Pechu வீடியோ தளங்கள்
              </h2>
              <p className="text-sm text-muted-foreground font-tamil">
                தினமும் பங்குச் சந்தை ஆய்வு, தங்க விலை நிலவரம் மற்றும் நிதி வழிகாட்டல் வீடியோக்களைப் பாருங்கள்.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <a
                href="https://www.youtube.com/@MoneyPechu"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl bg-card border border-border/80 shadow-xs hover:border-red-500/50 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-red-600 bg-red-50 dark:bg-red-950/40 px-2.5 py-1 rounded-full">
                      Tamil Primary
                    </span>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-red-600" />
                  </div>
                  <h3 className="text-base font-bold font-tamil group-hover:text-red-600 transition-colors">
                    Money Pechu
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 font-tamil">
                    தினசரி பங்குச் சந்தை நிலவரம், தங்கம் மற்றும் பொருளாதார ஆய்வுகள்.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-border/50 text-xs font-semibold text-red-600 flex items-center gap-1">
                  <span>சேனலைப் பார்க்க →</span>
                </div>
              </a>

              <a
                href="https://www.youtube.com/@MakkalPechu"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl bg-card border border-border/80 shadow-xs hover:border-red-500/50 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-red-600 bg-red-50 dark:bg-red-950/40 px-2.5 py-1 rounded-full">
                      Social & Awareness
                    </span>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-red-600" />
                  </div>
                  <h3 className="text-base font-bold font-tamil group-hover:text-red-600 transition-colors">
                    Makkal Pechu
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 font-tamil">
                    மக்கள் நலன், சமூகப் பொருளாதாரம் மற்றும் விழிப்புணர்வுக் கருத்துகள்.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-border/50 text-xs font-semibold text-red-600 flex items-center gap-1">
                  <span>சேனலைப் பார்க்க →</span>
                </div>
              </a>

              <a
                href="https://www.youtube.com/@MoneyMaatalu"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl bg-card border border-border/80 shadow-xs hover:border-red-500/50 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-red-600 bg-red-50 dark:bg-red-950/40 px-2.5 py-1 rounded-full">
                      Telugu
                    </span>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-red-600" />
                  </div>
                  <h3 className="text-base font-bold group-hover:text-red-600 transition-colors">
                    Money Maatalu – Telugu
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    Financial literacy and market updates presented in Telugu.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-border/50 text-xs font-semibold text-red-600 flex items-center gap-1">
                  <span>View Channel →</span>
                </div>
              </a>

              <a
                href="https://www.youtube.com/@MoneyMaatu-Kannada"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl bg-card border border-border/80 shadow-xs hover:border-red-500/50 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-red-600 bg-red-50 dark:bg-red-950/40 px-2.5 py-1 rounded-full">
                      Kannada
                    </span>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-red-600" />
                  </div>
                  <h3 className="text-base font-bold group-hover:text-red-600 transition-colors">
                    Money Maatu – Kannada
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    Complete personal finance guidance for Kannada investors.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-border/50 text-xs font-semibold text-red-600 flex items-center gap-1">
                  <span>View Channel →</span>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* FINANCIAL WISDOM QUOTE */}
        <section className="py-12 bg-card">
          <div className="max-w-4xl mx-auto px-4 text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-accent font-sans">
              ஆனந்த் சீனிவாசன் அவர்களின் நிதி மந்திரம்
            </span>
            <blockquote className="text-lg sm:text-2xl font-bold font-tamil text-foreground leading-relaxed">
              &ldquo;பணம் சம்பாதிப்பதை விட, சம்பாதித்த பணத்தைப் பாதுகாத்து அதை நமக்காக வேலை செய்ய வைப்பதே உண்மையான செல்வம்.&rdquo;
            </blockquote>
            <p className="text-xs text-muted-foreground font-sans">
              — Anand Srinivasan, Economist & Author of Bestselling Financial Guides
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
