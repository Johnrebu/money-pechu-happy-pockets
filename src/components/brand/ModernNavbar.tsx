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
  language?: "ta" | "en";
  onLanguageChange?: ((language: "ta" | "en") => void) | undefined;
}

export function ModernNavbar({
  onSearchClick,
  onToggleJournal,
  language,
  onLanguageChange,
}: ModernNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [localLanguage, setLocalLanguage] = useState<"ta" | "en">("ta");
  const lang = language ?? localLanguage;
  const { pathname } = useLocation();
  const { totalCount, openCart } = useCart();
  const { progress } = useScrollProgress();

  const navItems = [
    { href: "/", labelTa: "முகப்பு", labelEn: "Home" },
    { href: "/national-news", labelTa: "சந்தை", labelEn: "Markets" },
    { href: "/international-news", labelTa: "முதலீடு", labelEn: "Investing" },
    { href: "/archives", labelTa: "காப்பீடு", labelEn: "Insurance" },
    { href: "/archives", labelTa: "கற்றல்", labelEn: "Learning" },
    { href: "/books", labelTa: "நூல்கள்", labelEn: "Tools & Books" },
    { href: "/youtube-channels", labelTa: "வீடியோ", labelEn: "Videos" },
    { href: "/premium", labelTa: "பிரீமியம்", labelEn: "About & Premium" },
  ];

  const toggleLanguage = () => {
    const nextLanguage = lang === "ta" ? "en" : "ta";
    if (onLanguageChange) onLanguageChange(nextLanguage);
    else setLocalLanguage(nextLanguage);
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
        <div className="mx-auto grid min-h-16 max-w-[1440px] grid-cols-[1fr_auto] grid-rows-[auto_auto] items-center gap-x-2 gap-y-1 overflow-x-clip px-3 py-2 sm:flex sm:h-20 sm:min-h-0 sm:justify-between sm:gap-2 sm:px-4 sm:py-0 lg:px-6 xl:px-8">
          {/* Logo on Left */}
          <Link
            to="/"
            className="col-start-1 row-start-1 flex min-h-11 shrink-0 items-center gap-3"
          >
            <img
              src="/site-assets/311a9e9da1ba3adb.png"
              alt="Money Pechu"
              className="h-8 w-auto object-contain sm:h-11"
            />
          </Link>

          <Link
            to="/pricing"
            className="col-start-2 row-start-1 inline-flex min-h-11 shrink-0 items-center justify-center gap-1 rounded-xl bg-[#39B54A] px-2.5 text-[11px] font-bold text-white shadow-sm sm:hidden"
          >
            <span>{lang === "ta" ? "சந்தா (Subscribe)" : "Subscribe"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          {/* Desktop Navigation Menu */}
          <nav className="hidden min-w-0 items-center gap-0.5 xl:flex 2xl:gap-1">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href + item.labelEn}
                  to={item.href}
                  className={cn(
                    "whitespace-nowrap px-2 py-2 rounded-lg text-xs 2xl:text-sm font-semibold transition-all cursor-pointer",
                    active
                      ? "text-[#0F9D58] bg-emerald-50/80 font-bold"
                      : "text-gray-700 hover:text-[#39B54A] hover:bg-gray-100/60",
                  )}
                >
                  <span className="font-tamil">{lang === "ta" ? item.labelTa : item.labelEn}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action Utilities */}
          <div className="col-span-2 row-start-2 flex w-full items-center justify-between gap-1 sm:col-auto sm:row-auto sm:w-auto sm:shrink-0 sm:justify-start sm:gap-2">
            {/* Reelipse-Style Spotlight Search Button */}
            {onSearchClick && (
              <button
                type="button"
                onClick={onSearchClick}
                className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border border-[#EADBCE] bg-white px-2 text-[11px] font-semibold text-gray-700 shadow-2xs transition-colors hover:border-[#13865C] hover:bg-emerald-50/50 hover:text-[#13865C] sm:text-xs"
                title="Search / தேடல் (Press /)"
              >
                <Search className="w-3.5 h-3.5 text-stone-500 group-hover:text-[#13865C]" />
                <span className="inline font-tamil">தேடல் /</span>
                <kbd className="hidden md:inline-block px-1.5 py-0.5 rounded bg-stone-100 text-[10px] font-mono text-stone-500 border border-stone-200">
                  /
                </kbd>
              </button>
            )}

            {/* Language Toggle */}
            <button
              type="button"
              onClick={toggleLanguage}
              className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border border-[#E5E5DF] bg-white px-2 text-[11px] font-bold text-gray-700 shadow-2xs transition-colors hover:bg-gray-50 sm:text-xs"
              title="Change Language / மொழி மாற்றம்"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-600" />
              <span>{lang === "ta" ? "English" : "தமிழ்"}</span>
            </button>

            {/* Optional Financial Journal Book Button */}
            {onToggleJournal && (
              <button
                type="button"
                onClick={onToggleJournal}
                className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50/80 px-2 text-[11px] font-bold text-[#0F9D58] shadow-2xs transition-colors hover:bg-emerald-100 sm:text-xs font-tamil"
                title="புத்தக வடிவம் (Read Financial Journal Book)"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">நிதி நாளிதழ்</span>
                <span className="inline xl:hidden">புத்தகம்</span>
              </button>
            )}

            {/* Cart Trigger */}
            <button
              type="button"
              onClick={openCart}
              aria-label="Open Cart"
              className="relative flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg border border-[#E5E5DF] bg-white text-gray-700 shadow-2xs transition-colors hover:bg-gray-50 hover:text-[#39B54A]"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#0F9D58] px-1 text-[10px] font-bold text-white shadow-xs">
                  {totalCount}
                </span>
              )}
            </button>

            {/* Subscribe CTA Button in Bull Green (#39B54A) */}
            <Link
              to="/pricing"
              className="hidden min-h-11 shrink-0 items-center gap-1.5 rounded-xl bg-[#39B54A] px-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#2e943c] hover:shadow-md sm:inline-flex sm:px-3 sm:text-sm"
            >
              <span>{lang === "ta" ? "சந்தா (Subscribe)" : "Subscribe"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile Menu Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open mobile menu"
              className="xl:hidden flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg border border-[#E5E5DF] bg-white text-gray-700 hover:bg-gray-50"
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
                    className="flex min-h-11 items-center justify-between rounded-xl p-3 font-tamil text-sm font-bold text-gray-800 transition-colors hover:bg-emerald-50 hover:text-emerald-700"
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
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#39B54A] py-3 text-sm font-bold font-tamil text-white shadow-md hover:bg-[#2e943c]"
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
