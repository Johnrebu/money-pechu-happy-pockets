import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Billboard, Float, Html, Line } from "@react-three/drei";
import * as THREE from "three";
import {
  ArrowDown,
  ArrowRight,
  Building2,
  Factory,
  Globe2,
  Home,
  Landmark,
  TrendingUp,
} from "lucide-react";

const stops = [
  {
    name: "The neighbourhood",
    eyebrow: "01 / EVERYDAY MONEY",
    title: "It starts at home.",
    copy: "A monthly budget, an emergency fund, a first SIP. Small decisions give a household room to breathe and grow.",
    icon: Home,
    color: "#69ba78",
    z: 12,
  },
  {
    name: "The bank district",
    eyebrow: "02 / SAVING & CREDIT",
    title: "Trust moves money.",
    copy: "Banks connect the savings of millions to the loans that help people buy a home, study, and build a future.",
    icon: Landmark,
    color: "#13865c",
    z: 1,
  },
  {
    name: "The business quarter",
    eyebrow: "03 / BUSINESSES",
    title: "Ideas become livelihoods.",
    copy: "From a family shop to a growing company, working capital and clear cash flow turn effort into lasting value.",
    icon: Building2,
    color: "#318e76",
    z: -10,
  },
  {
    name: "The factory belt",
    eyebrow: "04 / INDUSTRY & JOBS",
    title: "Making things moves us forward.",
    copy: "Factories turn investment into products, skilled jobs, and supply chains that reach every corner of the country.",
    icon: Factory,
    color: "#c78b43",
    z: -21,
  },
  {
    name: "The exchange",
    eyebrow: "05 / MARKETS & INVESTING",
    title: "Markets price tomorrow.",
    copy: "The stock exchange brings companies and investors together. Patient investing lets people share in that progress.",
    icon: TrendingUp,
    color: "#16855b",
    z: -32,
  },
  {
    name: "The wider world",
    eyebrow: "06 / THE GLOBAL ECONOMY",
    title: "Every local story connects.",
    copy: "Trade, technology, currencies, and energy link Indian households to a world of opportunity and change.",
    icon: Globe2,
    color: "#347e93",
    z: -43,
  },
];

function Tree({ x, z, scale = 1 }: { x: number; z: number; scale?: number }) {
  return (
    <group position={[x, 0, z]} scale={scale}>
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.18, 1, 7]} />
        <meshStandardMaterial color="#98704e" />
      </mesh>
      <mesh position={[0, 1.35, 0]} castShadow>
        <dodecahedronGeometry args={[0.9, 1]} />
        <meshStandardMaterial color="#6fae72" roughness={0.9} />
      </mesh>
      <mesh position={[0.43, 1.08, 0.12]} castShadow>
        <dodecahedronGeometry args={[0.52, 1]} />
        <meshStandardMaterial color="#8bc17c" roughness={0.95} />
      </mesh>
    </group>
  );
}

function House({ x, z, color }: { x: number; z: number; color: string }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 1, 0]} castShadow>
        <boxGeometry args={[3.8, 2, 3.4]} />
        <meshStandardMaterial color={color} roughness={0.86} />
      </mesh>
      <mesh position={[0, 2.35, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[2.8, 1.35, 4]} />
        <meshStandardMaterial color="#b96b50" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.68, 1.72]}>
        <boxGeometry args={[0.72, 1.36, 0.08]} />
        <meshStandardMaterial color="#856348" />
      </mesh>
      {[-1.15, 1.15].map((wx) => (
        <mesh key={wx} position={[wx, 1.25, 1.73]}>
          <boxGeometry args={[0.7, 0.62, 0.08]} />
          <meshStandardMaterial color="#b8e1d4" />
        </mesh>
      ))}
    </group>
  );
}

function Building({
  x,
  z,
  width,
  height,
  color,
  windows = true,
}: {
  x: number;
  z: number;
  width: number;
  height: number;
  color: string;
  windows?: boolean;
}) {
  const windowRows = Math.floor(height / 1.15);
  const windowCols = Math.max(2, Math.floor(width / 0.9));
  return (
    <group position={[x, height / 2, z]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[width, height, 3.4]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.12} />
      </mesh>
      {windows &&
        Array.from({ length: windowRows * windowCols }, (_, i) => {
          const col = i % windowCols;
          const row = Math.floor(i / windowCols);
          const wx = (col - (windowCols - 1) / 2) * (width / windowCols);
          const wy = -height / 2 + 0.75 + row * 1.15;
          return (
            <mesh key={i} position={[wx, wy, 1.73]}>
              <boxGeometry args={[0.38, 0.52, 0.045]} />
              <meshStandardMaterial
                color={row % 3 === 0 ? "#d8eee6" : "#add5ca"}
                emissive="#a6cfc2"
                emissiveIntensity={0.12}
              />
            </mesh>
          );
        })}
      <mesh position={[0, height / 2 + 0.18, 0]}>
        <boxGeometry args={[width + 0.4, 0.3, 3.7]} />
        <meshStandardMaterial color="#f8faf4" roughness={0.45} />
      </mesh>
    </group>
  );
}

