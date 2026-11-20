import React, { useState, useEffect, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Search,
  Sparkles,
  TrendingUp,
  Film,
  Tv,
  Flame,
  Clock,
  Star,
  Play,
  Pause,
  RotateCw,
  ChevronRight,
  Check,
  Share2,
  Bookmark,
  Compass,
  Sliders,
  X,
  ExternalLink,
  Eye,
  HelpCircle,
  Heart,
  Calendar,
  Layers,
  ArrowRight,
  Shuffle,
  Zap,
  Award,
  Globe,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/reelipse")({
  head: () => ({
    meta: [
      { title: "Reelipse — Every Movie. Every Show. Every Answer. | Light Editorial Edition" },
      {
        name: "description",
        content:
          "Discover what to watch with verified audience verdicts, streaming availability, mood-matching AI, and zero-spoiler reviews in a clean editorial light layout.",
      },
    ],
  }),
  component: ReelipsePage,
});

/* -------------------------------------------------------------------------- */
/* DATA TYPES & MOCK DATA                                                     */
/* -------------------------------------------------------------------------- */

interface MovieItem {
  id: string;
  title: string;
  year: number;
  runtime: string;
  director: string;
  score: number;
  verdict: "Absolute Cinema" | "Worth the Hype" | "Popcorn Flick" | "Snoozefest";
  category: "theaters" | "streaming" | "south" | "all";
  language: "Tamil" | "Malayalam" | "Telugu" | "Hindi" | "English" | "Kannada";
  poster: string;
  backdrop: string;
  description: string;
  whereToWatch: string[];
  moods: string[];
  trendingRank?: number;
}

const sampleMovies: MovieItem[] = [
  {
    id: "m1",
    title: "Dune: Part Two",
    year: 2024,
    runtime: "2h 46m",
    director: "Denis Villeneuve",
    score: 94,
    verdict: "Absolute Cinema",
    category: "streaming",
    language: "English",
    poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1200&auto=format&fit=crop&q=80",
    description:
      "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
    whereToWatch: ["JioCinema", "Apple TV+", "Prime Video"],
    moods: ["Epic", "Mind-bending", "Edge of your seat"],
    trendingRank: 1,
  },
  {
    id: "m2",
    title: "Amaran",
    year: 2024,
    runtime: "2h 47m",
    director: "Rajkumar Periasamy",
    score: 91,
    verdict: "Absolute Cinema",
    category: "south",
    language: "Tamil",
    poster: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&auto=format&fit=crop&q=80",
    description:
      "The heroic life and bravery of Major Mukund Varadarajan AC and his Rashtriya Rifles team in Kashmir.",
    whereToWatch: ["Netflix"],
    moods: ["Heartwarming", "Edge of your seat", "Epic"],
    trendingRank: 2,
  },
  {
    id: "m3",
    title: "The Wild Robot",
    year: 2024,
    runtime: "1h 42m",
    director: "Chris Sanders",
    score: 95,
    verdict: "Absolute Cinema",
    category: "theaters",
    language: "English",
    poster: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&auto=format&fit=crop&q=80",
    description:
      "An intelligent robot named Roz is shipwrecked on an uninhabited island and must learn to adapt to the harsh surroundings.",
    whereToWatch: ["In Theaters", "BookMyShow"],
    moods: ["Feel-good", "Heartwarming", "Mind-bending"],
    trendingRank: 3,
  },
  {
    id: "m4",
    title: "Meiyazhagan",
    year: 2024,
    runtime: "2h 45m",
    director: "C. Prem Kumar",
    score: 88,
    verdict: "Worth the Hype",
    category: "south",
    language: "Tamil",
    poster: "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&auto=format&fit=crop&q=80",
    description:
      "A bitter man returns to his native hometown for a cousin's wedding, where an innocent relative reconnects him with unconditional warmth.",
    whereToWatch: ["Netflix"],
    moods: ["Heartwarming", "Feel-good"],
    trendingRank: 4,
  },
  {
    id: "m5",
    title: "Gladiator II",
    year: 2024,
    runtime: "2h 28m",
    director: "Ridley Scott",
    score: 79,
    verdict: "Worth the Hype",
    category: "theaters",
    language: "English",
    poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&auto=format&fit=crop&q=80",
    description:
      "Decades after Maximus, Lucius enters the Colosseum after his home is conquered by tyrannical emperors who lead Rome with an iron fist.",
    whereToWatch: ["In Theaters", "BookMyShow"],
    moods: ["Epic", "Edge of your seat", "Dark & Gritty"],
    trendingRank: 5,
  },
  {
    id: "m6",
    title: "Manjummel Boys",
    year: 2024,
    runtime: "2h 15m",
    director: "Chidambaram",
    score: 93,
    verdict: "Absolute Cinema",
    category: "south",
    language: "Malayalam",
    poster: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&auto=format&fit=crop&q=80",
    description:
      "A group of friends from Kochi embark on a vacation to Kodaikanal, where an unexpected tragedy in Guna Caves tests the bonds of true friendship.",
    whereToWatch: ["Disney+ Hotstar"],
    moods: ["Edge of your seat", "Heartwarming", "Epic"],
    trendingRank: 6,
  },
  {
    id: "m7",
    title: "Wicked",
    year: 2024,
    runtime: "2h 40m",
    director: "Jon M. Chu",
    score: 74,
    verdict: "Popcorn Flick",
    category: "theaters",
    language: "English",
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=1200&auto=format&fit=crop&q=80",
    description:
      "The untold story of the witches of Oz: Elphaba and Glinda forge an unlikely friendship that tests their beliefs and society.",
    whereToWatch: ["In Theaters"],
    moods: ["Feel-good", "Popcorn Fun"],
    trendingRank: 7,
  },
  {
    id: "m8",
    title: "Interstellar",
    year: 2014,
    runtime: "2h 49m",
    director: "Christopher Nolan",
    score: 96,
    verdict: "Absolute Cinema",
    category: "streaming",
    language: "English",
    poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80",
    backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1200&auto=format&fit=crop&q=80",
    description:
      "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot is tasked to pilot a spacecraft along with a team of researchers.",
    whereToWatch: ["Prime Video", "JioCinema"],
    moods: ["Mind-bending", "Epic", "Heartwarming"],
    trendingRank: 8,
  },
];

interface TVShow {
  id: string;
  title: string;
  seasons: string;
  episodes: string;
  platform: string;
  score: number;
  verdict: "Absolute Cinema" | "Worth the Hype";
  genre: string;
  image: string;
}

const sampleTVShows: TVShow[] = [
  {
    id: "tv1",
    title: "Severance Season 2",
    seasons: "Season 2",
    episodes: "10 Episodes",
    platform: "Apple TV+",
    score: 96,
    verdict: "Absolute Cinema",
    genre: "Sci-Fi / Thriller",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: "tv2",
    title: "The White Lotus S3",
    seasons: "Season 3",
    episodes: "8 Episodes",
    platform: "Max / JioCinema",
    score: 90,
    verdict: "Absolute Cinema",
    genre: "Dark Comedy / Mystery",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: "tv3",
    title: "The Last of Us S2",
    seasons: "Season 2",
    episodes: "7 Episodes",
    platform: "JioCinema",
    score: 89,
    verdict: "Worth the Hype",
    genre: "Post-Apocalyptic / Drama",
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80",
  },
];

