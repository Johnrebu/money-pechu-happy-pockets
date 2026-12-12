import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Coins, Film } from "lucide-react";
import { cn } from "@/lib/utils";

const Scroll3DShowcase = lazy(() =>
  import("@/components/brand/Scroll3DShowcase").then((module) => ({
    default: module.Scroll3DShowcase,
  })),
);
const Viewer360 = lazy(() =>
  import("@/components/brand/Viewer360").then((module) => ({ default: module.Viewer360 })),
);

type ShowcaseTab = "motion" | "inspection";

export function TabbedFinancialShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("motion");

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-y border-[#E5E5DF] bg-[#FAF8F5] py-12 sm:py-16"
      aria-labelledby="financial-showcase-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#13865C]">
              Explore in 3D · 360°
            </p>
            <h2
              id="financial-showcase-title"
              className="mt-2 text-2xl font-extrabold tracking-tight text-[#173d2d] sm:text-3xl"
            >
              A closer look at money
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Follow the 3D story, or switch to inspect a gold coin and books up close.
            </p>
          </div>
          <div
            role="tablist"
            aria-label="3D financial showcase views"
            className="inline-flex w-fit items-center gap-1 rounded-2xl border border-[#DCE7DC] bg-white p-1.5 shadow-sm"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "motion"}
              onClick={() => setActiveTab("motion")}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition sm:px-4 sm:text-sm",
                activeTab === "motion"
                  ? "bg-[#13865C] text-white shadow-sm"
                  : "text-slate-600 hover:bg-emerald-50 hover:text-[#13865C]",
              )}
            >
              <Film className="h-4 w-4" /> 3D motion
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "inspection"}
              onClick={() => setActiveTab("inspection")}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition sm:px-4 sm:text-sm",
                activeTab === "inspection"
                  ? "bg-[#13865C] text-white shadow-sm"
                  : "text-slate-600 hover:bg-emerald-50 hover:text-[#13865C]",
              )}
            >
              <Coins className="h-4 w-4" /> 360° inspection
            </button>
          </div>
        </div>

        <div role="tabpanel" className="min-h-[280px] sm:min-h-[65vh]">
          {!hasEntered ? (
            <div className="grid min-h-[280px] place-items-center rounded-3xl border border-emerald-100 bg-[radial-gradient(ellipse_at_50%_40%,#ffffff_0%,#edf7f0_75%)] sm:min-h-[65vh]">
              <span className="rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-xs font-semibold text-[#13865C]">
                3D showcase loads as you approach
              </span>
            </div>
          ) : (
            <Suspense
              fallback={
                <div className="grid min-h-[280px] place-items-center rounded-3xl border border-emerald-100 bg-white text-sm font-semibold text-[#13865C] sm:min-h-[65vh]">
                  Preparing the 3D showcase…
                </div>
              }
            >
              {activeTab === "motion" ? (
                <Scroll3DShowcase
                  videoUrl="/videos/turntable.mp4"
                  initialViewMode={
                    typeof window !== "undefined" &&
                    window.matchMedia("(max-width: 640px), (prefers-reduced-motion: reduce)")
                      .matches
                      ? "exploded"
                      : "video"
                  }
                />
              ) : (
                <Viewer360 initialMode="coin" />
              )}
            </Suspense>
          )}
        </div>
      </div>
    </section>
  );
}
