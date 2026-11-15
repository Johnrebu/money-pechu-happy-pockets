import React, { useState } from "react";
import { Mail, Check, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

export function NewsletterLightSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <section className="bg-gradient-to-b from-[#FAFAF7] via-emerald-50/30 to-[#FAFAF7] border-y border-[#E5E5DF] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200 mb-4">
          <Mail className="w-3.5 h-3.5 text-emerald-700" />
          <span>வாராந்திர நிதி மடல்கள் • Weekly Market Wrap Newsletter</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-tamil text-[#0B2A4A] tracking-tight">
          நிதி அறிவை உங்கள் இன்பாக்ஸில் பெறுங்கள்
        </h2>
        <p className="mt-4 text-base sm:text-lg text-gray-600 font-tamil max-w-2xl mx-auto leading-relaxed">
          வாரந்தோறும் பங்குச் சந்தை நிலவரம், தங்கம் விலை கணிப்பு, மற்றும் புதிய முதலீட்டு
          வாய்ப்புகளை விளம்பரம் மற்றும் ஸ்பேம் இன்றி நேரடியாக உங்கள் மின்னஞ்சலில் வாசியுங்கள்.
        </p>

        <div className="mt-8 max-w-md mx-auto">
          {subscribed ? (
            <div className="p-4 rounded-2xl bg-emerald-100/80 border border-emerald-300 text-emerald-900 font-bold text-sm font-tamil flex items-center justify-center gap-2">
              <Check className="w-5 h-5 text-emerald-700" />
              <span>நன்றி! உங்கள் மின்னஞ்சல் பதிவு செய்யப்பட்டது. முதல் இதழ் விரைவில் வரும்.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="உங்கள் மின்னஞ்சல் முகவரி (Email address)"
                className="flex-1 px-4 py-3.5 rounded-xl border border-gray-300 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0F9D58] focus:border-transparent shadow-xs"
              />
              <button
                type="submit"
                className="px-6 py-3.5 rounded-xl bg-[#0B2A4A] text-white font-bold text-sm hover:bg-[#0F9D58] transition-all shadow-md hover:shadow-lg font-tamil shrink-0 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>இணைவீர் (Subscribe)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> 100% ஸ்பேம் இல்லாதது
            </span>
            <span>•</span>
            <span>எப்போது வேண்டுமானாலும் ரத்து செய்யலாம்</span>
          </div>
        </div>
      </div>
    </section>
  );
}