function GlobeLandmark({ z }: { z: number }) {
  return (
    <group position={[0, 5.2, z]}>
      <Float speed={0.8} rotationIntensity={0.08} floatIntensity={0.15}>
        <mesh>
          <sphereGeometry args={[2.3, 36, 24]} />
          <meshStandardMaterial color="#a8d9cf" roughness={0.52} metalness={0.05} />
        </mesh>
        <mesh rotation={[0.3, 0.4, 0.1]}>
          <torusGeometry args={[2.8, 0.035, 8, 96]} />
          <meshStandardMaterial color="#43a87b" emissive="#43a87b" emissiveIntensity={0.28} />
        </mesh>
        <mesh rotation={[0.8, -0.2, 0.3]}>
          <torusGeometry args={[3.15, 0.025, 8, 96]} />
          <meshStandardMaterial color="#d6a25b" />
        </mesh>
        <Billboard position={[0, -3.3, 0]}>
          <Html center distanceFactor={14} occlude={false}>
            <div className="rounded-full border border-emerald-200 bg-white/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-800 shadow-sm whitespace-nowrap">
              One connected world
            </div>
          </Html>
        </Billboard>
      </Float>
    </group>
  );
}

function CityWorld({ progress }: { progress: number }) {
  const cameraTarget = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera }, delta) => {
    const from = 17;
    const to = -46;
    const targetZ = THREE.MathUtils.lerp(from, to, progress);
    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      Math.sin(progress * Math.PI) * 0.5,
      3.8,
      delta,
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      4.8 + Math.sin(progress * Math.PI * 2) * 0.25,
      3.8,
      delta,
    );
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 3.8, delta);
    cameraTarget.set(camera.position.x * 0.28, 2.15, targetZ - 9);
    camera.lookAt(cameraTarget);
  });

  return (
    <>
      <color attach="background" args={["#eaf4ed"]} />
      <fog attach="fog" args={["#eaf4ed", 36, 90]} />
      <ambientLight intensity={1.15} />
      <hemisphereLight args={["#f8fff9", "#b9d1bd", 1.05]} />
      <directionalLight
        position={[-12, 22, 12]}
        intensity={2.1}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, -17]} receiveShadow>
        <planeGeometry args={[42, 92]} />
        <meshStandardMaterial color="#dce8d9" roughness={1} />
      </mesh>
      <mesh position={[0, 0.02, -17]}>
        <boxGeometry args={[5.4, 0.08, 92]} />
        <meshStandardMaterial color="#c8d5c8" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.08, -17]}>
        <boxGeometry args={[3.1, 0.09, 92]} />
        <meshStandardMaterial color="#f7f5e9" roughness={0.9} />
      </mesh>
      <mesh position={[-3.2, 0.02, -17]}>
        <boxGeometry args={[0.18, 0.05, 92]} />
        <meshStandardMaterial color="#e9bb61" />
      </mesh>
      <mesh position={[3.2, 0.02, -17]}>
        <boxGeometry args={[0.18, 0.05, 92]} />
        <meshStandardMaterial color="#e9bb61" />
      </mesh>
      {Array.from({ length: 14 }, (_, i) => (
        <group key={i} position={[0, 0, 15 - i * 6.2]}>
          <Tree x={-5.2} z={0} scale={0.8 + (i % 3) * 0.12} />
          <Tree x={5.4} z={-2.2} scale={0.7 + (i % 2) * 0.2} />
        </group>
      ))}

      <House x={-5.3} z={12} color="#f4e2c4" />
      <House x={5.8} z={8} color="#e7f0d9" />
      <House x={-6.2} z={3} color="#f3d7ba" />
      <Building x={-7.2} z={1} width={5.4} height={10} color="#f7faf3" windows={false} />
      {[-8.9, -7.2, -5.5, -3.8].map((x) => (
        <mesh key={x} position={[x, 1.5, 2.75]}>
          <cylinderGeometry args={[0.18, 0.18, 3, 12]} />
          <meshStandardMaterial color="#c49a61" />
        </mesh>
      ))}
      <Building x={6.4} z={-1} width={5.3} height={9} color="#b9d8ce" />
      <Building x={-6.7} z={-10} width={5.8} height={14} color="#d2e6dc" />
      <Building x={6.7} z={-12} width={6.4} height={18} color="#aacfc3" />
      <Building x={-7} z={-20} width={8} height={8} color="#e6d2ad" windows={false} />
      <mesh position={[-7, 6.7, -21]} castShadow>
        <cylinderGeometry args={[0.45, 0.7, 5.5, 12]} />
        <meshStandardMaterial color="#d5e6d7" />
      </mesh>
      <mesh position={[6.6, 3, -22]} castShadow>
        <boxGeometry args={[7, 6, 5]} />
        <meshStandardMaterial color="#f4f7ef" roughness={0.5} />
      </mesh>
      <mesh position={[6.6, 6.1, -22]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <boxGeometry args={[5.3, 1, 5.3]} />
        <meshStandardMaterial color="#c49258" roughness={0.7} />
      </mesh>
      <Building x={-6.8} z={-33} width={6} height={19} color="#e8f2e8" />
      <Building x={7} z={-33} width={7.2} height={24} color="#a9d2c6" />
      <group position={[-6.8, 0, -33]}>
        <mesh position={[0, 10.3, 0]}>
          <boxGeometry args={[7, 0.4, 4.1]} />
          <meshStandardMaterial color="#19875f" />
        </mesh>
        {[-2.4, -0.8, 0.8, 2.4].map((x) => (
          <mesh key={x} position={[x, 6.8, 2]}>
            <cylinderGeometry args={[0.2, 0.25, 7, 12]} />
            <meshStandardMaterial color="#d5e8db" />
          </mesh>
        ))}
      </group>
      <Building x={-7} z={-43} width={6} height={15} color="#c0dcd4" />
      <Building x={7} z={-44} width={7} height={18} color="#dcebe2" />
      <GlobeLandmark z={-48} />
      <Line
        points={[
          [-12, 0.04, 15],
          [-12, 0.04, -60],
        ]}
        color="#d3dfd1"
        lineWidth={1}
      />
    </>
  );
}