interface AllTimeGreat {
  rank: number;
  title: string;
  year: number;
  director: string;
  score: number;
  verdict: string;
  note: string;
}

const allTimeGreats: AllTimeGreat[] = [
  {
    rank: 1,
    title: "The Shawshank Redemption",
    year: 1994,
    director: "Frank Darabont",
    score: 98,
    verdict: "Absolute Cinema",
    note: "Timeless portrait of hope, patience, and unbreakable human dignity.",
  },
  {
    rank: 2,
    title: "The Godfather",
    year: 1972,
    director: "Francis Ford Coppola",
    score: 97,
    verdict: "Absolute Cinema",
    note: "The quintessential American family saga and crime milestone.",
  },
  {
    rank: 3,
    title: "The Dark Knight",
    year: 2008,
    director: "Christopher Nolan",
    score: 96,
    verdict: "Absolute Cinema",
    note: "Heath Ledger's legendary performance elevated comic book cinema into high drama.",
  },
  {
    rank: 4,
    title: "Pulp Fiction",
    year: 1994,
    director: "Quentin Tarantino",
    score: 95,
    verdict: "Absolute Cinema",
    note: "Revolutionized non-linear storytelling and pop-culture dialogue.",
  },
  {
    rank: 5,
    title: "Nayakan",
    year: 1987,
    director: "Mani Ratnam",
    score: 95,
    verdict: "Absolute Cinema",
    note: "Kamal Haasan and Ilaiyaraaja's immortal masterwork honored by TIME 100.",
  },
];

/* -------------------------------------------------------------------------- */
/* MAIN COMPONENT                                                             */
/* -------------------------------------------------------------------------- */

