import React, { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  TrendingUp,
  BarChart3,
  Flame,
  ArrowRight,
  ShieldAlert,
  Sparkles,
  PieChart,
  CheckCircle2,
} from "lucide-react";
import { TiltCard3D } from "@/components/brand/TiltCard3D";
import { PeakChart } from "@/components/ui/peak-chart";

const GOLD_DEFAULT_PEAK = {
  data: [74200, 74900, 75450, 75100, 76200, 77100, 77950, 78820, 78450],
  labels: ["W1", "W1+", "W2", "W2+", "W3", "W3+", "W4", "Peak", "Now"],
  value: 78820,
  caption: "Indicative 24K / 10g reference",
};

const GOLD_SERIES: Record<
  string,
  { data: number[]; labels: string[]; value: number; caption: string }
> = {
  Weekly: {
    data: [77800, 78050, 78210, 78150, 78450, 78390, 78450],
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Today"],
    value: 78450,
    caption: "24K Gold / 10g (INR)",
  },
  Monthly: GOLD_DEFAULT_PEAK,
  Yearly: {
    data: [62400, 63800, 65900, 68200, 71500, 70800, 72900, 74500, 76800, 78820, 78450],
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
    value: 78820,
    caption: "2026 Gold Bull Run Peak",
  },
};

