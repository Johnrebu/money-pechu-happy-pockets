import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Play, PlayCircle, Sparkles, Users, Video, Youtube } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/youtube-channels")({
  head: () => ({
    meta: [
      { title: "YouTube Network & Video Hub | Money Pechu" },
      {
        name: "description",
        content:
          "Official YouTube channels of Money Pechu and Anand Srinivasan: Daily market analyses, macro trends, and personal finance literacy.",
      },
    ],
  }),
  component: YouTubeChannelsPage,
});

interface Channel {
  id: string;
  name: string;
  handle: string;
  subscribers: string;
  videosCount: string;
  description: string;
  banner: string;
  channelUrl: string;
  language: string;
  featuredVideo: {
    title: string;
    views: string;
    duration: string;
    published: string;
    thumbnail: string;
  };
}

const channels: Channel[] = [
  {
    id: "moneypechu",
    name: "Money Pechu Tamil",
    handle: "@MoneyPechu",
    subscribers: "1.45M+",
    videosCount: "3,200+ Videos",
    language: "தமிழ் (Tamil)",
    description:
      "தினசரி இந்திய பங்குச் சந்தை, கச்சா எண்ணெய், தங்கம் மற்றும் மேக்ரோ பொருளாதார ஆய்வுகள் தமிழில் எளிய முறையில்.",
    banner: "/site-assets/56c2222f71f873a4.jpg",
    channelUrl: "https://www.youtube.com/@MoneyPechu",
    featuredVideo: {
      title: "சந்தை சரிவில் செய்ய வேண்டியதும் செய்யக் கூடாததும் | Anand Srinivasan Market Outlook",
      views: "185K views",
      duration: "14:22",
      published: "2 days ago",
      thumbnail: "/site-assets/dad2b653c52d6531.webp",
    },
  },
  {
    id: "anandtalks",
    name: "Anand Talks",
    handle: "@AnandTalksnow",
    subscribers: "520K+",
    videosCount: "1,100+ Videos",
    language: "English & Tamil",
    description:
      "Global macro analysis, book reviews, geopolitics, and deep-dive discussions on wealth building by Anand Srinivasan.",
    banner: "/site-assets/ef4b4569256e7203.png",
    channelUrl: "https://www.youtube.com/@AnandTalksnow",
    featuredVideo: {
      title: "US Federal Reserve Rate Cuts and the Global Dollar Cycle: Impact on Emerging Markets",
      views: "92K views",
      duration: "18:45",
      published: "4 days ago",
      thumbnail: "/site-assets/585836d5cbcc3596.webp",
    },
  },
  {
    id: "makkalpechu",
    name: "Makkal Pechu",
    handle: "@MakkalPechu",
    subscribers: "310K+",
    videosCount: "850+ Videos",
    language: "தமிழ் (Tamil)",
    description:
      "சாமானிய மக்களுக்கான பொது நிதி விழிப்புணர்வு, அத்தியாவசிய சேமிப்பு திட்டங்கள், மற்றும் சமூகப் பொருளாதார உரையாடல்கள்.",
    banner: "/site-assets/028d6aa161548bd6.jpg",
    channelUrl: "https://www.youtube.com/@MakkalPechu",
    featuredVideo: {
      title: "சிறு சேமிப்பு முதல் தங்க முதலீடு வரை: குடும்பங்களுக்கான அடிப்படை நிதி திட்டம்",
      views: "64K views",
      duration: "11:10",
      published: "1 week ago",
      thumbnail: "/site-assets/4a1614f8ea559a40.webp",
    },
  },
  {
    id: "thathuvapechu",
    name: "Thathuva Pechu",
    handle: "@thathuvapechu478",
    subscribers: "185K+",
    videosCount: "420+ Videos",
    language: "தமிழ் (Tamil)",
    description:
      "வாழ்க்கைத் தத்துவம், மன அமைதி, மனித உறவுகள் மற்றும் பொருள்சார் உலகைக் கடந்து வாழும் வாழ்வியல் கலை.",
    banner: "/site-assets/7885f521d68767e9.jpg",
    channelUrl: "https://www.youtube.com/@thathuvapechu478",
    featuredVideo: {
      title: "மன அமைதியும் செல்வமும்: வாழ்க்கையின் உண்மையான வெற்றி எது?",
      views: "48K views",
      duration: "15:30",
      published: "2 weeks ago",
      thumbnail: "/site-assets/3f72159aa48d53d2.webp",
    },
  },
  {
    id: "moneypmaatalu",
    name: "Money Maatalu (Telugu)",
    handle: "@MoneyMaatalu",
    subscribers: "95K+",
    videosCount: "280+ Videos",
    language: "తెలుగు (Telugu)",
    description:
      "Telugu financial literacy channel bringing Money Pechu's proven stock analysis & commodity insights to Telugu investors.",
    banner: "/site-assets/c769dd4802244dfc.jpg",
    channelUrl: "https://www.youtube.com/@MoneyMaatalu",
    featuredVideo: {
      title: "Stock Market Basics for Beginners in Telugu | Gold vs Equities",
      views: "35K views",
      duration: "12:40",
      published: "3 weeks ago",
      thumbnail: "/site-assets/875086d77366938a.webp",
    },
  },
  {
    id: "moneypechumalayalam",
    name: "Money Pechu Malayalam",
    handle: "@MoneyPechuMalayalam",
    subscribers: "85K+",
    videosCount: "240+ Videos",
    language: "മലയാളം (Malayalam)",
    description:
      "കേരളത്തിലെയും വിദേശത്തെയും മലയാളി നിക്ഷേപകർക്കായി ഓഹരി വിപണി, സ്വർണ്ണ നിക്ഷേപം, വ്യക്തിഗത ധനകാര്യ തന്ത്രങ്ങൾ എന്നിവ ലളിതമായി വിശദീകരിക്കുന്ന ആധികാരിക യൂട്യൂബ് ചാനൽ.",
    banner: "/anand-srinivasan-avatar.jpg",
    channelUrl: "https://www.youtube.com/@MoneyPechuMalayalam",
    featuredVideo: {
      title: "ഓഹരി വിപണിയിലെ അടിസ്ഥാന പാഠങ്ങൾ | Gold vs Equity Investment Strategy in Malayalam",
      views: "42K views",
      duration: "13:45",
      published: "5 days ago",
      thumbnail: "/site-assets/dad2b653c52d6531.webp",
    },
  },
  {
    id: "moneypmaatu",
    name: "Money Maatu (Kannada)",
    handle: "@MoneyMaatu",
    subscribers: "65K+",
    videosCount: "190+ Videos",
    language: "ಕನ್ನಡ (Kannada)",
    description:
      "Kannada business and stock market channel empowering investors across Karnataka with transparent financial knowledge.",
    banner: "/site-assets/eba0350fa79e5f93.jpg",
    channelUrl: "https://www.youtube.com/@MoneyMaatu",
    featuredVideo: {
      title: "Kannada Stock Market Analysis | Long Term Wealth Creation Principles",
      views: "28K views",
      duration: "13:15",
      published: "1 month ago",
      thumbnail: "/site-assets/95221dbfdb92689a.webp",
    },
  },
];

