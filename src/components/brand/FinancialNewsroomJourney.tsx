import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html } from "@react-three/drei";
import * as THREE from "three";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Building2,
  Clapperboard,
  Newspaper,
  Radio,
  Search,
} from "lucide-react";
import { articlesData, type Article } from "@/data/articles";
import { EXPLAINER_VIDEOS } from "@/data/explainer-videos";
import type { VideoData } from "@/components/brand/VideoPreviewModal";
import { FloatingMarketGlassWidget } from "@/components/brand/FloatingMarketGlassWidget";

const NEWSROOM_TAMIL = [
  {
    name: "ஆசிரியர் குழு",
    label: "01 / செய்தியகம்",
    title: "Money Pechu செய்தியகத்தின் உள்ளே.",
    description: "உங்கள் பணத்தைப் பற்றிய செய்திகளுக்குப் பின்னால் இருக்கும் மனிதர்களையும் சிந்தனைகளையும் பாருங்கள்.",
  },
  {
    name: "செய்தி மேசை",
    label: "02 / அண்மைச் செய்திகள்",
    title: "ஒவ்வொரு சந்தை மாற்றத்திற்கும் ஒரு கதை உண்டு.",
    description: "வணிகம், பொருளாதாரம், தனிநபர் நிதி பற்றிய அண்மைத் தலைப்புகளைப் பின்தொடருங்கள்.",
  },
  {
    name: "ஆய்வுத் திரைகள்",
    label: "03 / ஆய்வு",
    title: "எண்களைத் தாண்டிப் படியுங்கள்.",
    description:
      "நிறுவன முடிவுகள், கொள்கை மாற்றங்கள், உலக நிகழ்வுகள் உங்கள் நிதியை எப்படிப் பாதிக்கின்றன என்பதை அறியுங்கள்.",
  },
  {
    name: "சந்தை ஆய்வு",
    label: "04 / சந்தைப் பார்வை",
    title: "சந்தை மாற்றங்களுக்கான தெளிவான பின்னணி.",
    description: "அண்மைச் சந்தை நகர்வுகளுக்குப் பின்னால் உள்ள செய்திகளையும் ஆய்வுகளையும் பாருங்கள்.",
  },
  {
    name: "வீடியோ அரங்கம்",
    label: "05 / தமிழ் விளக்கங்கள்",
    title: "சிக்கலான நிதி, எளிய விளக்கம்.",
    description: "Money Pechu குழுவின் தமிழ் விளக்கங்களைப் பார்த்து உங்கள் நேரத்தில் கற்றுக்கொள்ளுங்கள்.",
  },
  {
    name: "விளக்க அரங்கம்",
    label: "06 / ஆசிரியர் பார்வை",
    title: "தெளிவான பார்வை. சிறந்த முடிவுகள்.",
    description: "உள்ளூர் வாழ்க்கையையும் உலகப் பொருளாதாரத்தையும் இணைக்கும் ஆசிரியர் குழுவின் பார்வை.",
  },
] as const;

const NEWSROOM_STOPS = [
  {
    name: "The editorial floor",
    label: "01 / NEWSROOM",
    title: "Inside the Money Pechu newsroom.",
    description: "A panoramic look at the people and ideas behind the stories shaping your money.",
    icon: Newspaper,
  },
  {
    name: "The news desk",
    label: "02 / LATEST STORIES",
    title: "Every market move has a story.",
    description: "Follow the latest business, economy, and personal finance headlines in Tamil.",
    icon: Radio,
  },
  {
    name: "Research screens",
    label: "03 / RESEARCH",
    title: "Read beyond the numbers.",
    description:
      "Connect company results, policy decisions, and global events to everyday finances.",
    icon: Search,
  },
  {
    name: "Market analysis",
    label: "04 / MARKET ANALYSIS",
    title: "Context for every market move.",
    description: "Explore the reporting and analysis behind the latest market developments.",
    icon: BarChart3,
  },
  {
    name: "Video production",
    label: "05 / TAMIL EXPLAINERS",
    title: "Complex finance, made clear.",
    description: "Watch Tamil explainers from the Money Pechu team and learn at your own pace.",
    icon: Clapperboard,
  },
  {
    name: "The presentation studio",
    label: "06 / EDITORIAL",
    title: "Clear perspectives. Better decisions.",
    description:
      "A final briefing from our editorial floor, connecting local lives to the wider economy.",
    icon: Building2,
  },
] as const;

