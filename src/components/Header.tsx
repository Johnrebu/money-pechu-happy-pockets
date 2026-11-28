import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, User, X, Youtube } from "lucide-react";
import { MarketTicker } from "@/components/brand/MarketTicker";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "முகப்பு", sub: "Home" },
  { href: "/national-news", label: "உள்நாட்டு", sub: "Domestic" },
  { href: "/international-news", label: "சர்வதேசம்", sub: "International" },
  { href: "/premium", label: "பிரீமியம்", sub: "Premium" },
  { href: "/books", label: "புத்தகங்கள்", sub: "Books" },
  { href: "/archives", label: "காப்பகம்", sub: "Archives" },
  { href: "/youtube-channels", label: "வீடியோ", sub: "Watch" },
] as const;

export function Logo({ className = "h-10" }: { className?: string }) {
  return (
    <img
      src="/site-assets/311a9e9da1ba3adb.png"
      alt="Money Pechu"
      className={`${className} w-auto object-contain`}
    />
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { totalCount, openCart } = useCart();
  const isActive = (p: string) => (p === "/" ? pathname === "/" : pathname.startsWith(p));

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#13865C] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Editorial Dispatch Strip */}
      <div className="bg-[#F4EFE4] text-[#142333] text-xs border-b border-[#E4DFD3] select-none overflow-hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2">
          <div className="flex items-center gap-3 overflow-hidden flex-1">
            <span className="inline-flex items-center gap-1.5 shrink-0 bg-[#D92D20] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white rounded-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
              Dispatch
            </span>
            <div className="overflow-hidden relative flex-1">
              <div className="animate-marquee flex items-center gap-12 font-tamil text-slate-700 text-xs">
                <span>ஆர்பிஐ ரெப்போ வட்டி விகித முடிவு: முதலீட்டாளர்களுக்கு ஆனந்த் சீனிவாசன் ஆலோசனை •</span>
                <span>24 காரட் தங்கம் புதிய உச்சம்: தங்கக் காசு வாங்குவதற்கான சரியான நேரம் எது? •</span>
                <span>நிஃப்டி 50 &amp; சென்செக்ஸ் புதிய ஏற்றம்: லாபத்தை புக் செய்யலாமா? •</span>
                <span>ஆர்பிஐ ரெப்போ வட்டி விகித முடிவு: முதலீட்டாளர்களுக்கு ஆனந்த் சீனிவாசன் ஆலோசனை •</span>
              </div>
            </div>
          </div>
          <div className="hidden shrink-0 items-center gap-4 sm:flex pl-4 border-l border-[#DED7C8]">
            <a
              href="https://www.youtube.com/@MoneyPechu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-700 hover:text-[#13865C] transition-colors font-medium"
            >
              <Youtube className="h-3.5 w-3.5 text-[#D92D20]" /> YouTube
            </a>
            <Link
              to="/pricing"
              className="font-bold text-[#13865C] hover:underline transition-colors"
            >
              Subscribe Premium
            </Link>
          </div>
        </div>
      </div>

      {/* Main Editorial Masthead */}
      <header className="sticky top-0 z-40 border-b border-[#E4DFD3] bg-[#FAF8F3]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 lg:h-[72px]">
          <Link
            to="/"
            aria-label="Money Pechu home"
            className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13865C] focus-visible:ring-offset-2"
          >
            <Logo className="h-9 lg:h-11" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navLinks.map((l) => {
              const active = isActive(l.href);
              return (
                <Link
                  key={l.href}
                  to={l.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "border-b-2 px-3 py-5 text-sm font-semibold transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13865C] focus-visible:rounded-sm",
                    active
                      ? "border-[#13865C] text-[#142333]"
                      : "border-transparent text-slate-600 hover:text-[#142333]"
                  )}
                >
                  <span className="font-tamil">{l.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <Link
              to="/archives"
              aria-label="Search archives"
              className="rounded-lg p-2 text-slate-700 hover:bg-stone-200/60 hover:text-[#13865C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13865C]"
            >
              <Search className="h-5 w-5" />
            </Link>
            <Link
              to="/pricing"
              aria-label="Membership plans"
              className="hidden rounded-lg p-2 text-slate-700 hover:bg-stone-200/60 hover:text-[#13865C] transition-colors sm:block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13865C]"
            >
              <User className="h-5 w-5" />
            </Link>
            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping Cart (${totalCount} items)`}
              className="relative rounded-lg p-2 text-slate-700 hover:bg-stone-200/60 hover:text-[#13865C] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13865C]"
            >
              <ShoppingBag className="h-5 w-5" />
              {totalCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#13865C] px-1 text-[10px] font-bold text-white shadow-xs tabular-nums">
                  {totalCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              className="rounded-lg p-2 text-slate-700 hover:bg-stone-200/60 lg:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13865C]"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-[#E4DFD3] bg-[#FAF8F3] lg:hidden" aria-label="Mobile navigation">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between border-b border-[#E4DFD3] px-4 py-3.5 transition-colors",
                  isActive(l.href) ? "bg-emerald-50/70 text-[#13865C]" : "text-[#142333]"
                )}
              >
                <span className="font-tamil font-bold text-sm">{l.label}</span>
                <span className="text-xs text-slate-500 font-sans">{l.sub}</span>
              </Link>
            ))}
          </nav>
        )}
        <MarketTicker />
      </header>
    </>
  );
}
