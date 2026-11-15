import React from "react";
import { Link } from "@tanstack/react-router";
import {
  PiggyBank,
  TrendingUp,
  Receipt,
  ShieldCheck,
  CreditCard,
  Sunset,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { TiltCard3D } from "@/components/brand/TiltCard3D";

interface ModuleCard {
  id: string;
  categoryTa: string;
  categoryEn: string;
  titleTa: string;
  titleEn: string;
  descriptionTa: string;
  icon: React.ElementType;
  color: string;
  badge: string;
  points: string[];
}

const modules: ModuleCard[] = [
  {
    id: "savings",
    categoryTa: "சேமிப்பு",
    categoryEn: "Savings Basics",
    titleTa: "அவசரகால நிதி & சேமிப்பு விதிகள்",
    titleEn: "Emergency Funds & High-Yield Savings",
    descriptionTa:
      "குறைந்தது 6 மாத குடும்பச் செலவை பாதுகாப்பான லிக்விட் ஃபண்டில் வைப்பது நிதி பாதுகாப்பின் முதல் படி.",
    icon: PiggyBank,
    color: "emerald",
    badge: "அடிப்படை 01",
    points: ["6 மாத அவசரகால நிதி", "50:30:20 வரவு-செலவு விதி", "லிக்விட் ஃபண்ட் சேமிப்பு"],
  },
  {
    id: "investing",
    categoryTa: "முதலீடு",
    categoryEn: "Investing & Stocks",
    titleTa: "பங்குச் சந்தை & இன்டெக்ஸ் ஃபண்டுகள்",
    titleEn: "Equities, Index Funds & Compounding",
    descriptionTa:
      "பணவீக்கத்தை வென்று செல்வத்தை உருவாக்க நீண்டகால ஈக்விட்டி மற்றும் நிஃப்டி 50 இன்டெக்ஸ் முதலீடு.",
    icon: TrendingUp,
    color: "blue",
    badge: "அடிப்படை 02",
    points: ["நிஃப்டி 50 இன்டெக்ஸ் ஃபண்ட்", "மாதாந்திர SIP ஒழுக்கம்", "பங்கு தேர்வு உத்திகள்"],
  },
  {
    id: "taxes",
    categoryTa: "வருமான வரி",
    categoryEn: "Tax Planning",
    titleTa: "புதிய வரி முறை vs பழைய வரி முறை",
    titleEn: "Smart Tax Deductions & Capital Gains",
    descriptionTa:
      "சரியான வரி முறையை தேர்ந்தெடுத்து, LTCG மற்றும் மூலதன ஆதாய வரிகளை சட்டபூர்வமாக சேமிக்கும் வழிகள்.",
    icon: Receipt,
    color: "amber",
    badge: "அடிப்படை 03",
    points: ["புதிய வரி அடுக்குகள் 2026", "LTCG வரி சேமிப்பு", "PPF & NPS திட்டங்கள்"],
  },
  {
    id: "insurance",
    categoryTa: "காப்பீடு",
    categoryEn: "Pure Protection",
    titleTa: "டேர்ம் & மருத்துவ காப்பீட்டு உத்தி",
    titleEn: "Term Life & Comprehensive Health Cover",
    descriptionTa:
      "குடும்ப தலைவருக்கு தூய டேர்ம் இன்சூரன்ஸ் (வருமானத்தின் 15-20 மடங்கு) மற்றும் சூப்பர் டாப்-அப் மருத்துவ பாலிசி.",
    icon: ShieldCheck,
    color: "teal",
    badge: "அடிப்படை 04",
    points: ["தூய டேர்ம் இன்சூரன்ஸ்", "குடும்ப மருத்துவ கவர்", "ULIP-களை தவிர்க்கவும்"],
  },
  {
    id: "loans",
    categoryTa: "கடன்கள்",
    categoryEn: "Debt Management",
    titleTa: "நல்ல கடன் vs கெட்ட கடன் மேலாண்மை",
    titleEn: "Home Loans, Credit Cards & CIBIL Score",
    descriptionTa:
      "அதிக வட்டி தரும் கிரெடிட் கார்டு பாக்கிகளை தவிர்த்து, வீட்டுக் கடனை முன்கூட்டியே முடிக்கும் யுத்திகள்.",
    icon: CreditCard,
    color: "rose",
    badge: "அடிப்படை 05",
    points: ["750+ CIBIL ஸ்கோர் பராமரிப்பு", "Prepayment முன்கூட்டியே செலுத்துதல்", "0% EMI வலையை அறிவது"],
  },
  {
    id: "retirement",
    categoryTa: "ஓய்வுகாலம்",
    categoryEn: "Retirement & FIRE",
    titleTa: "நிதி சுதந்திரம் & ஓய்வூதிய தொகுப்பு",
    titleEn: "Financial Independence Retire Early",
    descriptionTa:
      "பணி ஓய்வுக்குப் பின் வழக்கமான வருமானம் தரும் SWP மற்றும் தங்கம் சார்ந்த பாதுகாப்பான போர்ட்ஃபோலியோ.",
    icon: Sunset,
    color: "indigo",
    badge: "அடிப்படை 06",
    points: ["ஓய்வுகால தொகுப்பு கணக்கீடு", "SWP மாத வருமான திட்டம்", "24K தங்க சொத்து பங்கீடு"],
  },
];

export function MoneyBasicsGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
            <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
            <span>நிதி அறிவுப் பாடங்கள் • Money Basics Curriculum</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-tamil text-[#1E293B] mt-3">
            ஒவ்வொருவரும் அறிய வேண்டிய 6 நிதித் தூண்கள்
          </h2>
          <p className="text-gray-600 font-tamil mt-2 text-base">
            சிக்கலான நிதி வார்த்தைகளின்றி எளிய தமிழில் பண மேலாண்மை மற்றும் செல்வப் பெருக்கத்தை
            அடிப்படையிலிருந்து கற்றுக் கொள்ளுங்கள்.
          </p>
        </div>

        <Link
          to="/archives"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E5E5DF] bg-white text-xs font-bold text-[#1E293B] hover:bg-gray-50 transition-colors shadow-xs w-fit"
        >
          <span>அனைத்து பாடங்களையும் பார்க்க</span>
          <ArrowRight className="w-4 h-4 text-emerald-600" />
        </Link>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {modules.map((mod) => {
          const Icon = mod.icon;
          return (
            <TiltCard3D
              key={mod.id}
              maxTilt={8}
              scaleOnHover={1.02}
              glowColor="rgba(15, 157, 88, 0.12)"
              className="flex flex-col justify-between rounded-2xl bg-white border border-[#E5E5DF] p-6 sm:p-7 shadow-xs hover:shadow-xl hover:border-emerald-500/40 transition-all duration-300"
            >
              <div>
                {/* Top Badge & Icon */}
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-gray-100 text-gray-700">
                    {mod.badge}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#0F9D58] border border-emerald-100 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Categories */}
                <div className="flex items-center gap-2 text-xs font-bold mb-1.5">
                  <span className="font-tamil text-emerald-700">{mod.categoryTa}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-500 font-sans">{mod.categoryEn}</span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold font-tamil text-[#1E293B] leading-snug">
                  {mod.titleTa}
                </h3>
                <p className="text-xs text-gray-500 font-sans mt-0.5">{mod.titleEn}</p>

                {/* Description */}
                <p className="text-xs text-gray-600 font-tamil mt-3 leading-relaxed">
                  {mod.descriptionTa}
                </p>

                {/* Key Checklist Points */}
                <ul className="mt-4 space-y-1.5 pt-4 border-t border-gray-100">
                  {mod.points.map((pt, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-gray-700 font-tamil">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F9D58] shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Link */}
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                <Link
                  to="/archives"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F9D58] hover:underline font-tamil"
                >
                  <span>முழு பாடத்தை வாசிக்க</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-[10px] text-gray-400 font-mono">100% இலவசம்</span>
              </div>
            </TiltCard3D>
          );
        })}
      </div>
    </section>
  );
}
