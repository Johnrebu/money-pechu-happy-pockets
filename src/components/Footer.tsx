import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { Logo } from "@/components/Header";

const cols = [
  { title: "செய்திகள் · News", links: [["/national-news", "உள்நாட்டு செய்திகள்"], ["/international-news", "சர்வதேச செய்திகள்"], ["/archives", "காப்பகம்"], ["/youtube-channels", "வீடியோக்கள்"]] },
  { title: "Money Pechu", links: [["/premium", "பிரீமியம் Premium"], ["/pricing", "சந்தா Subscription"], ["/books", "புத்தகங்கள் Books"]] },
  { title: "Legal", links: [["/privacy-policy", "Privacy Policy"], ["/privacy-policy", "Terms & Conditions"]] },
] as const;

export function Footer() {
  return (
    <footer className="bg-[#F9F9F9] text-[#1E293B] border-t-2 border-[#39B54A]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="inline-block bg-white p-2 rounded-lg border border-gray-200"><Logo className="h-9" /></div>
          <p className="mt-5 max-w-sm font-tamil text-sm text-gray-600 leading-relaxed">
            தமிழில் சுயாதீனமான நிதி இதழியல் மற்றும் நிதி விழிப்புணர்வு. Independent Tamil financial journalism.
          </p>
          <p className="mt-6 font-display text-2xl font-bold text-[#1E293B]">Trust. <span className="text-[#39B54A]">Growth.</span> Wealth.</p>
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {[[Youtube, "https://www.youtube.com/@MoneyPechu"], [Twitter, "https://twitter.com/PechuMoney"], [Facebook, "https://facebook.com"], [Instagram, "https://instagram.com"], [Linkedin, "https://linkedin.com"]].map(([Icon, href], i) => {
              const I = Icon as typeof Youtube;
              return <a key={i} href={href as string} target="_blank" rel="noopener noreferrer" className="border border-gray-300 p-2 rounded-lg bg-white text-gray-700 hover:border-[#39B54A] hover:text-[#39B54A] transition-colors"><I className="h-4 w-4" /></a>;
            })}
            <a
              href="https://www.youtube.com/@MoneyPechuMalayalam"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50/80 text-[11px] font-bold text-rose-700 hover:bg-rose-100 transition-colors"
              title="Money Pechu Malayalam YouTube"
            >
              <Youtube className="h-3.5 w-3.5 text-rose-600" />
              <span>മലയാളം</span>
            </a>
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#39B54A]">{c.title}</h4>
            <ul className="mt-4 space-y-2.5">
              {c.links.map(([href, label]) => (
                <li key={label}><Link to={href} className="font-tamil text-sm text-gray-600 hover:text-[#39B54A] transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-200">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-4 py-5 text-xs text-gray-500 sm:flex-row">
          <span>© {new Date().getFullYear()} Money Pechu. All rights reserved.</span>
          <span>Content is for educational purposes only, not investment advice.</span>
        </div>
      </div>
    </footer>
  );
}
