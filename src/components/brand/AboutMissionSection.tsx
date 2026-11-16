import React from "react";
import { Link } from "@tanstack/react-router";
import { ShieldCheck, Award, Users, BookOpen, ArrowRight, HeartHandshake } from "lucide-react";
import { TiltCard3D } from "@/components/brand/TiltCard3D";

export function AboutMissionSection() {
  const stats = [
    { value: "5,00,000+", labelTa: "தமிழ் குடும்பங்கள்", labelEn: "Empowered Families" },
    { value: "1,200+", labelTa: "ஆராய்ச்சி வீடியோக்கள்", labelEn: "Market Videos" },
    { value: "50,000+", labelTa: "புத்தக வாசகர்கள்", labelEn: "Book Readers" },
    { value: "100%", labelTa: "சுயாதீனமான ஆய்வு", labelEn: "Unbiased & Independent" },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Story & Mission Text */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
            <HeartHandshake className="w-3.5 h-3.5 text-emerald-600" />
            <span>எங்கள் நோக்கம் • The Money Pechu Philosophy</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-tamil text-[#1E293B] leading-tight">
            நம்பிக்கை. வளர்ச்சி. செல்வம்.
            <span className="block text-lg sm:text-xl font-normal font-sans text-gray-500 mt-1">
              Trust. Growth. Wealth for Every Tamil Family.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-gray-700 font-tamil leading-relaxed">
            நிதி அறிவு என்பது ஒரு சிலருக்கு மட்டுமே உரிய சலுகை அல்ல; அது ஒவ்வொரு குடும்பத்திற்கும்
            தேவையான அடிப்படை உரிமை. <strong>மணி பேச்சு (Money Pechu)</strong> தமிழ் பேசும் நடுத்தர
            வர்க்கக் குடும்பங்கள், இளம் தொழில்முனைவோர் மற்றும் சிறு முதலீட்டாளர்களுக்கு வெளிப்படையான,
            பாரபட்சமற்ற நிதி வழிகாட்டுதலை வழங்கி வருகிறது.
          </p>

          <p className="text-sm text-gray-600 font-tamil leading-relaxed">
            பங்குத் தரகர்கள் அல்லது தயாரிப்பு நிறுவனங்களிடம் கமிஷன் பெறாமல், 100% நேர்மையான
            பொருளாதார விழிப்புணர்வை பரப்புவதே எங்களின் முதன்மை கொள்கை.
          </p>

          {/* Core Values Pill Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E5E5DF]">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
              <ShieldCheck className="w-5 h-5 text-[#39B54A] mb-2" />
              <h4 className="font-bold text-xs text-[#1E293B] font-tamil">100% நம்பகத்தன்மை</h4>
              <p className="text-[11px] text-gray-500 font-tamil mt-1">கமிஷன் அற்ற நடுநிலையான கருத்துகள்</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
              <Award className="w-5 h-5 text-[#39B54A] mb-2" />
              <h4 className="font-bold text-xs text-[#1E293B] font-tamil">ஆழ்ந்த அனுபவம்</h4>
              <p className="text-[11px] text-gray-500 font-tamil mt-1">30+ ஆண்டுகால முதலீட்டு அறிவு</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
              <Users className="w-5 h-5 text-[#39B54A] mb-2" />
              <h4 className="font-bold text-xs text-[#1E293B] font-tamil">எளிய தமிழ் விளக்கம்</h4>
              <p className="text-[11px] text-gray-500 font-tamil mt-1">அனைவருக்கும் புரியும் தெளிவான நடை</p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/books"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#39B54A] text-white text-xs sm:text-sm font-bold hover:bg-[#2e943c] transition-colors shadow-sm"
            >
              <span>ஆனந்த் சீனிவாசன் நூல்கள்</span>
              <BookOpen className="w-4 h-4" />
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-300 bg-white text-xs sm:text-sm font-bold text-gray-800 hover:bg-gray-50 transition-colors"
            >
              <span>பிரீமியம் சந்தா விவரங்கள்</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Author Profile & Trust Card */}
        <div className="lg:col-span-5">
          <TiltCard3D
            maxTilt={7}
            scaleOnHover={1.02}
            glowColor="rgba(57, 181, 74, 0.15)"
            className="rounded-3xl border border-[#E5E5DF] bg-white p-7 sm:p-9 shadow-xl relative overflow-hidden"
          >
            {/* Subtle background badge */}
            <div className="absolute top-0 right-0 p-8 opacity-5 text-[#1E293B] pointer-events-none font-serif text-8xl font-black">
              MP
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#39B54A] bg-gray-100 shadow-md shrink-0">
                <img
                  src="/anand-srinivasan.jpg"
                  onError={(e) => {
                    e.currentTarget.src = "/site-assets/605db0d606138676.jpg";
                  }}
                  alt="Anand Srinivasan"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#39B54A] bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                  நிறுவனர் & தலைமை ஆசிரியர்
                </span>
                <h3 className="text-xl font-extrabold font-tamil text-[#1E293B] mt-1">
                  ஆனந்த் சீனிவாசன்
                </h3>
                <p className="text-xs text-gray-500 font-sans">Anand Srinivasan · Financial Author & Economist</p>
              </div>
            </div>

            <p className="text-xs text-gray-700 font-tamil leading-relaxed">
              பங்குச் சந்தை, தங்க முதலீடு மற்றும் பொருளாதாரத்தில் பல ஆண்டுகள் கள அனுபவம் கொண்டவர்.
              "எளிய தமிழில் பங்குச் சந்தை", "பணப் புழக்கம்" உள்ளிட்ட பல சிறந்த நூல்களின் ஆசிரியர்.
            </p>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-gray-100">
              {stats.map((s, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200/60">
                  <span className="text-xl font-black font-sans text-[#1E293B] block">{s.value}</span>
                  <span className="text-xs font-bold font-tamil text-emerald-800 block mt-0.5">{s.labelTa}</span>
                  <span className="text-[10px] text-gray-500 font-sans block">{s.labelEn}</span>
                </div>
              ))}
            </div>
          </TiltCard3D>
        </div>
      </div>
    </section>
  );
}
