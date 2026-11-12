import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { BookOpen, ShoppingBag, Menu, X, Youtube, TrendingUp, Sparkles } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { href: "/", label: "முகப்பு", sub: "Home" },
    { href: "/books", label: "புத்தகங்கள்", sub: "Books", badge: "Bestseller" },
    { href: "/national-news", label: "உள்நாட்டு செய்திகள்", sub: "Domestic News" },
    { href: "/international-news", label: "சர்வதேச செய்திகள்", sub: "Global News" },
    { href: "/premium", label: "பிரீமியம்", sub: "Premium" },
    { href: "/youtube-channels", label: "YouTube சேனல்கள்", sub: "Video Hub" },
  ];

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-card/95 backdrop-blur-md shadow-xs">
      {/* Top Banner Bar */}
      <div className="bg-primary text-primary-foreground px-4 py-1.5 text-xs font-medium tracking-wide">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="inline-flex items-center gap-1 rounded-full bg-accent/20 px-2 py-0.5 text-[11px] font-semibold text-accent border border-accent/30">
              <Sparkles className="w-3 h-3 inline" /> புதியவை
            </span>
            <span className="font-tamil truncate">
              ஆனந்த் சீனிவாசன் அவர்களின் நிதி விழிப்புணர்வு நூல்கள் & தினசரி சந்தை ஆய்வு
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-xs opacity-90 shrink-0">
            <a
              href="https://www.youtube.com/@MoneyPechu"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-accent transition-colors"
            >
              <Youtube className="w-3.5 h-3.5 text-red-400" /> Money Pechu YouTube
            </a>
            <span className="opacity-40">|</span>
            <Link to="/pricing" className="hover:text-accent transition-colors">
              Subscribe Premium
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 py-2">
            <img
              src="/site-assets/311a9e9da1ba3adb.png"
              alt="Money Pechu Logo"
              className="h-12 w-auto object-contain max-w-[220px]"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`group relative px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    active
                      ? "text-primary bg-secondary/80 font-semibold"
                      : "text-foreground/80 hover:text-primary hover:bg-secondary/40"
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-tamil">
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className="inline-flex items-center text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.2 bg-accent/15 text-accent border border-accent/40 rounded-full">
                        {link.badge}
                      </span>
                    )}
                  </div>
                  <span className="block text-[11px] text-muted-foreground font-normal font-sans tracking-tight">
                    {link.sub}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/books"
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-all shadow-sm hover:shadow-md"
            >
              <BookOpen className="w-4 h-4 text-accent" />
              <span>புத்தகங்கள் வாங்க</span>
            </Link>

            <Link
              to="/cart"
              className="relative p-2.5 rounded-lg border border-border hover:bg-secondary/50 text-foreground transition-colors"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5 text-primary" />
              <span className="sr-only">Cart</span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2.5 rounded-lg border border-border hover:bg-secondary/50 text-foreground transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-border bg-card/98 px-4 pt-3 pb-6 shadow-xl animate-in fade-in slide-in-from-top-2">
          <div className="space-y-1 mb-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-tamil ${
                  isActive(link.href)
                    ? "bg-secondary text-primary font-bold"
                    : "text-foreground hover:bg-secondary/50"
                }`}
              >
                <div>
                  <span className="block">{link.label}</span>
                  <span className="text-xs text-muted-foreground font-sans">{link.sub}</span>
                </div>
                {link.badge && (
                  <span className="text-[11px] font-bold px-2 py-0.5 bg-accent/20 text-accent rounded-full">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-border flex flex-col gap-2">
            <Link
              to="/books"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold font-tamil"
            >
              <BookOpen className="w-4 h-4 text-accent" />
              <span>புத்தகங்கள் வாங்க (Buy Books)</span>
            </Link>
            <Link
              to="/pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-border text-foreground font-medium text-sm"
            >
              <span>Subscribe Premium Membership</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

