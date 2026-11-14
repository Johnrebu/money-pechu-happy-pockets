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
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="inline-block bg-background p-2"><Logo className="h-9" /></div>
          <p className="mt-5 max-w-sm font-tamil text-sm text-ink-foreground/70">
            தமிழில் சுயாதீனமான நிதி இதழியல் மற்றும் நிதி விழிப்புணர்வு. Independent Tamil financial journalism.
          </p>
          <p className="mt-6 font-display text-2xl font-bold">Trust. <span className="text-primary">Growth.</span> Wealth.</p>
          <div className="mt-6 flex gap-3">
            {[[Youtube, "https://www.youtube.com/@MoneyPechu"], [Twitter, "https://twitter.com/PechuMoney"], [Facebook, "https://facebook.com"], [Instagram, "https://instagram.com"], [Linkedin, "https://linkedin.com"]].map(([Icon, href], i) => {
              const I = Icon as typeof Youtube;
              return <a key={i} href={href as string} target="_blank" rel="noopener noreferrer" className="border border-ink-foreground/20 p-2 hover:border-primary hover:text-primary"><I className="h-4 w-4" /></a>;
            })}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary">{c.title}</h4>
            <ul className="mt-4 space-y-2.5">
              {c.links.map(([href, label]) => (
                <li key={label}><Link to={href} className="font-tamil text-sm text-ink-foreground/75 hover:text-ink-foreground">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-ink-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-4 py-5 text-xs text-ink-foreground/50 sm:flex-row">
          <span>© {new Date().getFullYear()} Money Pechu. All rights reserved.</span>
          <span>Content is for educational purposes only, not investment advice.</span>
        </div>
      </div>
    </footer>
  );
}
