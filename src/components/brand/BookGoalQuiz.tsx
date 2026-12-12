import React, { useState } from "react";
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  ShoppingBag,
  BookOpen,
  Star,
  ShieldCheck,
  HelpCircle,
  Loader2,
} from "lucide-react";
import { type Book, booksData } from "@/data/books";
import { useCart } from "@/context/CartContext";
import { recommendBookFn, type QuizAnswers } from "@/lib/book-recommendation-fn";
import { cn } from "@/lib/utils";

const GOAL_OPTIONS = [
  {
    id: "stocks",
    titleTa: "பங்குச் சந்தை & செல்வ உருவாக்கம்",
    titleEn: "Stock Market & Value Investing",
    desc: "நீண்டகால பங்கு முதலீடு, மல்டிபேக்கர் பங்குகள் மற்றும் சந்தை சுழற்சிகள்.",
    icon: "📈",
  },
  {
    id: "mutual_funds",
    titleTa: "மியூச்சுவல் ஃபண்ட் & முறையான SIP",
    titleEn: "Mutual Funds & Disciplined SIP",
    desc: "குறைந்த அபாயத்தில் கூட்டு வட்டி முறையில் சொத்து சேர்க்கும் உத்திகள்.",
    icon: "🌱",
  },
  {
    id: "savings_debt",
    titleTa: "சேமிப்பு, கடன் மேலாண்மை & பண ஒழுங்கு",
    titleEn: "Savings, Debt Management & Budgeting",
    desc: "அவசரகால நிதி, கடன் அடைத்தல் மற்றும் பணவியல் மனநிலை மாற்றம்.",
    icon: "💰",
  },
  {
    id: "financial_independence",
    titleTa: "நிதி சுதந்திரம் & செயலற்ற வருமானம்",
    titleEn: "Financial Independence & Passive Income",
    desc: "மாத சம்பள சுழற்சியிலிருந்து விடுபட்டு நிலையான வருமானம் அமைத்தல்.",
    icon: "🕊️",
  },
  {
    id: "kids",
    titleTa: "குழந்தைகளுக்கான நிதி விழிப்புணர்வு",
    titleEn: "Kids & Teens Financial Literacy",
    desc: "சிறுவயதிலேயே சேமிப்பு, பணத்தின் மதிப்பு மற்றும் பொறுப்புணர்வு வளர்த்தல்.",
    icon: "🎒",
  },
  {
    id: "leadership_biography",
    titleTa: "தலைவர்களின் வாழ்க்கை பாடம் & பொருளாதார கொள்கைகள்",
    titleEn: "Visionary Leaders & Economic Reforms",
    desc: "30 சிறந்த சிந்தனையாளர்கள் மற்றும் டாக்டர் மன்மோகன்சிங் அவர்களின் வரலாற்று பாடங்கள்.",
    icon: "🏛️",
  },
];

const LANGUAGE_OPTIONS = [
  {
    id: "tamil",
    titleTa: "தமிழ் (Tamil)",
    desc: "ஆனந்த் சீனிவாசன் அவர்களின் எளிய மற்றும் நேரடியான தமிழ் நடை.",
  },
  {
    id: "english",
    titleTa: "English",
    desc: "Definitive guides in clear English for global and national readers.",
  },
  {
    id: "either",
    titleTa: "இரு மொழிகளும் சரி (Either Language)",
    desc: "கருத்து முக்கியம்; தமிழ் அல்லது ஆங்கிலம் இரண்டிலும் படிக்கத் தயார்.",
  },
];

const EXPERIENCE_OPTIONS = [
  {
    id: "beginner",
    titleTa: "தொடக்க நிலை (Beginner)",
    desc: "இப்போதுதான் முதலீடு மற்றும் சேமிப்பை திட்டமிடுகிறேன்; அடிப்படைகள் தேவை.",
  },
  {
    id: "intermediate",
    titleTa: "நடுத்தர நிலை (Intermediate)",
    desc: "ஏற்கனவே SIP அல்லது பங்குகளில் உள்ளேன்; நடைமுறை உத்திகளை மேம்படுத்த வேண்டும்.",
  },
  {
    id: "advanced",
    titleTa: "முதிர்ந்த நிலை (Advanced)",
    desc: "நீண்டகால போர்ட்ஃபோலியோ உருவாக்கம் மற்றும் பொருளாதார சுழற்சிகளைப் புரிந்து கொள்ள விரும்புகிறேன்.",
  },
];

