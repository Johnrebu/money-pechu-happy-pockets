import React, { useState, useEffect } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  Menu,
  Search,
  ShoppingBag,
  Globe,
  X,
  ArrowRight,
  TrendingUp,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useScrollProgress } from "@/hooks/useLenisScroll";
import { cn } from "@/lib/utils";

interface ModernNavbarProps {
  onSearchClick?: (() => void) | undefined;
  onToggleJournal?: (() => void) | undefined;
  lang?: "ta" | "en" | undefined;
  onToggleLang?: (() => void) | undefined;
}

export function ModernNavbar({
  onSearchClick,
  onToggleJournal,
  lang: controlledLang,
  onToggleLang,
}: ModernNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [innerLang, setInnerLang] = useState<"ta" | "en">("ta");
  const lang = controlledLang ?? innerLang;
  const { pathname } = useLocation();
  const { totalCount, openCart } = useCart();
  const { progress } = useScrollProgress();

  const navItems = [
    { href: "/", labelTa: "முகப்பு", labelEn: "Home" },
    { href: "/national-news", labelTa: "சந்தை", labelEn: "Markets" },
    { href: "/international-news", labelTa: "முதலீடு", labelEn: "Global" },
    { href: "/books", labelTa: "நூல்கள்", labelEn: "Books" },
    { href: "/archives", labelTa: "காப்பகம்", labelEn: "Archives" },
    { href: "/youtube-channels", labelTa: "வீடியோ", labelEn: "Videos" },
    { href: "/premium", labelTa: "பிரீமியம்", labelEn: "Premium" },
  ];

  const toggleLanguage = () => {
    if (onToggleLang) {
      onToggleLang();
    } else {
      setInnerLang((prev) => (prev === "ta" ? "en" : "ta"));
    }
  };

  return (
    <>
      {/* Sticky Liquid Glass Navbar with Ivory Light Blur */}
      <header
        className="sticky top-0 z-40 border-b border-white/60 bg-[#FAFAF7]/80 backdrop-blur-xl shadow-[0_4px_24px_rgba(18,48,74,0.05)] transition-all"
        style={{
          WebkitBackdropFilter: "blur(20px) saturate(170%)",
          backdropFilter: "blur(20px) saturate(170%)",
        }}
      >
        <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo on Left */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img
              src="/site-assets/311a9e9da1ba3adb.png"
              alt="Money Pechu"
              className="h-9 sm:h-11 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href + item.labelEn}
                  to={item.href}
                  className={cn(
                    "px-3 py-2 rounded-lg text-xs xl:text-sm font-semibold transition-all cursor-pointer",
                    active
                      ? "text-[#0F9D58] bg-emerald-50/80 font-bold"
                      : "text-gray-700 hover:text-[#39B54A] hover:bg-gray-100/60"
                  )}
                >
                  <span className="font-tamil">{lang === "ta" ? item.labelTa : item.labelEn}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action Utilities */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Reelipse-Style Spotlight Search Button */}
            {onSearchClick && (
              <button
                type="button"
                onClick={onSearchClick}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#EADBCE] bg-white text-xs font-semibold text-gray-700 hover:text-[#13865C] hover:border-[#13865C] hover:bg-emerald-50/50 transition-colors shadow-2xs cursor-pointer group"
                title="Search / தேடல் (Press /)"
              >
                <Search className="w-3.5 h-3.5 text-stone-500 group-hover:text-[#13865C]" />
                <span className="hidden md:inline font-tamil">தேடல்</span>
                <kbd className="hidden md:inline-block px-1.5 py-0.5 rounded bg-stone-100 text-[10px] font-mono text-stone-500 border border-stone-200">
                  /
                </kbd>
              </button>
            )}

            {/* Language Toggle (Single EN/TA source of truth) */}
            <button
              type="button"
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#E5E5DF] bg-white text-xs font-bold text-gray-800 hover:bg-gray-50 transition-colors shadow-2xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13865C]"
              aria-label={lang === "ta" ? "Switch to English" : "Switch to Tamil"}
            >
              <Globe className="w-3.5 h-3.5 text-[#13865C]" aria-hidden="true" />
              <span>{lang === "ta" ? "EN" : "தமிழ்"}</span>
            </button>

            {/* Cart Trigger */}
            <button
              type="button"
              onClick={openCart}
              aria-label={lang === "ta" ? "புத்தகக் கூடை" : "Open Cart"}
              className="relative p-2 rounded-lg border border-[#E5E5DF] bg-white text-gray-700 hover:text-[#13865C] hover:bg-gray-50 transition-colors shadow-2xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13865C]"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#13865C] px-1 text-[10px] font-bold text-white shadow-xs">
                  {totalCount}
                </span>
              )}
            </button>

            {/* Single-line Subscribe CTA Button */}
            <Link
              to="/pricing"
              className="hidden sm:inline-flex min-w-[108px] items-center justify-center gap-1.5 whitespace-nowrap px-4 py-2 rounded-xl bg-[#13865C] text-white text-xs sm:text-sm font-bold hover:bg-[#0F6F4C] transition-all shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227]"
            >
              <span>{lang === "ta" ? "சந்தா" : "Subscribe"}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </Link>

            {/* Mobile Menu Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open mobile menu"
              className="lg:hidden p-2 rounded-lg border border-[#E5E5DF] bg-white text-gray-700 hover:bg-gray-50 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scroll Progress Bar Directly Under Navbar */}
        <div className="h-[2.5px] w-full bg-transparent overflow-hidden">
          <div
            className="h-full bg-linear-to-r from-[#0F9D58] via-[#34D399] to-[#D4AF37] transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs animate-in fade-in"
        >
          <div className="w-full max-w-sm bg-[#FAFAF7] h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300">
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#E5E5DF]">
                <img
                  src="/site-assets/311a9e9da1ba3adb.png"
                  alt="Money Pechu"
                  className="h-8 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-full hover:bg-gray-200 text-gray-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Language Switch in Drawer */}
              <div className="my-4 p-3 rounded-xl bg-white border border-[#E5E5DF] flex items-center justify-between text-xs">
                <span className="font-bold text-gray-600 font-tamil">தேர்ந்தெடுக்கப்பட்ட மொழி:</span>
                <button
                  type="button"
                  onClick={toggleLanguage}
                  className="px-3 py-1 rounded-md bg-emerald-50 text-emerald-800 font-bold border border-emerald-200"
                >
                  {lang === "ta" ? "Switch to English" : "தமிழுக்கு மாறவும்"}
                </button>
              </div>

              {/* Nav Links */}
              <div className="mt-4 space-y-1">
                {navItems.map((item) => (
                  <Link
                    key={item.href + item.labelEn}
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between p-3 rounded-xl font-tamil text-sm font-bold text-gray-800 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                  >
                    <span>{lang === "ta" ? item.labelTa : item.labelEn}</span>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Bottom Subscribe & Trust */}
            <div className="pt-6 border-t border-[#E5E5DF] space-y-3">
              <Link
                to="/pricing"
                onClick={() => setMobileOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#39B54A] text-white text-sm font-bold font-tamil hover:bg-[#2e943c] shadow-md"
              >
                <span>பிரீமியம் சந்தா (Subscribe Now)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <p className="text-[11px] text-center text-gray-500 font-tamil">
                நம்பிக்கை. வளர்ச்சி. செல்வம் · Money Pechu
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
