import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { booksData, type Book } from "@/data/books";
import { useCart } from "@/context/CartContext";
import { TiltCard3D } from "@/components/brand/TiltCard3D";
import { Viewer360 } from "@/components/brand/Viewer360";
import { BookGoalQuiz } from "@/components/brand/BookGoalQuiz";
import {
  BookOpen,
  ShoppingBag,
  Star,
  CheckCircle2,
  Sparkles,
  Truck,
  Shield,
  ArrowRight,
  Filter,
  Eye,
  Box,
  X,
  Film,
} from "lucide-react";

export const Route = createFileRoute("/books")({
  head: () => ({
    meta: [
      { title: "Buy Financial Literacy Books Online | Money Pechu" },
      {
        name: "description",
        content:
          "Official online bookstore for Anand Srinivasan's bestselling financial literacy, stock market, and personal finance books in Tamil and English.",
      },
    ],
  }),
  component: BooksPage,
});

function BooksPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [show360Modal, setShow360Modal] = useState<boolean>(false);
  const [viewerInitialMode, setViewerInitialMode] = useState<"coin" | "book" | "video">("book");
  const { addToCart } = useCart();

  const categories = [
    { id: "All", label: "அனைத்தும்", sub: "All Books" },
    { id: "Stock Market", label: "பங்குச் சந்தை", sub: "Stock Market" },
    { id: "Personal Finance", label: "தனிநபர் நிதி", sub: "Personal Finance" },
    { id: "Mutual Funds", label: "மியூச்சுவல் ஃபண்ட்", sub: "Mutual Funds" },
    { id: "Children & Teens", label: "குழந்தைகளுக்கான நிதி", sub: "Kids Finance" },
    { id: "Biography", label: "வாழ்க்கை வரலாறு", sub: "Biography" },
  ];

  const filteredBooks = booksData.filter((book) => {
    if (selectedCategory === "All") return true;
    return book.category === selectedCategory;
  });

  const sortedBooks = [...filteredBooks].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      <Header />

      <main className="flex-1">
        {/* Books Hero Banner - Pure White with Clean Fintech Accents */}
        <section className="bg-white border-b border-[#E5E7EB] py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>அதிகாரப்பூர்வ புத்தக அங்காடி • Official Author Bookstore</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#111827] font-tamil leading-tight">
                ஆனந்த் சீனிவாசன் அவர்களின் நிதி நூல்கள்
              </h1>
              <p className="text-base sm:text-lg text-gray-600 font-tamil leading-[1.75]">
                பங்குச் சந்தை முதலீடு, மியூச்சுвал ஃபண்ட், பண மேலாண்மை மற்றும் குழந்தைகளுக்கான நிதி அறிவை எளிய தமிழில் கற்றுக் தரும் சிறந்த நூல்கள்.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="#book-quiz"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#13865C] text-white text-xs font-bold hover:bg-[#0F6F4C] transition-all shadow-md hover:-translate-y-0.5 cursor-pointer font-tamil"
                >
                  <Sparkles className="w-4 h-4 text-emerald-200" />
                  <span>AI இலக்கு வினாடி வினா (Find My Book with AI)</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setViewerInitialMode("video");
                    setShow360Modal(true);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-amber-300/80 bg-linear-to-r from-amber-50 to-emerald-50 text-emerald-900 text-xs font-bold hover:shadow-md transition-all shadow-xs hover:-translate-y-0.5 cursor-pointer font-tamil"
                >
                  <Film className="w-4 h-4 text-amber-600 animate-pulse" />
                  <span>3D சினிமாட்டிக் வீடியோ (10s Commercial)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewerInitialMode("book");
                    setShow360Modal(true);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-gray-800 text-xs font-bold hover:bg-gray-50 transition-all shadow-xs hover:-translate-y-0.5 cursor-pointer"
                >
                  <Box className="w-4 h-4 text-emerald-600" />
                  <span>3D 360° புத்தக மாதிரி (360° Interactive Viewer)</span>
                </button>
              </div>
            </div>

            {/* Quick Trust Badges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-[#E5E7EB] text-xs">
              <div className="flex items-center gap-2.5 text-gray-700">
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold block text-[#111827]">அனைத்து பகுதிகளுக்கும் டெலிவரி</span>
                  <span className="text-gray-500">All India Fast Courier</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-gray-700">
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold block text-[#111827]">100% அசல் நூல்கள்</span>
                  <span className="text-gray-500">Direct Publisher Edition</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-gray-700">
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold block text-[#111827]">பாதுகாப்பான கட்டணம்</span>
                  <span className="text-gray-500">UPI / Card / Netbanking</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-gray-700">
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold block text-[#111827]">50,000+ வாசகர்கள்</span>
                  <span className="text-gray-500">Trusted Tamil Community</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= Interactive AI Book Recommendation Quiz ================= */}
        <section className="bg-white py-10 md:py-14 border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <BookGoalQuiz />
          </div>
        </section>

        {/* Catalog Section - Light Grey Alternate Section */}
        <section className="bg-[#F9FAFB] border-b border-[#E5E7EB] py-10 md:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Controls: Category Filter & Sort */}
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-8">
              {/* Category Pills */}
              <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedCategory === cat.id
                        ? "bg-primary text-white shadow-xs"
                        : "bg-white border border-[#E5E7EB] text-gray-800 hover:border-emerald-500 hover:text-emerald-700 shadow-xs"
                    }`}
                  >
                    <span className="font-tamil">{cat.label}</span>
                  </button>
                ))}
              </div>

              {/* Sorting Dropdown */}
              <div className="flex items-center gap-2 shrink-0 self-end lg:self-auto text-xs sm:text-sm">
                <Filter className="w-4 h-4 text-gray-500" />
                <label htmlFor="sort-select" className="text-gray-600 font-medium">
                  வரிசைப்படுத்து:
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white border border-[#E5E7EB] rounded-xl px-3 py-1.5 text-xs sm:text-sm text-[#111827] focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer shadow-xs"
                >
                  <option value="featured">முதன்மையானவை (Featured)</option>
                  <option value="rating">மதிப்பீடு (Highest Rated)</option>
                  <option value="price-low">விலை: குறைவு முதல் அதிகம் (Low to High)</option>
                  <option value="price-high">விலை: அதிகம் முதல் குறைவு (High to Low)</option>
                </select>
              </div>
            </div>

            {/* Book Cards Grid - Bordered Clean White Cards with 3D Tilt */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
              {sortedBooks.map((book) => (
                <TiltCard3D
                  key={book.id}
                  maxTilt={8}
                  scaleOnHover={1.02}
                  glowColor="rgba(5, 150, 105, 0.15)"
                  className="group flex flex-col justify-between rounded-2xl bg-white border border-[#E5E7EB] p-5 shadow-xs hover:shadow-xl hover:border-emerald-500/50 transition-all duration-300"
                >
                  {/* Book Image */}
                  <div>
                    <div className="relative aspect-4/3 w-full rounded-xl overflow-hidden bg-[#F9FAFB] border border-[#E5E7EB]/60 mb-4 p-2 flex items-center justify-center">
                      {book.badge && (
                        <span className="absolute top-2.5 left-2.5 z-10 text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-500 text-white shadow-xs">
                          {book.badge}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setShow360Modal(true);
                        }}
                        title="Open 3D 360° Inspection"
                        className="absolute bottom-2.5 right-2.5 z-10 flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-md bg-[#39B54A] hover:bg-[#2e943c] text-white shadow-sm transition-colors cursor-pointer"
                      >
                        <Box className="h-3 w-3 text-emerald-400" />
                        <span>3D பார்வை</span>
                      </button>
                      <img
                        src={book.image}
                        alt={book.title}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = "/site-assets/bab42595798c9695.png";
                        }}
                        className="h-full w-auto max-h-47.5 object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    {/* Category Pill */}
                    <div className="mb-2">
                      <span className="inline-block text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 font-tamil">
                        {book.categoryTa}
                      </span>
                    </div>

                    {/* Title & Author */}
                    <h3 className="text-base font-bold text-[#111827] font-tamil leading-[1.75] line-clamp-2 min-h-11.5 group-hover:text-emerald-600 transition-colors">
                      {book.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1 mb-2 font-sans">
                      By {book.author}
                    </p>

                    {/* Rating */}
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-3">
                      <div className="flex items-center text-amber-500">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span className="ml-1 font-bold text-[#111827] text-xs">{book.rating}</span>
                      </div>
                      <span>•</span>
                      <span className="text-[11px]">({book.reviewsCount} வாசகர்கள்)</span>
                    </div>

                    {/* Description Excerpt */}
                    <p className="text-xs text-gray-600 font-tamil leading-[1.75] line-clamp-2 mb-4">
                      {book.description}
                    </p>
                  </div>

                  {/* Pricing & CTA */}
                  <div className="pt-4 border-t border-[#E5E7EB]">
                    <div className="flex items-baseline justify-between mb-3">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl sm:text-2xl font-black text-emerald-600 font-sans">
                          ₹{book.price}
                        </span>
                        {book.originalPrice && book.originalPrice > book.price && (
                          <span className="text-xs text-gray-400 line-through font-sans">
                            ₹{book.originalPrice}
                          </span>
                        )}
                      </div>
                      {book.originalPrice && book.originalPrice > book.price && (
                        <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                          {Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)}% சேமிப்பு
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(book)}
                      className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-primary text-white font-bold text-xs sm:text-sm hover:bg-emerald-600 transition-all font-tamil shadow-xs hover:shadow-md cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4 text-white" />
                      <span>கார்ட்டில் சேர்க்க (Add to Cart)</span>
                    </button>
                  </div>
                </TiltCard3D>
              ))}
            </div>

            {/* Bestseller Bundle Feature Section - Money Pechu Bull Green & Crisp Paper Card */}
            <div className="mt-16 rounded-3xl bg-linear-to-br from-emerald-50 via-white to-emerald-100/60 text-[#1E293B] p-6 sm:p-10 border-2 border-emerald-300 shadow-xl">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="space-y-4 max-w-2xl text-center lg:text-left">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-[#39B54A] border border-emerald-300 text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-[#39B54A]" /> சிறப்பு தள்ளுபடி சலுகை • Special Bundle
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-tamil text-[#1E293B] leading-[1.75]">
                    முழுமையான முதலீட்டாளர் காம்போ பேக் (Complete Wealth Combo)
                  </h2>
                  <p className="text-sm text-gray-600 font-tamil leading-[1.75]">
                    ஆனந்த் சீனிவாசன் அவர்களின் 3 முக்கியமான நூல்கள்: <strong>சாதாரண பங்கு அசாதாரண லாபம்</strong> + <strong>பணம் எனும் மந்திரம்</strong> + <strong>தெரிந்து கொள்வோம் Mutual Fund</strong>. ஒன்றாக வாங்கி 25% சேமித்திடுங்கள்!
                  </p>
                  <div className="flex items-baseline justify-center lg:justify-start gap-3">
                    <span className="text-3xl font-black text-[#39B54A] font-sans">₹1,050</span>
                    <span className="text-base text-gray-400 line-through font-sans">₹1,400</span>
                    <span className="text-xs bg-emerald-100 text-[#39B54A] px-2 py-0.5 rounded border border-emerald-300 font-bold">
                      ₹350 சேமிப்பு
                    </span>
                  </div>
                </div>

                <div className="shrink-0 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      addToCart({
                        id: "combo-pack-3",
                        title: "முழுமையான முதலீட்டாளர் காம்போ பேக் (3 நூல்கள்)",
                        author: "ஆனந்த் சீனிவாசன்",
                        price: 1050,
                        originalPrice: 1400,
                        image: "/site-assets/72d25088eb8817a0.png",
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#39B54A] text-white font-bold hover:bg-[#2e943c] transition-all font-tamil shadow-lg hover:shadow-emerald-500/20 cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4 text-white" />
                    <span>காம்போ பேக் வாங்க (Buy Combo)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 360° Interactive 3D Book & Asset Inspection Modal */}
      {show360Modal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md overflow-y-auto"
        >
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto my-auto animate-in fade-in zoom-in-95 duration-200">
            <button
              type="button"
              onClick={() => setShow360Modal(false)}
              className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white/90 text-slate-700 hover:text-slate-950 shadow-md hover:bg-white transition-all cursor-pointer"
              title="Close 360° Viewer"
            >
              <X className="w-5 h-5" />
            </button>
            <Viewer360 initialMode={viewerInitialMode} />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
