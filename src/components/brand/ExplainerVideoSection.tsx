import React from "react";
import { PlayCircle, Youtube, Clock, Eye, ArrowRight, Sparkles } from "lucide-react";
import { TiltCard3D } from "@/components/brand/TiltCard3D";

export interface VideoCard {
  id: string;
  titleTa: string;
  titleEn: string;
  duration: string;
  views: string;
  channel: string;
  thumbnail: string;
  url: string;
  embedId?: string;
}

const videos: VideoCard[] = [
  {
    id: "v1",
    titleTa: "2026-ல் தங்கம் வாங்கலாமா? விலை குறையுமா அல்லது கூடுமா? முழு உண்மை!",
    titleEn: "Gold Price Forecast 2026: Buying Guide",
    duration: "18:42",
    views: "248K views",
    channel: "Money Pechu Tamil",
    thumbnail: "/site-assets/4a1614f8ea559a40.webp",
    url: "https://www.youtube.com/@MoneyPechu",
  },
  {
    id: "v2",
    titleTa: "வீட்டுக் கடன் வாங்குபவர்கள் செய்யும் 5 பெரிய தவறுகள்! லட்சம் ரூபாய் வட்டி மிச்சம்!",
    titleEn: "5 Costly Home Loan Mistakes to Avoid",
    duration: "22:15",
    views: "312K views",
    channel: "Money Pechu Tamil",
    thumbnail: "/site-assets/1f9e2b10df111776.jpg",
    url: "https://www.youtube.com/@MoneyPechu",
  },
  {
    id: "v3",
    titleTa: "மாதம் ₹5,000 மூலம் ₹1 கோடி சாத்தியமா? கூட்டு வட்டியின் கணித சூத்திரம்!",
    titleEn: "How to Build ₹1 Crore with ₹5k Monthly SIP",
    duration: "15:30",
    views: "480K views",
    channel: "Money Pechu Tamil",
    thumbnail: "/site-assets/6f130b9ee27b089d.jpg",
    url: "https://www.youtube.com/@MoneyPechu",
  },
];

interface ExplainerVideoSectionProps {
  onSelectVideo?: (video: VideoCard) => void;
}

