import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Archive, Calendar, Filter, MessageSquare, Search, Send } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { articlesData } from "@/data/articles";
import { ArticleCard } from "@/components/brand/ArticleCard";

export const Route = createFileRoute("/archives")({
  head: () => ({
    meta: [
      { title: "செய்தி ஆவணக் கூடம் | Editorial Archives & Discussions – Money Pechu" },
      {
        name: "description",
        content:
          "Browse historical financial journalism archives, monthly economic reports, and investor Q&A discussions by Money Pechu.",
      },
    ],
  }),
  component: ArchivesPage,
});

const monthlyArchives = [
  { month: "நவம்பர் 2026", monthEn: "November 2026", count: 46, slug: "/archives/2026-11" },
  { month: "அக்டோபர் 2026", monthEn: "October 2026", count: 132, slug: "/archives/2026-10" },
  { month: "செப்டம்பர் 2026", monthEn: "September 2026", count: 128, slug: "/archives/2026-09" },
  { month: "ஆகஸ்ட் 2026", monthEn: "August 2026", count: 136, slug: "/archives/2026-08" },
  { month: "ஜூலை 2026", monthEn: "July 2026", count: 138, slug: "/archives/2026-07" },
  { month: "ஜூன் 2026", monthEn: "June 2026", count: 125, slug: "/archives/2026-06" },
  { month: "மே 2026", monthEn: "May 2026", count: 133, slug: "/archives/2026-05" },
  { month: "ஏப்ரல் 2026", monthEn: "April 2026", count: 128, slug: "/archives/2026-04" },
  { month: "மார்ச் 2026", monthEn: "March 2026", count: 142, slug: "/archives/2026-03" },
  { month: "பிப்ரவரி 2026", monthEn: "February 2026", count: 119, slug: "/archives/2026-02" },
  { month: "ஜனவரி 2026", monthEn: "January 2026", count: 135, slug: "/archives/2026-01" },
  { month: "2025 முழுத் தொகுப்பு", monthEn: "Year 2025 Full Archive", count: 1450, slug: "/archives/2025" },
];

const commentsList = [
  {
    id: "c1",
    author: "Venkatesan G",
    date: "March 12, 2026",
    content: "நான் உங்கள் பட்டாசு பங்குகள் (Pattasu Stocks) பட்டியலைப் பார்க்க விரும்புகிறேன். அதை எங்கு காணலாம்?",
    reply: {
      author: "Moneypechu Editorial",
      date: "March 13, 2026",
      content: "அன்புள்ள வெங்கடேசன், தீபாவளி சிறப்பு பட்டாசு பங்குகள் ஆய்வு அறிக்கை எங்கள் பிரீமியம் பிரிவில் வெளியிடப்பட்டுள்ளது. எங்கள் உதவி மையம் உங்களை தொடர்பு கொள்ளும்.",
    },
  },
  {
    id: "c2",
    author: "Karthikeyan S",
    date: "April 18, 2026",
    content: "அமெரிக்க வட்டி குறைப்பு இந்திய ஐடி நிறுவனங்களில் எப்போது நேர்மறை மாற்றத்தை ஏற்படுத்தும்?",
    reply: {
      author: "Moneypechu Editorial",
      date: "April 19, 2026",
      content: "வட்டி விகிதக் குறைப்பு வாடிக்கையாளர் நிறுவனங்களின் தகவல் தொழில்நுட்ப செலவினங்களை (IT Capex) தூண்ட வழக்கமாக 2 முதல் 3 காலாண்டுகள் எடுக்கும்.",
    },
  },
  {
    id: "c3",
    author: "Meenakshi Sundaram",
    date: "July 24, 2026",
    content: "தங்கத்தின் மீதான இறக்குமதி வரி குறைப்பினால் உள்ளூர் நகை விலையில் ஏற்பட்ட மாற்றம் பற்றி விரிவான கட்டுரை உள்ளதா?",
    reply: {
      author: "Moneypechu Editorial",
      date: "July 25, 2026",
      content: "ஆம், பட்ஜெட் அறிவிப்புகளின் போது வெளியிடப்பட்ட விரிவான கட்டுரை 'தங்கம் & கமாடிட்டி' ஆவணப் பிரிவில் சேமிக்கப்பட்டுள்ளது.",
    },
  },
];

function ArchivesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const [userQuestion, setUserQuestion] = useState("");
  const [questionSubmitted, setQuestionSubmitted] = useState(false);

  const displayedArticles = articlesData.filter((art) => {
    if (!searchTerm) return true;
    return (
      art.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.categoryTa.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main-content">
        {/* Hero Section */}
        <section className="border-b border-border bg-[#F4EFE4]/60 py-12 px-4">
          <div className="mx-auto max-w-7xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-primary">
              <Archive className="h-3.5 w-3.5" /> Historical Knowledge Base
            </span>
            <h1 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              செய்தி & ஆய்வு ஆவணக் கூடம் (Archives)
            </h1>
            <p className="mt-2 font-tamil text-sm text-muted-foreground max-w-2xl">
              Money Pechu-வின் கடந்த கால தலையங்கங்கள், பொருளாதார ஆய்வு அறிக்கைகள் மற்றும் வாசகர்களின்
              கலந்துரையாடல் ஆவணங்கள்.
            </p>

            {/* Quick Search */}
            <div className="mt-6 max-w-xl relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="முந்தைய செய்திகள், நிறுவனங்கள் அல்லது தலைப்புகளைத் தேடுக..."
                className="w-full bg-background border border-input pl-9 pr-4 py-2.5 text-sm outline-none focus:border-primary font-tamil shadow-sm"
              />
            </div>
          </div>
        </section>

        {/* Content Layout: 2 Columns */}
        <section className="mx-auto max-w-7xl px-4 py-12">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Column: Monthly Timeline & Articles (8 cols) */}
            <div className="lg:col-span-8 space-y-10">
              {/* Monthly Folders */}
              <div>
                <h2 className="font-display text-xl font-bold flex items-center gap-2 border-b border-border pb-3">
                  <Calendar className="h-5 w-5 text-primary" /> மாதவாரி ஆவணப் பட்டியல் (Monthly Editions)
                </h2>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {monthlyArchives.map((arch) => (
                    <button
                      key={arch.monthEn}
                      type="button"
                      onClick={() => setSelectedMonth(selectedMonth === arch.monthEn ? null : arch.monthEn)}
                      className={`flex flex-col justify-between border p-3 text-left transition-all ${
                        selectedMonth === arch.monthEn
                          ? "border-primary bg-primary/10 shadow-sm"
                          : "border-border bg-card hover:border-foreground/30"
                      }`}
                    >
                      <span className="font-tamil text-xs font-bold text-foreground">{arch.month}</span>
                      <span className="mt-1 text-[11px] text-muted-foreground">
                        {arch.count} ஆவணங்கள்
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Archived Articles Listing */}
              <div>
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <h3 className="font-display text-xl font-bold">
                    {selectedMonth ? `${selectedMonth} ஆவணங்கள்` : "ஆவணக் கட்டுரைகள் (Archived Articles)"}
                  </h3>
                  <span className="text-xs text-muted-foreground">
                    {displayedArticles.length} கட்டுரைகள்
                  </span>
                </div>

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {displayedArticles.map((art) => (
                    <ArticleCard key={art.id} article={art} />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Readers Forum & Q&A Discussions (4 cols) */}
            <aside className="lg:col-span-4 space-y-8">
              {/* Investor Q&A Archive */}
              <div className="border border-border bg-card p-5">
                <h3 className="font-display text-base font-bold flex items-center gap-2 border-b border-border pb-3">
                  <MessageSquare className="h-4 w-4 text-primary" /> வாசகர் கேள்விகள் & பதில்கள் (Q&A)
                </h3>
                <div className="mt-4 space-y-4">
                  {commentsList.map((comm) => (
                    <div key={comm.id} className="border-b border-border pb-4 last:border-0 last:pb-0">
                      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                        <span className="font-bold text-foreground">{comm.author}</span>
                        <span>{comm.date}</span>
                      </div>
                      <p className="mt-1.5 font-tamil text-xs text-muted-foreground italic bg-muted/30 p-2 border-l-2 border-muted">
                        "{comm.content}"
                      </p>

                      {comm.reply && (
                        <div className="mt-2.5 pl-3 border-l-2 border-primary/60">
                          <span className="text-[10px] font-bold text-primary block">
                            {comm.reply.author}
                          </span>
                          <p className="mt-0.5 font-tamil text-xs text-foreground/90">
                            {comm.reply.content}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Submit a Question Box */}
              <div className="border border-border bg-card p-5">
                <h3 className="font-display text-base font-bold">வாசகர் அரங்கம் – கேள்வி கேட்க</h3>
                <p className="mt-1 font-tamil text-xs text-muted-foreground">
                  பங்குச் சந்தை, கமாடிட்டி அல்லது பொருளாதாரம் சார்ந்த உங்கள் கேள்விகளை ஆசிரியருக்கு அனுப்புங்கள்.
                </p>

                {questionSubmitted ? (
                  <div className="mt-4 border border-emerald-500/40 bg-emerald-500/10 p-4 text-center">
                    <p className="font-tamil text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      நன்றி! உங்கள் கேள்வி ஆசிரியரின் கவனத்திற்கு அனுப்பி வைக்கப்பட்டது.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (userQuestion.trim()) setQuestionSubmitted(true);
                    }}
                    className="mt-4 space-y-3"
                  >
                    <textarea
                      rows={3}
                      required
                      value={userQuestion}
                      onChange={(e) => setUserQuestion(e.target.value)}
                      placeholder="உங்கள் கேள்வியை இங்கு தட்டச்சு செய்யவும்..."
                      className="w-full border border-input bg-background p-2.5 text-xs outline-none focus:border-primary font-tamil"
                    />
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-1.5 bg-primary py-2 text-xs font-bold text-primary-foreground hover:bg-primary/90"
                    >
                      <Send className="h-3 w-3" /> கேள்வியை அனுப்புக
                    </button>
                  </form>
                )}
              </div>

              {/* Fast Jump to Books */}
              <div className="border border-emerald-200 bg-linear-to-br from-emerald-50 via-white to-emerald-100/50 text-[#1E293B] p-5 rounded-xl shadow-xs">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#39B54A]">
                  Money Pechu Library
                </span>
                <h4 className="mt-1 font-display text-base font-bold text-[#1E293B]">முழுமையான நிதி நூலகம்</h4>
                <p className="mt-1 font-tamil text-xs text-slate-600">
                  கடந்த 10 ஆண்டுகளில் ஆனந்த் சீனிவாசன் எழுதிய புகழ்பெற்ற நிதி நூல்கள் மற்றும் கையேடுகள்.
                </p>
                <Link
                  to="/books"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#39B54A] hover:underline"
                >
                  புத்தகக் காப்பகத்தைப் பார்க்க &rarr;
                </Link>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
