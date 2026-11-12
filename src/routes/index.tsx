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
  Youtube,
  Sparkles,
  PieChart,
  Coins,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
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
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      <Header />

      <main className="flex-1">
        {/* HERO SECTION - Pure White with Clean Fintech Accents */}
        <section className="relative overflow-hidden bg-white pt-12 pb-16 md:pt-16 md:pb-24 border-b border-[#E5E7EB]">
          {/* Subtle Fintech Glow */}
          <div className="absolute top-0 right-1/4 -z-10 w-96 h-96 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 -z-10 w-72 h-72 bg-emerald-50/60 rounded-full blur-2xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: Hero Text */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold tracking-wide shadow-xs">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  <span>நேர்மையான • எளிய • நடைமுறை நிதி விழிப்புணர்வு</span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#111827] font-tamil leading-[1.25]">
                  அனைத்து தலைமுறையினருக்கும்{" "}
                  <span className="text-emerald-600 underline decoration-emerald-300 decoration-wavy underline-offset-8">
                    நடைமுறை நிதி அறிவு
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-gray-600 font-tamil leading-[1.75] max-w-2xl mx-auto lg:mx-0">
                  பங்குச் சந்தை, மியூச்சுவல் ஃபண்ட், தங்கம் மற்றும் நீண்டகால முதலீடுகளை எளிய தமிழில் கற்றுக் கொள்ளுங்கள். பொருளாதார நிபுணர் <strong>ஆனந்த் சீனிவாசன்</strong> அவர்களின் 25+ ஆண்டுகால அனுபவ வழிகாட்டல்.
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
                  <Link
                    to="/books"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-primary text-white font-bold hover:bg-emerald-600 transition-all font-tamil shadow-sm hover:shadow-md cursor-pointer"
                  >
                    <BookOpen className="w-5 h-5 text-white" />
                    <span>புத்தகங்கள் வாங்க (Buy Books)</span>
                  </Link>

                  <a
                    href="#financial-content"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-[#E5E7EB] hover:bg-gray-50 text-[#111827] font-semibold transition-all font-tamil cursor-pointer shadow-xs"
                  >
                    <span>சந்தை கட்டுரைகள் படிக்க</span>
                    <ArrowRight className="w-4 h-4 text-emerald-600" />
                  </a>
                </div>

                {/* Trust Metrics Bar */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#E5E7EB] max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-[#111827] font-sans">1M+</div>
                    <div className="text-xs text-gray-500 font-tamil leading-relaxed">சமூக வாசகர்கள்</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 font-sans">12+</div>
                    <div className="text-xs text-gray-500 font-tamil leading-relaxed">வெளியான நிதி நூல்கள்</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-[#111827] font-sans">25+</div>
                    <div className="text-xs text-gray-500 font-tamil leading-relaxed">ஆண்டுகால அனுபவம்</div>
                  </div>
                </div>
              </div>

              {/* Right Column: Hero Spotlight Bordered Card */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-md bg-white p-6 sm:p-8 rounded-3xl border border-[#E5E7EB] shadow-xl hover:shadow-2xl transition-all duration-300">
                  <div className="absolute -top-3.5 right-6 px-3.5 py-1 rounded-full bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                    Bestseller
                  </div>

                  <div className="flex items-center gap-3 mb-5">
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

                  <h3 className="text-lg font-bold text-[#111827] font-tamil leading-[1.75]">
                    சாதாரண பங்கு, அசாதாரண லாபம் & Ordinary Stocks
                  </h3>
                  <p className="text-xs text-gray-600 mt-1 mb-4 font-tamil leading-[1.75]">
                    பங்குச் சந்தையில் சாமானிய முதலீட்டாளர்கள் நிலையான செல்வத்தை ஈட்ட உதவும் இருமொழி வழிகாட்டி நூல்கள்.
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
                    <div>
                      <span className="text-2xl font-black text-emerald-600 font-sans">₹400</span>
                      <span className="text-xs text-gray-500 ml-1.5 font-tamil">அசல் பதிப்பு</span>
                    </div>
                    <Link
                      to="/books"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-white font-bold text-xs hover:bg-emerald-600 transition-colors font-tamil shadow-xs"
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

        {/* PILLAR 1: FEATURED BOOKSTORE - Light Grey Alternate Section */}
        <section className="py-14 md:py-20 bg-[#F9FAFB] border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 tracking-wide uppercase">
                  <BookOpen className="w-4 h-4 text-emerald-600" />
                  <span>ஆனந்த் சீனிவாசன் புத்தகங்கள் • Author Storefront</span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] font-tamil tracking-tight">
                  பிரபலமான நிதி நூல்கள்
                </h2>
                <p className="text-sm text-gray-600 font-tamil leading-[1.75] max-w-xl">
                  பங்குச் சந்தை மற்றும் சேமிப்பை முறையாகக் கற்றுத் தரும் புத்தகங்கள். உங்கள் வீட்டு முகவரிக்கே நேரடியாக டெலிவரி.
                </p>
              </div>

              <Link
                to="/books"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#E5E7EB] hover:border-emerald-500 text-[#111827] hover:text-emerald-600 text-sm font-bold font-tamil transition-all self-start md:self-auto shadow-xs"
              >
                <span>அனைத்து புத்தகங்களையும் பார்க்க</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Featured Book Cards - Bordered Clean White Cards with Hover Elevation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {featuredBooks.map((book) => (
                <div
                  key={book.id}
                  className="group flex flex-col justify-between rounded-2xl bg-white border border-[#E5E7EB] p-6 shadow-xs hover:shadow-xl hover:border-emerald-500/50 transition-all duration-300"
                >
                  <div>
                    {/* Book Cover */}
                    <div className="relative aspect-4/3 w-full rounded-xl overflow-hidden bg-[#F9FAFB] border border-[#E5E7EB]/60 mb-4 p-2 flex items-center justify-center">
                      {book.badge && (
                        <span className="absolute top-2.5 left-2.5 z-10 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-500 text-white shadow-xs">
                          {book.badge}
                        </span>
                      )}
                      <img
                        src={book.image}
                        alt={book.title}
                        loading="lazy"
                        className="h-full w-auto max-h-43.75 object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 font-tamil">
                      {book.categoryTa}
                    </span>

                    <h3 className="text-base font-bold text-[#111827] font-tamil leading-[1.75] line-clamp-2 min-h-11.5 mt-2 group-hover:text-emerald-600 transition-colors">
                      {book.title}
                    </h3>

                    <p className="text-xs text-gray-500 mt-0.5 mb-2">By {book.author}</p>

                    <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-3">
                      <div className="flex items-center text-amber-500">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span className="ml-1 font-bold text-[#111827] text-xs">{book.rating}</span>
                      </div>
                      <span>•</span>
                      <span className="text-[11px]">({book.reviewsCount} வாசகர்கள்)</span>
                    </div>

                    <p className="text-xs text-gray-600 font-tamil leading-[1.75] line-clamp-2 mb-4">
                      {book.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E5E7EB]">
                    <div className="flex items-baseline justify-between mb-3">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-black text-emerald-600 font-sans">
                          ₹{book.price}
                        </span>
                        {book.originalPrice && book.originalPrice > book.price && (
                          <span className="text-xs text-gray-400 line-through font-sans">
                            ₹{book.originalPrice}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-emerald-700 font-semibold font-tamil">
                        இருப்பில் உள்ளது
                      </span>
                    </div>

                    <a
                      href={`/cart?add-to-cart=${book.cartId}`}
                      className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-primary text-white font-bold text-xs sm:text-sm hover:bg-emerald-600 transition-all font-tamil shadow-xs hover:shadow-md cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>கார்ட்டில் சேர்க்க (Add to Cart)</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINANCIAL TOPICS GRID - Pure White Section */}
        <section className="py-14 bg-white border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                கற்றல் பிரிவுகள் • Core Topics
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] font-tamil">
                நிதி விழிப்புணர்வு பாடங்கள்
              </h2>
              <p className="text-sm text-gray-600 font-tamil leading-[1.75]">
                உங்கள் வாழ்க்கைக்குத் தேவையான முக்கிய நிதிப் பாடங்களை முறைப்படி அறியுங்கள்.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-[#E5E7EB] shadow-xs hover:shadow-md hover:border-emerald-500/50 transition-all space-y-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#111827] font-tamil">பங்குச் சந்தை (Stocks)</h3>
                <p className="text-xs text-gray-600 font-tamil leading-[1.75]">
                  நீண்டகால முதலீடு, நிறுவனங்களின் பேலன்ஸ் ஷீட் ஆய்வு மற்றும் பங்குத் தேர்வு உத்திகள்.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#E5E7EB] shadow-xs hover:shadow-md hover:border-emerald-500/50 transition-all space-y-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                  <PieChart className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#111827] font-tamil">மியூச்சுவல் ஃபண்ட் & SIP</h3>
                <p className="text-xs text-gray-600 font-tamil leading-[1.75]">
                  குறைந்த இடரில் சீரான செல்வ வளர்ச்சியை உருவாக்கும் மாதாந்திர முதலீட்டுத் திட்டங்கள்.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#E5E7EB] shadow-xs hover:shadow-md hover:border-emerald-500/50 transition-all space-y-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                  <Coins className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#111827] font-tamil">தங்கம் & ரியல் எஸ்டேட்</h3>
                <p className="text-xs text-gray-600 font-tamil leading-[1.75]">
                  பணவீக்கத்திலிருந்து பாதுகாக்கும் முதலீடுகளான தங்கம் மற்றும் அசையா சொத்துகளின் உண்மை நிலவரம்.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#E5E7EB] shadow-xs hover:shadow-md hover:border-emerald-500/50 transition-all space-y-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#111827] font-tamil">குழந்தைகளுக்கான நிதி</h3>
                <p className="text-xs text-gray-600 font-tamil leading-[1.75]">
                  சிறுவயதிலேயே சேமிப்பு மற்றும் பணப் பழக்கத்தை குழந்தைகளிடம் வளர்க்கும் சிறப்பு பயிற்சிகள்.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PILLAR 2: FINANCIAL CONTENT & LATEST INSIGHTS - Light Grey Alternate Section */}
        <section id="financial-content" className="py-14 md:py-20 bg-[#F9FAFB] border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 tracking-wide uppercase">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                  <span>சந்தை ஆய்வுகள் • Financial Intelligence</span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] font-tamil tracking-tight">
                  சமீபத்திய பொருளாதாரக் கட்டுரைகள்
                </h2>
                <p className="text-sm text-gray-600 font-tamil leading-[1.75] max-w-xl">
                  உள்நாட்டு மற்றும் சர்வதேச பங்குச் சந்தை நிலவரங்கள் குறித்த எளிய, நேரடி தமிழ் அலசல்கள்.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  to="/national-news"
                  className="px-4 py-2 rounded-xl bg-white border border-[#E5E7EB] text-[#111827] hover:border-emerald-500 hover:text-emerald-600 text-xs sm:text-sm font-semibold font-tamil transition-colors shadow-xs"
                >
                  உள்நாட்டு செய்திகள்
                </Link>
                <Link
                  to="/international-news"
                  className="px-4 py-2 rounded-xl bg-white border border-[#E5E7EB] text-[#111827] hover:border-emerald-500 hover:text-emerald-600 text-xs sm:text-sm font-semibold font-tamil transition-colors shadow-xs"
                >
                  சர்வதேச செய்திகள்
                </Link>
              </div>
            </div>

            {/* Articles Grid - Bordered Clean White Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {articlesData.map((article) => (
                <article
                  key={article.id}
                  className="group flex flex-col justify-between bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden shadow-xs hover:shadow-xl hover:border-emerald-500/50 transition-all duration-300"
                >
                  <div>
                    {/* Article Thumbnail */}
                    <div className="relative aspect-16/10 w-full overflow-hidden bg-gray-100">
                      <img
                        src={article.image}
                        alt={article.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-xs text-emerald-800 border border-emerald-200 text-[11px] font-bold font-tamil shadow-xs">
                        {article.categoryTa}
                      </span>
                    </div>

                    {/* Content Details */}
                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center gap-2 text-[11px] text-gray-500 font-sans">
                        <span>{article.date}</span>
                        <span>•</span>
                        <span>{article.readTime}</span>
                      </div>

                      {/* Title: Proper Tamil Font & Leading 1.75 */}
                      <h3 className="text-base sm:text-lg font-bold text-[#111827] font-tamil leading-[1.75] group-hover:text-emerald-600 transition-colors text-left line-clamp-2">
                        <Link to={article.slug}>{article.title}</Link>
                      </h3>

                      {/* Excerpt: Proper Tamil Font & Leading 1.75 */}
                      <p className="text-xs sm:text-sm text-gray-600 font-tamil leading-[1.75] text-left line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Read More Link */}
                  <div className="px-5 pb-5 pt-2">
                    <Link
                      to={article.slug}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors font-tamil"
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

        {/* YOUTUBE NETWORK SECTION - Pure White Section */}
        <section className="py-14 bg-white border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 uppercase tracking-wider">
                <Youtube className="w-4 h-4" />
                இலவச நிதி வீடியோக்கள் • YouTube Ecosystem
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] font-tamil">
                Money Pechu வீடியோ தளங்கள்
              </h2>
              <p className="text-sm text-gray-600 font-tamil leading-[1.75]">
                தினமும் பங்குச் சந்தை ஆய்வு, தங்க விலை நிலவரம் மற்றும் நிதி வழிகாட்டல் வீடியோக்களைப் பாருங்கள்.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <a
                href="https://www.youtube.com/@MoneyPechu"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl bg-white border border-[#E5E7EB] shadow-xs hover:border-red-500/50 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-red-600 bg-red-50 px-2.5 py-1 rounded-full border border-red-100">
                      Tamil Primary
                    </span>
                    <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-red-600" />
                  </div>
                  <h3 className="text-base font-bold text-[#111827] font-tamil group-hover:text-red-600 transition-colors leading-[1.75]">
                    Money Pechu
                  </h3>
                  <p className="text-xs text-gray-600 mt-1 font-tamil leading-[1.75]">
                    தினசரி பங்குச் சந்தை நிலவரம், தங்கம் மற்றும் பொருளாதார ஆய்வுகள்.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E5E7EB] text-xs font-semibold text-red-600 flex items-center gap-1">
                  <span>சேனலைப் பார்க்க →</span>
                </div>
              </a>

              <a
                href="https://www.youtube.com/@MakkalPechu"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl bg-white border border-[#E5E7EB] shadow-xs hover:border-red-500/50 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-red-600 bg-red-50 px-2.5 py-1 rounded-full border border-red-100">
                      Social & Awareness
                    </span>
                    <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-red-600" />
                  </div>
                  <h3 className="text-base font-bold text-[#111827] font-tamil group-hover:text-red-600 transition-colors leading-[1.75]">
                    Makkal Pechu
                  </h3>
                  <p className="text-xs text-gray-600 mt-1 font-tamil leading-[1.75]">
                    மக்கள் நலன், சமூகப் பொருளாதாரம் மற்றும் விழிப்புணர்வுக் கருத்துகள்.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E5E7EB] text-xs font-semibold text-red-600 flex items-center gap-1">
                  <span>சேனலைப் பார்க்க →</span>
                </div>
              </a>

              <a
                href="https://www.youtube.com/@MoneyMaatalu"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl bg-white border border-[#E5E7EB] shadow-xs hover:border-red-500/50 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-red-600 bg-red-50 px-2.5 py-1 rounded-full border border-red-100">
                      Telugu
                    </span>
                    <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-red-600" />
                  </div>
                  <h3 className="text-base font-bold text-[#111827] group-hover:text-red-600 transition-colors">
                    Money Maatalu – Telugu
                  </h3>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    Financial literacy and market updates presented in Telugu.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E5E7EB] text-xs font-semibold text-red-600 flex items-center gap-1">
                  <span>View Channel →</span>
                </div>
              </a>

              <a
                href="https://www.youtube.com/@MoneyMaatu-Kannada"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl bg-white border border-[#E5E7EB] shadow-xs hover:border-red-500/50 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-red-600 bg-red-50 px-2.5 py-1 rounded-full border border-red-100">
                      Kannada
                    </span>
                    <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-red-600" />
                  </div>
                  <h3 className="text-base font-bold text-[#111827] group-hover:text-red-600 transition-colors">
                    Money Maatu – Kannada
                  </h3>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    Complete personal finance guidance for Kannada investors.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E5E7EB] text-xs font-semibold text-red-600 flex items-center gap-1">
                  <span>View Channel →</span>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* FINANCIAL WISDOM QUOTE - Light Grey Alternate Section */}
        <section className="py-12 bg-[#F9FAFB]">
          <div className="max-w-4xl mx-auto px-4 text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 font-sans">
              ஆனந்த் சீனிவாசன் அவர்களின் நிதி மந்திரம்
            </span>
            <blockquote className="text-lg sm:text-2xl font-bold font-tamil text-[#111827] leading-[1.75]">
              &ldquo;பணம் சம்பாதிப்பதை விட, சம்பாதித்த பணத்தைப் பாதுகாத்து அதை நமக்காக வேலை செய்ய வைப்பதே உண்மையான செல்வம்.&rdquo;
            </blockquote>
            <p className="text-xs text-gray-500 font-sans">
              — Anand Srinivasan, Economist & Author of Bestselling Financial Guides
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