export function BookGoalQuiz({ className }: { className?: string }) {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedGoal, setSelectedGoal] = useState<string>("stocks");
  const [selectedLang, setSelectedLang] = useState<string>("tamil");
  const [selectedExp, setSelectedExp] = useState<string>("beginner");

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [recommendedBook, setRecommendedBook] = useState<Book | null>(null);
  const [reasonTa, setReasonTa] = useState<string>("");
  const [reasonEn, setReasonEn] = useState<string>("");
  const [source, setSource] = useState<string>("");
  const [isAddedToCart, setIsAddedToCart] = useState<boolean>(false);

  const { addToCart } = useCart();

  const handleGetRecommendation = async () => {
    setIsLoading(true);
    const answers: QuizAnswers = {
      goal: selectedGoal,
      language: selectedLang,
      experience: selectedExp,
    };

    try {
      // Call TanStack Start server function connected to Lovable AI Gateway
      const res = await recommendBookFn({ data: { answers } });
      if (res && res.book) {
        setRecommendedBook(res.book);
        setReasonTa(res.reasonTa);
        setReasonEn(res.reasonEn);
        setSource(res.source);
        setIsAddedToCart(false);
      }
    } catch (err) {
      console.warn("Client fallback for recommendation:", err);
      // Deterministic client fallback grounded strictly in book descriptions
      const isTamil = selectedLang === "tamil" || selectedLang === "either";
      const defaultBook: Book = booksData[0] as Book;
      let fallbackBook: Book = defaultBook;
      let ta = defaultBook.description;
      let en = "Recommended based on your goal and our official catalog.";

      if (selectedGoal === "stocks") {
        fallbackBook = (isTamil ? booksData[0] : booksData[1]) ?? defaultBook;
        ta = isTamil
          ? "பங்குச் சந்தையில் முதலீடு செய்து நீண்டகாலத்தில் மிகப்பெரிய செல்வத்தை ஈட்டுவதற்கான அடிப்படை மற்றும் நடைமுறை உத்திகளை இந்த நூல் எளிய தமிழில் விளக்குகிறது."
          : "The definitive English guide to value investing, market cycles, and identifying multibagger stocks with disciplined allocation.";
        en = fallbackBook.description;
      } else if (selectedGoal === "mutual_funds") {
        fallbackBook = (isTamil ? booksData[8] : booksData[9]) ?? defaultBook;
        ta = isTamil
          ? "மியூச்சுவல் ஃபண்ட் என்றால் என்ன, SIP முதலீடு செய்வது எப்படி மற்றும் அபாயங்களை எவ்வாறு குறைப்பது என்பதற்கான விரிவான நூல்."
          : "The complete investor handbook covering debt funds, equity funds, index investing, and tax-efficient portfolio building.";
        en = fallbackBook.description;
      } else if (selectedGoal === "savings_debt") {
        fallbackBook = (isTamil ? booksData[2] : booksData[3]) ?? defaultBook;
        ta = isTamil
          ? "சேமிப்பு, கடன் மேலாண்மை மற்றும் பணத்தைப் பெருக்கும் முதலீட்டுக் கலை குறித்த எளிய தமிழ் விளக்கம்."
          : "Transform your mindset on money, compounding interest, inflation hedging, and sustainable wealth generation.";
        en = fallbackBook.description;
      } else if (selectedGoal === "kids") {
        fallbackBook = booksData[6] ?? defaultBook;
        ta =
          "குழந்தைகளுக்கு சிறுவயதிலேயே சேமிப்பு, பணத்தின் மதிப்பு மற்றும் நிதிப் பொறுப்புணர்வை வளர்க்கும் வண்ணமயமான வழிகாட்டி.";
        en = fallbackBook.description;
      } else if (selectedGoal === "financial_independence") {
        fallbackBook = booksData[5] ?? defaultBook;
        ta =
          "நிதி சுதந்திரம், செயலற்ற வருமான வழிகள் மற்றும் தினசரி வேலைச் சுழற்சியிலிருந்து விடுதலை பெறுவதற்கான உத்திகள்.";
        en = fallbackBook.description;
      } else if (selectedGoal === "leadership_biography") {
        fallbackBook = (isTamil ? booksData[11] : booksData[4]) ?? defaultBook;
        ta = isTamil
          ? "இந்திய பொருளாதார சீர்திருத்தங்களின் சிற்பி டாக்டர். மன்மோகன்சிங் அவர்களின் வரலாற்று சாதனைகளை விளக்கும் நூல்."
          : "Insights and lessons drawn from 30 visionary leaders and thinkers that inspire personal and intellectual growth.";
        en = fallbackBook.description;
      }

      setRecommendedBook(fallbackBook);
      setReasonTa(ta);
      setReasonEn(en);
      setSource("curated-description-match");
    } finally {
      setIsLoading(false);
      // Smooth scroll to the recommendation box
      setTimeout(() => {
        const el = document.getElementById("quiz-recommendation-result");
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }, 100);
    }
  };

  const handleAddToCart = () => {
    if (!recommendedBook) return;
    addToCart(recommendedBook);
    setIsAddedToCart(true);
  };

  const handleReset = () => {
    setCurrentStep(1);
    setRecommendedBook(null);
    setIsAddedToCart(false);
  };

  return (
    <section
      id="book-quiz"
      className={cn(
        "relative rounded-3xl border border-emerald-200/80 bg-linear-to-b from-emerald-50/40 via-[#FDFBF7] to-white p-6 sm:p-8 md:p-10 shadow-md overflow-hidden",
        className,
      )}
    >
      {/* Decorative Warm Foliage & Glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-200/15 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-300 text-emerald-800 text-xs font-bold tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-emerald-700 animate-pulse" />
          <span>AI இலக்கு வினாடி வினா • Book Matcher</span>
          <span className="text-[10px] bg-emerald-700 text-white px-1.5 py-0.5 rounded-full uppercase tracking-wider font-mono">
            AI Gateway
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#12304A] font-tamil tracking-tight leading-snug">
          உங்கள் நிதி இலக்குக்கு ஏற்ற புத்தகத்தைக் கண்டறியுங்கள்
        </h2>
        <p className="text-xs sm:text-sm text-gray-600 font-tamil max-w-xl mx-auto">
          2 எளிய கேள்விகளுக்கு பதிலளியுங்கள். அதிகாரப்பூர்வ புத்தக விவரக்குறிப்புகளின் அடிப்படையில் (Using only
          book descriptions), AI Gateway உங்களுக்கான சிறந்த நூலை பரிந்துரைக்கும்.
        </p>

        {/* Progress Step Pills */}
        <div className="flex items-center justify-center gap-2 pt-2">
          {[1, 2, 3].map((step) => (
            <button
              key={step}
              type="button"
              onClick={() => setCurrentStep(step)}
              className="quiz-progress-step grid size-11 cursor-pointer place-items-center rounded-full"
              aria-label={`Go to step ${step}`}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  currentStep === step ? "w-10 bg-[#13865C]" : "w-2.5 bg-gray-200",
                )}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Quiz Card Box */}
      <div className="relative z-10 max-w-3xl mx-auto mt-8 bg-white/95 backdrop-blur-xs rounded-2xl border border-[#12304A]/10 p-5 sm:p-7 shadow-xs">
        {/* Step 1: Money Goal */}
        {currentStep === 1 && (
          <div className="space-y-5 animate-fade-in">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#13865C]">
                  படி 1 / 3 · Goal Selection
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[#12304A] font-tamil mt-0.5">
                  உங்கள் முதன்மை நிதி இலக்கு என்ன? (What is your main financial goal?)
                </h3>
              </div>
              <HelpCircle className="w-4 h-4 text-gray-400 shrink-0" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {GOAL_OPTIONS.map((opt) => {
                const isSelected = selectedGoal === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedGoal(opt.id)}
                    className={cn(
                      "text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 cursor-pointer group",
                      isSelected
                        ? "border-[#13865C] bg-emerald-50/70 shadow-2xs ring-1 ring-[#13865C]/50"
                        : "border-gray-200 hover:border-emerald-300 hover:bg-gray-50/50",
                    )}
                  >
                    <span className="text-2xl shrink-0 mt-0.5">{opt.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <h4 className="text-xs sm:text-sm font-bold font-tamil text-[#12304A] leading-snug group-hover:text-[#13865C] transition-colors">
                          {opt.titleTa}
                        </h4>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-[#13865C] shrink-0" />}
                      </div>
                      <p className="text-[11px] text-gray-500 font-sans mt-0.5">{opt.titleEn}</p>
                      <p className="text-[11px] text-gray-600 font-tamil mt-1 line-clamp-2 leading-relaxed">
                        {opt.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#13865C] text-white text-xs font-bold font-tamil hover:bg-[#0F6F4C] transition-all shadow-xs cursor-pointer"
              >
                <span>அடுத்த கேள்வி (Next)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Preferred Language */}
        {currentStep === 2 && (
          <div className="space-y-5 animate-fade-in">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#13865C]">
                  படி 2 / 3 · Language
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[#12304A] font-tamil mt-0.5">
                  நீங்கள் எந்த மொழியில் வாசிக்க விரும்புகிறீர்கள்? (Preferred Language?)
                </h3>
              </div>
              <BookOpen className="w-4 h-4 text-gray-400 shrink-0" />
            </div>

            <div className="space-y-3">
              {LANGUAGE_OPTIONS.map((opt) => {
                const isSelected = selectedLang === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedLang(opt.id)}
                    className={cn(
                      "w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer group",
                      isSelected
                        ? "border-[#13865C] bg-emerald-50/70 shadow-2xs ring-1 ring-[#13865C]/50"
                        : "border-gray-200 hover:border-emerald-300 hover:bg-gray-50/50",
                    )}
                  >
                    <div>
                      <h4 className="text-sm font-bold font-tamil text-[#12304A] group-hover:text-[#13865C] transition-colors">
                        {opt.titleTa}
                      </h4>
                      <p className="text-xs text-gray-500 font-tamil mt-0.5">{opt.desc}</p>
                    </div>
                    <div
                      className={cn(
                        "w-5 h-5 rounded-full border flex items-center justify-center shrink-0",
                        isSelected ? "border-[#13865C] bg-[#13865C] text-white" : "border-gray-300",
                      )}
                    >
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-100 transition-colors font-tamil cursor-pointer"
              >
                ← முந்தையது (Back)
              </button>
              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#13865C] text-white text-xs font-bold font-tamil hover:bg-[#0F6F4C] transition-all shadow-xs cursor-pointer"
              >
                <span>அடுத்த கேள்வி (Next)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Experience Level & Submission */}
        {currentStep === 3 && (
          <div className="space-y-5 animate-fade-in">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#13865C]">
                  படி 3 / 3 · Experience Level
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[#12304A] font-tamil mt-0.5">
                  உங்கள் முதலீட்டு அனுபவம் என்ன? (Investment Experience?)
                </h3>
              </div>
              <ShieldCheck className="w-4 h-4 text-gray-400 shrink-0" />
            </div>

            <div className="space-y-3">
              {EXPERIENCE_OPTIONS.map((opt) => {
                const isSelected = selectedExp === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedExp(opt.id)}
                    className={cn(
                      "w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer group",
                      isSelected
                        ? "border-[#13865C] bg-emerald-50/70 shadow-2xs ring-1 ring-[#13865C]/50"
                        : "border-gray-200 hover:border-emerald-300 hover:bg-gray-50/50",
                    )}
                  >
                    <div>
                      <h4 className="text-sm font-bold font-tamil text-[#12304A] group-hover:text-[#13865C] transition-colors">
                        {opt.titleTa}
                      </h4>
                      <p className="text-xs text-gray-500 font-tamil mt-0.5">{opt.desc}</p>
                    </div>
                    <div
                      className={cn(
                        "w-5 h-5 rounded-full border flex items-center justify-center shrink-0",
                        isSelected ? "border-[#13865C] bg-[#13865C] text-white" : "border-gray-300",
                      )}
                    >
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-100 transition-colors font-tamil cursor-pointer"
              >
                ← முந்தையது (Back)
              </button>
              <button
                type="button"
                disabled={isLoading}
                onClick={handleGetRecommendation}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-linear-to-r from-[#13865C] to-[#0F6F4C] text-white text-sm font-bold font-tamil hover:opacity-95 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>AI ஆய்வு செய்கிறது (Analyzing Catalog)...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-emerald-200" />
                    <span>பரிந்துரையைப் பெறுங்கள் (Get AI Recommendation)</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* =========================================================================
       * RESULT SECTION: SHOWN DIRECTLY UNDER THE QUIZ
       * ========================================================================= */}
      {recommendedBook && (
        <div
          id="quiz-recommendation-result"
          className="relative z-10 max-w-3xl mx-auto mt-8 animate-fade-in"
        >
          {/* Result Header Badge */}
          <div className="flex items-center justify-between mb-3 px-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold font-tamil shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-200" />
              <span>உங்களுக்கான சிறந்த தேர்வு • AI Recommendation</span>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#13865C] font-tamil transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>மீண்டும் தொடங்கு (Retake Quiz)</span>
            </button>
          </div>

          {/* Book Recommendation Card with Warm Parchment Aesthetic */}
          <div className="rounded-2xl border-2 border-emerald-500/40 bg-[#FAF7F0] p-6 sm:p-8 shadow-xl relative overflow-hidden">
            {/* Top Amber Ribbon */}
            <div className="absolute top-0 right-8 w-6 h-14 bg-[#B78B36] shadow-md z-10 [clip-path:polygon(0_0,100%_0,100%_100%,50%_80%,0_100%)] pointer-events-none" />

            <div className="flex flex-col md:flex-row gap-6 lg:gap-8 items-start">
              {/* Book Cover Image */}
              <div className="w-36 sm:w-44 shrink-0 mx-auto md:mx-0 aspect-[1/1.4] rounded-xl overflow-hidden shadow-lg border border-amber-900/10 bg-white relative group">
                <img
                  src={recommendedBook.image}
                  alt={recommendedBook.title}
                  className="w-full h-full object-contain p-1 group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = "none";
                  }}
                />
                {recommendedBook.badge && (
                  <span className="absolute top-2 left-2 bg-[#13865C] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-2xs">
                    {recommendedBook.badge}
                  </span>
                )}
              </div>

              {/* Book Details & Grounded AI Reason */}
              <div className="flex-1 space-y-3.5 w-full">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-emerald-100 text-[#13865C]">
                      {recommendedBook.categoryTa}
                    </span>
                    <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>{recommendedBook.rating}</span>
                      <span className="text-gray-400 font-normal">
                        ({recommendedBook.reviewsCount} மதிப்புரைகள்)
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#12304A] font-tamil leading-snug">
                    {recommendedBook.title}
                  </h3>
                  <p className="text-xs text-gray-600 font-tamil font-medium">
                    நூலாசிரியர்:{" "}
                    <span className="text-[#13865C] font-bold">{recommendedBook.author}</span>
                  </p>
                </div>

                {/* AI Reason Box Grounded strictly in book description */}
                <div className="p-4 rounded-xl bg-white border border-amber-900/10 shadow-2xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#13865C] font-mono flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-emerald-600" />
                      பரிந்துரைக்கான காரணம் (Why This Fits Your Goal)
                    </span>
                    <span className="text-[10px] text-gray-500 font-mono">
                      {source === "ai-gateway" ? "⚡ AI Gateway Match" : "✓ Description Match"}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm font-tamil text-[#12304A] leading-relaxed">
                    "{reasonTa}"
                  </p>

                  {reasonEn && reasonEn !== reasonTa && (
                    <p className="text-[11px] text-gray-600 font-sans italic border-t border-gray-100 pt-1.5">
                      "{reasonEn}"
                    </p>
                  )}

                  <div className="pt-1 flex items-center gap-1.5 text-[10px] text-gray-400 font-tamil">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                    <span>அங்கீகரிக்கப்பட்ட புத்தக விவரக்குறிப்பிலிருந்து பிரத்யேகமாக பரிந்துரைக்கப்பட்டது.</span>
                  </div>
                </div>

                {/* Price and Action Bar */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-amber-900/10">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-extrabold text-[#12304A] font-mono">
                      ₹{recommendedBook.price}
                    </span>
                    {recommendedBook.originalPrice && (
                      <span className="text-xs text-gray-400 line-through font-mono">
                        ₹{recommendedBook.originalPrice}
                      </span>
                    )}
                    <span className="text-[11px] text-emerald-700 font-semibold font-tamil">
                      (இலவச அஞ்சல் விநியோகம்)
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      disabled={isAddedToCart}
                      className={cn(
                        "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold font-tamil transition-all shadow-md cursor-pointer",
                        isAddedToCart
                          ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                          : "bg-[#13865C] text-white hover:bg-[#0F6F4C] hover:-translate-y-0.5",
                      )}
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>
                        {isAddedToCart ? "கார்ட்டில் உள்ளது ✓" : "கார்ட்டில் சேர்க்க (Add to Cart)"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