export function ExplainerVideoSection({ onSelectVideo }: ExplainerVideoSectionProps = {}) {
  return (
    <section className="bg-[#F8FAF8] border-y border-[#E5EDE7] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0FDF4] text-[#15803D] text-xs font-bold border border-[#22C55E]/30">
              <Youtube className="w-3.5 h-3.5 text-rose-600" />
              <span>காணொளி விளக்கங்கள் • Video Masterclasses</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-tamil text-[#26352D] mt-3">
              பார்த்து கற்றுக்கொள்ளுங்கள்: ஆனந்த் சீனிவாசன் வீடியோக்கள்
            </h2>
            <p className="text-[#64748B] font-tamil mt-2 text-base">
              எளிய உதாரணங்கள் மற்றும் நிஜ வாழ்க்கைக் கதைகள் மூலம் சிக்கலான நிதி விஷயங்களை அறிந்து
              கொள்ளுங்கள்.
            </p>
          </div>

          <a
            href="https://www.youtube.com/@MoneyPechu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#16A34A] text-white text-xs font-bold hover:bg-[#15803D] transition-colors shadow-sm w-fit"
          >
            <Youtube className="w-4 h-4" />
            <span>YouTube சேனலை சப்ஸ்கிரைப் செய்ய</span>
          </a>
        </div>

        {/* 3-Column Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((vid) => (
            <TiltCard3D
              key={vid.id}
              maxTilt={7}
              scaleOnHover={1.02}
              glowColor="rgba(22, 163, 74, 0.12)"
              className="flex flex-col justify-between rounded-2xl bg-white border border-[#E5EDE7] p-4 shadow-sm hover:shadow-xl transition-all"
            >
              <div>
                {/* Video Thumbnail with Play Button */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    if (onSelectVideo) onSelectVideo(vid);
                    else window.open(vid.url, "_blank");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      if (onSelectVideo) onSelectVideo(vid);
                      else window.open(vid.url, "_blank");
                    }
                  }}
                  className="group relative block aspect-video rounded-xl overflow-hidden bg-slate-100 mb-4 cursor-pointer focus:outline-hidden"
                >
                  <img
                    src={vid.thumbnail}
                    alt={vid.titleTa}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
                    }}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#26352D]/15 group-hover:bg-[#26352D]/5 transition-colors flex items-center justify-center">
                    <div className="w-13 h-13 rounded-full bg-white/95 text-rose-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <PlayCircle className="w-7 h-7 fill-rose-600 text-white" />
                    </div>
                  </div>
                  {/* Duration Badge */}
                  <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-slate-900/85 text-white font-mono text-[11px] font-bold">
                    {vid.duration}
                  </span>
                </div>

                {/* Video Meta */}
                <div className="flex items-center justify-between text-[11px] text-[#64748B] font-semibold mb-2">
                  <span className="text-rose-600 font-tamil font-bold">{vid.channel}</span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-gray-400" />
                    {vid.views}
                  </span>
                </div>

                {/* Headline */}
                <h3
                  onClick={() => {
                    if (onSelectVideo) onSelectVideo(vid);
                    else window.open(vid.url, "_blank");
                  }}
                  className="text-base font-bold font-tamil text-[#26352D] leading-snug line-clamp-2 hover:text-[#16A34A] transition-colors cursor-pointer"
                >
                  {vid.titleTa}
                </h3>
                <p className="text-[11px] text-[#64748B] font-sans mt-0.5">{vid.titleEn}</p>
              </div>

              {/* Watch Now Link */}
              <div className="mt-5 pt-3 border-t border-[#E5EDE7] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    if (onSelectVideo) onSelectVideo(vid);
                    else window.open(vid.url, "_blank");
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16A34A] hover:text-[#15803D] transition-colors font-tamil cursor-pointer"
                >
                  <span>முன்னோட்டம் (Preview Video)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href={vid.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono text-[#64748B] hover:text-rose-600 transition-colors"
                >
                  YouTube ↗
                </a>
              </div>
            </TiltCard3D>
          ))}
        </div>

        {/* Regional Language Channels Network Bar */}
        <div className="mt-12 p-5 sm:p-6 rounded-2xl bg-white border border-[#E5E5DF] shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-100">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-bold border border-rose-200">
                <Youtube className="w-3.5 h-3.5 text-rose-600" />
                <span>Multi-Language Media Network • பல மொழி அலைவரிசைகள்</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold font-tamil text-[#1E293B] mt-1">
                தமிழ் மட்டுமல்லாமல் மலையாளம், தெலுங்கு & கன்னட மொழிகளிலும் ஆனந்த் சீனிவாசன் வழிகாட்டல்
              </h3>
            </div>
            <a
              href="/youtube-channels"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#13865C] hover:text-[#0F6F4C] transition-colors font-tamil shrink-0"
            >
              <span>அனைத்து 7 சேனல்களையும் பார்க்க (View All Channels)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-4">
            <a
              href="https://www.youtube.com/@MoneyPechu"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-gray-200 bg-slate-50/50 hover:bg-rose-50/60 hover:border-rose-200 transition-all flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 font-mono">தமிழ்</span>
                <Youtube className="w-4 h-4 text-rose-600 group-hover:scale-110 transition-transform" />
              </div>
              <p className="text-xs font-bold text-[#1E293B] mt-2 font-tamil">Money Pechu Tamil</p>
              <span className="text-[11px] text-gray-500 font-mono mt-0.5">1.45M+ subs</span>
            </a>

            <a
              href="https://www.youtube.com/@MoneyPechuMalayalam"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-rose-200/90 bg-rose-50/30 hover:bg-rose-50 hover:border-rose-300 transition-all flex flex-col justify-between group shadow-2xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 font-mono">മലയാളം</span>
                <Youtube className="w-4 h-4 text-rose-600 group-hover:scale-110 transition-transform" />
              </div>
              <p className="text-xs font-bold text-[#1E293B] mt-2">Money Pechu Malayalam</p>
              <span className="text-[11px] text-emerald-700 font-mono mt-0.5 font-bold">@MoneyPechuMalayalam</span>
            </a>

            <a
              href="https://www.youtube.com/@MoneyMaatalu"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-gray-200 bg-slate-50/50 hover:bg-rose-50/60 hover:border-rose-200 transition-all flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 font-mono">తెలుగు</span>
                <Youtube className="w-4 h-4 text-rose-600 group-hover:scale-110 transition-transform" />
              </div>
              <p className="text-xs font-bold text-[#1E293B] mt-2">Money Maatalu</p>
              <span className="text-[11px] text-gray-500 font-mono mt-0.5">95K+ subs</span>
            </a>

            <a
              href="https://www.youtube.com/@MoneyMaatu"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-gray-200 bg-slate-50/50 hover:bg-rose-50/60 hover:border-rose-200 transition-all flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 font-mono">ಕನ್ನಡ</span>
                <Youtube className="w-4 h-4 text-rose-600 group-hover:scale-110 transition-transform" />
              </div>
              <p className="text-xs font-bold text-[#1E293B] mt-2">Money Maatu</p>
              <span className="text-[11px] text-gray-500 font-mono mt-0.5">65K+ subs</span>
            </a>

            <a
              href="https://www.youtube.com/@AnandTalksnow"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-gray-200 bg-slate-50/50 hover:bg-rose-50/60 hover:border-rose-200 transition-all flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 font-mono">Global Macro</span>
                <Youtube className="w-4 h-4 text-rose-600 group-hover:scale-110 transition-transform" />
              </div>
              <p className="text-xs font-bold text-[#1E293B] mt-2">Anand Talks</p>
              <span className="text-[11px] text-gray-500 font-mono mt-0.5">520K+ subs</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
