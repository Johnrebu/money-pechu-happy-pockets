import React, { useState, useId } from "react";
import {
  Calculator,
  TrendingUp,
  Landmark,
  PiggyBank,
  Target,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";

type ToolTab = "sip" | "emi" | "compound" | "goal";

export function InteractiveFinancialTools() {
  const [activeTab, setActiveTab] = useState<ToolTab>("sip");

  // SIP State
  const [sipMonthly, setSipMonthly] = useState(10000);
  const [sipRate, setSipRate] = useState(13.5);
  const [sipYears, setSipYears] = useState(12);

  // EMI State
  const [loanAmount, setLoanAmount] = useState(3500000);
  const [loanRate, setLoanRate] = useState(8.75);
  const [loanTenure, setLoanTenure] = useState(20);

  // Compound Interest State
  const [principal, setPrincipal] = useState(100000);
  const [ciRate, setCiRate] = useState(11);
  const [ciYears, setCiYears] = useState(15);

  // Goal Planner State
  const [goalTarget, setGoalTarget] = useState(5000000);
  const [goalYears, setGoalYears] = useState(10);
  const [goalRisk, setGoalRisk] = useState<"conservative" | "balanced" | "aggressive">("balanced");

  // SIP Math
  const sipMonths = sipYears * 12;
  const sipMonthlyRate = sipRate / 100 / 12;
  const sipTotalInvested = sipMonthly * sipMonths;
  const sipFutureValue =
    sipMonthly *
    ((Math.pow(1 + sipMonthlyRate, sipMonths) - 1) / sipMonthlyRate) *
    (1 + sipMonthlyRate);
  const sipReturns = Math.max(0, sipFutureValue - sipTotalInvested);
  const sipInvestedPct = Math.round((sipTotalInvested / sipFutureValue) * 100);
  const sipReturnsPct = 100 - sipInvestedPct;

  // EMI Math
  const emiMonthlyRate = loanRate / 100 / 12;
  const emiMonths = loanTenure * 12;
  const emiMonthly =
    (loanAmount * emiMonthlyRate * Math.pow(1 + emiMonthlyRate, emiMonths)) /
    (Math.pow(1 + emiMonthlyRate, emiMonths) - 1);
  const emiTotalPayment = emiMonthly * emiMonths;
  const emiTotalInterest = emiTotalPayment - loanAmount;
  const emiPrincipalPct = Math.round((loanAmount / emiTotalPayment) * 100);
  const emiInterestPct = 100 - emiPrincipalPct;

  // Compound Interest Math
  const ciAmount = principal * Math.pow(1 + ciRate / 100, ciYears);
  const ciGain = ciAmount - principal;
  const ciMultiplier = (ciAmount / principal).toFixed(1);

  // Goal Planner Math
  const riskRates = { conservative: 0.08, balanced: 0.12, aggressive: 0.14 };
  const goalAnnualRate = riskRates[goalRisk];
  const goalMonthlyRate = goalAnnualRate / 12;
  const goalMonths = goalYears * 12;
  const goalMonthlyRequired =
    (goalTarget * goalMonthlyRate) /
    ((Math.pow(1 + goalMonthlyRate, goalMonths) - 1) * (1 + goalMonthlyRate));

  const formatINR = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Math.round(val));
  };

  const tabs = [
    { id: "sip" as ToolTab, name: "SIP முதலீடு", nameEn: "SIP Calculator", icon: TrendingUp },
    { id: "emi" as ToolTab, name: "கடன் EMI", nameEn: "EMI Calculator", icon: Landmark },
    { id: "compound" as ToolTab, name: "கூட்டு வட்டி", nameEn: "Compound Interest", icon: PiggyBank },
    { id: "goal" as ToolTab, name: "இலக்கு திட்டம்", nameEn: "Goal Savings", icon: Target },
  ];

  return (
    <section id="financial-tools" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-3xl mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
          <Calculator className="w-3.5 h-3.5 text-emerald-600" />
          <span>இலவச நிதி கால்குலேட்டர்கள் • Financial Decision Tools</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold font-tamil text-[#1E293B] mt-3">
          உங்கள் நிதி இலக்குகளை திட்டமிடுங்கள்
        </h2>
        <p className="text-gray-600 font-tamil mt-2 text-base">
          துல்லியமான கால்குலேட்டர்கள் மூலம் முதலீட்டு வளர்ச்சி, கடன் தவணை மற்றும் ஓய்வுகால தொகுப்பை எளிய தமிழில்
          கணக்கிடுங்கள்.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2 border-b border-[#E5E5DF] pb-4 mb-8">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex min-h-11 items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer",
                isActive
                  ? "bg-[#39B54A] text-white shadow-md"
                  : "bg-white text-gray-700 border border-[#E5E5DF] hover:bg-gray-50",
              )}
            >
              <Icon className={cn("w-4 h-4", isActive ? "text-emerald-400" : "text-gray-500")} />
              <span className="font-tamil">{tab.name}</span>
              <span className="hidden sm:inline text-[11px] opacity-75">({tab.nameEn})</span>
            </button>
          );
        })}
      </div>

      {/* Calculator Body Card */}
      <div className="rounded-2xl border border-[#E5E5DF] bg-white p-6 sm:p-10 shadow-lg">
        {activeTab === "sip" && (
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Sliders Area */}
            <div className="lg:col-span-7 space-y-7">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-bold font-tamil text-[#1E293B]">
                    மாதாந்திர முதலீடு (Monthly SIP)
                  </label>
                  <span className="text-base font-black font-sans text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">
                    {formatINR(sipMonthly)}
                  </span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="100000"
                  step="500"
                  value={sipMonthly}
                  onChange={(e) => setSipMonthly(Number(e.target.value))}
                  className="w-full accent-[#0F9D58] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-gray-500 mt-1">
                  <span>₹500</span>
                  <span>₹50,000</span>
                  <span>₹1,00,000</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-bold font-tamil text-[#1E293B]">
                    எதிர்பார்க்கப்படும் ஆண்டு வருமானம் (Expected Return Rate)
                  </label>
                  <span className="text-base font-black font-sans text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">
                    {sipRate}% p.a.
                  </span>
                </div>
                <input
                  type="range"
                  min="6"
                  max="24"
                  step="0.5"
                  value={sipRate}
                  onChange={(e) => setSipRate(Number(e.target.value))}
                  className="w-full accent-[#0F9D58] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-gray-500 mt-1">
                  <span>6% (Debt)</span>
                  <span>12% (Nifty Index)</span>
                  <span>18%+ (Mid/Small)</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-bold font-tamil text-[#1E293B]">
                    முதலீட்டுக் காலம் (Time Horizon)
                  </label>
                  <span className="text-base font-black font-sans text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">
                    {sipYears} ஆண்டுகள் ({sipYears * 12} மாதங்கள்)
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="1"
                  value={sipYears}
                  onChange={(e) => setSipYears(Number(e.target.value))}
                  className="w-full accent-[#0F9D58] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-gray-500 mt-1">
                  <span>1 Year</span>
                  <span>15 Years</span>
                  <span>30 Years</span>
                </div>
              </div>
            </div>

            {/* Live Chart & Results Summary */}
            <div className="lg:col-span-5 bg-linear-to-br from-slate-50 via-white to-emerald-50/40 p-6 sm:p-8 rounded-2xl border border-emerald-100 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  மதிப்பிடப்பட்ட முதிர்வுத் தொகை (Total Maturity Value)
                </span>
                <h3 className="text-3xl sm:text-4xl font-extrabold font-sans text-[#1E293B] mt-1">
                  {formatINR(sipFutureValue)}
                </h3>

                {/* Progress bar visual split */}
                <div className="my-5">
                  <div className="h-3 w-full rounded-full bg-gray-200 overflow-hidden flex">
                    <div
                      style={{ width: `${sipInvestedPct}%` }}
                      className="bg-[#39B54A] transition-all duration-300"
                    />
                    <div
                      style={{ width: `${sipReturnsPct}%` }}
                      className="bg-[#0F9D58] transition-all duration-300"
                    />
                  </div>
                  <div className="flex justify-between text-xs font-semibold mt-2">
                    <span className="flex items-center gap-1.5 text-[#1E293B]">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#39B54A]" /> நீங்கள் முதலீடு செய்தது:{" "}
                      {formatINR(sipTotalInvested)} ({sipInvestedPct}%)
                    </span>
                    <span className="flex items-center gap-1.5 text-emerald-700">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#0F9D58]" /> லாப மதிப்பு:{" "}
                      {formatINR(sipReturns)} ({sipReturnsPct}%)
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 mt-4 text-xs text-gray-600 font-tamil leading-relaxed">
                <p>
                  💡 <strong>ஆனந்த் சீனிவாசன் குறிப்பு:</strong> "மாதாந்திர SIP மூலம் 12% கூட்டு வட்டியில்
                  தொடர்ந்து 12 ஆண்டுகள் முதலீடு செய்தால் உங்கள் மூலதனம் மும்மடங்காகும்."
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "emi" && (
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Sliders Area */}
            <div className="lg:col-span-7 space-y-7">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-bold font-tamil text-[#1E293B]">
                    கடன் தொகை (Loan Amount)
                  </label>
                  <span className="text-base font-black font-sans text-rose-600 bg-rose-50 px-3 py-1 rounded-lg border border-rose-100">
                    {formatINR(loanAmount)}
                  </span>
                </div>
                <input
                  type="range"
                  min="100000"
                  max="15000000"
                  step="50000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full accent-rose-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-bold font-tamil text-[#1E293B]">
                    வட்டி விகிதம் (Interest Rate % p.a.)
                  </label>
                  <span className="text-base font-black font-sans text-rose-600 bg-rose-50 px-3 py-1 rounded-lg border border-rose-100">
                    {loanRate}%
                  </span>
                </div>
                <input
                  type="range"
                  min="6"
                  max="18"
                  step="0.1"
                  value={loanRate}
                  onChange={(e) => setLoanRate(Number(e.target.value))}
                  className="w-full accent-rose-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-bold font-tamil text-[#1E293B]">
                    கடன் காலம் (Tenure in Years)
                  </label>
                  <span className="text-base font-black font-sans text-rose-600 bg-rose-50 px-3 py-1 rounded-lg border border-rose-100">
                    {loanTenure} ஆண்டுகள்
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="1"
                  value={loanTenure}
                  onChange={(e) => setLoanTenure(Number(e.target.value))}
                  className="w-full accent-rose-600 cursor-pointer"
                />
              </div>
            </div>

            {/* EMI Result Summary */}
            <div className="lg:col-span-5 bg-linear-to-br from-slate-50 via-white to-rose-50/40 p-6 sm:p-8 rounded-2xl border border-rose-100 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
                  மாதாந்திர EMI தவணை (Monthly Payment)
                </span>
                <h3 className="text-3xl sm:text-4xl font-extrabold font-sans text-[#1E293B] mt-1">
                  {formatINR(emiMonthly)}/mo
                </h3>

                <div className="my-5">
                  <div className="h-3 w-full rounded-full bg-gray-200 overflow-hidden flex">
                    <div
                      style={{ width: `${emiPrincipalPct}%` }}
                      className="bg-[#39B54A] transition-all duration-300"
                    />
                    <div
                      style={{ width: `${emiInterestPct}%` }}
                      className="bg-rose-500 transition-all duration-300"
                    />
                  </div>
                  <div className="flex justify-between text-xs font-semibold mt-2">
                    <span className="text-[#1E293B]">அசல்: {formatINR(loanAmount)}</span>
                    <span className="text-rose-700">வட்டி: {formatINR(emiTotalInterest)}</span>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-rose-100 text-xs text-gray-700 space-y-1">
                  <div className="flex justify-between">
                    <span>மொத்த திருப்பி செலுத்தும் தொகை:</span>
                    <span className="font-bold text-[#1E293B]">{formatINR(emiTotalPayment)}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 mt-4 text-xs text-gray-600 font-tamil leading-relaxed">
                <p>
                  💡 <strong>முக்கிய விழிப்புணர்வு:</strong> 20 வருட வீட்டுக் கடனில் நீங்கள் வாங்கிய அசலை விட
                  அதிக வட்டி கட்ட நேரிடும். கடன் காலத்தை குறைப்பதே புத்திசாலித்தனம்.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "compound" && (
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Sliders Area */}
            <div className="lg:col-span-7 space-y-7">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-bold font-tamil text-[#1E293B]">
                    ஆரம்ப முதலீடு (Principal Investment)
                  </label>
                  <span className="text-base font-black font-sans text-amber-600 bg-amber-50 px-3 py-1 rounded-lg border border-amber-100">
                    {formatINR(principal)}
                  </span>
                </div>
                <input
                  type="range"
                  min="10000"
                  max="2000000"
                  step="10000"
                  value={principal}
                  onChange={(e) => setPrincipal(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-bold font-tamil text-[#1E293B]">
                    ஆண்டு கூட்டு வட்டி விகிதம் (Annual Interest Rate %)
                  </label>
                  <span className="text-base font-black font-sans text-amber-600 bg-amber-50 px-3 py-1 rounded-lg border border-amber-100">
                    {ciRate}%
                  </span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="20"
                  step="0.5"
                  value={ciRate}
                  onChange={(e) => setCiRate(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-bold font-tamil text-[#1E293B]">
                    முதலீட்டுக் காலம் (Compounding Years)
                  </label>
                  <span className="text-base font-black font-sans text-amber-600 bg-amber-50 px-3 py-1 rounded-lg border border-amber-100">
                    {ciYears} ஆண்டுகள்
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="35"
                  step="1"
                  value={ciYears}
                  onChange={(e) => setCiYears(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Results */}
            <div className="lg:col-span-5 bg-linear-to-br from-slate-50 via-white to-amber-50/40 p-6 sm:p-8 rounded-2xl border border-amber-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold mb-2">
                  <span>{ciMultiplier}x Wealth Multiplier</span>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block">
                  கூட்டு வட்டி முதிர்வுத் தொகை (Total Compounded Value)
                </span>
                <h3 className="text-3xl sm:text-4xl font-extrabold font-sans text-[#1E293B] mt-1">
                  {formatINR(ciAmount)}
                </h3>

                <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-200/80 space-y-2 text-xs">
                  <div className="flex justify-between text-gray-700">
                    <span>உங்கள் மூலதனம்:</span>
                    <span className="font-bold">{formatINR(principal)}</span>
                  </div>
                  <div className="flex justify-between text-amber-900 font-bold">
                    <span>வட்டி மூலம் கிடைத்த வருமானம்:</span>
                    <span className="text-emerald-700 font-black">{formatINR(ciGain)}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 mt-4 text-xs text-gray-600 font-tamil leading-relaxed">
                <p>
                  "கூட்டு வட்டி உலகின் எட்டாவது அதிசயம். அதை புரிந்துகொள்பவர் சம்பாதிக்கிறார்; புரியாதவர்
                  செலுத்துகிறார்." — ஆல்பர்ட் ஐன்ஸ்டீன்.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "goal" && (
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Sliders Area */}
            <div className="lg:col-span-7 space-y-7">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-bold font-tamil text-[#1E293B]">
                    இலக்குத் தொகை (Target Corpus Needed)
                  </label>
                  <span className="text-base font-black font-sans text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">
                    {formatINR(goalTarget)}
                  </span>
                </div>
                <input
                  type="range"
                  min="500000"
                  max="20000000"
                  step="100000"
                  value={goalTarget}
                  onChange={(e) => setGoalTarget(Number(e.target.value))}
                  className="w-full accent-[#0F9D58] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-bold font-tamil text-[#1E293B]">
                    இலக்கை அடைய உள்ள ஆண்டுகள் (Years to Reach Goal)
                  </label>
                  <span className="text-base font-black font-sans text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">
                    {goalYears} ஆண்டுகள்
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="25"
                  step="1"
                  value={goalYears}
                  onChange={(e) => setGoalYears(Number(e.target.value))}
                  className="w-full accent-[#0F9D58] cursor-pointer"
                />
              </div>

              <div>
                <label className="text-sm font-bold font-tamil text-[#1E293B] block mb-2">
                  முதலீட்டு அணுகுமுறை (Risk Profile & Strategy)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      ["conservative", "பாதுகாப்பானது (8%)", "FD & Debt"],
                      ["balanced", "சமநிலையானது (12%)", "Flexi-Cap & Gold"],
                      ["aggressive", "அதிக வளர்ச்சி (14%)", "Equity & Index"],
                    ] as const
                  ).map(([risk, label, desc]) => (
                    <button
                      key={risk}
                      type="button"
                      onClick={() => setGoalRisk(risk)}
                      className={cn(
                        "p-2.5 rounded-xl border text-left text-xs transition-all",
                        goalRisk === risk
                          ? "border-emerald-500 bg-emerald-50 text-emerald-900 font-bold shadow-xs"
                          : "border-gray-200 text-gray-600 hover:bg-gray-50",
                      )}
                    >
                      <span className="block font-tamil">{label}</span>
                      <span className="text-[10px] text-gray-500 font-sans block mt-0.5">
                        {desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="lg:col-span-5 bg-linear-to-br from-slate-50 via-white to-emerald-50/40 p-6 sm:p-8 rounded-2xl border border-emerald-200 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block">
                  தேவையான மாதாந்திர சேமிப்பு (Required Monthly Savings)
                </span>
                <h3 className="text-3xl sm:text-4xl font-extrabold font-sans text-[#1E293B] mt-1">
                  {formatINR(goalMonthlyRequired)}/mo
                </h3>

                <div className="mt-5 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      இலக்கு: {formatINR(goalTarget)} ({goalYears} ஆண்டுகளில்)
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>பரிந்துரைக்கப்பட்ட உத்தி: 60% ஈக்விட்டி + 20% தங்கம் + 20% கடன் ஃபண்ட்</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 mt-4 text-xs text-gray-600 font-tamil leading-relaxed">
                <p>
                  இன்றே தொடங்குங்கள்! சிறிய மாதாந்திர சேமிப்பும் கூட்டு வட்டியின் வலிமையால் உங்கள் பெரிய இலக்குகளை
                  எளிதில் எட்டிப் பிடிக்கும்.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
