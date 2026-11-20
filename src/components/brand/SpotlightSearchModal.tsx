import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  Search,
  X,
  ArrowRight,
  TrendingUp,
  BookOpen,
  Calculator,
  PlayCircle,
  Sparkles,
  FileText,
  Clock,
  Coins,
} from "lucide-react";
import { articlesData, type Article } from "@/data/articles";
import { booksData, type Book } from "@/data/books";
import { cn } from "@/lib/utils";

interface SpotlightSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectArticle?: (article: Article) => void;
}

const SUGGESTED_QUERIES = [
  { label: "⚡ மாதம் ₹5,000 SIP முதலீடு", query: "SIP" },
  { label: "📌 24K தங்கம் vs SGB", query: "தங்கம்" },
  { label: "🏠 வீட்டுக் கடன் வட்டி", query: "கடன்" },
  { label: "📈 பங்குச் சந்தை தொடக்கப் பாடம்", query: "பங்கு" },
  { label: "🛡️ மருத்துவக் காப்பீடு (Health Insurance)", query: "காப்பீடு" },
  { label: "📚 ஆனந்த் சீனிவாசன் நூல்கள்", query: "நூல்" },
];

export function SpotlightSearchModal({
  isOpen,
  onClose,
  onSelectArticle,
}: SpotlightSearchModalProps) {
  const [query, setQuery] = useState("");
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
          b.titleEn.toLowerCase().includes(q) ||
          b.tagline.toLowerCase().includes(q)
      )
    : booksData.slice(0, 2);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Money Pechu Spotlight Search"
      className="fixed inset-0 z-50 flex items-start justify-center p-3 sm:p-6 sm:pt-20 bg-[#12304A]/35 backdrop-blur-md transition-opacity"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#EADBCE] bg-[#FFFEFC] shadow-[0_25px_60px_rgba(18,48,74,0.18)] flex flex-col max-h-[85vh] animate-in fade-in-0 zoom-in-95 duration-200">
        {/* Search Header Bar */}
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-[#EADBCE] bg-[#FAF8F3]">
          <Search className="w-5 h-5 text-[#13865C] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="நிதி குறித்து எது வேண்டுமானாலும் கேளுங்கள்: SIP, தங்கம், பங்குச் சந்தை, கடன்..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#12304A] placeholder:text-stone-400 outline-none font-tamil"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="p-1 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-200/60"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-block px-2 py-0.5 rounded bg-white text-[10px] font-mono font-bold text-stone-500 border border-stone-200 shadow-2xs">
              ESC
            </kbd>
          )}
          <button
            type="button"
            onClick={onClose}
            className="sm:hidden p-1 text-stone-500"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Suggested Quick Prompt Chips */}
        <div className="px-4 py-2.5 bg-[#F7F4EB] border-b border-[#EADBCE] flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 shrink-0 font-sans">
            பரிந்துரை:
          </span>
          {SUGGESTED_QUERIES.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setQuery(item.query)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-[11px] font-tamil font-medium text-stone-700 border border-[#EADBCE] hover:border-[#13865C] hover:text-[#13865C] shrink-0 shadow-2xs transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Results Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          {/* Calculators & Direct Quick Jumps */}
          <div>
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-stone-400 font-sans mb-2 px-1">
              <span>நேரடி கருவிகள் · Quick Tools</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate({ to: "/", hash: "sip-calculator" });
                }}
                className="flex items-center gap-3 p-3 rounded-xl border border-emerald-100 bg-emerald-50/50 hover:bg-emerald-50 hover:border-emerald-300 transition-colors text-left group cursor-pointer"
              >
                <div className="w-8 h-8 rounded-lg bg-[#13865C] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Calculator className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold font-tamil text-[#12304A] group-hover:text-[#13865C]">
                    SIP கூட்டு வட்டி கால்குலேட்டர்
                  </h4>
                  <p className="text-[10px] text-stone-500 font-sans">
                    Compound Wealth Growth Tool
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate({ to: "/books", hash: "gold-rate" });
                }}
                className="flex items-center gap-3 p-3 rounded-xl border border-amber-100 bg-amber-50/50 hover:bg-amber-50 hover:border-amber-300 transition-colors text-left group cursor-pointer"
              >
                <div className="w-8 h-8 rounded-lg bg-[#B78B36] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Coins className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold font-tamil text-[#12304A] group-hover:text-amber-800">
                    24K தங்கம் & SGB ஒப்பீடு
                  </h4>
                  <p className="text-[10px] text-stone-500 font-sans">
                    Physical Gold vs Sovereign Bond
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Articles Results */}
          <div>
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-stone-400 font-sans mb-2 px-1">
              <span>கட்டுரைகள் · Articles ({matchedArticles.length})</span>
            </div>
            {matchedArticles.length === 0 ? (
              <p className="text-xs text-stone-500 font-tamil p-3 text-center">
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
                    className="flex items-center justify-between p-3 rounded-xl border border-transparent hover:border-[#EADBCE] hover:bg-[#FAF8F3] transition-all cursor-pointer group"
                  >
                    <div className="flex items-start gap-3 min-w-0 pr-2">
                      <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#13865C] flex items-center justify-center shrink-0 mt-0.5">
                        <FileText className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[10px]">
                          <span className="font-bold text-[#13865C] font-tamil">
                            {art.categoryTa}
                          </span>
                          <span className="text-stone-300">•</span>
                          <span className="text-stone-400 font-mono">{art.readTime}</span>
                        </div>
                        <h4 className="text-xs font-bold font-tamil text-[#12304A] group-hover:text-[#13865C] truncate mt-0.5">
                          {art.title}
                        </h4>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-stone-300 group-hover:text-[#13865C] group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Books Results */}
          {matchedBooks.length > 0 && (
            <div>
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-stone-400 font-sans mb-2 px-1">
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
                    className="flex items-center gap-3 p-3 rounded-xl border border-stone-200 bg-white hover:border-[#B78B36] transition-colors cursor-pointer group"
                  >
                    <img
                      src={b.coverImage}
                      alt={b.title}
                      className="w-10 h-14 object-cover rounded shadow-xs shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="text-[9px] font-bold uppercase text-[#B78B36]">
                        {b.badge}
                      </span>
                      <h5 className="text-xs font-bold font-tamil text-[#12304A] group-hover:text-amber-800 truncate">
                        {b.title}
                      </h5>
                      <p className="text-[11px] font-mono font-bold text-emerald-700 mt-0.5">
                        {b.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        <div className="px-4 py-2.5 bg-[#FAF8F3] border-t border-[#EADBCE] flex items-center justify-between text-xs text-stone-500">
          <span className="font-tamil">
            நிதி வழிகாட்டுதல்கள் · மணி பேச்சு
          </span>
          <div className="flex items-center gap-2 text-[11px]">
            <span className="hidden sm:inline">Press ESC to close</span>
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate({ to: "/archives" });
              }}
              className="text-[#13865C] font-bold hover:underline font-tamil cursor-pointer"
            >
              அனைத்து செய்திகள் &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