const STATION_DEPTHS = [9, -2, -13, -24, -35, -46];
const STORY_SEQUENCE = [0, 2, 5, 1, 3, 4];

function StudioDesk({ x, z, width = 4 }: { x: number; z: number; width?: number }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, 0.18, 1.5]} />
        <meshStandardMaterial color="#fdfefd" roughness={0.38} />
      </mesh>
      <mesh position={[0, 0.52, -0.15]} castShadow>
        <boxGeometry args={[width - 0.3, 0.9, 0.12]} />
        <meshStandardMaterial color="#dcefe5" roughness={0.68} />
      </mesh>
      {[-width / 2 + 0.22, width / 2 - 0.22].map((legX) => (
        <mesh key={legX} position={[legX, 0.48, 0.47]} castShadow>
          <boxGeometry args={[0.12, 0.95, 0.12]} />
          <meshStandardMaterial color="#9abfa9" roughness={0.48} metalness={0.12} />
        </mesh>
      ))}
    </group>
  );
}

function StudioScreen({
  x,
  y,
  z,
  width = 2.5,
  height = 1.55,
  accent = "#39B54A",
  article,
  language,
  onOpenArticle,
}: {
  x: number;
  y: number;
  z: number;
  width?: number;
  height?: number;
  accent?: string;
  article?: Article;
  language: "ta" | "en";
  onOpenArticle: (article: Article) => void;
}) {
  const cardWidth = Math.round((width - 0.06) * 100);
  const cardHeight = Math.round((height - 0.06) * 100);

  return (
    <group position={[x, y, z]}>
      <mesh castShadow>
        <boxGeometry args={[width + 0.16, height + 0.16, 0.14]} />
        <meshStandardMaterial color="#d7e9dd" roughness={0.38} metalness={0.08} />
      </mesh>
      <mesh position={[0, 0, 0.085]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial color="#f8fdf9" emissive="#d4eadb" emissiveIntensity={0.28} />
      </mesh>
      {article ? (
        <Html
          transform
          center
          distanceFactor={100}
          position={[0, 0, 0.105]}
          style={{ pointerEvents: "auto" }}
          zIndexRange={[100, 0]}
        >
          <button
            type="button"
            onClick={() => onOpenArticle(article)}
            aria-label={`${article.category}: ${article.title}`}
            style={{ width: `${cardWidth}px`, height: `${cardHeight}px` }}
            className="group flex flex-col overflow-hidden rounded-[9px] border border-white/90 bg-white text-left shadow-[0_3px_14px_rgba(14,50,33,0.2)] outline-none transition hover:brightness-[1.03] focus-visible:ring-2 focus-visible:ring-[#39B54A]"
          >
            <span className="relative block h-[40%] w-full shrink-0 overflow-hidden bg-[#dcebe0]">
              <img
                src={article.image}
                alt={article.title}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
                }}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                className="absolute left-[4%] top-[7%] rounded-full border border-white/80 bg-white/95 px-[3%] py-[1%] font-sans font-bold uppercase tracking-[0.12em] text-[#13865C]"
                style={{ fontSize: `${Math.max(6, width * 3)}px` }}
              >
                {article.category}
              </span>
            </span>
            <span className="flex min-h-0 grow flex-col justify-between px-[4%] py-[2.5%]">
              <span
                className="truncate font-sans font-bold uppercase leading-tight tracking-[0.05em] text-[#13865C]"
                style={{ fontSize: `${Math.max(6, width * 3)}px` }}
              >
                {article.categoryTa} <span className="text-emerald-300">·</span> {article.date}
              </span>
              <span
                className="line-clamp-2 font-tamil font-extrabold leading-[1.2] text-[#173d2d]"
                style={{ fontSize: `${Math.max(8, width * 4.3)}px` }}
              >
                {article.title}
              </span>
              <span
                className="inline-flex items-center gap-[2%] font-tamil font-bold text-[#13865C]"
                style={{ fontSize: `${Math.max(6, width * 3)}px` }}
              >
                {language === "ta" ? "இந்தச் செய்தியைத் திறக்க" : "Read this story"}
                <ArrowRight className="h-[1em] w-[1em] shrink-0 transition-transform group-hover:translate-x-0.5" />
              </span>
            </span>
          </button>
        </Html>
      ) : (
        <>
          <mesh position={[-width * 0.22, height * 0.18, 0.1]}>
            <planeGeometry args={[width * 0.36, 0.08]} />
            <meshBasicMaterial color={accent} />
          </mesh>
          {[-0.22, 0, 0.22].map((offset, index) => (
            <mesh key={offset} position={[width * offset, -height * 0.16, 0.1]}>
              <planeGeometry args={[width * 0.18, height * (index === 1 ? 0.36 : 0.22)]} />
              <meshBasicMaterial color={index === 1 ? "#83c99a" : "#c2dfcc"} />
            </mesh>
          ))}
        </>
      )}
    </group>
  );
}