const shortsData = [
  {
    id: "s1",
    title: "தங்கத்தில் முதலீடு செய்ய சிறந்த நேரம் எது? (Best time to buy Gold)",
    views: "240K",
    duration: "0:58",
    thumbnail: "/site-assets/4a1614f8ea559a40.webp",
  },
  {
    id: "s2",
    title: "ரிசர்வ் வங்கி வட்டி உயர்வு உங்கள் EMI-ஐ எப்படி மாற்றும்?",
    views: "180K",
    duration: "0:45",
    thumbnail: "/site-assets/4c43c81c19880b3e.webp",
  },
  {
    id: "s3",
    title: "Mutual Fund SIP vs Direct Equity: எது உங்களுக்கு சிறந்தது?",
    views: "310K",
    duration: "0:55",
    thumbnail: "/site-assets/875086d77366938a.webp",
  },
  {
    id: "s4",
    title: "வாரன் பஃபெட் காட்டும் 3 தங்க விதிகள் (Warren Buffett's Rules)",
    views: "420K",
    duration: "0:52",
    thumbnail: "/site-assets/3f72159aa48d53d2.webp",
  },
];

function YouTubeChannelsPage() {
  const [activeTab, setActiveTab] = useState<"all" | "tamil" | "english" | "regional">("all");

  const filteredChannels = channels.filter((c) => {
    if (activeTab === "tamil") return c.language.includes("Tamil") && c.id !== "anandtalks";
    if (activeTab === "english") return c.id === "anandtalks";
    if (activeTab === "regional")
      return c.id === "moneypechumalayalam" || c.id === "moneypmaatalu" || c.id === "moneypmaatu";
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main-content">
        {/* Hero Section */}
        <section className="bg-linear-to-br from-red-50/60 via-white to-emerald-50/50 text-[#1E293B] py-16 px-4 border-b border-[#E5E5DF]">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-1.5 bg-red-100 text-[#E31C24] px-3 py-1 text-xs font-bold uppercase tracking-widest border border-red-200 rounded-full">
                  <Youtube className="h-4 w-4" /> YouTube Media Network
                </span>
                <h1 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl text-[#1E293B]">
                  Money Pechu <span className="text-[#E31C24]">YouTube</span> அலைவரிசைகள்
                </h1>
                <p className="mt-3 font-tamil text-base text-gray-600 max-w-2xl">
                  ஆனந்த் சீனிவாசன் மற்றும் எங்கள் ஆய்வுக் குழு வழங்கும் நம்பகமான காணொளிகள், பங்குச் சந்தை
                  விளக்கங்கள் மற்றும் நிதி விழிப்புணர்வு தொடர்கள்.
                </p>
              </div>

              {/* Network Stats */}
              <div className="grid grid-cols-2 gap-4 border border-gray-200 bg-white p-6 shadow-xs sm:grid-cols-2 rounded-2xl">
                <div>
                  <div className="flex items-center gap-1.5 text-[#39B54A] text-xs font-bold uppercase">
                    <Users className="h-4 w-4" /> மொத்த சந்தாதாரர்கள்
                  </div>
                  <p className="mt-1 font-display text-3xl font-extrabold text-[#1E293B]">2.6M+</p>
                  <p className="text-[11px] text-gray-500">Across 7 Channels</p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-[#E31C24] text-xs font-bold uppercase">
                    <Video className="h-4 w-4" /> பதிவேற்றங்கள்
                  </div>
                  <p className="mt-1 font-display text-3xl font-extrabold text-[#1E293B]">6,200+</p>
                  <p className="text-[11px] text-gray-500">Daily Video Updates</p>
                </div>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="mt-10 flex flex-wrap gap-2 border-t border-gray-200 pt-6">
              {[
                { id: "all", label: "அனைத்து அலைவரிசைகளும் (All Channels)" },
                { id: "tamil", label: "தமிழ் சேனல்கள் (Tamil)" },
                { id: "english", label: "Anand Talks (Global & English)" },
                { id: "regional", label: "பிராந்திய மொழிகள் (Malayalam, Telugu & Kannada)" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`px-4 py-2 text-xs font-semibold transition-all rounded-xl ${
                    activeTab === tab.id
                      ? "bg-[#E31C24] text-white font-bold shadow-md"
                      : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Channels Grid */}
        <section className="mx-auto max-w-7xl px-4 py-16">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {filteredChannels.map((channel) => (
              <div
                key={channel.id}
                className="group flex flex-col justify-between border border-border bg-card p-5 transition-all hover:border-foreground/30 hover:shadow-xl"
              >
                <div>
                  {/* Channel Banner & Identity */}
                  <div className="flex items-center gap-4 border-b border-border pb-4">
                    <img
                      src={channel.banner}
                      alt={channel.name}
                      className="h-16 w-16 rounded-full border border-border object-cover bg-muted shrink-0 shadow-sm"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                        {channel.language}
                      </span>
                      <h3 className="font-display text-lg font-bold truncate group-hover:text-red-600 transition-colors">
                        {channel.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">{channel.handle}</p>
                    </div>
                  </div>

                  {/* Channel Stats Bar */}
                  <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground bg-muted/40 px-3 py-1.5">
                    <span className="font-semibold text-foreground">{channel.subscribers} Subscribers</span>
                    <span>{channel.videosCount}</span>
                  </div>

                  {/* Channel Description */}
                  <p className="mt-3 font-tamil text-xs text-muted-foreground leading-relaxed line-clamp-3">
                    {channel.description}
                  </p>

                  {/* Latest Video Card */}
                  <div className="mt-5 border border-border bg-muted/20 p-3">
                    <div className="flex items-center justify-between text-[11px] font-bold text-muted-foreground mb-2">
                      <span className="flex items-center gap-1 text-red-600">
                        <Play className="h-3 w-3 fill-red-600" /> சமீபத்திய காணொளி
                      </span>
                      <span>{channel.featuredVideo.published}</span>
                    </div>

                    <div className="relative aspect-video overflow-hidden bg-slate-900 group/vid cursor-pointer rounded-xs">
                      <img
                        src={channel.featuredVideo.thumbnail}
                        alt={channel.featuredVideo.title}
                        onError={(e) => {
                          e.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
                        }}
                        className="h-full w-full object-cover opacity-90 group-hover/vid:scale-105 transition-transform"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-slate-950/30 group-hover/vid:bg-slate-950/10 transition-colors">
                        <PlayCircle className="h-10 w-10 text-white fill-red-600/90 drop-shadow" />
                      </div>
                      <span className="absolute bottom-1.5 right-1.5 bg-slate-800/85 px-1.5 py-0.5 text-[10px] font-mono font-bold text-white border border-white/20 rounded-xs">
                        {channel.featuredVideo.duration}
                      </span>
                    </div>

                    <h4 className="mt-2.5 font-tamil text-xs font-semibold line-clamp-2 leading-snug">
                      {channel.featuredVideo.title}
                    </h4>
                    <p className="mt-1 text-[10px] text-muted-foreground">{channel.featuredVideo.views}</p>
                  </div>
                </div>

                {/* Direct YouTube Subscribe CTA */}
                <div className="mt-6 pt-4 border-t border-border">
                  <a
                    href={channel.channelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 bg-red-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-red-700 shadow transition-colors"
                  >
                    <Youtube className="h-4 w-4" /> YouTube-ல் பார்வையிடுக (Subscribe) <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Money Pechu Shorts Showcase */}
        <section className="border-t border-border bg-card py-16 px-4">
          <div className="mx-auto max-w-7xl">
            <div className="flex items-center justify-between mb-8 border-b border-border pb-3">
              <div>
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-red-600">
                  <Sparkles className="h-3.5 w-3.5" /> 60-Second Financial Insights
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold">Money Pechu Shorts & Quick Tips</h2>
              </div>
              <a
                href="https://www.youtube.com/@MoneyPechu/shorts"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-primary hover:underline hidden sm:inline"
              >
                அனைத்து Shorts காணொளிகள் &rarr;
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {shortsData.map((short) => (
                <a
                  key={short.id}
                  href="https://www.youtube.com/@MoneyPechu/shorts"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex flex-col justify-between border border-border bg-background p-3 transition-transform hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-9/16 overflow-hidden bg-slate-900 rounded-xs">
                    <img
                      src={short.thumbnail}
                      alt={short.title}
                      onError={(e) => {
                        e.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
                      }}
                      className="h-full w-full object-cover opacity-90 group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-950/20 group-hover:bg-transparent">
                      <PlayCircle className="h-10 w-10 text-white fill-red-600 drop-shadow" />
                    </div>
                    <span className="absolute bottom-2 right-2 bg-slate-800/85 px-1.5 py-0.5 text-[10px] font-mono text-white border border-white/20 rounded-xs">
                      {short.duration}
                    </span>
                  </div>
                  <h3 className="mt-3 font-tamil text-xs font-semibold line-clamp-2 leading-snug group-hover:text-red-600">
                    {short.title}
                  </h3>
                  <p className="mt-1 text-[10px] text-muted-foreground">{short.views} views</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
