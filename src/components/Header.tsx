import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, User, X, Youtube } from "lucide-react";
import { MarketTicker } from "@/components/brand/MarketTicker";
import { useCart } from "@/context/CartContext";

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
  return <img src="/site-assets/311a9e9da1ba3adb.png" alt="Money Pechu" className={`${className} w-auto object-contain`} />;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { totalCount, openCart } = useCart();
  const isActive = (p: string) => (p === "/" ? pathname === "/" : pathname.startsWith(p));

  return (
    <>
      <div className="bg-[#0B192C] text-white text-xs border-b border-white/10 select-none overflow-hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2">
          <div className="flex items-center gap-3 overflow-hidden flex-1">
            <span className="shrink-0 bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-secondary-foreground rounded-xs animate-pulse">
              Breaking
            </span>
            <div className="overflow-hidden relative flex-1">
              <div className="animate-marquee flex items-center gap-12 font-tamil text-slate-200 text-xs">
                <span>ஆர்பிஐ ரெப்போ வட்டி விகித முடிவு: முதலீட்டாளர்களுக்கு ஆனந்த் சீனிவாசன் ஆலோசனை •</span>
                <span>24 காரட் தங்கம் புதிய உச்சம்: தங்கக் காசு வாங்குவதற்கான சரியான நேரம் எது? •</span>
                <span>நிஃப்டி 50 & சென்செக்ஸ் புதிய ஏற்றம்: லாபத்தை புக் செய்யலாமா? •</span>
                <span>ஆர்பிஐ ரெப்போ வட்டி விகித முடிவு: முதலீட்டாளர்களுக்கு ஆனந்த் சீனிவாசன் ஆலோசனை •</span>
                <span>24 காரட் தங்கம் புதிய உச்சம்: தங்கக் காசு வாங்குவதற்கான சரியான நேரம் எது? •</span>
              </div>
            </div>
          </div>
          <div className="hidden shrink-0 items-center gap-4 sm:flex pl-4 border-l border-white/10">
            <a href="https://www.youtube.com/@MoneyPechu" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-slate-300 hover:text-emerald-400 transition-colors">
              <Youtube className="h-3.5 w-3.5 text-rose-500" /> YouTube
            </a>
            <Link to="/pricing" className="font-semibold text-emerald-400 hover:text-emerald-300 transition-colors">Subscribe Premium</Link>
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 lg:h-20">
          <Link to="/" aria-label="Money Pechu home"><Logo className="h-9 lg:h-11" /></Link>
          <nav className="hidden items-center lg:flex" aria-label="Main">
            {navLinks.map((l) => (
              <Link key={l.href} to={l.href}
                className={`border-b-2 px-3 py-6 text-sm font-medium transition-colors ${isActive(l.href) ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
                <span className="font-tamil">{l.label}</span>
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <Link to="/archives" aria-label="Search" className="p-2 text-foreground hover:text-primary"><Search className="h-5 w-5" /></Link>
            <Link to="/pricing" aria-label="Account" className="hidden p-2 text-foreground hover:text-primary sm:block"><User className="h-5 w-5" /></Link>
            <button
              type="button"
              onClick={openCart}
              aria-label="Shopping Cart"
              className="relative p-2 text-foreground hover:text-primary transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-5 w-5" />
              {totalCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground shadow">
                  {totalCount}
                </span>
              )}
            </button>
            <button onClick={() => setOpen(!open)} aria-label="Menu" className="p-2 lg:hidden">
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="border-t border-border bg-background lg:hidden" aria-label="Mobile">
            {navLinks.map((l) => (
              <Link key={l.href} to={l.href} onClick={() => setOpen(false)}
                className={`flex items-center justify-between border-b border-border px-4 py-3 ${isActive(l.href) ? "text-primary" : "text-foreground"}`}>
                <span className="font-tamil font-semibold">{l.label}</span>
                <span className="text-xs text-muted-foreground">{l.sub}</span>
              </Link>
            ))}
          </nav>
        )}
        <MarketTicker />
      </header>
    </>
  );
}
