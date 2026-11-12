import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { booksData, type Book } from "@/data/books";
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
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {/* Books Hero Banner */}
        <section className="bg-linear-to-b from-secondary/70 via-background to-background border-b border-border/60 py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/20">
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                <span>அதிகாரப்பூர்வ புத்தக அங்காடி • Official Author Bookstore</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground font-tamil leading-tight">
                ஆனந்த் சீனிவாசன் அவர்களின் நிதி நூல்கள்
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground font-tamil leading-relaxed">
                பங்குச் சந்தை முதலீடு, மியூச்சுவல் ஃபண்ட், பண மேலாண்மை மற்றும் குழந்தைகளுக்கான நிதி அறிவை எளிய தமிழில் கற்றுக் தரும் சிறந்த நூல்கள்.
              </p>
            </div>

            {/* Quick Trust Badges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-border/50 text-xs">
              <div className="flex items-center gap-2.5 text-foreground/80">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold block">அனைத்து பகுதிகளுக்கும் டெலிவரி</span>
                  <span className="text-muted-foreground">All India Fast Courier</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-foreground/80">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold block">100% அசல் நூல்கள்</span>
                  <span className="text-muted-foreground">Direct Publisher Edition</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-foreground/80">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold block">பாதுகாப்பான கட்டணம்</span>
                  <span className="text-muted-foreground">UPI / Card / Netbanking</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-foreground/80">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold block">50,000+ வாசகர்கள்</span>
                  <span className="text-muted-foreground">Trusted Tamil Community</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Catalog Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          {/* Controls: Category Filter & Sort */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-8">
            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === cat.id
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "bg-card border border-border text-foreground/80 hover:bg-secondary/60 hover:text-primary"
                  }`}
                >
                  <span className="font-tamil">{cat.label}</span>
                </button>
              ))}
            </div>

            {/* Sorting Dropdown */}
            <div className="flex items-center gap-2 shrink-0 self-end lg:self-auto text-xs sm:text-sm">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <label htmlFor="sort-select" className="text-muted-foreground font-medium">
                வரிசைப்படுத்து:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-card border border-border rounded-lg px-3 py-1.5 text-xs sm:text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
              >
                <option value="featured">முதன்மையானவை (Featured)</option>
                <option value="rating">மதிப்பீடு (Highest Rated)</option>
                <option value="price-low">விலை: குறைவு முதல் அதிகம் (Low to High)</option>
                <option value="price-high">விலை: அதிகம் முதல் குறைவு (High to Low)</option>
              </select>
            </div>
          </div>

          {/* Book Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
            {sortedBooks.map((book) => (
              <div
                key={book.id}
                className="group flex flex-col justify-between rounded-2xl bg-card border border-border/80 p-5 shadow-xs hover:shadow-xl hover:border-primary/40 transition-all duration-300"
              >
                {/* Book Image with 3D Effect */}
                <div>
                  <div className="relative aspect-4/3 w-full rounded-xl overflow-hidden bg-secondary/30 mb-4 p-2 flex items-center justify-center">
                    {book.badge && (
                      <span className="absolute top-2.5 left-2.5 z-10 text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-accent text-emerald-950 shadow-xs">
                        {book.badge}
                      </span>
                    )}
                    <img
                      src={book.image}
                      alt={book.title}
                      loading="lazy"
                      className="h-full w-auto max-h-47.5 object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Category Pill */}
                  <div className="mb-2">
                    <span className="inline-block text-[11px] font-semibold text-primary font-tamil">
                      {book.categoryTa}
                    </span>
                  </div>

                  {/* Title & Author */}
                  <h3 className="text-base font-bold text-foreground font-tamil leading-snug line-clamp-2 min-h-11.5 group-hover:text-primary transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 mb-2 font-sans">
                    By {book.author}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
                    <div className="flex items-center text-accent">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="ml-1 font-bold text-foreground text-xs">{book.rating}</span>
                    </div>
                    <span>•</span>
                    <span className="text-[11px]">({book.reviewsCount} வாசகர்கள்)</span>
                  </div>

                  {/* Description Excerpt */}
                  <p className="text-xs text-muted-foreground font-tamil leading-relaxed line-clamp-2 mb-4">
                    {book.description}
                  </p>
                </div>

                {/* Pricing & CTA */}
                <div className="pt-4 border-t border-border/60">
                  <div className="flex items-baseline justify-between mb-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl sm:text-2xl font-black text-primary font-sans">
                        ₹{book.price}
                      </span>
                      {book.originalPrice && book.originalPrice > book.price && (
                        <span className="text-xs text-muted-foreground line-through font-sans">
                          ₹{book.originalPrice}
                        </span>
                      )}
                    </div>
                    {book.originalPrice && book.originalPrice > book.price && (
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 dark:bg-emerald-950 dark:text-emerald-300 px-1.5 py-0.5 rounded">
                        {Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)}% சேமிப்பு
                      </span>
                    )}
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

          {/* Bestseller Bundle Feature Section */}
          <div className="mt-16 rounded-3xl bg-linear-to-r from-[#0b2b21] to-[#124233] text-white p-6 sm:p-10 border border-emerald-800/50 shadow-xl">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="space-y-4 max-w-2xl text-center lg:text-left">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/20 text-accent border border-accent/30 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" /> சிறப்பு தள்ளுபடி சலுகை • Special Bundle
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-tamil leading-tight">
                  முழுமையான முதலீட்டாளர் காம்போ பேக் (Complete Wealth Combo)
                </h2>
                <p className="text-sm text-emerald-100/85 font-tamil leading-relaxed">
                  ஆனந்த் சீனிவாசன் அவர்களின் 3 முக்கியமான நூல்கள்: <strong>சாதாரண பங்கு அசாதாரண லாபம்</strong> + <strong>பணம் எனும் மந்திரம்</strong> + <strong>தெரிந்து கொள்வோம் Mutual Fund</strong>. ஒன்றாக வாங்கி 25% சேமித்திடுங்கள்!
                </p>
                <div className="flex items-baseline justify-center lg:justify-start gap-3">
                  <span className="text-3xl font-black text-accent font-sans">₹1,050</span>
                  <span className="text-base text-emerald-300 line-through font-sans">₹1,400</span>
                  <span className="text-xs bg-emerald-900/80 text-emerald-200 px-2 py-0.5 rounded border border-emerald-700">
                    ₹350 சேமிப்பு
                  </span>
                </div>
              </div>

              <div className="shrink-0 flex flex-col sm:flex-row gap-3">
                <a
                  href="/cart?add-to-cart=35687"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-accent text-emerald-950 font-bold hover:bg-accent/90 transition-all font-tamil shadow-lg hover:shadow-accent/20"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>காம்போ பேக் வாங்க (Buy Combo)</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