function StudioCamera({ x, z }: { x: number; z: number }) {
  const tripodLegs: [number, number, number][] = [
    [-0.38, -0.9, 0.26],
    [0.38, -0.9, 0.26],
    [0, -0.9, -0.46],
  ];

  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 1.5, 0]} castShadow>
        <boxGeometry args={[0.9, 0.55, 0.65]} />
        <meshStandardMaterial color="#e0eee4" roughness={0.42} metalness={0.12} />
      </mesh>
      <mesh position={[0, 1.5, 0.38]}>
        <cylinderGeometry args={[0.19, 0.19, 0.14, 24]} />
        <meshStandardMaterial color="#79b78b" roughness={0.25} metalness={0.2} />
      </mesh>
      {tripodLegs.map(([legX, legY, legZ]) => (
        <mesh
          key={`${legX}-${legZ}`}
          position={[legX, legY, legZ]}
          rotation={[0, 0, legX === 0 ? 0 : legX > 0 ? -0.24 : 0.24]}
        >
          <boxGeometry args={[0.09, 1.8, 0.09]} />
          <meshStandardMaterial color="#aac8b2" roughness={0.42} metalness={0.18} />
        </mesh>
      ))}
    </group>
  );
}

function NewsroomSet({
  progress,
  language,
  onOpenArticle,
}: {
  progress: number;
  language: "ta" | "en";
  onOpenArticle: (article: Article) => void;
}) {
  const lookAt = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera }, delta) => {
    const z = THREE.MathUtils.lerp(17, -49, progress);
    const x = Math.sin(progress * Math.PI) * 0.52;
    const y = 4.5 + Math.sin(progress * Math.PI * 2) * 0.22;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, x, 3.2, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, y, 3.2, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, z, 3.2, delta);
    lookAt.set(x * 0.45, 2.1, z - 8.5);
    camera.lookAt(lookAt);
  });

  return (
    <>
      <color attach="background" args={["#edf7f0"]} />
      <fog attach="fog" args={["#edf7f0", 37, 82]} />
      <ambientLight intensity={1.15} />
      <hemisphereLight args={["#ffffff", "#bfd9c8", 1.25]} />
      <directionalLight position={[-10, 18, 12]} intensity={2.2} castShadow />
      <pointLight position={[0, 7, 2]} intensity={7} color="#fff4d8" distance={26} />
      <pointLight position={[-8, 5, -20]} intensity={5} color="#d7f5df" distance={24} />
      <pointLight position={[8, 5, -40]} intensity={4} color="#fff8e9" distance={24} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, -18]} receiveShadow>
        <planeGeometry args={[28, 94]} />
        <meshStandardMaterial color="#dcebe0" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.01, -18]}>
        <boxGeometry args={[3.4, 0.035, 94]} />
        <meshStandardMaterial color="#f8f6ea" roughness={0.82} />
      </mesh>

      {STATION_DEPTHS.map((z, index) => (
        <group key={z}>
          <mesh position={[0, 5.65, z - 3]} castShadow>
            <boxGeometry args={[13, 0.12, 0.18]} />
            <meshStandardMaterial color="#a8cbb3" roughness={0.48} />
          </mesh>
          <mesh position={[-6.3, 2.75, z - 3]} castShadow>
            <boxGeometry args={[0.14, 5.6, 0.16]} />
            <meshStandardMaterial color="#b4d2bc" roughness={0.52} />
          </mesh>
          <mesh position={[6.3, 2.75, z - 3]} castShadow>
            <boxGeometry args={[0.14, 5.6, 0.16]} />
            <meshStandardMaterial color="#b4d2bc" roughness={0.52} />
          </mesh>
          <mesh position={[0, 5.55, z - 3]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 10.8, 20]} />
            <meshStandardMaterial
              color="#fff8dc"
              emissive="#fff0bd"
              emissiveIntensity={0.55}
              roughness={0.3}
            />
          </mesh>

          <StudioDesk x={0} z={z - 4.2} width={index === 0 ? 5.8 : 4.5} />
          <StudioScreen
            x={0}
            y={2.35}
            z={z - 3.95}
            width={index === 0 ? 3.6 : 2.9}
            height={index === 0 ? 1.9 : 1.65}
            accent={index === 3 ? "#78a980" : "#39B54A"}
            language={language}
            onOpenArticle={onOpenArticle}
          />
          <StudioDesk x={-4.1} z={z - 6.4} width={2.6} />
          <StudioScreen
            x={-4.1}
            y={2.05}
            z={z - 6.05}
            width={1.7}
            height={1.15}
            article={articlesData[index * 2] ?? articlesData[0]!}
            language={language}
            onOpenArticle={onOpenArticle}
          />
          <StudioDesk x={4.1} z={z - 6.4} width={2.6} />
          <StudioScreen
            x={4.1}
            y={2.05}
            z={z - 6.05}
            width={1.7}
            height={1.15}
            article={articlesData[index * 2 + 1] ?? articlesData[0]!}
            language={language}
            onOpenArticle={onOpenArticle}
          />

          {index === 4 && (
            <>
              <StudioCamera x={-2.8} z={z - 2} />
              <StudioCamera x={3.1} z={z - 7.2} />
              <mesh position={[0, 3.8, z - 8.4]}>
                <boxGeometry args={[8.4, 3.7, 0.22]} />
                <meshStandardMaterial color="#cae6d2" roughness={0.7} />
              </mesh>
              <mesh position={[0, 3.8, z - 8.25]}>
                <planeGeometry args={[7.7, 3.05]} />
                <meshStandardMaterial color="#f7fcf8" emissive="#ddf0e2" emissiveIntensity={0.18} />
              </mesh>
            </>
          )}
          {index === 5 && (
            <mesh position={[0, 3.7, z - 8.3]}>
              <boxGeometry args={[9.2, 3.5, 0.2]} />
              <meshStandardMaterial color="#b7dac2" roughness={0.62} />
            </mesh>
          )}
        </group>
      ))}

      <Float speed={0.65} rotationIntensity={0.025} floatIntensity={0.07}>
        <mesh position={[0, 6.4, -14]}>
          <torusGeometry args={[1.15, 0.035, 10, 56]} />
          <meshStandardMaterial color="#98c9a5" emissive="#9bd1a9" emissiveIntensity={0.26} />
        </mesh>
      </Float>
    </>
  );
}