export function ReelipsePage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeMood, setActiveMood] = useState<string>("All");
  const [activeIndianLang, setActiveIndianLang] = useState<string>("All Indian");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedMovie, setSelectedMovie] = useState<MovieItem | null>(null);
  const [isRotating, setIsRotating] = useState<boolean>(true);
  const [orbitIndex, setOrbitIndex] = useState<number>(0);
  const [searchModalOpen, setSearchModalOpen] = useState<boolean>(false);
  const [savedWatchlist, setSavedWatchlist] = useState<string[]>(["m1", "m2"]);

  // AI Suite Tabs
  const [aiTab, setAiTab] = useState<"pick" | "blend" | "mood" | "map">("pick");

  // Pick For Me AI State
  const [pickRuntime, setPickRuntime] = useState<string>("90-120m");
  const [pickMood, setPickMood] = useState<string>("Mind-bending");
  const [pickResult, setPickResult] = useState<MovieItem | null>(sampleMovies[0]);

  // Blend AI State
  const [blendMovieA, setBlendMovieA] = useState<string>("Interstellar");
  const [blendMovieB, setBlendMovieB] = useState<string>("Dune: Part Two");
  const [blendResult, setBlendResult] = useState<string>(
    "Recommendation: 'Arrival' (2016) & 'Contact' (1997) — Captures philosophical vastness, cosmic awe, and transcendent sound design."
  );

  // Mood Match AI State
  const [userDayMood, setUserDayMood] = useState<string>("Tired after a long week, need something cozy and hopeful");
  const [moodAiResult, setMoodAiResult] = useState<string>(
    "Prescription: 'The Wild Robot' or 'Meiyazhagan' — Gentle, visually lush, and profoundly reassuring."
  );

  // Live Premiere Countdown Timer (June 26, 2026 for Cliff Booth)
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number }>({
    days: 412,
    hours: 14,
    minutes: 32,
    seconds: 18,
  });

  useEffect(() => {
    const targetDate = new Date("2026-06-26T00:00:00").getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Orbit rotation interval
  useEffect(() => {
    if (!isRotating) return;
    const timer = setInterval(() => {
      setOrbitIndex((prev) => (prev + 1) % sampleMovies.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isRotating]);

  // Keyboard shortcut listener for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        (e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key === "k")) &&
        !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        setSearchModalOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Filtered movies
  const filteredMovies = useMemo(() => {
    return sampleMovies.filter((movie) => {
      if (activeCategory !== "all" && movie.category !== activeCategory) return false;
      if (activeMood !== "All" && !movie.moods.includes(activeMood)) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          movie.title.toLowerCase().includes(q) ||
          movie.director.toLowerCase().includes(q) ||
          movie.language.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeCategory, activeMood, searchQuery]);

  // Indian cinema filtered
  const indianMovies = useMemo(() => {
    return sampleMovies.filter((movie) => {
      if (movie.language === "English") return false;
      if (activeIndianLang === "All Indian") return true;
      if (activeIndianLang.includes("Tamil") && movie.language === "Tamil") return true;
      if (activeIndianLang.includes("Malayalam") && movie.language === "Malayalam") return true;
      if (activeIndianLang.includes("Telugu") && movie.language === "Telugu") return true;
      if (activeIndianLang.includes("Hindi") && movie.language === "Hindi") return true;
      if (activeIndianLang.includes("Kannada") && movie.language === "Kannada") return true;
      return false;
    });
  }, [activeIndianLang]);

  const toggleWatchlist = (id: string) => {
    setSavedWatchlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const orbitActiveMovie = sampleMovies[orbitIndex] || sampleMovies[0];

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#26352D] font-sans antialiased selection:bg-[#16A34A]/20 selection:text-[#15803D]">
      {/* -------------------------------------------------------------------- */}
      {/* 1. TOP STICKY NAVIGATION BAR                                         */}
      {/* -------------------------------------------------------------------- */}
      <header className="sticky top-0 z-40 border-b border-[#E5EDE7] bg-white/95 backdrop-blur-md transition-all">
        <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand Mark on Left */}
          <div className="flex items-center gap-3">
            <Link to="/reelipse" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-[#F0FDF4] border border-[#22C55E]/40 flex items-center justify-center text-[#16A34A] shadow-xs group-hover:scale-105 transition-transform">
                <Film className="w-5 h-5 fill-[#16A34A]/20" />
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight text-[#26352D] group-hover:text-[#16A34A] transition-colors">
                  REELIPSE
                </span>
                <span className="block text-[10px] font-bold text-[#15803D] uppercase tracking-wider font-mono">
                  Light Editorial Edition
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {[
              { label: "Trending", href: "#trending" },
              { label: "Verdicts", href: "#verdicts" },
              { label: "In Cinemas", href: "#cinemas" },
              { label: "TV Shows", href: "#tvshows" },
              { label: "Indian Cinema", href: "#indian-cinema" },
              { label: "AI Suite", href: "#ai-suite" },
              { label: "All-Time Greats", href: "#all-time" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-3.5 py-2 rounded-lg text-xs xl:text-sm font-semibold text-[#64748B] hover:text-[#16A34A] hover:bg-[#F0FDF4] transition-all"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions on Right */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick Search Trigger Pill */}
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              className="flex items-center gap-2.5 px-3.5 py-2 rounded-full border border-[#E5EDE7] bg-[#F8FAF8] hover:border-[#16A34A] hover:bg-white text-xs text-[#64748B] shadow-2xs transition-all cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#16A34A]" />
              <span className="hidden sm:inline">Search movies, TV shows...</span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono font-bold text-gray-500 bg-white border border-[#E5EDE7] rounded">
                /
              </kbd>
            </button>

            {/* Watchlist Button */}
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById("trending");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#F0FDF4] border border-[#22C55E]/30 text-xs font-bold text-[#15803D] hover:bg-[#16A34A] hover:text-white transition-all cursor-pointer"
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Watchlist</span>
              <span className="w-4 h-4 rounded-full bg-[#16A34A] text-white text-[10px] flex items-center justify-center font-mono">
                {savedWatchlist.length}
              </span>
            </button>

            {/* Back to Money Pechu Link */}
            <Link
              to="/"
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#26352D] text-white text-xs font-bold hover:bg-[#15803D] transition-colors"
            >
              <span>← Money Pechu</span>
            </Link>
          </div>
        </div>
      </header>

      {/* -------------------------------------------------------------------- */}
      {/* 2. SPLIT HERO BAND (2-COLUMN)                                        */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative overflow-hidden bg-white border-b border-[#E5EDE7] pt-8 sm:pt-14 pb-16 lg:pb-24">
        {/* Soft Ambient Radial Diffusion (Light Mint & Warm Ivory Aura - Zero Dark Mode) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-full opacity-60"
          style={{
            background:
              "radial-gradient(ellipse at 50% 12%, rgba(22, 163, 74, 0.08) 0%, rgba(240, 253, 244, 0.5) 45%, transparent 75%)",
          }}
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Bold Headline & Editorial Search */}
            <div className="lg:col-span-7 space-y-6">
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0FDF4] border border-[#22C55E]/30 text-[#15803D] text-xs font-bold shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-[#16A34A]" />
                <span>VERIFIED VERDICTS · STREAMING RADAR · MOOD AI</span>
              </div>

              {/* Major Display Headline */}
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#26352D] leading-[1.1] tracking-tight">
                Every movie. Every show. <span className="text-[#16A34A]">Every answer.</span>
              </h1>

              {/* Concise Value Proposition */}
              <p className="text-base sm:text-lg text-[#64748B] max-w-xl leading-relaxed">
                Discover your next obsession without algorithmic clutter. Reelipse analyzes millions of
                verified reviews, real-time OTT availability, and emotional resonance to deliver clear,
                unapologetic verdicts.
              </p>

              {/* Big Green Primary CTA / Command Bar */}
              <div className="p-2 sm:p-2.5 rounded-2xl sm:rounded-full bg-[#F8FAF8] border border-[#E5EDE7] shadow-sm flex flex-col sm:flex-row items-center gap-2 max-w-xl">
                <div className="flex items-center gap-3 w-full px-3 py-2">
                  <Search className="w-5 h-5 text-[#16A34A] shrink-0" />
                  <input
                    type="text"
                    placeholder="Search titles, actors, directors or tropes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent text-sm text-[#26352D] placeholder-[#94A3B8] focus:outline-hidden font-medium"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSearchModalOpen(true)}
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-all cursor-pointer whitespace-nowrap"
                >
                  Explore 150K+
                </button>
              </div>

              {/* Quick Filter Chips (From Reelipse Specification) */}
              <div className="pt-2">
                <span className="text-xs font-bold text-[#64748B] block mb-2 uppercase tracking-wider font-mono">
                  POPULAR DISCOVERIES:
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    "90s Tamil thrillers",
                    "The Hunger Games: Sunrise on the Reaping",
                    "Movies like Interstellar",
                    "Something feel-good",
                    "Under 2 hours",
                  ].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => setSearchQuery(chip)}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer",
                        searchQuery === chip
                          ? "bg-[#16A34A] text-white border-[#16A34A]"
                          : "bg-white text-[#26352D] border-[#E5EDE7] hover:border-[#16A34A] hover:text-[#16A34A]"
                      )}
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Poster Orbit Showcase Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border border-[#E5EDE7] bg-white p-5 sm:p-6 shadow-xl overflow-hidden group">
                {/* Header of Showcase Card */}
                <div className="flex items-center justify-between pb-4 border-b border-[#E5EDE7] mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] animate-ping" />
                    <span className="text-xs font-bold font-mono uppercase tracking-wider text-[#15803D]">
                      ORBIT SHOWCASE
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsRotating(!isRotating)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-[#64748B] hover:text-[#16A34A] hover:bg-[#F0FDF4] border border-[#E5EDE7] transition-all cursor-pointer"
                  >
                    {isRotating ? (
                      <>
                        <Pause className="w-3.5 h-3.5 text-[#16A34A]" />
                        <span>Pause Motion</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-[#16A34A]" />
                        <span>Resume Orbit</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Main Orbit Poster Focus */}
                <div className="relative aspect-[16/10] sm:aspect-video rounded-2xl overflow-hidden bg-slate-100 mb-4 border border-[#E5EDE7]">
                  <img
                    src={orbitActiveMovie.backdrop}
                    alt={orbitActiveMovie.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#26352D]/90 via-[#26352D]/30 to-transparent flex flex-col justify-end p-5 text-white">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#16A34A] text-white">
                        {orbitActiveMovie.verdict}
                      </span>
                      <span className="text-xs font-mono font-bold text-emerald-300">
                        ⭐ {orbitActiveMovie.score}%
                      </span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold truncate">
                      {orbitActiveMovie.title}
                    </h3>
                    <p className="text-xs text-stone-200 line-clamp-1 mt-0.5">
                      {orbitActiveMovie.director} • {orbitActiveMovie.runtime} • {orbitActiveMovie.year}
                    </p>
                  </div>
                </div>

                {/* Orbit Selector Strip */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-bold text-[#64748B]">
                    <span>Drag or click to spin orbit ({orbitIndex + 1}/{sampleMovies.length}):</span>
                    <span className="text-[#16A34A] font-mono font-bold">
                      {orbitActiveMovie.whereToWatch[0]}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {sampleMovies.slice(0, 4).map((movie, idx) => (
                      <button
                        key={movie.id}
                        type="button"
                        onClick={() => {
                          setOrbitIndex(idx);
                          setIsRotating(false);
                        }}
                        className={cn(
                          "relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer",
                          orbitIndex === idx
                            ? "border-[#16A34A] shadow-md scale-102"
                            : "border-transparent opacity-60 hover:opacity-100"
                        )}
                      >
                        <img
                          src={movie.poster}
                          alt={movie.title}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Card Action Footprint */}
                <div className="mt-4 pt-3 border-t border-[#E5EDE7] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedMovie(orbitActiveMovie)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16A34A] hover:text-[#15803D] cursor-pointer"
                  >
                    <span>View Full Breakdown</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWatchlist(orbitActiveMovie.id)}
                    className="text-xs font-bold text-[#64748B] hover:text-[#16A34A] flex items-center gap-1 cursor-pointer"
                  >
                    <Bookmark
                      className={cn(
                        "w-3.5 h-3.5",
                        savedWatchlist.includes(orbitActiveMovie.id) && "fill-[#16A34A] text-[#16A34A]"
                      )}
                    />
                    <span>{savedWatchlist.includes(orbitActiveMovie.id) ? "Saved" : "Save"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* 3. INTERACTIVE VERDICT & TRENDING PULSE MODULE                        */}
      {/* -------------------------------------------------------------------- */}
      <section id="verdicts" className="py-12 sm:py-16 bg-[#F8FAF8] border-b border-[#E5EDE7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#E5EDE7] bg-white p-6 sm:p-10 shadow-sm max-w-5xl mx-auto">
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0FDF4] border border-[#22C55E]/30 text-[#15803D] text-xs font-bold font-mono">
                THE REELIPSE STANDARD
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#26352D] mt-3">
                Transparent Sentiment & Verdict Tiers
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] mt-2">
                No paid critic influence. No bot-polluted star ratings. Just unambiguous tiers grounded in
                verified audience data.
              </p>
            </div>

            {/* 4 Verdict Tiers Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  tier: "Absolute Cinema",
                  score: "90% - 100%",
                  color: "border-[#16A34A] bg-[#F0FDF4] text-[#15803D]",
                  badge: "🟢 Masterpiece",
                  desc: "Transcendent filmmaking. Stop reading and go watch it immediately.",
                  example: "Dune: Part Two, Amaran, The Dark Knight",
                },
                {
                  tier: "Worth the Hype",
                  score: "75% - 89%",
                  color: "border-[#22C55E]/50 bg-emerald-50/40 text-[#15803D]",
                  badge: "🟢 Highly Recommended",
                  desc: "Thoroughly satisfying, delivers on core premise and excels.",
                  example: "Gladiator II, Meiyazhagan, Severance",
                },
                {
                  tier: "Popcorn Flick",
                  score: "60% - 74%",
                  color: "border-amber-300 bg-amber-50/50 text-amber-800",
                  badge: "🟡 Casual Watch",
                  desc: "Fun and breezy with popcorn. Don't overthink the plot holes.",
                  example: "Wicked, Fast X, Venom",
                },
                {
                  tier: "Snoozefest",
                  score: "< 60%",
                  color: "border-rose-200 bg-rose-50/50 text-rose-800",
                  badge: "🔴 Skip It",
                  desc: "Save your precious 2 hours. Life is too short for boring scripts.",
                  example: "Madame Web, Borderlands",
                },
              ].map((item) => (
                <div
                  key={item.tier}
                  className={cn(
                    "p-5 rounded-2xl border transition-all hover:shadow-md flex flex-col justify-between",
                    item.color
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono font-bold mb-2">
                      <span>{item.badge}</span>
                      <span>{item.score}</span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#26352D] mb-2">{item.tier}</h3>
                    <p className="text-xs text-[#64748B] leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-black/5 text-[11px] font-sans text-stone-500">
                    <strong>Benchmark:</strong> {item.example}
                  </div>
                </div>
              ))}
            </div>

            {/* Live Data Pulse Strip */}
            <div className="mt-8 pt-6 border-t border-[#E5EDE7] flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-[#64748B]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse" />
                <span>18,450 Verified Votes Cast Today</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#16A34A]" />
                <span>Real-time JustWatch streaming provider verification</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#16A34A]" />
                <span>Zero spoilers guaranteed by NLP classifier</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* 4. FEATURED SPOTLIGHT BANNER CARD                                    */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-12 sm:py-16 bg-white border-b border-[#E5EDE7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#E5EDE7] bg-linear-to-r from-white via-[#F8FAF8] to-[#F0FDF4] p-6 sm:p-10 shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Thumbnail Left */}
              <div className="lg:col-span-5 relative aspect-video rounded-2xl overflow-hidden shadow-lg border border-[#E5EDE7]">
                <img
                  src="https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1000&auto=format&fit=crop&q=80"
                  alt="The Further Mis-Adventures of Cliff Booth"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#26352D]/90 text-white text-[11px] font-bold font-mono uppercase tracking-wider backdrop-blur-xs">
                  ⭐ PREMIERE SPOTLIGHT
                </div>
              </div>

              {/* Release Commentary & Actions Right */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full bg-[#F0FDF4] border border-[#22C55E]/40 text-[#15803D] text-xs font-bold uppercase tracking-wider font-mono">
                    🟢 Absolute Cinema • 92% Anticipation
                  </span>
                  <span className="text-xs font-mono text-[#64748B]">In Theaters June 2026</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#26352D] leading-tight">
                  The Further Mis-Adventures of Cliff Booth
                </h2>

                <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                  A high-octane Hollywood crime retrospective following Cliff Booth through 1970s stunt
                  work, underworld dealings, and neon diner encounters. Tarantino's razor-sharp dialogue
                  meets peak cinematic spectacle.
                </p>

                <div className="flex flex-wrap items-center gap-6 text-xs text-[#64748B] pt-2 border-t border-[#E5EDE7]">
                  <div>
                    <span className="text-stone-400 block text-[10px] uppercase font-bold">DIRECTOR</span>
                    <span className="font-bold text-[#26352D]">Quentin Tarantino</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block text-[10px] uppercase font-bold">STARRING</span>
                    <span className="font-bold text-[#26352D]">Brad Pitt</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block text-[10px] uppercase font-bold">GENRE</span>
                    <span className="font-bold text-[#26352D]">Action / Crime / Period</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block text-[10px] uppercase font-bold">RUNTIME</span>
                    <span className="font-bold text-[#26352D]">2h 28m</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      alert("Opening official premiere trailer teaser for Cliff Booth");
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold transition-all shadow-sm cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Watch First Look Teaser</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => alert("Added Cliff Booth to your premiere notification list!")}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#E5EDE7] bg-white hover:border-[#16A34A] text-[#26352D] text-xs font-bold transition-all cursor-pointer"
                  >
                    <Bookmark className="w-3.5 h-3.5 text-[#16A34A]" />
                    <span>Notify on Release</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* 5. "TRENDING THIS WEEK" & "IN CINEMAS NOW" (3-COLUMN CARD GRIDS)     */}
      {/* -------------------------------------------------------------------- */}
      <section id="trending" className="py-12 sm:py-16 bg-[#F8FAF8] border-b border-[#E5EDE7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header with Filter Tabs */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-bold font-mono text-[#15803D] uppercase tracking-wider block">
                AUDIENCE CURATION
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#26352D] mt-1">
                Trending This Week & In Cinemas Now
              </h2>
              <p className="text-sm text-[#64748B] mt-1">
                Filtered by real audience momentum across theaters and digital platforms.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "All Titles" },
                { id: "theaters", label: "In Theaters" },
                { id: "streaming", label: "Streaming Now" },
                { id: "south", label: "Tamil & South Cinema" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={cn(
                    "px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer",
                    activeCategory === tab.id
                      ? "bg-[#16A34A] text-white shadow-xs"
                      : "bg-white text-[#64748B] border border-[#E5EDE7] hover:border-[#16A34A] hover:text-[#16A34A]"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3-Column Movie Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredMovies.map((movie, idx) => (
              <div
                key={movie.id}
                className="group flex flex-col justify-between rounded-3xl border border-[#E5EDE7] bg-white p-5 shadow-sm hover:shadow-xl hover:border-[#16A34A]/40 transition-all duration-300"
              >
                <div>
                  {/* Poster Header with Rank Badge */}
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 mb-4 border border-[#E5EDE7]">
                    <img
                      src={movie.backdrop}
                      alt={movie.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/95 text-[#26352D] font-mono font-bold text-xs flex items-center justify-center shadow-md">
                      #{idx + 1}
                    </div>
                    <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-white/95 text-[11px] font-mono font-bold text-[#15803D] shadow-xs">
                      ⭐ {movie.score}%
                    </div>
                    <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-[#26352D]/80 backdrop-blur-xs text-white text-[10px] font-mono font-semibold">
                      {movie.runtime} • {movie.year}
                    </div>
                  </div>

                  {/* Metadata Row */}
                  <div className="flex items-center justify-between text-xs font-semibold text-[#64748B] mb-2">
                    <span className="text-[#15803D] uppercase font-mono tracking-wider font-bold">
                      {movie.language}
                    </span>
                    <span
                      className={cn(
                        "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                        movie.verdict === "Absolute Cinema" && "bg-[#F0FDF4] text-[#15803D]",
                        movie.verdict === "Worth the Hype" && "bg-emerald-50 text-emerald-800",
                        movie.verdict === "Popcorn Flick" && "bg-amber-50 text-amber-800"
                      )}
                    >
                      {movie.verdict}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3
                    onClick={() => setSelectedMovie(movie)}
                    className="font-serif text-xl font-bold text-[#26352D] group-hover:text-[#16A34A] transition-colors cursor-pointer leading-snug line-clamp-1"
                  >
                    {movie.title}
                  </h3>
                  <p className="text-xs text-[#64748B] mt-1.5 line-clamp-2 leading-relaxed">
                    {movie.description}
                  </p>

                  {/* Streaming Availability Icons */}
                  <div className="mt-4 pt-3 border-t border-[#E5EDE7] flex items-center justify-between text-xs">
                    <span className="text-[11px] font-bold text-stone-400 uppercase font-mono">STREAMING:</span>
                    <div className="flex items-center gap-1.5">
                      {movie.whereToWatch.map((provider) => (
                        <span
                          key={provider}
                          className="px-2 py-0.5 rounded bg-[#F8FAF8] border border-[#E5EDE7] text-[10px] font-bold text-[#26352D]"
                        >
                          {provider}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Bottom Links */}
                <div className="mt-5 pt-3 border-t border-[#E5EDE7] flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => setSelectedMovie(movie)}
                    className="font-bold text-[#16A34A] hover:text-[#15803D] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>See Verdict & Where to Watch</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSearchQuery(`Movies like ${movie.title}`)}
                    className="text-[#64748B] hover:text-[#26352D] font-medium cursor-pointer"
                  >
                    Movies Like This
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* 6. PREMIERE COUNTDOWN, COMING SOON & TRENDING TV SHOWS                */}
      {/* -------------------------------------------------------------------- */}
      <section id="tvshows" className="py-12 sm:py-16 bg-white border-b border-[#E5EDE7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Live Premiere Countdown Card */}
          <div className="rounded-3xl border border-[#E5EDE7] bg-[#F8FAF8] p-6 sm:p-10 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div>
                <span className="text-xs font-mono font-bold text-[#15803D] uppercase tracking-wider block">
                  GLOBAL PREMIERE COUNTDOWN
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#26352D] mt-1">
                  The Further Mis-Adventures of Cliff Booth
                </h3>
                <p className="text-xs sm:text-sm text-[#64748B] mt-1">
                  World premiere in theaters. Official countdown syncing with universal theatrical release:
                </p>
              </div>

              {/* 4 Digital Timer Blocks */}
              <div className="grid grid-cols-4 gap-2 sm:gap-4 shrink-0">
                {[
                  { label: "DAYS", value: timeLeft.days },
                  { label: "HOURS", value: timeLeft.hours },
                  { label: "MINUTES", value: timeLeft.minutes },
                  { label: "SECONDS", value: timeLeft.seconds },
                ].map((t) => (
                  <div
                    key={t.label}
                    className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl bg-white border border-[#E5EDE7] min-w-[70px] sm:min-w-[85px] shadow-2xs"
                  >
                    <span className="font-mono text-2xl sm:text-3xl font-black text-[#16A34A]">
                      {String(t.value).padStart(2, "0")}
                    </span>
                    <span className="text-[10px] font-bold text-[#64748B] tracking-wider mt-0.5">
                      {t.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Numbered Upcoming Release Strip */}
            <div className="mt-8 pt-6 border-t border-[#E5EDE7]">
              <span className="text-[11px] font-bold font-mono text-[#64748B] uppercase tracking-wider block mb-3">
                UPCOMING ANTICIPATED STRIP:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { rank: "01", title: "Avatar: Fire and Ash", date: "Dec 2025" },
                  { rank: "02", title: "Avengers: Doomsday", date: "May 2026" },
                  { rank: "03", title: "The Batman Part II", date: "Oct 2026" },
                  { rank: "04", title: "Beyond the Spider-Verse", date: "2026" },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-3 rounded-xl bg-white border border-[#E5EDE7] flex items-center gap-3 shadow-2xs"
                  >
                    <span className="font-mono font-black text-sm text-[#16A34A]">{item.rank}</span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#26352D] truncate">{item.title}</p>
                      <span className="text-[10px] font-mono text-[#64748B]">{item.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Trending TV Shows Grid */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-mono font-bold text-[#15803D] uppercase tracking-wider block">
                  EPISODIC MASTERY
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#26352D] mt-1">
                  Trending TV Shows
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSearchQuery("TV Shows")}
                className="text-xs font-bold text-[#16A34A] hover:underline"
              >
                View All TV Series →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {sampleTVShows.map((tv) => (
                <div
                  key={tv.id}
                  className="rounded-3xl border border-[#E5EDE7] bg-white p-5 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-100 mb-4 border border-[#E5EDE7]">
                      <img src={tv.image} alt={tv.title} className="w-full h-full object-cover" />
                      <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-white/95 text-[10px] font-bold font-mono text-[#15803D]">
                        ⭐ {tv.score}%
                      </span>
                      <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-[#26352D]/80 text-white text-[10px] font-mono">
                        {tv.platform}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-[#64748B] mb-1">
                      <span className="font-mono font-bold text-[#16A34A]">{tv.seasons}</span>
                      <span>{tv.episodes}</span>
                    </div>
                    <h4 className="font-serif text-lg font-bold text-[#26352D]">{tv.title}</h4>
                    <p className="text-xs text-[#64748B] mt-1">{tv.genre}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E5EDE7] flex items-center justify-between text-xs">
                    <span className="font-bold text-[#15803D]">{tv.verdict}</span>
                    <button
                      type="button"
                      onClick={() => alert(`Opening where to stream ${tv.title}`)}
                      className="text-[#16A34A] font-bold hover:underline"
                    >
                      Where to Watch →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trending in India ("Browse by Language") */}
          <div id="indian-cinema" className="pt-8 border-t border-[#E5EDE7]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-mono font-bold text-[#15803D] uppercase tracking-wider block">
                  REGIONAL MASTERPIECES
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#26352D] mt-1">
                  Trending in India • Browse by Language
                </h3>
              </div>

              {/* Language Selector Tabs */}
              <div className="flex flex-wrap gap-2">
                {[
                  "All Indian",
                  "தமிழ் (Tamil)",
                  "മലയാളം (Malayalam)",
                  "తెలుగు (Telugu)",
                  "हिन्दी (Hindi)",
                  "ಕನ್ನಡ (Kannada)",
                ].map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setActiveIndianLang(lang)}
                    className={cn(
                      "px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer",
                      activeIndianLang === lang
                        ? "bg-[#16A34A] text-white"
                        : "bg-[#F8FAF8] text-[#64748B] border border-[#E5EDE7] hover:border-[#16A34A]"
                    )}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            {/* Indian Movie Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {indianMovies.map((movie) => (
                <div
                  key={movie.id}
                  onClick={() => setSelectedMovie(movie)}
                  className="p-4 rounded-2xl border border-[#E5EDE7] bg-[#F8FAF8] hover:bg-white hover:border-[#16A34A] transition-all cursor-pointer flex items-center gap-4 group"
                >
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-16 h-24 object-cover rounded-xl shadow-xs shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold font-mono uppercase text-[#15803D]">
                      {movie.language} • ⭐ {movie.score}%
                    </span>
                    <h4 className="font-serif text-base font-bold text-[#26352D] group-hover:text-[#16A34A] truncate">
                      {movie.title}
                    </h4>
                    <p className="text-xs text-[#64748B] line-clamp-1 mt-0.5">{movie.director}</p>
                    <span className="inline-block mt-2 text-[10px] font-bold text-[#16A34A] bg-[#F0FDF4] px-2 py-0.5 rounded border border-[#22C55E]/30">
                      {movie.verdict}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* 7. MOOD SELECTOR & AI DISCOVERY SUITE                                */}
      {/* -------------------------------------------------------------------- */}
      <section id="ai-suite" className="py-12 sm:py-16 bg-[#F8FAF8] border-b border-[#E5EDE7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0FDF4] border border-[#22C55E]/30 text-[#15803D] text-xs font-bold font-mono">
              <Sparkles className="w-3.5 h-3.5 text-[#16A34A]" />
              AI DISCOVERY LABS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#26352D] mt-3">
              Find Exactly What Your Soul Wants to Watch
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] mt-2">
              Select your emotional frequency or let our algorithmic intelligence orchestrate the perfect
              cinema match.
            </p>
          </div>

          {/* Mood Filter Chips Bar */}
          <div className="p-4 sm:p-5 rounded-3xl bg-white border border-[#E5EDE7] shadow-xs">
            <div className="flex items-center justify-between text-xs font-bold text-[#64748B] mb-3">
              <span>SELECT EMOTIONAL FREQUENCY:</span>
              <span className="text-[#16A34A] font-mono">Active: {activeMood}</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {[
                "All",
                "Mind-bending",
                "Edge of your seat",
                "Epic",
                "Dark & Gritty",
                "Feel-good",
                "Heartwarming",
                "Popcorn Fun",
              ].map((mood) => (
                <button
                  key={mood}
                  type="button"
                  onClick={() => setActiveMood(mood)}
                  className={cn(
                    "px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer",
                    activeMood === mood
                      ? "bg-[#16A34A] text-white shadow-xs"
                      : "bg-[#F8FAF8] text-[#26352D] border border-[#E5EDE7] hover:border-[#16A34A] hover:text-[#16A34A]"
                  )}
                >
                  {mood}
                </button>
              ))}
            </div>
          </div>

          {/* 4-Tool AI Interactive Suite */}
          <div className="rounded-3xl border border-[#E5EDE7] bg-white p-6 sm:p-8 shadow-md">
            {/* AI Navigation Tabs */}
            <div className="flex flex-wrap border-b border-[#E5EDE7] pb-4 gap-2 sm:gap-3">
              {[
                { id: "pick", label: "Pick For Me AI", icon: Shuffle },
                { id: "blend", label: "Blend AI", icon: Layers },
                { id: "mood", label: "Mood Match AI", icon: Heart },
                { id: "map", label: "Movie Map AI", icon: Compass },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setAiTab(tab.id as any)}
                    className={cn(
                      "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer",
                      aiTab === tab.id
                        ? "bg-[#16A34A] text-white shadow-xs"
                        : "bg-[#F8FAF8] text-[#64748B] hover:text-[#26352D] hover:bg-stone-100"
                    )}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab 1: Pick For Me AI */}
            {aiTab === "pick" && (
              <div className="pt-6 space-y-6">
                <div className="max-w-xl">
                  <h4 className="font-serif text-xl font-bold text-[#26352D]">
                    Zero-Friction Movie Picker
                  </h4>
                  <p className="text-xs text-[#64748B] mt-1">
                    Set your time limit and current vibe; the AI instantly resolves the evening debate.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
                  <div>
                    <label className="text-xs font-bold text-[#64748B] block mb-1">AVAILABLE RUNTIME</label>
                    <select
                      value={pickRuntime}
                      onChange={(e) => setPickRuntime(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#E5EDE7] bg-[#F8FAF8] text-xs font-semibold focus:outline-hidden"
                    >
                      <option value="Under 90m">Under 90 minutes (Quick Watch)</option>
                      <option value="90-120m">90 - 120 minutes (Standard)</option>
                      <option value="2h+">2+ hours (Epic Experience)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#64748B] block mb-1">DESIRED MOOD</label>
                    <select
                      value={pickMood}
                      onChange={(e) => setPickMood(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#E5EDE7] bg-[#F8FAF8] text-xs font-semibold focus:outline-hidden"
                    >
                      <option value="Mind-bending">Mind-bending & Intelligent</option>
                      <option value="Feel-good">Feel-good & Uplifting</option>
                      <option value="Edge of your seat">Edge of your seat & Intense</option>
                      <option value="Heartwarming">Emotional & Heartwarming</option>
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const match = sampleMovies.find((m) => m.moods.includes(pickMood)) || sampleMovies[0];
                    setPickResult(match);
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold transition-all shadow-xs cursor-pointer inline-flex items-center gap-2"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Generate Instant Pick</span>
                </button>

                {pickResult && (
                  <div className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#22C55E]/40 flex items-center gap-4 max-w-xl">
                    <img
                      src={pickResult.poster}
                      alt={pickResult.title}
                      className="w-14 h-20 object-cover rounded-lg shadow-xs"
                    />
                    <div>
                      <span className="text-[10px] font-bold uppercase text-[#15803D]">
                        ⭐ MATCHED PICK ({pickResult.score}% VERDICT)
                      </span>
                      <h5 className="font-serif text-base font-bold text-[#26352D]">
                        {pickResult.title} ({pickResult.year})
                      </h5>
                      <p className="text-xs text-[#64748B] mt-0.5 line-clamp-1">
                        {pickResult.director} • Stream on {pickResult.whereToWatch[0]}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: Blend AI */}
            {aiTab === "blend" && (
              <div className="pt-6 space-y-6">
                <div className="max-w-xl">
                  <h4 className="font-serif text-xl font-bold text-[#26352D]">
                    Cinematic Genetic Cross-Breeding
                  </h4>
                  <p className="text-xs text-[#64748B] mt-1">
                    Select any two beloved films to calculate their exact stylistic and thematic offspring.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
                  <div>
                    <label className="text-xs font-bold text-[#64748B] block mb-1">MOVIE A</label>
                    <input
                      type="text"
                      value={blendMovieA}
                      onChange={(e) => setBlendMovieA(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#E5EDE7] bg-[#F8FAF8] text-xs font-semibold focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-[#64748B] block mb-1">MOVIE B</label>
                    <input
                      type="text"
                      value={blendMovieB}
                      onChange={(e) => setBlendMovieB(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-[#E5EDE7] bg-[#F8FAF8] text-xs font-semibold focus:outline-hidden"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setBlendResult(
                      `Hybrid Synthesis: Blending '${blendMovieA}' and '${blendMovieB}' yields 'Arrival' (2016) & 'Children of Men' (2006). Deep human emotion meets sprawling atmospheric grandeur.`
                    );
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold transition-all shadow-xs cursor-pointer inline-flex items-center gap-2"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Compute Blend</span>
                </button>

                <div className="p-4 rounded-2xl bg-[#F8FAF8] border border-[#E5EDE7] text-xs text-[#26352D] leading-relaxed max-w-2xl">
                  {blendResult}
                </div>
              </div>
            )}

            {/* Tab 3: Mood Match AI */}
            {aiTab === "mood" && (
              <div className="pt-6 space-y-6">
                <div className="max-w-xl">
                  <h4 className="font-serif text-xl font-bold text-[#26352D]">
                    Natural Language Cinema Therapy
                  </h4>
                  <p className="text-xs text-[#64748B] mt-1">
                    Explain in plain words how your day felt or what emotional release you seek.
                  </p>
                </div>

                <div className="max-w-2xl">
                  <textarea
                    rows={3}
                    value={userDayMood}
                    onChange={(e) => setUserDayMood(e.target.value)}
                    className="w-full p-3 rounded-2xl border border-[#E5EDE7] bg-[#F8FAF8] text-xs font-medium focus:outline-hidden"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMoodAiResult(
                      "Curated Prescription: 'Meiyazhagan' (2024) or 'The Secret Life of Walter Mitty' (2013) — Re-establishes perspective, gentle rhythm, and warmth."
                    );
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                >
                  Diagnose Mood Match
                </button>

                <div className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#22C55E]/40 text-xs text-[#15803D] font-medium max-w-2xl">
                  {moodAiResult}
                </div>
              </div>
            )}

            {/* Tab 4: Movie Map AI */}
            {aiTab === "map" && (
              <div className="pt-6 space-y-4">
                <div className="max-w-xl">
                  <h4 className="font-serif text-xl font-bold text-[#26352D]">
                    Cinematic Universe & Director Lineage Map
                  </h4>
                  <p className="text-xs text-[#64748B] mt-1">
                    Trace how Christopher Nolan, Denis Villeneuve, Mani Ratnam, and Stanley Kubrick intersect.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#F8FAF8] border border-[#E5EDE7] space-y-3 max-w-2xl">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#16A34A]">
                    <Compass className="w-4 h-4" />
                    <span>LINEAGE CLUSTER: COSMIC EXISTENTIALISM</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="px-2.5 py-1 rounded-md bg-white border border-[#E5EDE7]">
                      2001: A Space Odyssey (1968)
                    </span>
                    <span className="text-[#16A34A]">➔</span>
                    <span className="px-2.5 py-1 rounded-md bg-white border border-[#E5EDE7]">
                      Solaris (1972)
                    </span>
                    <span className="text-[#16A34A]">➔</span>
                    <span className="px-2.5 py-1 rounded-md bg-white border border-[#16A34A] text-[#15803D] font-bold">
                      Interstellar (2014)
                    </span>
                    <span className="text-[#16A34A]">➔</span>
                    <span className="px-2.5 py-1 rounded-md bg-white border border-[#E5EDE7]">
                      Dune: Part Two (2024)
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* 8. ALL-TIME GREATS, "MOVIES LIKE" PILLS, FAQ & LIGHT FOOTER          */}
      {/* -------------------------------------------------------------------- */}
      <section id="all-time" className="py-12 sm:py-16 bg-white border-b border-[#E5EDE7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {/* All-Time Greats Ranked List */}
          <div>
            <div className="mb-6">
              <span className="text-xs font-mono font-bold text-[#15803D] uppercase tracking-wider block">
                HALL OF FAME
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#26352D] mt-1">
                The All-Time Greats • The Top 5 Ranked Films
              </h3>
            </div>

            <div className="space-y-3">
              {allTimeGreats.map((film) => (
                <div
                  key={film.rank}
                  className="p-4 sm:p-5 rounded-2xl border border-[#E5EDE7] bg-[#F8FAF8] hover:bg-white hover:border-[#16A34A] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-10 h-10 rounded-xl bg-white border border-[#E5EDE7] font-mono font-black text-lg text-[#16A34A] flex items-center justify-center shrink-0 shadow-2xs">
                      #{film.rank}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-serif text-lg font-bold text-[#26352D]">{film.title}</h4>
                        <span className="text-xs font-mono text-[#64748B]">({film.year})</span>
                      </div>
                      <p className="text-xs text-[#64748B] mt-0.5">
                        Directed by <strong>{film.director}</strong> • {film.note}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="px-3 py-1 rounded-full bg-[#F0FDF4] border border-[#22C55E]/40 text-[#15803D] text-xs font-bold font-mono">
                      ⭐ {film.score}% Verdict
                    </span>
                    <button
                      type="button"
                      onClick={() => setSearchQuery(`Movies like ${film.title}`)}
                      className="text-xs font-bold text-[#16A34A] hover:underline cursor-pointer"
                    >
                      Find Similar →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* "Movies Like" Category Search Pills */}
          <div>
            <span className="text-xs font-mono font-bold text-[#64748B] uppercase tracking-wider block mb-3">
              INSTANT SIMILARITY LOOKUPS:
            </span>
            <div className="flex flex-wrap gap-2.5">
              {[
                "Movies like The Shawshank Redemption",
                "Movies like Interstellar",
                "Movies like Whiplash",
                "Movies like Parasite",
                "Movies like Vikram",
                "Movies like Shutter Island",
                "Movies like Super Deluxe",
                "Movies like Blade Runner 2049",
              ].map((pill) => (
                <button
                  key={pill}
                  type="button"
                  onClick={() => setSearchQuery(pill)}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#F8FAF8] border border-[#E5EDE7] hover:border-[#16A34A] hover:text-[#16A34A] transition-all cursor-pointer"
                >
                  {pill}
                </button>
              ))}
            </div>
          </div>

          {/* Expandable FAQ Accordion */}
          <div className="pt-8 border-t border-[#E5EDE7]">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-xs font-mono font-bold text-[#15803D] uppercase tracking-wider">
                COMMUNITY TRANSPARENCY
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#26352D] mt-1">
                Frequently Asked Questions
              </h3>
            </div>

            <div className="space-y-3 max-w-3xl mx-auto">
              {[
                {
                  q: "How does Reelipse calculate its verdicts?",
                  a: "Reelipse aggregates verified reviews from genuine cinema-goers, weighting them through an anti-bot sentiment analysis filter. Titles score between 0 and 100%, directly mapping into Absolute Cinema, Worth the Hype, Popcorn Flick, or Snoozefest.",
                },
                {
                  q: "Where does Reelipse get real-time streaming availability?",
                  a: "We integrate directly with JustWatch and OTT official feeds to provide instant, region-specific links for Netflix, Prime Video, Apple TV+, JioCinema, Hotstar, and theatrical ticket booking.",
                },
                {
                  q: "Is Reelipse free to use?",
                  a: "Yes. Reelipse discovery, verdicts, AI tools, and countdown trackers are 100% free and open to everyone without paywalls.",
                },
                {
                  q: "How does the AI discovery suite work?",
                  a: "Our AI blends emotional vectors, directorial DNA, runtime constraints, and user mood statements using modern language models to bypass the stale recommendations of generic streaming homepages.",
                },
              ].map((faq, i) => (
                <details
                  key={i}
                  className="group rounded-2xl border border-[#E5EDE7] bg-[#F8FAF8] p-5 [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-bold text-sm text-[#26352D] group-hover:text-[#16A34A] transition-colors">
                    <span>{faq.q}</span>
                    <ChevronRight className="w-4 h-4 shrink-0 text-[#64748B] transition-transform duration-200 group-open:rotate-90" />
                  </summary>
                  <p className="mt-3 text-xs sm:text-sm text-[#64748B] leading-relaxed border-t border-[#E5EDE7] pt-3">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* MODAL: MOVIE QUICK BREAKDOWN & WHERE TO WATCH                        */}
      {/* -------------------------------------------------------------------- */}
      {selectedMovie && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#26352D]/40 backdrop-blur-sm animate-in fade-in-0 duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedMovie(null);
          }}
        >
          <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E5EDE7] bg-white shadow-2xl flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5EDE7] bg-[#F8FAF8]">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-[#15803D]">
                  {selectedMovie.language} • {selectedMovie.year}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMovie(null)}
                className="p-1 rounded-full text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <div className="aspect-video rounded-2xl overflow-hidden bg-slate-100 border border-[#E5EDE7]">
                <img
                  src={selectedMovie.backdrop}
                  alt={selectedMovie.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl font-bold text-[#26352D]">
                    {selectedMovie.title}
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-[#F0FDF4] border border-[#22C55E]/40 text-[#15803D] text-xs font-mono font-bold">
                    ⭐ {selectedMovie.score}% {selectedMovie.verdict}
                  </span>
                </div>
                <p className="text-xs text-[#64748B] mt-1">
                  Directed by <strong>{selectedMovie.director}</strong> • Runtime: {selectedMovie.runtime}
                </p>
              </div>

              <p className="text-sm text-[#26352D] leading-relaxed">{selectedMovie.description}</p>

              <div className="p-4 rounded-2xl bg-[#F8FAF8] border border-[#E5EDE7]">
                <span className="text-xs font-bold text-[#64748B] block mb-2 font-mono uppercase">
                  WHERE TO STREAM RIGHT NOW:
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedMovie.whereToWatch.map((provider) => (
                    <span
                      key={provider}
                      className="px-3 py-1.5 rounded-xl bg-white border border-[#E5EDE7] text-xs font-bold text-[#26352D] shadow-2xs"
                    >
                      📺 {provider}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#E5EDE7] bg-[#F8FAF8] flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  toggleWatchlist(selectedMovie.id);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16A34A] hover:underline"
              >
                <Bookmark className="w-4 h-4" />
                <span>
                  {savedWatchlist.includes(selectedMovie.id) ? "Remove from Watchlist" : "Save to Watchlist"}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedMovie(null)}
                className="px-5 py-2 rounded-full bg-[#16A34A] text-white text-xs font-bold hover:bg-[#15803D]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------------- */}
      {/* SEARCH COMMAND PALETTE MODAL                                         */}
      {/* -------------------------------------------------------------------- */}
      {searchModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-start justify-center p-3 sm:p-6 sm:pt-20 bg-[#26352D]/40 backdrop-blur-sm animate-in fade-in-0 duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchModalOpen(false);
          }}
        >
          <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E5EDE7] bg-white shadow-2xl flex flex-col max-h-[85vh]">
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E5EDE7] bg-[#F8FAF8]">
              <Search className="w-5 h-5 text-[#16A34A] shrink-0" />
              <input
                type="text"
                autoFocus
                placeholder="Search titles, directors, actors or genres..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-sm text-[#26352D] placeholder-[#94A3B8] focus:outline-hidden font-medium"
              />
              <button
                type="button"
                onClick={() => setSearchModalOpen(false)}
                className="text-gray-400 hover:text-gray-700 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto space-y-4 max-h-[60vh]">
              <span className="text-[11px] font-bold font-mono text-[#64748B] uppercase">
                MATCHING REELIPSE TITLES ({filteredMovies.length}):
              </span>
              <div className="space-y-2">
                {filteredMovies.slice(0, 5).map((m) => (
                  <div
                    key={m.id}
                    onClick={() => {
                      setSelectedMovie(m);
                      setSearchModalOpen(false);
                    }}
                    className="flex items-center justify-between p-3 rounded-2xl border border-[#E5EDE7] bg-[#F8FAF8] hover:bg-[#F0FDF4] hover:border-[#16A34A] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <img src={m.poster} alt={m.title} className="w-10 h-14 object-cover rounded-lg" />
                      <div>
                        <h5 className="font-serif text-sm font-bold text-[#26352D]">{m.title}</h5>
                        <p className="text-xs text-[#64748B]">
                          {m.director} • {m.year} • {m.language}
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold text-[#15803D] bg-white border border-[#22C55E]/30">
                      ⭐ {m.score}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-5 py-3 border-t border-[#E5EDE7] bg-[#F8FAF8] text-right">
              <span className="text-[11px] font-mono text-[#64748B]">Press ESC to close</span>
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------------- */}
      {/* MULTI-COLUMN LIGHT FOOTER                                            */}
      {/* -------------------------------------------------------------------- */}
      <footer className="border-t border-[#E5EDE7] bg-[#F8FAF8] py-12 sm:py-16 text-xs text-[#64748B]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#F0FDF4] border border-[#22C55E]/40 flex items-center justify-center text-[#16A34A]">
                  <Film className="w-4 h-4" />
                </div>
                <span className="font-serif text-lg font-bold text-[#26352D]">REELIPSE</span>
              </div>
              <p className="text-xs text-[#64748B] max-w-sm leading-relaxed">
                The modern cinematic discovery index, redesigned with the calm, trustworthy light editorial
                rhythm of Money Pechu. Verified sentiment, streaming truth, and mood intelligence.
              </p>
              <div className="pt-2 flex items-center gap-2">
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#16A34A] text-white font-bold hover:bg-[#15803D] transition-colors"
                >
                  <span>Return to Money Pechu</span>
                </Link>
              </div>
            </div>

            <div>
              <h5 className="font-bold text-[#26352D] uppercase font-mono tracking-wider mb-3">EXPLORE</h5>
              <ul className="space-y-2">
                <li><a href="#trending" className="hover:text-[#16A34A]">Trending Movies</a></li>
                <li><a href="#cinemas" className="hover:text-[#16A34A]">In Cinemas Now</a></li>
                <li><a href="#tvshows" className="hover:text-[#16A34A]">TV Series</a></li>
                <li><a href="#indian-cinema" className="hover:text-[#16A34A]">Tamil Cinema</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-[#26352D] uppercase font-mono tracking-wider mb-3">AI TOOLS</h5>
              <ul className="space-y-2">
                <li><a href="#ai-suite" className="hover:text-[#16A34A]">Pick For Me AI</a></li>
                <li><a href="#ai-suite" className="hover:text-[#16A34A]">Blend AI</a></li>
                <li><a href="#ai-suite" className="hover:text-[#16A34A]">Mood Matcher</a></li>
                <li><a href="#ai-suite" className="hover:text-[#16A34A]">Movie Map</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-[#26352D] uppercase font-mono tracking-wider mb-3">DATA PARTNERS</h5>
              <ul className="space-y-2 text-[11px] font-mono">
                <li><span>• TMDB API Sync</span></li>
                <li><span>• JustWatch Streaming Data</span></li>
                <li><span>• Trakt Scrobble Feed</span></li>
                <li><span>• Money Pechu Editorial Standard</span></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-[#E5EDE7] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <p className="text-[11px] text-[#64748B]">
              © {new Date().getFullYear()} Reelipse Light Edition • Redesigned for Money Pechu layout rhythm. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-[11px]">
              <Link to="/privacy-policy" className="hover:text-[#16A34A]">Privacy Policy</Link>
              <Link to="/pricing" className="hover:text-[#16A34A]">Terms of Service</Link>
              <a href="https://reelipse.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#16A34A]">
                Original Reelipse ↗
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
