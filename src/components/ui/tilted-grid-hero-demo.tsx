"use client";

import * as React from "react";
import { TiltedGridHero, type TiltedGridImage } from "@/components/ui/tilted-grid-hero";

// Verified reliable stock image assets (Unsplash CDN with optimized WebP/JPEG format)
const FINANCIAL_STORY_IMAGES: TiltedGridImage[] = [
  {
    src: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80",
    alt: "Stock market chart screen showing green candlestick growth",
  },
  {
    src: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=800&q=80",
    alt: "Trading desk with multiple financial analytics monitors",
  },
  {
    src: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=800&q=80",
    alt: "Gold bullion bars representing safe-haven commodity investment",
  },
  {
    src: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80",
    alt: "Financial newspapers and business journalism reports",
  },
  {
    src: "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?auto=format&fit=crop&w=800&q=80",
    alt: "Investment wealth compounding savings and coin stack growth",
  },
  {
    src: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80",
    alt: "Indian currency notes and monetary policy banking concepts",
  },
  {
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    alt: "Corporate towers and global financial stock exchange headquarters",
  },
  {
    src: "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=800&q=80",
    alt: "Digital financial technology and algorithmic trading",
  },
];

export function TiltedGridHeroDemo() {
  return (
    <TiltedGridHero
      images={FINANCIAL_STORY_IMAGES}
      className="h-[560px] w-full rounded-2xl border border-gray-200 bg-white"
    >
      <div className="relative z-10 flex h-full flex-col items-center justify-between py-12 text-center pointer-events-none">
        <div className="px-6">
          <span className="inline-block px-3 py-1 mb-3 text-xs font-bold rounded-full bg-emerald-50 text-[#39B54A] border border-emerald-200">
            Money Pechu Curved Media Stream
          </span>
          <h1 className="text-balance text-3xl font-extrabold tracking-tight text-[#0C0C0C] font-display sm:text-5xl">
            ஒவ்வொரு செய்தியும்,
            <br />
            முழுமையான நிதித் தெளிவுடன்.
          </h1>
        </div>
        <p className="max-w-md text-balance px-6 text-sm sm:text-base font-tamil text-gray-600">
          சர்வதேச மற்றும் உள்நாட்டு சந்தை நிகழ்வுகளை 3D உருளை வளைவுப் பாதையில் காட்சிப்படுத்தும் ஊடாடும் அனுபவம்.
        </p>
      </div>
    </TiltedGridHero>
  );
}

export default TiltedGridHeroDemo;