export function FinancialCityJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const activeIndex = Math.min(stops.length - 1, Math.floor(progress * stops.length));
  const active = stops[activeIndex];
  const ActiveIcon = active.icon;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const distance = Math.max(1, el.offsetHeight - window.innerHeight);
        setProgress(THREE.MathUtils.clamp(-rect.top / distance, 0, 0.999));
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
      className="relative h-[600vh] bg-[#edf5ef]"
      aria-label="A journey through India's financial city"
    >
      <div className="sticky top-0 h-[100svh] min-h-[620px] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_12%,#ffffff_0%,#edf5ef_50%,#d8e8dc_100%)]" />
        <Canvas
          className="!absolute inset-0"
          dpr={[1, 1.5]}
          camera={{ position: [0, 4.8, 17], fov: 43, near: 0.1, far: 120 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          shadows
        >
          <CityWorld progress={reducedMotion ? activeIndex / (stops.length - 1) : progress} />
        </Canvas>

        <div className="absolute inset-x-0 top-0 z-10 mx-auto flex max-w-7xl items-center justify-between px-5 pt-5 sm:px-8 lg:px-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/80 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#13865C] shadow-sm backdrop-blur-md sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-[#39B54A] shadow-[0_0_14px_#39B54A]" />
            Money Pechu presents <span className="hidden sm:inline">· The living economy</span>
          </div>
          <div className="rounded-full border border-white/80 bg-white/65 px-3 py-1.5 font-mono text-[10px] font-semibold text-[#305e4a] backdrop-blur-md sm:text-xs">
            {String(activeIndex + 1).padStart(2, "0")}{" "}
            <span className="text-emerald-700/50">/ 06</span>
          </div>
        </div>

        <div
          key={activeIndex}
          className="absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-7xl items-end px-4 pb-7 sm:px-8 sm:pb-10 lg:px-12"
        >
          <div className="max-w-xl animate-in fade-in slide-in-from-bottom-3 duration-500 rounded-[28px] border border-white/90 bg-white/85 p-5 shadow-[0_24px_90px_rgba(34,94,65,0.18)] backdrop-blur-xl sm:p-7">
            <div className="mb-4 flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-50 text-[#13865C] ring-1 ring-emerald-100">
                <ActiveIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.19em] text-[#13865C]">
                  {active.eyebrow}
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-500">{active.name}</p>
              </div>
            </div>
            {activeIndex === 0 && (
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#9a7849]">
                A small world. A big picture.
              </p>
            )}
            <h1 className="max-w-lg text-3xl font-extrabold leading-[1.04] tracking-[-0.045em] text-[#173d2d] sm:text-4xl lg:text-5xl">
              {activeIndex === 0 ? "Money moves us all." : active.title}
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
              {activeIndex === 0
                ? "Travel through the living financial world—from the decisions made at home to the forces shaping the global economy."
                : active.copy}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#financial-tools"
                className="inline-flex items-center gap-2 rounded-xl bg-[#13865C] px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#0f704c] sm:text-sm"
              >
                Explore your money <ArrowRight className="h-4 w-4" />
              </a>
              {activeIndex === 0 && (
                <span className="hidden items-center gap-1.5 text-xs font-medium text-slate-500 sm:inline-flex">
                  <ArrowDown className="h-3.5 w-3.5" /> Scroll to explore
                </span>
              )}
            </div>
          </div>
          <div className="mb-1 ml-auto hidden max-w-[210px] text-right text-[10px] font-semibold uppercase leading-relaxed tracking-[0.17em] text-[#367259] drop-shadow-sm md:block">
            Six stops · One connected story
          </div>
        </div>

        <div
          className="absolute bottom-0 left-0 z-20 h-1 bg-emerald-100/70"
          style={{ width: "100%" }}
          aria-hidden="true"
        >
          <div
            className="h-full bg-[#39B54A] shadow-[0_0_10px_#39B54A]"
            style={{ width: `${Math.min(100, progress * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}
