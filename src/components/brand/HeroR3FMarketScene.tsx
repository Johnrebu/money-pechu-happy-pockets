import React, { useRef, useMemo, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three-stdlib";
import { TrendingUp, TrendingDown, Sparkles } from "lucide-react";
import {
  usePrefersReducedMotion,
  useWebGLSupport,
  useIsMobileViewport,
  useInViewport,
} from "@/hooks/useVisualEffects";

interface MarketBarSpec {
  x: number;
  baseHeight: number;
  isBull: boolean;
  phase: number;
}

const MARKET_BARS: MarketBarSpec[] = [
  { x: -1.65, baseHeight: 0.92, isBull: false, phase: 0.2 },
  { x: -1.1, baseHeight: 1.38, isBull: true, phase: 0.8 },
  { x: -0.55, baseHeight: 1.12, isBull: false, phase: 1.4 },
  { x: 0.0, baseHeight: 1.88, isBull: true, phase: 2.0 },
  { x: 0.55, baseHeight: 2.28, isBull: true, phase: 2.6 },
  { x: 1.1, baseHeight: 1.92, isBull: false, phase: 3.1 },
  { x: 1.65, baseHeight: 2.75, isBull: true, phase: 3.8 },
];

function FinancialSculpture({
  sentiment,
  pointer,
}: {
  sentiment: "bull" | "bear";
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const barMeshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const wickMeshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const ringRef = useRef<THREE.Mesh>(null);
  const apexRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const {
    barGeo,
    wickGeo,
    bullMat,
    bearMat,
    goldMat,
    platinumMat,
    ringGeo,
    particleGeo,
    particleMat,
    curveGeo,
    apexGeo,
  } = useMemo(() => {
    // Chamfered architectural crystal pillar instead of sharp plastic box
    const bGeo = new RoundedBoxGeometry(0.34, 1, 0.34, 4, 0.055);
    const wGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.35, 12);

    // Emerald crystal glass material
    const bMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#10B981"),
      emissive: new THREE.Color("#064E3B"),
      emissiveIntensity: 0.35,
      roughness: 0.14,
      metalness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 0.95,
    });

    // Smoked ruby-obsidian crystal material
    const rMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#E11D48"),
      emissive: new THREE.Color("#4C0519"),
      emissiveIntensity: 0.35,
      roughness: 0.18,
      metalness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
    });

    // Brushed 24K Gold metallic material
    const gMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#E5B84B"),
      emissive: new THREE.Color("#78550A"),
      emissiveIntensity: 0.18,
      roughness: 0.18,
      metalness: 0.92,
      clearcoat: 0.6,
      clearcoatRoughness: 0.15,
    });

    // Brushed Titanium / Platinum accent
    const pMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#94A3B8"),
      roughness: 0.28,
      metalness: 0.85,
    });

    // Orbital market ring
    const rgGeo = new THREE.TorusGeometry(2.25, 0.014, 16, 96);

    // Subtle floating gold dust motes
    const count = 42;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 5.2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 3.8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2.4;
    }
    const ptGeo = new THREE.BufferGeometry();
    ptGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const ptMat = new THREE.PointsMaterial({
      color: new THREE.Color("#E5B84B"),
      size: 0.045,
      transparent: true,
      opacity: 0.6,
    });

    // Smooth sweeping gold trajectory ribbon
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.85, -0.72, 0.44),
      new THREE.Vector3(-0.75, -0.14, 0.48),
      new THREE.Vector3(0.35, 0.48, 0.52),
      new THREE.Vector3(1.62, 1.44, 0.54),
    ]);
    const cGeo = new THREE.TubeGeometry(curve, 48, 0.036, 16, false);
    const aGeo = new THREE.OctahedronGeometry(0.15, 0);

    return {
      barGeo: bGeo,
      wickGeo: wGeo,
      bullMat: bMat,
      bearMat: rMat,
      goldMat: gMat,
      platinumMat: pMat,
      ringGeo: rgGeo,
      particleGeo: ptGeo,
      particleMat: ptMat,
      curveGeo: cGeo,
      apexGeo: aGeo,
    };
  }, []);

  useEffect(() => {
    return () => {
      barGeo.dispose();
      wickGeo.dispose();
      bullMat.dispose();
      bearMat.dispose();
      goldMat.dispose();
      platinumMat.dispose();
      ringGeo.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      curveGeo.dispose();
      apexGeo.dispose();
    };
  }, [
    barGeo,
    wickGeo,
    bullMat,
    bearMat,
    goldMat,
    platinumMat,
    ringGeo,
    particleGeo,
    particleMat,
    curveGeo,
    apexGeo,
  ]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      const targetRotY = pointer.current.x * 0.32 + Math.sin(t * 0.35) * 0.08;
      const targetRotX = -pointer.current.y * 0.16 + 0.06;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        Math.min(1, delta * 4),
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 4),
      );
    }

    barMeshRefs.current.forEach((mesh, idx) => {
      const spec = MARKET_BARS[idx];
      if (!mesh || !spec) return;
      const sentimentFactor = sentiment === "bull" ? 1.0 : spec.isBull ? 0.72 : 1.24;
      const pulse = 1 + Math.sin(t * 1.25 + spec.phase) * 0.045;
      const h = spec.baseHeight * sentimentFactor * pulse;
      mesh.scale.y = THREE.MathUtils.lerp(mesh.scale.y, h, Math.min(1, delta * 5));
      mesh.position.y = -1.2 + mesh.scale.y * 0.5;

      const wick = wickMeshRefs.current[idx];
      if (wick) {
        wick.position.y = -1.2 + mesh.scale.y + 0.14;
      }
    });

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.12;
    }
    if (apexRef.current) {
      apexRef.current.rotation.y = t * 1.1;
      apexRef.current.rotation.z = Math.sin(t * 1.5) * 0.15;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.04;
      particlesRef.current.position.y = Math.sin(t * 0.6) * 0.06;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 7, 5]} intensity={1.8} color="#FFFBEB" />
      <directionalLight
        position={[-4, 3, -2]}
        intensity={0.95}
        color={sentiment === "bull" ? "#10B981" : "#F43F5E"}
      />
      <pointLight position={[0, 1.8, 2.2]} intensity={0.9} color="#E5B84B" />
      <Environment preset="studio" />

      <group ref={groupRef} position={[0, -0.05, 0]}>
        {/* Chamfered Crystal Market Pillars + Metallic Wicks */}
        {MARKET_BARS.map((bar, idx) => (
          <group key={bar.x}>
            <mesh
              ref={(el) => {
                barMeshRefs.current[idx] = el;
              }}
              geometry={barGeo}
              material={bar.isBull ? bullMat : bearMat}
              position={[bar.x, -1.2 + bar.baseHeight * 0.5, 0]}
              scale={[1, bar.baseHeight, 1]}
            />
            <mesh
              ref={(el) => {
                wickMeshRefs.current[idx] = el;
              }}
              geometry={wickGeo}
              material={bar.isBull ? goldMat : platinumMat}
              position={[bar.x, -1.2 + bar.baseHeight + 0.14, 0]}
            />
          </group>
        ))}

        {/* Sweeping 24K Gold Trajectory & Faceted Apex Jewel */}
        <Float speed={1.5} rotationIntensity={0.04} floatIntensity={0.14}>
          <group>
            <mesh geometry={curveGeo} material={goldMat} />
            <mesh
              ref={apexRef}
              geometry={apexGeo}
              material={goldMat}
              position={[1.66, 1.48, 0.54]}
            />
          </group>
        </Float>

        {/* Orbital Gold Halo Ring */}
        <mesh
          ref={ringRef}
          geometry={ringGeo}
          material={goldMat}
          position={[0, 0.05, -0.25]}
          rotation={[Math.PI / 2.6, 0.12, 0]}
        />

        {/* Obsidian Architectural Pedestal */}
        <mesh position={[0, -1.26, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[4.8, 2.1]} />
          <meshStandardMaterial color="#0A1713" metalness={0.75} roughness={0.28} />
        </mesh>

        <ContactShadows position={[0, -1.24, 0]} opacity={0.55} scale={6} blur={2.2} far={3} />
      </group>

      <points ref={particlesRef} geometry={particleGeo} material={particleMat} />
    </>
  );
}

