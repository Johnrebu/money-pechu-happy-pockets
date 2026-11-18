import React from "react";
import { Link } from "@tanstack/react-router";
import { Youtube, ShieldAlert, Mail, Phone, MapPin, Heart, ArrowUpRight } from "lucide-react";

export function ModernLightFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E5DF] bg-[#F4F4EE] text-gray-700">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <img
                src="/site-assets/311a9e9da1ba3adb.png"
                alt="Money Pechu"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="font-tamil text-sm text-gray-600 max-w-sm leading-relaxed">
              நம்பிக்கை. வளர்ச்சி. செல்வம். தமிழ் பேசும் உலகிற்கு எளிமையான, சுதந்திரமான மற்றும்
              நேர்மையான நிதி இதழியல் தளம்.
            </p>
            <p className="font-sans text-xs text-gray-500">
              Money Pechu · Trust. Growth. Wealth. Independent financial journalism and investor
              education.
            </p>

            {/* Social handles */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <a
                href="https://www.youtube.com/@MoneyPechu"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white border border-gray-300 flex items-center justify-center text-rose-600 hover:bg-rose-50 hover:border-rose-300 transition-colors shadow-2xs"
                title="Money Pechu YouTube (Tamil)"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/@MoneyPechuMalayalam"
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 rounded-full bg-white border border-rose-200 flex items-center gap-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 hover:border-rose-300 transition-colors shadow-2xs"
                title="Money Pechu Malayalam YouTube Channel"
              >
                <Youtube className="w-3.5 h-3.5 text-rose-600" />
                <span className="text-[11px] font-sans">മലയാളം</span>
              </a>
              <a
                href="https://www.moneypechu.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white border border-gray-300 flex items-center justify-center text-[#1E293B] hover:bg-gray-100 transition-colors shadow-2xs"
                title="Official Website"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Sections */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#1E293B] font-sans mb-4">
              செய்திப் பிரிவுகள்
            </h4>
            <ul className="space-y-2.5 text-xs font-tamil">
              <li>
                <Link to="/national-news" className="text-gray-600 hover:text-[#39B54A] transition-colors">
                  உள்நாட்டு செய்திகள் (Domestic News)
                </Link>
              </li>
              <li>
                <Link to="/international-news" className="text-gray-600 hover:text-[#39B54A] transition-colors">
                  சர்வதேச வணிகம் (Global Markets)
                </Link>
              </li>
              <li>
                <Link to="/national-news" className="text-gray-600 hover:text-[#39B54A] transition-colors">
                  இந்திய பொருளாதாரம் & ஜிடிபி
                </Link>
              </li>
              <li>
                <Link to="/national-news" className="text-gray-600 hover:text-[#39B54A] transition-colors">
                  ஆர்பிஐ கொள்கை & வட்டி விகிதங்கள்
                </Link>
              </li>
              <li>
                <Link to="/national-news" className="text-gray-600 hover:text-[#39B54A] transition-colors">
                  தங்கம் & வெள்ளி சந்தை நிலவரம்
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Learning & Books */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#1E293B] font-sans mb-4">
              நூல்கள் & கற்றல்
            </h4>
            <ul className="space-y-2.5 text-xs font-tamil">
              <li>
                <Link to="/books" className="text-gray-600 hover:text-[#39B54A] transition-colors">
                  அனைத்து நூல்கள் (Bookstore)
                </Link>
              </li>
              <li>
                <Link to="/books" className="text-gray-600 hover:text-[#39B54A] transition-colors">
                  எளிய தமிழில் பங்குச் சந்தை
                </Link>
              </li>
              <li>
                <Link to="/books" className="text-gray-600 hover:text-[#39B54A] transition-colors">
                  பணப் புழக்கம் (Cash Flow)
                </Link>
              </li>
              <li>
                <Link to="/archives" className="text-gray-600 hover:text-[#39B54A] transition-colors">
                  கட்டுரைகள் காப்பகம் (Archives)
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-gray-600 hover:text-[#39B54A] transition-colors">
                  பிரீமியம் உறுப்பினர் திட்டம்
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Trust & Legal */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#1E293B] font-sans mb-4">
              தகவல் & கொள்கைகள்
            </h4>
            <ul className="space-y-2.5 text-xs font-tamil">
              <li>
                <Link to="/privacy-policy" className="text-gray-600 hover:text-[#39B54A] transition-colors">
                  தனியுரிமைக் கொள்கை (Privacy Policy)
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-gray-600 hover:text-[#39B54A] transition-colors">
                  விதிமுறைகள் & நிபந்தனைகள்
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-gray-600 hover:text-[#39B54A] transition-colors">
                  பணத்தைத் திரும்பப்பெறுதல் கொள்கை
                </Link>
              </li>
              <li>
                <a href="mailto:support@moneypechu.com" className="text-gray-600 hover:text-[#39B54A] transition-colors">
                  தொடர்புக்கு (Contact Support)
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Statutory Regulatory Disclaimer */}
        <div className="mt-12 pt-6 border-t border-[#E5E5DF] text-xs text-gray-500 font-tamil leading-relaxed">
          <div className="flex items-start gap-2.5 p-4 rounded-xl bg-white border border-gray-200/80">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-gray-800">
                சட்டப்பூர்வ அறிவிப்பு மற்றும் முதலீட்டு எச்சரிக்கை (Statutory SEBI Disclosure):
              </p>
              <p className="mt-1 text-[11px] text-gray-500">
                பங்குச் சந்தை மற்றும் மியூச்சுவல் ஃபண்ட் முதலீடுகள் சந்தை அபாயங்களுக்கு
                உட்பட்டவை. Money Pechu தளத்தில் பகிரப்படும் அனைத்து தகவல்களும், கட்டுரைகளும்,
                வீடியோக்களும் பொதுக் கல்வி மற்றும் நிதி விழிப்புணர்வு நோக்கத்திற்காக மட்டுமே.
                எந்தவொரு பங்கையும் வாங்கவோ விற்கவோ நாங்கள் நேரடி ஆலோசனை வழங்குவதில்லை. முதலீடு
                செய்வதற்கு முன் உங்கள் பதிவு செய்யப்பட்ட நிதி ஆலோசகரிடம் (SEBI Registered
                Advisor) ஆலோசனை பெறவும்.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 pt-6 border-t border-[#E5E5DF] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {currentYear} Money Pechu (moneypechu.com). All rights reserved.</p>
          <p className="font-tamil text-gray-400">
            வடிவமைக்கப்பட்டது தமிழ் முதலீட்டாளர்களுக்காக ❤️
          </p>
        </div>
      </div>
    </footer>
  );
}
