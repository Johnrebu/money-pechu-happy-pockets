import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  Search,
  X,
  ArrowRight,
  TrendingUp,
  BookOpen,
  Calculator,
  Coins,
  FileText,
  Clock,
  History,
  Sparkles,
} from "lucide-react";
import { articlesData, type Article } from "@/data/articles";
import { booksData, type Book } from "@/data/books";
import { LiquidGlassSurface } from "@/components/brand/LiquidGlass";
import { cn } from "@/lib/utils";

interface SpotlightSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectArticle?: (article: Article) => void;
}

const SUGGESTED_QUERIES = [
  { label: "⚡ மாதம் ₹5,000 SIP முதலீடு", query: "SIP" },
  { label: "📌 24K தங்கம் vs SGB", query: "தங்கம்" },
  { label: "🏠 வீட்டுக் கடன் வட்டி குறைப்பு", query: "கடன்" },
  { label: "📈 பங்குச் சந்தை தொடக்கப் பாடம்", query: "பங்கு" },
  { label: "🛡️ மருத்துவக் காப்பீடு", query: "காப்பீடு" },
  { label: "📚 ஆனந்த் சீனிவாசன் நூல்கள்", query: "நூல்" },
];

export function SpotlightSearchModal({
  isOpen,
  onClose,
  onSelectArticle,
}: SpotlightSearchModalProps) {
  const [query, setQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([
    "SIP கூட்டு வட்டி",
    "24K தங்கம் பவுன் விலை",
    "எளிய தமிழில் பங்குச் சந்தை",
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  // Global ESC key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  const handleSelectQuery = (text: string) => {
    setQuery(text);
    if (!recentSearches.includes(text)) {
      setRecentSearches((prev) => [text, ...prev].slice(0, 5));
    }
  };

  // Filter articles
  const matchedArticles = q
    ? articlesData.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          a.categoryTa.toLowerCase().includes(q)
      )
    : articlesData.slice(0, 3);

  // Filter books
  const matchedBooks = q
    ? booksData.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          (b.titleTa && b.titleTa.toLowerCase().includes(q)) ||
          b.description.toLowerCase().includes(q)
      )
    : booksData.slice(0, 2);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Money Pechu Global Search Modal"
      className="fixed inset-0 z-50 flex items-start justify-center p-3 sm:p-6 sm:pt-20 bg-[#26352D]/35 backdrop-blur-md transition-opacity"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <LiquidGlassSurface
        intensity="medium"
        className="w-full max-w-2xl rounded-3xl border border-white/80 bg-white/85 shadow-2xl animate-in fade-in-0 zoom-in-95 duration-200"
      >
        <div className="flex flex-col max-h-[85vh]">
          {/* Search Header Bar */}
          <div className="flex items-center gap-3 px-4 sm:px-5 py-4 border-b border-[#E5EDE7]/80 bg-[#F8FAF8]/75">
          <Search className="w-5 h-5 text-[#16A34A] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="நிதி, செய்திகள், நூல்கள், SIP குறித்து தேடுங்கள் (Type to search)..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#26352D] placeholder:text-[#64748B] outline-none font-tamil"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="p-1 rounded-full text-[#64748B] hover:text-[#26352D] hover:bg-stone-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-block px-2 py-0.5 rounded bg-white text-[10px] font-mono font-bold text-[#64748B] border border-[#E5EDE7] shadow-2xs">
              ESC
            </kbd>
          )}
          <button
            type="button"
            onClick={onClose}
            className="sm:hidden p-1 text-[#64748B]"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Suggested Quick Prompt Chips */}
        <div className="px-4 py-2.5 bg-[#F0FDF4] border-b border-[#E5EDE7] flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#15803D] shrink-0 font-sans">
            பரிந்துரைகள்:
          </span>
          {SUGGESTED_QUERIES.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleSelectQuery(item.query)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-[11px] font-tamil font-medium text-[#26352D] border border-[#DCFCE7] hover:border-[#16A34A] hover:text-[#16A34A] shrink-0 shadow-2xs transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Results Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5 bg-white">
          {/* Recent Searches (if no query typed) */}
          {!q && recentSearches.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#64748B] font-sans mb-2 px-1">
                <History className="w-3.5 h-3.5 text-[#16A34A]" />
                <span>சமீபத்திய தேடல்கள் · Recent Searches</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {recentSearches.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleSelectQuery(s)}
                    className="px-2.5 py-1 rounded-lg bg-[#F8FAF8] hover:bg-[#F0FDF4] border border-[#E5EDE7] text-xs font-tamil text-[#26352D] hover:text-[#16A34A] transition-colors cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Calculators & Direct Quick Jumps */}
          <div>
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#64748B] font-sans mb-2 px-1">
              <span>நேரடி கருவிகள் · Quick Financial Tools</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate({ to: "/", hash: "sip-calculator" });
                }}
                className="flex items-center gap-3 p-3 rounded-2xl border border-[#E5EDE7] bg-[#F8FAF8] hover:bg-[#F0FDF4] hover:border-[#22C55E] transition-colors text-left group cursor-pointer"
              >
                <div className="w-8 h-8 rounded-xl bg-[#16A34A] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Calculator className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold font-tamil text-[#26352D] group-hover:text-[#16A34A]">
                    SIP கூட்டு வட்டி கால்குலேட்டர்
                  </h4>
                  <p className="text-[10px] text-[#64748B] font-sans">
                    Compound Wealth Simulator
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate({ to: "/books", hash: "gold-rate" });
                }}
                className="flex items-center gap-3 p-3 rounded-2xl border border-[#E5EDE7] bg-[#F8FAF8] hover:bg-[#F0FDF4] hover:border-[#22C55E] transition-colors text-left group cursor-pointer"
              >
                <div className="w-8 h-8 rounded-xl bg-[#15803D] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Coins className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold font-tamil text-[#26352D] group-hover:text-[#16A34A]">
                    24K தங்கம் &amp; SGB பத்திரங்கள்
                  </h4>
                  <p className="text-[10px] text-[#64748B] font-sans">
                    Gold Bullion vs Sovereign Bond
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Articles Results */}
          <div>
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#64748B] font-sans mb-2 px-1">
              <span>கட்டுரைகள் &amp; செய்திகள் · Articles ({matchedArticles.length})</span>
            </div>
            {matchedArticles.length === 0 ? (
              <p className="text-xs text-[#64748B] font-tamil p-3 text-center">
                தொடர்புடைய கட்டுரைகள் எதுவும் கிடைக்கவில்லை.
              </p>
            ) : (
              <div className="space-y-1.5">
                {matchedArticles.map((art) => (
                  <div
                    key={art.id}
                    onClick={() => {
                      onClose();
                      onSelectArticle?.(art);
                    }}
                    className="flex items-center justify-between p-3 rounded-2xl border border-transparent hover:border-[#E5EDE7] hover:bg-[#F8FAF8] transition-all cursor-pointer group"
                  >
                    <div className="flex items-start gap-3 min-w-0 pr-2">
                      <div className="w-7 h-7 rounded-lg bg-[#F0FDF4] text-[#16A34A] flex items-center justify-center shrink-0 mt-0.5">
                        <FileText className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[10px]">
                          <span className="font-bold text-[#15803D] font-tamil">
                            {art.categoryTa}
                          </span>
                          <span className="text-[#E5EDE7]">•</span>
                          <span className="text-[#64748B] font-mono">{art.readTime}</span>
                        </div>
                        <h4 className="text-xs font-bold font-tamil text-[#26352D] group-hover:text-[#16A34A] truncate mt-0.5">
                          {art.title}
                        </h4>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-stone-300 group-hover:text-[#16A34A] group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Books Results */}
          {matchedBooks.length > 0 && (
            <div>
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#64748B] font-sans mb-2 px-1">
                <span>நூல்கள் · Official Books</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {matchedBooks.map((b) => (
                  <div
                    key={b.id}
                    onClick={() => {
                      onClose();
                      navigate({ to: "/books" });
                    }}
                    className="flex items-center gap-3 p-3 rounded-2xl border border-[#E5EDE7] bg-[#F8FAF8] hover:border-[#16A34A] transition-colors cursor-pointer group"
                  >
                    <img
                      src={b.image}
                      alt={b.title}
                      className="w-10 h-14 object-cover rounded-lg shadow-xs shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="text-[9px] font-bold uppercase text-[#15803D]">
                        {b.badge}
                      </span>
                      <h5 className="text-xs font-bold font-tamil text-[#26352D] group-hover:text-[#16A34A] truncate">
                        {b.title}
                      </h5>
                      <p className="text-[11px] font-mono font-bold text-[#16A34A] mt-0.5">
                        ₹{b.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        <div className="px-5 py-3 bg-[#F8FAF8] border-t border-[#E5EDE7] flex items-center justify-between text-xs text-[#64748B]">
          <span className="font-tamil">
            சுயாதீன நிதி வழிகாட்டுதல் · மணி பேச்சு
          </span>
          <div className="flex items-center gap-2 text-[11px]">
            <span className="hidden sm:inline">Press ESC to close</span>
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate({ to: "/archives" });
              }}
              className="text-[#16A34A] font-bold hover:underline font-tamil cursor-pointer"
            >
              அனைத்து செய்திகள் &rarr;
            </button>
          </div>
        </div>
        </div>
      </LiquidGlassSurface>
    </div>
  );
}