function CameraRig({ pointer }: { pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  const { camera } = useThree();
  useFrame((_, delta) => {
    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      pointer.current.x * 0.42,
      Math.min(1, delta * 3),
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      0.32 + pointer.current.y * 0.22,
      Math.min(1, delta * 3),
    );
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/**
 * Refined Obsidian & Gold CSS/SVG fallback when WebGL is unavailable, on mobile, or reduced motion.
 */
function LightweightMarketFallback({ sentiment }: { sentiment: "bull" | "bear" }) {
  return (
    <div className="relative h-72 sm:h-80 w-full rounded-2xl bg-linear-to-b from-[#0C1915] via-[#10231E] to-[#08110E] border border-[#C9A227]/25 flex items-end justify-center gap-3 px-8 pb-8 pt-12 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 70% 25%, rgba(201,162,39,0.16), transparent 50%)",
        }}
      />
      {MARKET_BARS.map((bar, i) => {
        const heightPct = Math.min(82, Math.round(bar.baseHeight * 28));
        const finalH = sentiment === "bull" ? heightPct : Math.max(20, 94 - heightPct);
        return (
          <div key={i} className="relative flex flex-col items-center justify-end h-full">
            <div
              className="w-0.5 h-4 rounded-full mb-1"
              style={{ backgroundColor: bar.isBull ? "#E5B84B" : "#94A3B8" }}
            />
            <div
              className="w-7 sm:w-8 rounded-t-md transition-all duration-500 border-t border-white/25"
              style={{
                height: `${finalH}%`,
                background: bar.isBull
                  ? "linear-gradient(180deg, #10B981 0%, #065F46 100%)"
                  : "linear-gradient(180deg, #F43F5E 0%, #881337 100%)",
              }}
            />
          </div>
        );
      })}
      <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-[#C9A227]/35 text-[11px] font-bold text-[#F5F0E1] backdrop-blur-xs">
        <TrendingUp className="w-3.5 h-3.5 text-[#E5B84B]" />
        <span className="font-mono">NIFTY +0.58%</span>
      </div>
    </div>
  );
}

export function HeroR3FMarketScene() {
  const [sentiment, setSentiment] = useState<"bull" | "bear">("bull");
  const containerRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });

  const reducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();
  const isMobile = useIsMobileViewport();
  const inViewport = useInViewport(containerRef);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    pointer.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointer.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  const handlePointerLeave = () => {
    pointer.current.x = 0;
    pointer.current.y = 0;
  };

  const canRenderWebGL = webglSupported && !reducedMotion && !isMobile;

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full max-w-lg rounded-3xl border border-[#C9A227]/30 bg-[#0D1A16] p-4 sm:p-5 shadow-[0_24px_60px_-15px_rgba(8,18,15,0.45)] text-[#F5F0E1]"
    >
      {/* Top Sentiment Toggle Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#C9A227]">
          <Sparkles className="w-3.5 h-3.5 text-[#C9A227]" />
          <span>3D Market Pulse</span>
        </div>

        <div className="inline-flex rounded-xl bg-white/5 border border-white/10 p-0.5 text-[11px] font-bold">
          <button
            type="button"
            onClick={() => setSentiment("bull")}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
              sentiment === "bull"
                ? "bg-[#13865C] text-white shadow-xs"
                : "text-stone-300 hover:text-white"
            }`}
          >
            <TrendingUp className="w-3 h-3" />
            <span>Bull</span>
          </button>
          <button
            type="button"
            onClick={() => setSentiment("bear")}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
              sentiment === "bear"
                ? "bg-[#D92D20] text-white shadow-xs"
                : "text-stone-300 hover:text-white"
            }`}
          >
            <TrendingDown className="w-3 h-3" />
            <span>Bear</span>
          </button>
        </div>
      </div>

      {/* Interactive 3D Canvas or Lightweight Fallback */}
      {canRenderWebGL ? (
        <div className="relative h-72 sm:h-80 w-full rounded-2xl overflow-hidden bg-radial from-[#132922] via-[#0B1714] to-[#070F0D] border border-white/10">
          <Suspense fallback={<LightweightMarketFallback sentiment={sentiment} />}>
            <Canvas
              dpr={[1, 1.5]}
              frameloop={inViewport ? "always" : "demand"}
              camera={{ position: [0, 0.32, 4.6], fov: 42 }}
              gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            >
              <CameraRig pointer={pointer} />
              <FinancialSculpture sentiment={sentiment} pointer={pointer} />
            </Canvas>
          </Suspense>

          {/* Subtle Studio Telemetry Badge */}
          <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded-lg bg-black/45 backdrop-blur-md border border-white/10 px-2.5 py-1 text-[10px] font-mono">
            <span className="text-stone-300">NIFTY 50</span>
            <span className="font-bold text-[#10B981]">24,480</span>
            <span className="text-[#C9A227]">· 24K GOLD</span>
          </div>
        </div>
      ) : (
        <LightweightMarketFallback sentiment={sentiment} />
      )}

      {/* Subtle Footer Caption */}
      <div className="mt-3 flex items-center justify-between text-[11px] text-stone-300 font-tamil">
        <span>
          {sentiment === "bull"
            ? "நீண்டகால வளர்ச்சிப் போக்கு • Bullish Momentum"
            : "சந்தை திருத்தம் & வாய்ப்புகள் • Market Correction"}
        </span>
        <span className="font-mono text-[10px] text-[#C9A227] font-bold">
          {canRenderWebGL ? "Interactive 3D" : "Clean Mode"}
        </span>
      </div>
    </div>
  );
}