interface FinancialNewsroomJourneyProps {
  onOpenArticle: (article: Article) => void;
  onOpenVideo: (video: VideoData) => void;
  language: "ta" | "en";
  onOpenMarket: () => void;
}

export function FinancialNewsroomJourney({
  onOpenArticle,
  onOpenVideo,
  language,
  onOpenMarket,
}: FinancialNewsroomJourneyProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const activeIndex = Math.min(
    NEWSROOM_STOPS.length - 1,
    Math.floor(progress * NEWSROOM_STOPS.length),
  );
  const active = NEWSROOM_STOPS[activeIndex]!;
  const localized = NEWSROOM_TAMIL[activeIndex]!;
  const title = language === "ta" ? localized.title : active.title;
  const description = language === "ta" ? localized.description : active.description;
  const ActiveIcon = active.icon;
  const article = articlesData[STORY_SEQUENCE[activeIndex]!]!;
  const featuredVideo = EXPLAINER_VIDEOS[0]!;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const element = sectionRef.current;
        if (!element) return;
        const distance = Math.max(1, element.offsetHeight - window.innerHeight);
        const next = THREE.MathUtils.clamp(
          -element.getBoundingClientRect().top / distance,
          0,
          0.999,
        );
        setProgress(next);
      });
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();

    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener("change", syncMotion);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[600vh] bg-[#edf7f0]"
      aria-label="Money Pechu financial newsroom tour"
    >
      <div className="sticky top-[130px] h-[calc(100svh-130px)] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_8%,#ffffff_0%,#edf7f0_55%,#dcefe2_100%)]" />
        <Canvas
          className="!absolute inset-0"
          dpr={[1, 1.5]}
          camera={{ position: [0, 4.5, 17], fov: 43, near: 0.1, far: 110 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          shadows
        >
          <NewsroomSet
            progress={reducedMotion ? activeIndex / (NEWSROOM_STOPS.length - 1) : progress}
            language={language}
            onOpenArticle={onOpenArticle}
          />
        </Canvas>

        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 mx-auto flex max-w-7xl items-center justify-between px-5 pt-5 sm:px-8 lg:px-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/85 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#13865C] shadow-sm backdrop-blur-md sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-[#39B54A] shadow-[0_0_14px_#39B54A]" />
            Money Pechu <span className="hidden sm:inline">· Financial newsroom</span>
          </div>
          <div className="rounded-full border border-white/90 bg-white/75 px-3 py-1.5 font-mono text-[10px] font-semibold text-[#305e4a] shadow-sm backdrop-blur-md sm:text-xs">
            {String(activeIndex + 1).padStart(2, "0")}{" "}
            <span className="text-emerald-700/50">/ 06</span>
          </div>
        </div>

        <div className="absolute right-3 top-[4.25rem] z-20 max-w-[calc(100%-1.5rem)] sm:bottom-28 sm:right-4 sm:top-auto lg:right-12">
          <FloatingMarketGlassWidget placement="embedded" onOpenMarketModal={onOpenMarket} />
        </div>

        <div
          key={activeIndex}
          className="absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-7xl items-end px-4 pb-8 sm:px-8 sm:pb-10 lg:px-12"
        >
          <div className="max-w-[24rem] animate-in fade-in slide-in-from-bottom-3 rounded-[24px] border border-white/90 bg-white/90 p-4 shadow-[0_24px_90px_rgba(34,94,65,0.2)] backdrop-blur-xl duration-500 sm:rounded-[28px] sm:p-7">
            <div className="mb-4 flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-50 text-[#13865C] ring-1 ring-emerald-100">
                <ActiveIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.19em] text-[#13865C]">
                  {language === "ta" ? localized.label : active.label}
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-500">
                  {language === "ta" ? localized.name : active.name}
                </p>
              </div>
            </div>
            {activeIndex === 0 && (
              <p className="mb-2 text-[9px] font-bold leading-relaxed text-[#9a7849] sm:text-[11px] sm:uppercase sm:tracking-[0.2em]">
                {language === "ta"
                  ? "உங்கள் பணத்தைப் பற்றிய செய்திகளின் பின்னணி"
                  : "A closer look at the stories behind your money"}
              </p>
            )}
            <h1 className="hero-story-title max-w-lg font-tamil text-[1.45rem] font-extrabold text-[#173d2d] sm:text-3xl lg:text-4xl">
              {title}
            </h1>
            <p className="mt-2 max-w-md font-tamil text-[13px] leading-[1.65] text-slate-600 sm:mt-3 sm:text-base sm:leading-relaxed">
              {description}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-3">
              <button
                type="button"
                onClick={() => onOpenArticle(article)}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#13865C] px-3 text-xs font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#0f704c] sm:px-4 sm:text-sm"
              >
                {language === "ta" ? "செய்தியைப் படிக்க" : "Read the story"}{" "}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenArticle(article)}
                className="inline-flex min-h-11 items-center rounded-xl border border-emerald-200 bg-white/80 px-3 text-[11px] font-bold text-[#13865C] sm:hidden"
              >
                {language === "ta" ? "இந்தச் செய்தியைத் திறக்க" : "Open this story"}
              </button>
              {activeIndex === 0 && (
                <span className="hidden items-center gap-1.5 text-xs font-medium text-slate-500 sm:inline-flex">
                  <ArrowDown className="h-3.5 w-3.5" /> Scroll to explore
                </span>
              )}
            </div>
          </div>
          <div className="mb-1 ml-auto hidden max-w-[190px] text-right text-[10px] font-semibold uppercase leading-relaxed tracking-[0.16em] text-[#367259] drop-shadow-sm md:block">
            Six rooms · One connected newsroom
          </div>
        </div>

        <div
          key={`panel-${activeIndex}`}
          className="absolute right-4 top-6 z-10 hidden w-[min(20rem,calc(100%-2rem))] animate-in fade-in slide-in-from-right-3 duration-500 sm:right-8 sm:top-6 sm:block md:right-[max(2rem,calc((100vw-80rem)/2))] md:top-6"
        >
          {activeIndex === 4 ? (
            <article className="group overflow-hidden rounded-[24px] border border-white/90 bg-white/90 p-3 shadow-[0_20px_70px_rgba(34,94,65,0.2)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_90px_rgba(34,94,65,0.26)]">
              <div className="relative aspect-[2.5] overflow-hidden rounded-[17px] bg-[#e6f3e9]">
                <img
                  src={featuredVideo.thumbnail}
                  alt={featuredVideo.titleTa}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
                  }}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full border border-white/80 bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#13865C]">
                  Tamil explainer
                </span>
                <button
                  type="button"
                  onClick={() => onOpenVideo(featuredVideo)}
                  aria-label={`Preview ${featuredVideo.titleEn}`}
                  className="absolute inset-0 grid place-items-center bg-[#173d2d]/5 transition hover:bg-[#173d2d]/15"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-white/80 bg-white/95 text-[#13865C] shadow-lg transition group-hover:scale-110">
                    <span className="ml-0.5 border-y-[7px] border-y-transparent border-l-[11px] border-l-current" />
                  </span>
                </button>
              </div>
              <div className="px-2 pb-2 pt-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#13865C]">
                  {featuredVideo.channel}
                </p>
                <h2 className="mt-1 line-clamp-2 font-tamil text-sm font-bold leading-snug text-[#173d2d]">
                  {featuredVideo.titleTa}
                </h2>
                <div className="mt-3 flex items-center justify-between gap-3 border-t border-emerald-100 pt-3">
                  <button
                    type="button"
                    onClick={() => onOpenVideo(featuredVideo)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#13865C] transition hover:gap-2.5"
                  >
                    Preview <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href="https://www.youtube.com/@MoneyPechu/videos"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500 transition hover:text-[#13865C]"
                  >
                    More videos <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </article>
          ) : (
            <button
              type="button"
              onClick={() => onOpenArticle(article)}
              className="group block w-full overflow-hidden rounded-[24px] border border-white/90 bg-white/90 p-3 text-left shadow-[0_20px_70px_rgba(34,94,65,0.2)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_90px_rgba(34,94,65,0.26)]"
            >
              <div className="relative aspect-[2.5] overflow-hidden rounded-[17px] bg-[#e6f3e9]">
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.src = "/site-assets/dad2b653c52d6531.webp";
                  }}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full border border-white/80 bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#13865C]">
                  {article.category}
                </span>
              </div>
              <div className="px-2 pb-2 pt-3">
                <p className="truncate text-[10px] font-bold uppercase tracking-[0.18em] text-[#13865C]">
                  {article.categoryTa} <span className="px-1 text-emerald-300">·</span>{" "}
                  {article.date}
                </p>
                <h2 className="mt-1 line-clamp-2 font-tamil text-sm font-bold leading-snug text-[#173d2d] transition-colors group-hover:text-[#13865C]">
                  {article.title}
                </h2>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#13865C]">
                  {language === "ta" ? "இந்தச் செய்தியைத் திறக்க" : "Open this story"}{" "}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </button>
          )}
        </div>

        <div
          className="absolute bottom-0 left-0 z-20 h-1 w-full bg-emerald-100/70"
          aria-hidden="true"
        >
          <div
            className="h-full bg-[#39B54A] shadow-[0_0_10px_#39B54A]"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>
    </section>
  );
}
