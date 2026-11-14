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
      <div className="bg-ink text-ink-foreground text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2">
          <p className="font-tamil truncate">
            <span className="mr-2 bg-secondary px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-secondary-foreground">Breaking</span>
            தமிழில் நம்பகமான நிதிச் செய்திகள் — Trust. Growth. Wealth.
          </p>
          <div className="hidden shrink-0 items-center gap-4 sm:flex">
            <a href="https://www.youtube.com/@MoneyPechu" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary">
              <Youtube className="h-3.5 w-3.5" /> YouTube
            </a>
            <Link to="/pricing" className="font-semibold text-primary hover:underline">Subscribe Premium</Link>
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
