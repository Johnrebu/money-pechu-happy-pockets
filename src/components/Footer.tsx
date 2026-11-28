import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { Logo } from "@/components/Header";

const cols = [
  {
    title: "செய்திகள் · News",
    links: [
      ["/national-news", "உள்நாட்டு செய்திகள்"],
      ["/international-news", "சர்வதேச செய்திகள்"],
      ["/archives", "காப்பகம்"],
      ["/youtube-channels", "வீடியோக்கள்"],
    ],
  },
  {
    title: "Money Pechu",
    links: [
      ["/premium", "பிரீமியம் Premium"],
      ["/pricing", "சந்தா Subscription"],
      ["/books", "புத்தகங்கள் Books"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["/privacy-policy", "Privacy Policy"],
      ["/privacy-policy", "Terms & Conditions"],
    ],
  },
] as const;

const socials = [
  { icon: Youtube, href: "https://www.youtube.com/@MoneyPechu", label: "Money Pechu YouTube" },
  { icon: Twitter, href: "https://twitter.com/PechuMoney", label: "Money Pechu on X / Twitter" },
  { icon: Facebook, href: "https://facebook.com", label: "Money Pechu on Facebook" },
  { icon: Instagram, href: "https://instagram.com", label: "Money Pechu on Instagram" },
  { icon: Linkedin, href: "https://linkedin.com", label: "Money Pechu on LinkedIn" },
] as const;

export function Footer() {
  return (
    <footer className="bg-[#F3EFE6] text-[#142333] border-t-2 border-[#13865C]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="inline-block bg-white px-3 py-2 rounded-lg border border-[#E4DFD3]">
            <Logo className="h-9" />
          </div>
          <p className="mt-5 max-w-sm font-tamil text-sm text-slate-600 leading-relaxed">
            தமிழில் சுயாதீனமான நிதி இதழியல் மற்றும் நிதி விழிப்புணர்வு. Independent Tamil financial journalism.
          </p>
          <p className="mt-5 font-display text-2xl font-bold text-[#142333]">
            Trust. <span className="text-[#13865C]">Growth.</span> Wealth.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#DED7C8] p-2 rounded-lg bg-white text-slate-700 hover:border-[#13865C] hover:text-[#13865C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13865C]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
            <a
              href="https://www.youtube.com/@MoneyPechuMalayalam"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-200 bg-white text-[11px] font-bold text-rose-700 hover:bg-rose-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13865C]"
              title="Money Pechu Malayalam YouTube"
            >
              <Youtube className="h-3.5 w-3.5 text-[#D92D20]" />
              <span>മലയാളം</span>
            </a>
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#13865C]">
              {c.title}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {c.links.map(([href, label]) => (
                <li key={label}>
                  <Link
                    to={href}
                    className="font-tamil text-sm text-slate-700 hover:text-[#13865C] transition-colors focus-visible:outline-none focus-visible:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-[#E4DFD3]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-4 py-5 text-xs text-slate-600 sm:flex-row">
          <span>&copy; {new Date().getFullYear()} Money Pechu. All rights reserved.</span>
          <span>Content is for educational purposes only, not investment advice.</span>
        </div>
      </div>
    </footer>
  );
}
