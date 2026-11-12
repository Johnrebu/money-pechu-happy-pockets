import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { BookOpen, ShoppingBag, Menu, X, Youtube, Sparkles } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { href: "/", label: "முகப்பு", sub: "Home" },
    { href: "/books", label: "புத்தகங்கள்", sub: "Books", badge: "Bestsellers" },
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
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/95 backdrop-blur-md">
      {/* Top Banner Bar - Ultra-clean Light Grey */}
      <div className="bg-[#F9FAFB] text-foreground border-b border-border px-4 py-1.5 text-xs font-medium tracking-tight">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 border border-emerald-200">
              <Sparkles className="w-3 h-3 text-emerald-600 inline" /> புதியவை
            </span>
            <span className="font-tamil truncate text-gray-700">
              ஆனந்த் சீனிவாசன் அவர்களின் நிதி விழிப்புணர்வு நூல்கள் & தினசரி சந்தை ஆய்வு
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-xs text-gray-600 shrink-0">
            <a
              href="https://www.youtube.com/@MoneyPechu"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-emerald-600 transition-colors"
            >
              <Youtube className="w-3.5 h-3.5 text-red-500" /> Money Pechu YouTube
            </a>
            <span className="text-gray-300">|</span>
            <Link to="/pricing" className="hover:text-emerald-600 transition-colors">
              Subscribe Premium
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation - Pure White */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 py-2">
            <img
              src="/site-assets/311a9e9da1ba3adb.png"
              alt="Money Pechu Logo"
              className="h-11 w-auto object-contain max-w-[210px]"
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
                  className={`group relative px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                    active
                      ? "text-emerald-700 bg-emerald-50/80 font-semibold"
                      : "text-gray-800 hover:text-emerald-600 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-tamil">
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className="inline-flex items-center text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.2 bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-full">
                        {link.badge}
                      </span>
                    )}
                  </div>
                  <span className="block text-[11px] text-gray-500 font-normal font-sans tracking-tight">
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
              className="hidden md:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-emerald-600 transition-all shadow-xs hover:shadow-md font-tamil"
            >
              <BookOpen className="w-4 h-4 text-white" />
              <span>புத்தகங்கள் வாங்க</span>
            </Link>

            <Link
              to="/cart"
              className="relative p-2.5 rounded-xl border border-border bg-white hover:bg-gray-50 text-gray-800 transition-colors shadow-xs"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5 text-gray-700" />
              <span className="sr-only">Cart</span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2.5 rounded-xl border border-border bg-white hover:bg-gray-50 text-gray-800 transition-colors shadow-xs"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-border bg-white px-4 pt-3 pb-6 shadow-xl animate-in fade-in slide-in-from-top-2">
          <div className="space-y-1 mb-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-base font-tamil ${
                  isActive(link.href)
                    ? "bg-emerald-50 text-emerald-700 font-bold"
                    : "text-gray-900 hover:bg-gray-50"
                }`}
              >
                <div>
                  <span className="block">{link.label}</span>
                  <span className="text-xs text-gray-500 font-sans">{link.sub}</span>
                </div>
                {link.badge && (
                  <span className="text-[11px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full">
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
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold font-tamil shadow-xs"
            >
              <BookOpen className="w-4 h-4 text-white" />
              <span>புத்தகங்கள் வாங்க (Buy Books)</span>
            </Link>
            <Link
              to="/pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-border bg-white hover:bg-gray-50 text-gray-900 font-medium text-sm"
            >
              <span>Subscribe Premium Membership</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
