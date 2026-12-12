import { useState } from "react";
import { Calculator, Coins, Flame, PiggyBank, RefreshCw, TrendingUp } from "lucide-react";

export function FinancialCalculators() {
  const [activeTab, setActiveTab] = useState<"sip" | "gold" | "retirement">("sip");

  // SIP Calculator State
  const [monthlySip, setMonthlySip] = useState(5000);
  const [returnRate, setReturnRate] = useState(13);
  const [sipYears, setSipYears] = useState(10);

  // Gold Calculator State
  const [monthlyGoldBudget, setMonthlyGoldBudget] = useState(8000);
  const [goldYears, setGoldYears] = useState(10);
  const [currentGoldPricePerGram, setCurrentGoldPricePerGram] = useState(7850);
  const [goldAppreciationRate, setGoldAppreciationRate] = useState(11);

  // Retirement Calculator State
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(58);
  const [monthlyExpense, setMonthlyExpense] = useState(40000);
  const [inflationRate, setInflationRate] = useState(6.5);
  const [postRetirementReturn, setPostRetirementReturn] = useState(8);

  // Calculate SIP
  const monthlyRate = returnRate / 100 / 12;
  const totalMonths = sipYears * 12;
  const totalInvestedSip = monthlySip * totalMonths;
  const futureValueSip =
    monthlyRate > 0
      ? monthlySip *
        ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) *
        (1 + monthlyRate)
      : totalInvestedSip;
  const wealthGainSip = futureValueSip - totalInvestedSip;

  // Calculate Gold Accumulation
  const totalGoldInvested = monthlyGoldBudget * goldYears * 12;
  // Grams accumulated per month at average escalating price
  const estimatedGramsAccumulated = (monthlyGoldBudget * 12 * goldYears) / currentGoldPricePerGram;
  const projectedGoldPriceGram =
    currentGoldPricePerGram * Math.pow(1 + goldAppreciationRate / 100, goldYears);
  const futureGoldPortfolioValue = estimatedGramsAccumulated * projectedGoldPriceGram * 0.75; // conservative estimate

  // Calculate Retirement
  const yearsToRetire = Math.max(1, retirementAge - currentAge);
  const futureMonthlyExpenseAtRetirement =
    monthlyExpense * Math.pow(1 + inflationRate / 100, yearsToRetire);
  const annualExpenseAtRetirement = futureMonthlyExpenseAtRetirement * 12;
  // Net real rate of return in retirement
  const realReturnRate = (postRetirementReturn - inflationRate) / 100;
  const targetCorpus =
    realReturnRate > 0
      ? (annualExpenseAtRetirement / realReturnRate) * (1 - Math.pow(1 + realReturnRate, -25))
      : annualExpenseAtRetirement * 25;

  const formatRupee = (num: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Math.round(num));
  };

  return (
    <section className="border-y border-border bg-card py-16 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1">
            <Calculator className="h-3.5 w-3.5" /> Interactive Financial Tools
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
            செல்வத்தை திட்டமிடும் கணக்கீட்டுக் கருவிகள்
          </h2>
          <p className="mt-2 font-tamil text-sm text-muted-foreground">
            ஆனந்த் சீனிவாசன் அவர்களின் சேமிப்பு மற்றும் முதலீட்டு வழிகாட்டுதலின் அடிப்படையில் உருவாக்கப்பட்ட நிதி
            கணிப்பான்.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex flex-wrap border border-border bg-background p-1 gap-1">
            <button
              type="button"
              onClick={() => setActiveTab("sip")}
              className={`flex items-center gap-2 px-5 py-2.5 text-xs font-bold transition-all ${
                activeTab === "sip"
                  ? "bg-primary text-primary-foreground shadow"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <TrendingUp className="h-4 w-4" />
              <span>SIP கூட்டு வட்டி கணிப்பான்</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("gold")}
              className={`flex items-center gap-2 px-5 py-2.5 text-xs font-bold transition-all ${
                activeTab === "gold"
                  ? "bg-amber-600 text-white shadow"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Coins className="h-4 w-4" />
              <span>24K தங்க சேமிப்பு திட்டம்</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("retirement")}
              className={`flex items-center gap-2 px-5 py-2.5 text-xs font-bold transition-all ${
                activeTab === "retirement"
                  ? "bg-[#39B54A] text-white shadow"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <PiggyBank className="h-4 w-4" />
              <span>பணவீக்கம் & ஓய்வூதிய நிதி</span>
            </button>
          </div>
        </div>

        {/* Calculator Body */}
        <div className="grid gap-8 lg:grid-cols-12 border border-border bg-background p-6 md:p-10 shadow-sm">
          {/* Inputs Section (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            {activeTab === "sip" && (
              <>
                <div>
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span className="font-tamil">
                      மாதாந்திர SIP முதலீட்டுத் தொகை (Monthly Investment):
                    </span>
                    <span className="font-mono text-primary text-sm font-extrabold">
                      {formatRupee(monthlySip)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1000}
                    max={100000}
                    step={1000}
                    value={monthlySip}
                    onChange={(e) => setMonthlySip(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-muted-foreground mt-1 font-mono">
                    <span>₹1,000</span>
                    <span>₹50,000</span>
                    <span>₹1,00,000</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span className="font-tamil">
                      எதிர்பார்க்கப்படும் ஆண்டு வருமானம் (Expected Return % p.a.):
                    </span>
                    <span className="font-mono text-primary text-sm font-extrabold">
                      {returnRate}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={6}
                    max={25}
                    step={0.5}
                    value={returnRate}
                    onChange={(e) => setReturnRate(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-muted-foreground mt-1 font-mono">
                    <span>6% (Debt)</span>
                    <span>13% (Equity Index)</span>
                    <span>20% (Aggressive)</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span className="font-tamil">முதலீட்டுக் காலம் (Investment Horizon):</span>
                    <span className="font-mono text-primary text-sm font-extrabold">
                      {sipYears} ஆண்டுகள் (Years)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={30}
                    step={1}
                    value={sipYears}
                    onChange={(e) => setSipYears(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-muted-foreground mt-1 font-mono">
                    <span>1 Year</span>
                    <span>15 Years</span>
                    <span>30 Years</span>
                  </div>
                </div>
              </>
            )}

            {activeTab === "gold" && (
              <>
                <div>
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span className="font-tamil">
                      மாதாந்திர தங்க சேமிப்பு பட்ஜெட் (Monthly Gold Budget):
                    </span>
                    <span className="font-mono text-amber-600 text-sm font-extrabold">
                      {formatRupee(monthlyGoldBudget)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={2000}
                    max={50000}
                    step={1000}
                    value={monthlyGoldBudget}
                    onChange={(e) => setMonthlyGoldBudget(Number(e.target.value))}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-muted-foreground mt-1 font-mono">
                    <span>₹2,000</span>
                    <span>₹25,000</span>
                    <span>₹50,000</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span className="font-tamil">சேமிப்புக் காலம் (Accumulation Horizon):</span>
                    <span className="font-mono text-amber-600 text-sm font-extrabold">
                      {goldYears} ஆண்டுகள்
                    </span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={25}
                    step={1}
                    value={goldYears}
                    onChange={(e) => setGoldYears(Number(e.target.value))}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span className="font-tamil">
                      தற்போதைய 24K தங்க விலை/கிராம் (Current 24K Price):
                    </span>
                    <span className="font-mono text-amber-600 text-sm font-extrabold">
                      ₹{currentGoldPricePerGram}/g
                    </span>
                  </div>
                  <input
                    type="range"
                    min={6000}
                    max={12000}
                    step={100}
                    value={currentGoldPricePerGram}
                    onChange={(e) => setCurrentGoldPricePerGram(Number(e.target.value))}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                </div>
              </>
            )}

            {activeTab === "retirement" && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold font-tamil block mb-1">
                      தற்போதைய வயது (Current Age):
                    </label>
                    <input
                      type="number"
                      value={currentAge}
                      onChange={(e) => setCurrentAge(Number(e.target.value))}
                      className="w-full border border-input p-2 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold font-tamil block mb-1">
                      ஓய்வு பெறும் வயது (Retirement Age):
                    </label>
                    <input
                      type="number"
                      value={retirementAge}
                      onChange={(e) => setRetirementAge(Number(e.target.value))}
                      className="w-full border border-input p-2 text-sm font-mono"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span className="font-tamil">
                      இன்றைய மாதாந்திர குடும்பச் செலவு (Current Monthly Expense):
                    </span>
                    <span className="font-mono text-foreground text-sm font-extrabold">
                      {formatRupee(monthlyExpense)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={15000}
                    max={250000}
                    step={5000}
                    value={monthlyExpense}
                    onChange={(e) => setMonthlyExpense(Number(e.target.value))}
                    className="w-full accent-foreground cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span className="font-tamil">
                      எதிர்பார்க்கப்படும் பணவீக்க விகிதம் (Expected Inflation %):
                    </span>
                    <span className="font-mono text-rose-600 text-sm font-extrabold">
                      {inflationRate}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={10}
                    step={0.5}
                    value={inflationRate}
                    onChange={(e) => setInflationRate(Number(e.target.value))}
                    className="w-full accent-rose-600 cursor-pointer"
                  />
                </div>
              </>
            )}
          </div>

          {/* Results Summary Box (5 Cols) */}
          <div className="lg:col-span-5 bg-card border border-border p-6 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                மதிப்பிடப்பட்ட நிதி முடிவு (Estimated Financial Projection)
              </span>

              {activeTab === "sip" && (
                <div className="mt-4 space-y-4">
                  <div className="border-b border-border pb-3">
                    <span className="text-xs text-muted-foreground block font-tamil">
                      நீங்கள் செலுத்தும் மொத்தத் தொகை
                    </span>
                    <span className="text-2xl font-bold font-mono text-foreground">
                      {formatRupee(totalInvestedSip)}
                    </span>
                  </div>
                  <div className="border-b border-border pb-3">
                    <span className="text-xs text-muted-foreground block font-tamil">
                      கூட்டு வட்டி லாபம் (Estimated Returns)
                    </span>
                    <span className="text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
                      +{formatRupee(wealthGainSip)}
                    </span>
                  </div>
                  <div className="bg-primary/10 border border-primary/20 p-4 rounded">
                    <span className="text-xs font-bold text-primary block font-tamil">
                      {sipYears} ஆண்டுகள் முடிவில் மொத்த மதிப்பு (Total Corpus):
                    </span>
                    <span className="text-3xl font-extrabold text-primary font-mono block mt-1">
                      {formatRupee(futureValueSip)}
                    </span>
                  </div>
                </div>
              )}

              {activeTab === "gold" && (
                <div className="mt-4 space-y-4">
                  <div className="border-b border-border pb-3">
                    <span className="text-xs text-muted-foreground block font-tamil">
                      சேமிக்கப்படும் தோராய தங்கம்
                    </span>
                    <span className="text-2xl font-bold font-mono text-amber-600">
                      ~{Math.round(estimatedGramsAccumulated)} கிராம் (
                      {(estimatedGramsAccumulated / 8).toFixed(1)} சவரன்)
                    </span>
                  </div>
                  <div className="border-b border-border pb-3">
                    <span className="text-xs text-muted-foreground block font-tamil">
                      மொத்த முதலீடு (Total Gold Invested)
                    </span>
                    <span className="text-xl font-bold font-mono text-foreground">
                      {formatRupee(totalGoldInvested)}
                    </span>
                  </div>
                  <div className="bg-amber-500/10 border border-amber-500/30 p-4 rounded">
                    <span className="text-xs font-bold text-amber-700 dark:text-amber-400 block font-tamil">
                      {goldYears} ஆண்டுகள் கழித்து மதிப்பிடப்பட்ட தங்க மதிப்பு:
                    </span>
                    <span className="text-3xl font-extrabold text-amber-600 font-mono block mt-1">
                      {formatRupee(futureGoldPortfolioValue)}
                    </span>
                  </div>
                </div>
              )}

              {activeTab === "retirement" && (
                <div className="mt-4 space-y-4">
                  <div className="border-b border-border pb-3">
                    <span className="text-xs text-muted-foreground block font-tamil">
                      ஓய்வு பெறும் வயதில் தேவைப்படும் மாதாந்திர செலவு (Monthly Expense at {retirementAge}
                      ):
                    </span>
                    <span className="text-xl font-bold font-mono text-rose-600">
                      {formatRupee(futureMonthlyExpenseAtRetirement)}/மாதம்
                    </span>
                  </div>
                  <div className="bg-linear-to-br from-emerald-600 via-[#39B54A] to-[#047857] text-white p-5 rounded-2xl shadow-md border border-emerald-500">
                    <span className="text-xs font-bold text-emerald-100 block font-tamil">
                      தேவைப்படும் குறைந்தபட்ச ஓய்வூதிய நிதி (Target Corpus):
                    </span>
                    <span className="text-3xl font-extrabold text-white font-mono block mt-1">
                      {formatRupee(targetCorpus)}
                    </span>
                    <p className="text-[10px] text-emerald-100 mt-1 font-tamil">
                      25 ஆண்டுகள் மாதாந்திர செலவுகளுக்கு பணவீக்கத்தை ஈடுகட்டும் முதலீடு.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-border text-[11px] text-muted-foreground leading-normal font-tamil">
              * இந்த முடிவுகள் கல்வி மற்றும் திட்டமிடல் நோக்கத்திற்காக மட்டுமே. சந்தை நிலவரங்களுக்கு ஏற்ப இறுதி
              வருமானம் மாறுபடலாம்.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
