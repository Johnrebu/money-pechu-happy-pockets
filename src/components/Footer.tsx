import { Link } from "@tanstack/react-router";
import { BookOpen, Youtube, ShieldCheck, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#111827] text-gray-300 border-t border-gray-800">
      {/* Top Banner inside Footer */}
      <div className="border-b border-gray-800 py-10 bg-[#0B0F19]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left space-y-1.5">
              <h3 className="text-xl sm:text-2xl font-bold text-white font-tamil flex items-center justify-center md:justify-start gap-2.5">
                <BookOpen className="w-6 h-6 text-emerald-400" />
                ஆனந்த் சீனிவாசன் அவர்களின் நிதி நூல்கள்
              </h3>
              <p className="text-sm text-gray-400 font-tamil max-w-xl leading-relaxed">
                பங்குச் சந்தை மற்றும் தனிநபர் நிதி மேலாண்மையை எளிய தமிழில் கற்றுக்கொள்ளுங்கள். அமேசான் மற்றும் நேரடி டெலிவரி மூலம் பெறுங்கள்.
              </p>
            </div>
            <Link
              to="/books"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-bold hover:bg-emerald-600 transition-all shadow-lg hover:shadow-emerald-500/20 shrink-0 font-tamil"
            >
              <span>அனைத்து நூல்களையும் பார்க்க</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <img
                src="/site-assets/311a9e9da1ba3adb.png"
                alt="Money Pechu"
                className="h-11 w-auto object-contain brightness-110"
              />
            </Link>
            <p className="text-xs text-gray-400 leading-relaxed font-tamil">
              Money Pechu — தமிழகத்தின் முன்னணி நிதி கல்வி மற்றும் முதலீட்டு வழிகாட்டல் தளம். சாமானிய மக்களும் நிதி சுதந்திரம் அடைய எளிய தமிழில் நடைமுறை அறிவு.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Independent & Practical Financial Insights</span>
            </div>
          </div>

          {/* Col 2: Featured Books */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-sans">
              பிரபலமான நூல்கள் (Books)
            </h4>
            <ul className="space-y-2 text-xs text-gray-300 font-tamil leading-relaxed">
              <li>
                <Link to="/books" className="hover:text-emerald-400 transition-colors block">
                  சாதாரண பங்கு, அசாதாரண லாபம்
                </Link>
              </li>
              <li>
                <Link to="/books" className="hover:text-emerald-400 transition-colors block">
                  Ordinary Stocks Extra Ordinary Profits
                </Link>
              </li>
              <li>
                <Link to="/books" className="hover:text-emerald-400 transition-colors block">
                  பணம் எனும் மந்திரம்
                </Link>
              </li>
              <li>
                <Link to="/books" className="hover:text-emerald-400 transition-colors block">
                  Alchemy Of Money
                </Link>
              </li>
              <li>
                <Link to="/books" className="hover:text-emerald-400 transition-colors block">
                  Financial Literacy for Kids (Series 1 & 2)
                </Link>
              </li>
              <li>
                <Link to="/books" className="hover:text-emerald-400 transition-colors block">
                  தெரிந்து கொள்வோம் Mutual Fund Tamil
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Financial Content & Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-sans">
              நிதி வழிகாட்டல் (Content Hub)
            </h4>
            <ul className="space-y-2 text-xs text-gray-300 font-tamil leading-relaxed">
              <li>
                <Link to="/national-news" className="hover:text-emerald-400 transition-colors block">
                  உள்நாட்டு சந்தை நிலவரங்கள் (Domestic Market)
                </Link>
              </li>
              <li>
                <Link to="/international-news" className="hover:text-emerald-400 transition-colors block">
                  சர்வதேச பொருளாதார செய்திகள் (Global Economy)
                </Link>
              </li>
              <li>
                <Link to="/premium" className="hover:text-emerald-400 transition-colors block">
                  பிரீமியம் ஆய்வுகள் (Premium Insights)
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-emerald-400 transition-colors block">
                  சந்தா விபரம் (Membership Plans)
                </Link>
              </li>
              <li>
                <Link to="/archives" className="hover:text-emerald-400 transition-colors block">
                  முந்தைய கட்டுரைகள் (Archives)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Multi-Language YouTube Ecosystem */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-sans">
              YouTube சேனல்கள் (Channels)
            </h4>
            <p className="text-xs text-gray-400 font-tamil">
              பல்வேறு மொழிகளில் இலவச நிதி கல்வி:
            </p>
            <ul className="space-y-2 text-xs text-gray-300">
              <li>
                <a
                  href="https://www.youtube.com/@MoneyPechu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1.5"
                >
                  <Youtube className="w-3.5 h-3.5 text-red-500" /> Money Pechu (Tamil)
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@MoneyMaatalu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1.5"
                >
                  <Youtube className="w-3.5 h-3.5 text-red-500" /> Money Maatalu (Telugu)
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@MoneyMaatu-Kannada"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1.5"
                >
                  <Youtube className="w-3.5 h-3.5 text-red-500" /> Money Maatu (Kannada)
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@PaisaBoltaHai1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1.5"
                >
                  <Youtube className="w-3.5 h-3.5 text-red-500" /> Paisa Bolta Hai (Hindi)
                </a>
              </li>
              <li>
                <Link to="/youtube-channels" className="text-emerald-400 hover:underline text-[11px] block mt-1">
                  அனைத்து சேனல்களையும் காண்க →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-[11px] text-gray-500 space-y-3">
          <p className="leading-relaxed">
            <strong>பொறுப்புத் துறப்பு (Disclaimer):</strong> இந்த இணையதளத்தில் வெளியிடப்படும் கட்டுரைகள், செய்திகள் மற்றும் ஆய்வுகள் கல்வி மற்றும் விழிப்புணர்வு நோக்கத்திற்காக மட்டுமே. முதலீடு செய்வதற்கு முன் உங்கள் அங்கீகரிக்கப்பட்ட நிதி ஆலோசகரின் ஆலோசனையைப் பெறவும்.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <p>© {new Date().getFullYear()} Money Pechu. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Link to="/privacy-policy" className="hover:text-emerald-400 transition-colors">
                Privacy Policy
              </Link>
              <span>•</span>
              <Link to="/pricing" className="hover:text-emerald-400 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
