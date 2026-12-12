import React, { useState } from "react";
import {
  Sparkles,
  Sliders,
  TrendingUp,
  Coins,
  CheckCircle2,
  ArrowRight,
  HelpCircle,
  Shield,
  Layers,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function FinancialAIToolsSuite() {
  const [activeTab, setActiveTab] = useState<"pick" | "blend" | "sip" | "glossary">("pick");

  // State for Pick For Me AI
  const [riskProfile, setRiskProfile] = useState<"conservative" | "moderate" | "aggressive">(
    "moderate",
  );
  const [timeHorizon, setTimeHorizon] = useState<number>(10);

  // State for Blend AI
  const [equityRatio, setEquityRatio] = useState<number>(70);

  // State for Goal SIP
  const [monthlySip, setMonthlySip] = useState<number>(10000);
  const [years, setYears] = useState<number>(15);

  // Selected Glossary term
  const [selectedTerm, setSelectedTerm] = useState<string>("pe");

  // SIP calculation at 12% CAGR
  const r = 0.12 / 12;
  const n = years * 12;
  const invested = monthlySip * n;
  const futureValue = Math.round(monthlySip * ((Math.pow(1 + r, n) - 1) / r) * (1 + r));

  const glossaryItems = [
    {
      id: "pe",
      term: "P/E Ratio (விலை-வருவாய் விகிதம்)",
      def: "ஒரு நிறுவனத்தின் ஒரு பங்கு வருவாய்க்கு நீங்கள் எத்தனை ரூபாய் கொடுக்கிறீர்கள் என்பதை குறிக்கும் அளவுகோல். குறைந்த P/E மதிப்பு கொண்ட பங்குகள் பொதுவாக மலிவானதாக கருதப்படும்.",
      anandTip: "அதிக P/E உள்ள பங்குகளை கண்மூடித்தனமாக வாங்காதீர்கள்.",
    },
    {
      id: "sgb",
      term: "SGB (இறையாண்மை தங்கப் பத்திரம்)",
      def: "ரிசர்வ் வங்கி வெளியிடும் அரசு தங்க முதலீடு. 2.5% கூடுதல் ஆண்டு வட்டி மற்றும் 8 ஆண்டுகள் முடிவில் மூலதன ஆதாய வரி விலக்கு உண்டு.",
      anandTip: "ஆபரண தங்கத்தை விட SGB பத்திரங்கள் நீண்டகாலத்திற்கு சிறந்தது.",
    },
    {
      id: "cagr",
      term: "CAGR (கூட்டு ஆண்டு வளர்ச்சி விகிதம்)",
      def: "முதலீட்டின் உண்மை வளர்ச்சி வீதத்தை கணக்கிடும் முறை. பங்குச் சந்தையில் 12-14% CAGR என்பது சிறந்த நீண்டகால வளர்ச்சியாகும்.",
      anandTip: "குறுகிய கால லாபத்தை விட சீரான CAGR செல்வத்தை பெருக்கும்.",
    },
    {
      id: "index",
      term: "Nifty 50 Index Fund",
      def: "இந்தியாவின் முன்னணி 50 நிறுவனங்களை உள்ளடக்கிய நிதி. குறைந்த செலவு விகிதம் (Expense Ratio) மற்றும் பாதுகாப்பான வளர்ச்சி.",
      anandTip: "தொடக்க நிலை முதலீட்டாளர்கள் முதலில் நிஃப்டி 50 இன்டெக்ஸ் ஃபண்டில் தொடங்கலாம்.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#F9F7F1] border-b border-[#EADBCE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-[#13865C] text-xs font-bold border border-emerald-200 mb-3 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Smart Financial Decision Suite · நிதித் தேர்வுக் கருவிகள்</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-[#12304A] tracking-tight">
            Can&apos;t Decide Where to Invest? We&apos;ll Guide You.
          </h2>
          <p className="font-tamil text-lg sm:text-xl font-bold text-[#13865C] mt-1">
            எங்கு, எப்படி முதலீடு செய்வது? எளிய AI தேர்வுக் கருவிகள்
          </p>
          <p className="font-sans text-sm text-stone-600 mt-2">
            Reelipse-style interactive modules tailored for your personal financial health.
          </p>
        </div>

        {/* 4 Interactive Tool Navigation Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-[#EADBCE] shadow-sm">
            {[
              { id: "pick", labelTa: "என் தேர்வு AI (Pick For Me)", icon: Shield },
              { id: "blend", labelTa: "பங்கு + தங்கம் கலவை (Blend AI)", icon: Layers },
              { id: "sip", labelTa: "இலக்கு SIP கால்குலேட்டர்", icon: TrendingUp },
              { id: "glossary", labelTa: "நிதி கலைச்சொற்கள்", icon: HelpCircle },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={cn(
                    "flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-tamil transition-all cursor-pointer",
                    isActive
                      ? "bg-[#13865C] text-white shadow-xs"
                      : "text-stone-600 hover:text-[#12304A] hover:bg-stone-100/60",
                  )}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.labelTa}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Interactive Tool Container (Light Ivory Box) */}
        <div className="max-w-4xl mx-auto rounded-3xl border border-[#EADBCE] bg-white p-6 sm:p-10 shadow-lg">
          {/* TAB 1: Pick For Me AI */}
          {activeTab === "pick" && (
            <div className="space-y-6 animate-in fade-in-50 duration-200">
              <div className="border-b border-[#EADBCE] pb-4">
                <span className="text-[10px] font-mono font-bold uppercase text-[#13865C] tracking-wider">
                  AI TOOL #1 · PERSONAL ASSET ALLOCATOR
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-tamil text-[#12304A] mt-1">
                  உங்கள் வயது &amp; மனநிலைக்கு ஏற்ற சிறந்த முதலீட்டுக் கலவை
                </h3>
                <p className="text-xs text-stone-600 font-tamil mt-1">
                  கீழே உங்கள் முதலீட்டுக் காலத்தையும், விருப்பத்தையும் தேர்ந்தெடுங்கள்:
                </p>
              </div>

              {/* Controls */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold font-tamil text-stone-700 mb-2">
                    ரிஸ்க் விருப்பம் (Risk Appetite):
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "conservative", label: "குறைந்த ரிஸ்க்" },
                      { id: "moderate", label: "நடுத்தரம்" },
                      { id: "aggressive", label: "அதிக வளர்ச்சி" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setRiskProfile(opt.id as typeof riskProfile)}
                        className={cn(
                          "px-2.5 py-2 rounded-xl text-xs font-bold font-tamil border text-center transition-all cursor-pointer",
                          riskProfile === opt.id
                            ? "bg-[#13865C] text-white border-[#13865C] shadow-xs"
                            : "bg-[#FAF8F3] text-stone-700 border-stone-200 hover:border-stone-400",
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold font-tamil text-stone-700 mb-2">
                    முதலீட்டுக் காலம் (Horizon):{" "}
                    <span className="text-[#13865C]">{timeHorizon} ஆண்டுகள்</span>
                  </label>
                  <input
                    type="range"
                    min={3}
                    max={25}
                    step={1}
                    value={timeHorizon}
                    onChange={(e) => setTimeHorizon(Number(e.target.value))}
                    className="w-full accent-[#13865C] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-stone-400 font-mono mt-1">
                    <span>3 Yrs</span>
                    <span>10 Yrs</span>
                    <span>25 Yrs</span>
                  </div>
                </div>
              </div>

              {/* Recommendation Output Card */}
              <div className="p-5 rounded-2xl bg-linear-to-br from-emerald-50/60 via-[#FAF8F3] to-amber-50/40 border border-emerald-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-tamil text-[#13865C] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#13865C]" />
                    பரிந்துரைக்கப்படும் முதலீட்டுப் பிரிவு:
                  </span>
                  <span className="text-[10px] font-mono font-bold bg-white px-2 py-0.5 rounded border border-emerald-200 text-stone-600">
                    Anand Srinivasan Model
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-xl bg-white border border-stone-200">
                    <span className="text-[10px] font-bold text-stone-500 font-sans block">
                      Nifty 50 Index Fund
                    </span>
                    <span className="text-lg sm:text-xl font-bold font-mono text-emerald-700">
                      {riskProfile === "aggressive"
                        ? "70%"
                        : riskProfile === "moderate"
                          ? "55%"
                          : "35%"}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-stone-200">
                    <span className="text-[10px] font-bold text-stone-500 font-sans block">
                      24K Gold / SGB
                    </span>
                    <span className="text-lg sm:text-xl font-bold font-mono text-amber-700">
                      {riskProfile === "aggressive"
                        ? "20%"
                        : riskProfile === "moderate"
                          ? "30%"
                          : "40%"}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-stone-200">
                    <span className="text-[10px] font-bold text-stone-500 font-sans block">
                      Fixed Deposit / Liquid
                    </span>
                    <span className="text-lg sm:text-xl font-bold font-mono text-blue-700">
                      {riskProfile === "aggressive"
                        ? "10%"
                        : riskProfile === "moderate"
                          ? "15%"
                          : "25%"}
                    </span>
                  </div>
                </div>

                <p className="text-[11px] text-stone-600 font-tamil leading-relaxed">
                  💡 <strong>ஆனந்த் சீனிவாசன் வழிகாட்டுதல்:</strong> தங்கமும் குறியீட்டு நிதியும் (Index Fund)
                  இணையும் போது நடுத்தர குடும்பங்களின் பணவீக்கப் பாதுகாப்பு உறுதி செய்யப்படுகிறது.
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: Blend AI (Equity vs Gold) */}
          {activeTab === "blend" && (
            <div className="space-y-6 animate-in fade-in-50 duration-200">
              <div className="border-b border-[#EADBCE] pb-4">
                <span className="text-[10px] font-mono font-bold uppercase text-[#B78B36] tracking-wider">
                  AI TOOL #2 · ASSET BLEND SIMULATOR
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-tamil text-[#12304A] mt-1">
                  பங்குச் சந்தை மற்றும் தங்கத்தின் விகிதாசாரக் கலவை
                </h3>
                <p className="text-xs text-stone-600 font-tamil mt-1">
                  100% பங்குகளை விட தங்கத்தை கலப்பது எப்படி ஏற்றத்தாழ்வை குறைக்கிறது என பாருங்கள்.
                </p>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold font-tamil mb-2">
                  <span className="text-[#13865C]">பங்குகள் (Equity): {equityRatio}%</span>
                  <span className="text-amber-700">தங்கம் (Gold): {100 - equityRatio}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={90}
                  step={5}
                  value={equityRatio}
                  onChange={(e) => setEquityRatio(Number(e.target.value))}
                  className="w-full accent-[#13865C] cursor-pointer"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-stone-200 bg-[#FAF8F3]">
                  <h4 className="text-xs font-bold font-tamil text-stone-800">
                    📊 போர்ட்ஃபோலியோ நிலைப்புத்தன்மை
                  </h4>
                  <p className="text-[11px] font-tamil text-stone-600 mt-1 leading-relaxed">
                    பங்குச் சந்தை சரிவடையும் காலங்களில் தங்கம் உங்கள் மூலதனத்தை பாதுகாக்கும் கவசமாக செயல்படுகிறது.
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50">
                  <h4 className="text-xs font-bold font-tamil text-emerald-900">
                    🎯 பரிந்துரைக்கப்படும் சமநிலை: 70 / 30
                  </h4>
                  <p className="text-[11px] font-tamil text-stone-600 mt-1 leading-relaxed">
                    நீண்டகாலத்திற்கு 70% குறியீட்டு நிதி + 30% தங்கப் பத்திரம் சிறந்த சமநிலையாகும்.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Goal Compounding SIP */}
          {activeTab === "sip" && (
            <div className="space-y-6 animate-in fade-in-50 duration-200">
              <div className="border-b border-[#EADBCE] pb-4">
                <span className="text-[10px] font-mono font-bold uppercase text-[#13865C] tracking-wider">
                  AI TOOL #3 · COMPOUND WEALTH CALCULATOR
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-tamil text-[#12304A] mt-1">
                  மாதாந்திர SIP கூட்டு வட்டி பெருக்கக் கணக்கீடு (12% CAGR)
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold font-tamil text-stone-700 mb-2">
                    மாதாந்திர முதலீடு:{" "}
                    <span className="text-[#13865C] font-mono">
                      ₹{monthlySip.toLocaleString("en-IN")}
                    </span>
                  </label>
                  <input
                    type="range"
                    min={1000}
                    max={50000}
                    step={1000}
                    value={monthlySip}
                    onChange={(e) => setMonthlySip(Number(e.target.value))}
                    className="w-full accent-[#13865C] cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold font-tamil text-stone-700 mb-2">
                    முதலீட்டுக் காலம்: <span className="text-[#13865C] font-mono">{years} ஆண்டுகள்</span>
                  </label>
                  <input
                    type="range"
                    min={5}
                    max={30}
                    step={1}
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="w-full accent-[#13865C] cursor-pointer"
                  />
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-linear-to-r from-emerald-50 via-white to-emerald-50 border border-emerald-300 grid sm:grid-cols-3 gap-4 text-center">
                <div>
                  <span className="text-[10px] font-bold text-stone-500 font-tamil block">
                    மொத்த முதலீடு:
                  </span>
                  <span className="text-base sm:text-lg font-bold font-mono text-stone-800">
                    ₹{invested.toLocaleString("en-IN")}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-stone-500 font-tamil block">
                    வட்டி வருவாய்:
                  </span>
                  <span className="text-base sm:text-lg font-bold font-mono text-emerald-700">
                    ₹{(futureValue - invested).toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="sm:border-l sm:border-emerald-200">
                  <span className="text-[10px] font-bold text-emerald-800 font-tamil block">
                    எதிர்பார்க்கப்படும் மொத்த மதிப்பு:
                  </span>
                  <span className="text-xl sm:text-2xl font-black font-mono text-[#13865C]">
                    ₹{futureValue.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Tamil Financial Glossary */}
          {activeTab === "glossary" && (
            <div className="space-y-6 animate-in fade-in-50 duration-200">
              <div className="border-b border-[#EADBCE] pb-4">
                <span className="text-[10px] font-mono font-bold uppercase text-[#B78B36] tracking-wider">
                  AI TOOL #4 · TAMIL FINANCIAL GLOSSARY
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-tamil text-[#12304A] mt-1">
                  எளிய தமிழில் நிதி கலைச்சொற்கள் விளக்கம்
                </h3>
              </div>

              {/* Term Pills */}
              <div className="flex flex-wrap gap-2">
                {glossaryItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedTerm(item.id)}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-xs font-bold font-tamil border transition-all cursor-pointer",
                      selectedTerm === item.id
                        ? "bg-[#13865C] text-white border-[#13865C]"
                        : "bg-[#FAF8F3] text-stone-700 border-stone-200 hover:border-stone-400",
                    )}
                  >
                    {item.term}
                  </button>
                ))}
              </div>

              {/* Definition Box */}
              {(() => {
                const term = glossaryItems.find((t) => t.id === selectedTerm) || glossaryItems[0];
                if (!term) return null;
                return (
                  <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-2">
                    <h4 className="text-sm font-bold font-tamil text-stone-900">📌 {term.term}</h4>
                    <p className="text-xs font-tamil text-stone-700 leading-relaxed">{term.def}</p>
                    <div className="pt-2 border-t border-amber-200 text-xs font-tamil text-amber-900 font-semibold">
                      💡 <strong>ஆனந்த் சீனிவாசன் குறிப்பு:</strong> {term.anandTip}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