export function MarketInsightsSection() {
  const [goldPeriod, setGoldPeriod] = useState("Monthly");
  const [goldChartWidth, setGoldChartWidth] = useState(320);
  const goldChartContainerRef = useRef<HTMLDivElement>(null);
  const selectedGoldPeak = GOLD_SERIES[goldPeriod] ?? GOLD_DEFAULT_PEAK;
  const goldPeak =
    Number.isFinite(selectedGoldPeak.value) && selectedGoldPeak.value > 0
      ? selectedGoldPeak
      : GOLD_DEFAULT_PEAK;

  useEffect(() => {
    const container = goldChartContainerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      setGoldChartWidth(Math.max(280, Math.min(360, Math.floor(entry.contentRect.width))));
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const sectorData = [
    { sector: "Nifty Bank", change: "+1.24%", up: true, rsi: "62 (Bullish)" },
    { sector: "Nifty IT", change: "-0.45%", up: false, rsi: "48 (Neutral)" },
    { sector: "Nifty Auto", change: "+1.85%", up: true, rsi: "69 (Strong)" },
    { sector: "Nifty Realty", change: "+2.10%", up: true, rsi: "74 (Breakout)" },
    { sector: "Nifty Pharma", change: "+0.32%", up: true, rsi: "53 (Steady)" },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-3xl mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
          <BarChart3 className="w-3.5 h-3.5 text-emerald-600" />
          <span>சந்தை ஆழமான ஆய்வு • Deep Market Analysis & Snapshot</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold font-tamil text-[#1E293B] mt-3">
          நிபுணர் பார்வை: இந்த வார சந்தை நகர்வுகள்
        </h2>
        <p className="text-gray-600 font-tamil mt-2 text-base">
          இந்திய மற்றும் உலகளாவிய பொருளாதார போக்குகள், வட்டி விகித சுழற்சிகள் மற்றும் முதலீட்டு வாய்ப்புகள் குறித்த
          நம்பகமான ஆய்வு.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Main Column 1: Lead Editorial Commentary by Anand Srinivasan */}
        <div className="lg:col-span-7">
          <TiltCard3D
            maxTilt={6}
            scaleOnHover={1.015}
            glowColor="rgba(11, 42, 74, 0.1)"
            className="rounded-2xl border border-[#E5E5DF] bg-white p-7 sm:p-9 shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-emerald-500 bg-gray-100">
                    <img
                      src="/anand-srinivasan.jpg"
                      onError={(e) => {
                        e.currentTarget.src = "/site-assets/anand-srinivasan.jpg";
                      }}
                      alt="Anand Srinivasan"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#1E293B] font-tamil">
                      ஆனந்த் சீனிவாசன் பிரத்யேக கட்டுரை
                    </h4>
                    <p className="text-xs text-gray-500 font-sans">
                      Anand Srinivasan, Chief Editor
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                  சந்தை வாரம்
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold font-tamil text-[#1E293B] leading-snug">
                "வங்கிப் பங்குகளின் எழுச்சியும் தங்கத்தின் புதிய உச்சமும்: முதலீட்டாளர்கள் கவனிக்க வேண்டிய 3
                ரகசியங்கள்"
              </h3>

              <p className="mt-4 text-xs sm:text-sm text-gray-700 font-tamil leading-relaxed">
                அமெரிக்க ஃபெடரல் வங்கியின் வட்டி விகித எதிர்பார்ப்புகள் மற்றும் இந்திய ஜிடிபி வளர்ச்சி காரணமாக
                உள்நாட்டு சந்தைகளில் லார்ஜ்-கேப் நிறுவனங்கள் புதிய வேகத்தை பெற்றுள்ளன. அதேவேளையில் புவிசார் அரசியல்
                சூழல்கள் 24 காரட் தங்கத்தை பாதுகாப்பான புகலிடமாக தொடர்ந்து முன்னிறுத்துகின்றன.
              </p>

              {/* Bullet insights */}
              <div className="mt-6 space-y-2.5 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                <div className="flex items-start gap-2.5 text-xs text-gray-800 font-tamil">
                  <CheckCircle2 className="w-4 h-4 text-[#0F9D58] shrink-0 mt-0.5" />
                  <span>
                    <strong>லாபப் பதிவு:</strong> கடந்த 2 ஆண்டுகளில் 80%+ உயர்ந்த ஸ்மால்-கேப் பங்குகளில் ஒரு
                    பகுதியை லார்ஜ்-கேப் அல்லது தங்கத்திற்கு மாற்றுவது பாதுகாப்பு.
                  </span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-gray-800 font-tamil">
                  <CheckCircle2 className="w-4 h-4 text-[#0F9D58] shrink-0 mt-0.5" />
                  <span>
                    <strong>தங்க முதலீடு:</strong> மொத்த சொத்து மதிப்பில் 15% முதல் 20% வரை 24K தங்கக் காசாக
                    வைத்திருப்பது பணவீக்கத்திற்கு எதிரான கவசம்.
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs text-gray-500">படிக்க 6 நிமிடங்கள் · 12,400+ வாசகர்கள்</span>
              <Link
                to="/premium"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F9D58] hover:underline font-tamil"
              >
                <span>முழு ஆய்வை வாசிக்க (Read More)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </TiltCard3D>
        </div>

        {/* Column 2: Sector Pulse & Market Health Indicators */}
        <div className="lg:col-span-5 space-y-6">
          {/* Sectoral Heatmap Box */}
          <div className="rounded-2xl border border-[#E5E5DF] bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-bold text-sm text-[#1E293B] font-tamil flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-500" />
                <span>துறைசார்ந்த சந்தை நிலவரம் (Sector Momentum)</span>
              </h4>
              <span className="text-[10px] text-gray-400 font-mono">Live NSE</span>
            </div>

            <div className="space-y-3">
              {sectorData.map((s) => (
                <div
                  key={s.sector}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/60 text-xs hover:bg-emerald-50/40 transition-colors"
                >
                  <div>
                    <span className="font-bold text-gray-800 font-sans block">{s.sector}</span>
                    <span className="text-[10px] text-gray-500">RSI: {s.rsi}</span>
                  </div>
                  <span
                    className={`font-mono font-bold px-2 py-0.5 rounded text-xs ${
                      s.up ? "text-emerald-700 bg-emerald-100/70" : "text-rose-700 bg-rose-100/70"
                    }`}
                  >
                    {s.change}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Asset Allocation Rule Card */}
          <div className="rounded-2xl border border-[#D4AF37]/40 bg-linear-to-br from-amber-50/60 via-white to-amber-50/20 p-6 shadow-xs">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-xs mb-2">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span>ஆனந்த் சீனிவாசன் போர்ட்ஃபோலியோ விதி</span>
            </div>
            <h5 className="font-bold text-sm text-[#1E293B] font-tamil">
              பாதுகாப்பான 100 - வயது விதி (Asset Allocation Rule)
            </h5>
            <p className="text-xs text-gray-600 font-tamil mt-2 leading-relaxed">
              உங்கள் வயதை 100-லிருந்து கழித்தால் வரும் சதவீதத்தை ஈக்விட்டியிலும், மீதத்தை பாதுகாப்பான தங்கம் மற்றும்
              டெப்ட் ஃபண்டுகளிலும் முதலீடு செய்யுங்கள்.
            </p>
            <div className="mt-4 pt-3 border-t border-amber-200/60 flex items-center justify-between text-xs font-bold text-amber-900">
              <span>உதாரணம்: 30 வயதுக்கு &rarr; 70% ஈக்விட்டி + 30% தங்கம்/FD</span>
            </div>
          </div>

          {/* 24K Gold Peak Chart */}
          <div ref={goldChartContainerRef} className="flex w-full min-w-0 justify-center pt-2">
            <PeakChart
              width={goldChartWidth}
              accent="#39B54A"
              data={goldPeak.data}
              labels={goldPeak.labels}
              value={goldPeak.value}
              valueSuffix=""
              decimals={0}
              title="24K Gold Peak (10g)"
              caption={goldPeak.caption}
              updatedText="Indicative reference"
              period={goldPeriod}
              onPeriodChange={setGoldPeriod}
              formatValue={(v) => `₹${Math.round(v).toLocaleString("en-IN")}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
