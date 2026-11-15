import React from "react";
import { PlayCircle, Youtube, Clock, Eye, ArrowRight, Sparkles } from "lucide-react";
import { TiltCard3D } from "@/components/brand/TiltCard3D";

interface VideoCard {
  id: string;
  titleTa: string;
  titleEn: string;
  duration: string;
  views: string;
  channel: string;
  thumbnail: string;
  url: string;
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

export function ExplainerVideoSection() {
  return (
    <section className="bg-slate-50/60 border-y border-[#E5E5DF] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold border border-rose-200">
              <Youtube className="w-3.5 h-3.5 text-rose-600" />
              <span>காணொளி விளக்கங்கள் • Video Masterclasses</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-tamil text-[#1E293B] mt-3">
              பார்த்து கற்றுக்கொள்ளுங்கள்: ஆனந்த் சீனிவாசன் வீடியோக்கள்
            </h2>
            <p className="text-gray-600 font-tamil mt-2 text-base">
              எளிய உதாரணங்கள் மற்றும் நிஜ வாழ்க்கைக் கதைகள் மூலம் சிக்கலான நிதி விஷயங்களை அறிந்து
              கொள்ளுங்கள்.
            </p>
          </div>

          <a
            href="https://www.youtube.com/@MoneyPechu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition-colors shadow-sm w-fit"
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
              glowColor="rgba(225, 29, 72, 0.12)"
              className="flex flex-col justify-between rounded-2xl bg-white border border-[#E5E5DF] p-4 shadow-sm hover:shadow-xl transition-all"
            >
              <div>
                {/* Video Thumbnail with Play Button */}
                <a
                  href={vid.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-video rounded-xl overflow-hidden bg-slate-100 mb-4"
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
                  <div className="absolute inset-0 bg-slate-800/10 group-hover:bg-transparent transition-colors flex items-center justify-center">
                    <div className="w-13 h-13 rounded-full bg-white/95 text-rose-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <PlayCircle className="w-7 h-7 fill-rose-600 text-white" />
                    </div>
                  </div>
                  {/* Duration Badge */}
                  <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-slate-800/85 text-white font-mono text-[11px] font-bold">
                    {vid.duration}
                  </span>
                </a>

                {/* Video Meta */}
                <div className="flex items-center justify-between text-[11px] text-gray-500 font-semibold mb-2">
                  <span className="text-rose-600 font-tamil font-bold">{vid.channel}</span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-gray-400" />
                    {vid.views}
                  </span>
                </div>

                {/* Headline */}
                <h3 className="text-base font-bold font-tamil text-[#1E293B] leading-snug line-clamp-2 hover:text-[#39B54A] transition-colors">
                  <a href={vid.url} target="_blank" rel="noopener noreferrer">
                    {vid.titleTa}
                  </a>
                </h3>
                <p className="text-[11px] text-gray-400 font-sans mt-0.5">{vid.titleEn}</p>
              </div>

              {/* Watch Now Link */}
              <div className="mt-5 pt-3 border-t border-gray-100">
                <a
                  href={vid.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-700 transition-colors font-tamil"
                >
                  <span>வீடியோவை பார்க்க (Watch on YouTube)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </TiltCard3D>
          ))}
        </div>
      </div>
    </section>
  );
}
