"use client";

import React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { FrostedFolderLookbook, type FolderSheet } from "@/components/ui/frosted-folder-lookbook";

export const Route = createFileRoute("/frosted-folder")({
  component: FrostedFolderDemoPage,
});

// Sample sheets using Unsplash placeholder images
const sampleSheets: FolderSheet[] = [
  {
    image: "https://images.unsplash.com/photo-1612831455542-3cd0fd6c6c31?auto=format&fit=crop&w=400&q=80",
    alt: "Financial chart",
    code: "Look 01",
    title: "Market Overview",
    detail: "Key trends and data insights",
  },
  {
    image: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=400&q=80",
    alt: "Gold bars",
    code: "Look 02",
    title: "Gold Performance",
    detail: "Gold price movements",
  },
  {
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80",
    alt: "Stock market ticker",
    code: "Look 03",
    title: "Stocks Rally",
    detail: "Top gaining stocks",
  },
  {
    image: "https://images.unsplash.com/photo-1600195077072-3e8ee9b1eb39?auto=format&fit=crop&w=400&q=80",
    alt: "Currency exchange",
    code: "Look 04",
    title: "Forex Highlights",
    detail: "USD/INR trends",
  },
];

export default function FrostedFolderDemoPage() {
  return (
    <section className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-8">
      <FrostedFolderLookbook
        title="Financial Snapshots"
        subtitle="Quarterly Market Insights"
        line="2024 Q2 • Tamil Finance"
        footer="Money Pechu"
        wordmark="MoneyPeChu"
        sheets={sampleSheets}
        background="#111"
        tint="rgba(255,255,255,0.12)"
        paper="rgba(255,255,255,0.9)"
      />
    </section>
  );
}
