import { useState } from "react";
import { Calculator, PiggyBank, Target, TrendingUp } from "lucide-react";
import {
  calculateGoalSip,
  calculateLumpSum,
  calculateSip,
  formatINR,
} from "@/lib/financial-math";
import { cn } from "@/lib/utils";

type CalcTab = "sip" | "lumpsum" | "goal";

interface UnifiedWealthCalculatorProps {
  lang: "ta" | "en";
}

export function UnifiedWealthCalculator({ lang }: UnifiedWealthCalculatorProps) {
  const [tab, setTab] = useState<CalcTab>("sip");

  // Shared inputs
  const [sipMonthly, setSipMonthly] = useState(10000);
  const [sipRate, setSipRate] = useState(12);
  const [sipYears, setSipYears] = useState(12);

  const [lumpPrincipal, setLumpPrincipal] = useState(200000);
  const [lumpRate, setLumpRate] = useState(12);
  const [lumpYears, setLumpYears] = useState(10);

  const [goalTarget, setGoalTarget] = useState(5000000);
  const [goalRate, setGoalRate] = useState(12);
  const [goalYears, setGoalYears] = useState(15);

  const sipRes = calculateSip(sipMonthly, sipRate, sipYears);
  const lumpRes = calculateLumpSum(lumpPrincipal, lumpRate, lumpYears);
  const goalRes = calculateGoalSip(goalTarget, goalRate, goalYears);

  const tabs: Array<{ id: CalcTab; label: string; icon: typeof TrendingUp }> = [
    { id: "sip", label: lang === "ta" ? "SIP முதலீடு" : "SIP", icon: TrendingUp },
    { id: "lumpsum", label: lang === "ta" ? "மொத்த முதலீடு" : "Lump Sum", icon: PiggyBank },
    { id: "goal", label: lang === "ta" ? "இலக்கு திட்டம்" : "Goal", icon: Target },
  ];

  return (
    <section
      id="wealth-calculator"
      aria-labelledby="calc-heading"
      className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7414]">
            {lang === "ta" ? "முதலீட்டுக் கருவி" : "WEALTH STUDIO"}
          </p>
          <h2
            id="calc-heading"
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#142333] sm:text-4xl"
          >
            {lang === "ta"
              ? "உங்கள் செல்வ வளர்ச்சியைக் கணக்கிடுங்கள்"
              : "Plan Your Long-Term Wealth"}
          </h2>
        </div>

        {/* Keyboard-navigable Tab Bar */}
        <div
          role="tablist"
          aria-label={lang === "ta" ? "கால்குலேட்டர் வகைகள்" : "Calculator modes"}
          className="inline-flex rounded-[12px] border border-[#E4DFD3] bg-[#F4EFE4] p-1"
        >
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-[9px] px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13865C]",
                  active
                    ? "bg-[#0E1A16] text-[#F5F0E1] shadow-xs"
                    : "text-slate-700 hover:text-[#142333]"
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span className={lang === "ta" ? "font-tamil" : "font-sans"}>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Calculator Card */}
      <div className="grid gap-8 rounded-[12px] border border-[#E4DFD3] bg-white p-6 sm:p-8 shadow-sm lg:grid-cols-12">
        {/* Left: Controls */}
        <div className="space-y-6 lg:col-span-7">
          {tab === "sip" && (
            <>
              <div>
                <div className="mb-2 flex items-center justify-between text-sm font-semibold">
                  <label htmlFor="calc-sip-monthly" className={lang === "ta" ? "font-tamil" : "font-sans"}>
                    {lang === "ta" ? "மாதாந்திர முதலீடு" : "Monthly Investment"}
                  </label>
                  <span className="font-mono font-bold text-[#13865C] tabular-nums">
                    {formatINR(sipMonthly)}
                  </span>
                </div>
                <input
                  id="calc-sip-monthly"
                  type="range"
                  min={1000}
                  max={100000}
                  step={1000}
                  value={sipMonthly}
                  onChange={(e) => setSipMonthly(Number(e.target.value))}
                  className="w-full accent-[#13865C] cursor-pointer"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-sm font-semibold">
                  <label htmlFor="calc-sip-rate" className={lang === "ta" ? "font-tamil" : "font-sans"}>
                    {lang === "ta" ? "எதிர்பார்க்கப்படும் ஆண்டு வருமானம்" : "Expected Annual Return"}
                  </label>
                  <span className="font-mono font-bold text-[#13865C] tabular-nums">{sipRate}%</span>
                </div>
                <input
                  id="calc-sip-rate"
                  type="range"
                  min={6}
                  max={20}
                  step={0.5}
                  value={sipRate}
                  onChange={(e) => setSipRate(Number(e.target.value))}
                  className="w-full accent-[#13865C] cursor-pointer"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-sm font-semibold">
                  <label htmlFor="calc-sip-years" className={lang === "ta" ? "font-tamil" : "font-sans"}>
                    {lang === "ta" ? "முதலீட்டுக் காலம்" : "Investment Horizon"}
                  </label>
                  <span className="font-mono font-bold text-[#13865C] tabular-nums">
                    {sipYears} {lang === "ta" ? "ஆண்டுகள்" : "Years"}
                  </span>
                </div>
                <input
                  id="calc-sip-years"
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={sipYears}
                  onChange={(e) => setSipYears(Number(e.target.value))}
                  className="w-full accent-[#13865C] cursor-pointer"
                />
              </div>
            </>
          )}

          {tab === "lumpsum" && (
            <>
              <div>
                <div className="mb-2 flex items-center justify-between text-sm font-semibold">
                  <label htmlFor="calc-lump-principal" className={lang === "ta" ? "font-tamil" : "font-sans"}>
                    {lang === "ta" ? "மொத்த முதலீட்டுத் தொகை" : "One-Time Investment"}
                  </label>
                  <span className="font-mono font-bold text-[#13865C] tabular-nums">
                    {formatINR(lumpPrincipal)}
                  </span>
                </div>
                <input
                  id="calc-lump-principal"
                  type="range"
                  min={25000}
                  max={5000000}
                  step={25000}
                  value={lumpPrincipal}
                  onChange={(e) => setLumpPrincipal(Number(e.target.value))}
                  className="w-full accent-[#13865C] cursor-pointer"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-sm font-semibold">
                  <label htmlFor="calc-lump-rate" className={lang === "ta" ? "font-tamil" : "font-sans"}>
                    {lang === "ta" ? "ஆண்டு வளர்ச்சி விகிதம்" : "Annual Growth Rate"}
                  </label>
                  <span className="font-mono font-bold text-[#13865C] tabular-nums">{lumpRate}%</span>
                </div>
                <input
                  id="calc-lump-rate"
                  type="range"
                  min={6}
                  max={20}
                  step={0.5}
                  value={lumpRate}
                  onChange={(e) => setLumpRate(Number(e.target.value))}
                  className="w-full accent-[#13865C] cursor-pointer"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-sm font-semibold">
                  <label htmlFor="calc-lump-years" className={lang === "ta" ? "font-tamil" : "font-sans"}>
                    {lang === "ta" ? "முதலீட்டுக் காலம்" : "Duration"}
                  </label>
                  <span className="font-mono font-bold text-[#13865C] tabular-nums">
                    {lumpYears} {lang === "ta" ? "ஆண்டுகள்" : "Years"}
                  </span>
                </div>
                <input
                  id="calc-lump-years"
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={lumpYears}
                  onChange={(e) => setLumpYears(Number(e.target.value))}
                  className="w-full accent-[#13865C] cursor-pointer"
                />
              </div>
            </>
          )}

          {tab === "goal" && (
            <>
              <div>
                <div className="mb-2 flex items-center justify-between text-sm font-semibold">
                  <label htmlFor="calc-goal-target" className={lang === "ta" ? "font-tamil" : "font-sans"}>
                    {lang === "ta" ? "இலக்குத் தொகை" : "Target Corpus"}
                  </label>
                  <span className="font-mono font-bold text-[#13865C] tabular-nums">
                    {formatINR(goalTarget)}
                  </span>
                </div>
                <input
                  id="calc-goal-target"
                  type="range"
                  min={500000}
                  max={50000000}
                  step={500000}
                  value={goalTarget}
                  onChange={(e) => setGoalTarget(Number(e.target.value))}
                  className="w-full accent-[#13865C] cursor-pointer"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-sm font-semibold">
                  <label htmlFor="calc-goal-rate" className={lang === "ta" ? "font-tamil" : "font-sans"}>
                    {lang === "ta" ? "எதிர்பார்க்கப்படும் வருமானம்" : "Expected Return"}
                  </label>
                  <span className="font-mono font-bold text-[#13865C] tabular-nums">{goalRate}%</span>
                </div>
                <input
                  id="calc-goal-rate"
                  type="range"
                  min={6}
                  max={18}
                  step={0.5}
                  value={goalRate}
                  onChange={(e) => setGoalRate(Number(e.target.value))}
                  className="w-full accent-[#13865C] cursor-pointer"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-sm font-semibold">
                  <label htmlFor="calc-goal-years" className={lang === "ta" ? "font-tamil" : "font-sans"}>
                    {lang === "ta" ? "இலக்கு காலம்" : "Time Horizon"}
                  </label>
                  <span className="font-mono font-bold text-[#13865C] tabular-nums">
                    {goalYears} {lang === "ta" ? "ஆண்டுகள்" : "Years"}
                  </span>
                </div>
                <input
                  id="calc-goal-years"
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={goalYears}
                  onChange={(e) => setGoalYears(Number(e.target.value))}
                  className="w-full accent-[#13865C] cursor-pointer"
                />
              </div>
            </>
          )}
        </div>

        {/* Right: Results Panel */}
        <div className="flex flex-col justify-between rounded-[12px] bg-[#0E1A16] p-6 text-[#F5F0E1] lg:col-span-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C9A227]">
              <Calculator className="h-4 w-4" aria-hidden="true" />
              <span>
                {tab === "sip"
                  ? lang === "ta"
                    ? "மதிப்பிடப்பட்ட முதிர்வுத் தொகை"
                    : "Estimated Maturity Value"
                  : tab === "lumpsum"
                    ? lang === "ta"
                      ? "எதிர்பார்க்கப்படும் மதிப்பு"
                      : "Projected Future Value"
                    : lang === "ta"
                      ? "தேவையான மாதாந்திர SIP"
                      : "Required Monthly SIP"}
              </span>
            </div>

            <p className="mt-3 font-mono text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
              {tab === "sip"
                ? formatINR(sipRes.total)
                : tab === "lumpsum"
                  ? formatINR(lumpRes.total)
                  : formatINR(goalRes.monthlyRequired)}
            </p>

            <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-xs">
              <div className="flex items-center justify-between tabular-nums">
                <span className="text-stone-300">
                  {lang === "ta" ? "முதலீடு செய்த அசல்" : "Total Invested"}
                </span>
                <span className="font-mono font-bold text-white">
                  {tab === "sip"
                    ? formatINR(sipRes.invested)
                    : tab === "lumpsum"
                      ? formatINR(lumpRes.principal)
                      : formatINR(goalRes.totalInvested)}
                </span>
              </div>
              <div className="flex items-center justify-between tabular-nums">
                <span className="text-stone-300">
                  {lang === "ta" ? "மதிப்பிடப்பட்ட லாபம்" : "Estimated Gain"}
                </span>
                <span className="font-mono font-bold text-[#C9A227]">
                  {tab === "sip"
                    ? formatINR(sipRes.returns)
                    : tab === "lumpsum"
                      ? formatINR(lumpRes.returns)
                      : formatINR(goalRes.estimatedGain)}
                </span>
              </div>
            </div>

            {tab === "sip" && (
              <div className="mt-5">
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/15 flex" aria-hidden="true">
                  <div className="h-full bg-white/60 transition-all duration-300" style={{ width: `${sipRes.investedPct}%` }} />
                  <div className="h-full bg-[#C9A227] transition-all duration-300" style={{ width: `${sipRes.returnsPct}%` }} />
                </div>
                <div className="mt-2 flex justify-between text-[11px] font-mono text-stone-300 tabular-nums">
                  <span>{sipRes.investedPct}% {lang === "ta" ? "அசல்" : "Principal"}</span>
                  <span>{sipRes.returnsPct}% {lang === "ta" ? "லாபம்" : "Returns"}</span>
                </div>
              </div>
            )}
          </div>

          <p className="mt-6 border-t border-white/10 pt-3 text-[11px] text-stone-400">
            {lang === "ta"
              ? "*விளக்க நோக்கத்திற்காக மட்டுமே. சந்தை ஏற்ற இறக்கங்களுக்கு உட்பட்டது."
              : "*For educational illustration only. Market returns are subject to risk."}
          </p>
        </div>
      </div>
    </section>
  );
}
