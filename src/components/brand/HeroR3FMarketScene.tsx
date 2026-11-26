import React, { useRef, useMemo, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import * as THREE from "three";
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
  { x: -1.65, baseHeight: 0.9, isBull: false, phase: 0.2 },
  { x: -1.1, baseHeight: 1.35, isBull: true, phase: 0.8 },
  { x: -0.55, baseHeight: 1.15, isBull: false, phase: 1.4 },
  { x: 0.0, baseHeight: 1.85, isBull: true, phase: 2.0 },
  { x: 0.55, baseHeight: 2.25, isBull: true, phase: 2.6 },
  { x: 1.1, baseHeight: 1.95, isBull: false, phase: 3.1 },
  { x: 1.65, baseHeight: 2.75, isBull: true, phase: 3.8 },
];

function FinancialBarsAndArrow({
  sentiment,
  pointer,
}: {
  sentiment: "bull" | "bear";
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const barMeshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const particlesRef = useRef<THREE.Points>(null);

  // Shared geometries & materials for proper disposal on unmount
  const { barGeo, bullMat, bearMat, goldMat, particleGeo, particleMat, arrowGeo, arrowHeadGeo } =
    useMemo(() => {
      const bGeo = new THREE.BoxGeometry(0.36, 1, 0.36);
      const bMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color("#39B54A"),
        roughness: 0.22,
        metalness: 0.35,
      });
      const rMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color("#E31C24"),
        roughness: 0.28,
        metalness: 0.28,
      });
      const gMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color("#16A34A"),
        emissive: new THREE.Color("#39B54A"),
        emissiveIntensity: 0.28,
        roughness: 0.18,
        metalness: 0.65,
      });

      // Subtle rising market particles
      const count = 48;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 5.2;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 3.8;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 2.4;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const pMat = new THREE.PointsMaterial({
        color: new THREE.Color("#39B54A"),
        size: 0.055,
        transparent: true,
        opacity: 0.55,
      });

      // Upward growth trend shaft & cone head
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.85, -0.7, 0.42),
        new THREE.Vector3(-0.75, -0.15, 0.45),
        new THREE.Vector3(0.35, 0.45, 0.48),
        new THREE.Vector3(1.55, 1.38, 0.5),
      ]);
      const aGeo = new THREE.TubeGeometry(curve, 32, 0.055, 12, false);
      const aHeadGeo = new THREE.ConeGeometry(0.16, 0.38, 16);

      return {
        barGeo: bGeo,
        bullMat: bMat,
        bearMat: rMat,
        goldMat: gMat,
        particleGeo: pGeo,
        particleMat: pMat,
        arrowGeo: aGeo,
        arrowHeadGeo: aHeadGeo,
      };
    }, []);

  useEffect(() => {
    return () => {
      barGeo.dispose();
      bullMat.dispose();
      bearMat.dispose();
      goldMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      arrowGeo.dispose();
      arrowHeadGeo.dispose();
    };
  }, [barGeo, bullMat, bearMat, goldMat, particleGeo, particleMat, arrowGeo, arrowHeadGeo]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      const targetRotY = pointer.current.x * 0.28 + Math.sin(t * 0.4) * 0.06;
      const targetRotX = -pointer.current.y * 0.16 + 0.08;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        Math.min(1, delta * 4)
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 4)
      );
    }

    barMeshRefs.current.forEach((mesh, idx) => {
      const spec = MARKET_BARS[idx];
      if (!mesh || !spec) return;
      const sentimentFactor = sentiment === "bull" ? 1.0 : spec.isBull ? 0.78 : 1.22;
      const pulse = 1 + Math.sin(t * 1.4 + spec.phase) * 0.06;
      const h = spec.baseHeight * sentimentFactor * pulse;
      mesh.scale.y = THREE.MathUtils.lerp(mesh.scale.y, h, Math.min(1, delta * 5));
      mesh.position.y = -1.2 + mesh.scale.y * 0.5;
    });

    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.05;
      particlesRef.current.position.y = Math.sin(t * 0.7) * 0.08;
    }
  });

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 6, 5]} intensity={1.35} color="#ffffff" />
      <directionalLight position={[-4, 2, -2]} intensity={0.45} color="#39B54A" />
      <Environment preset="city" />

      <group ref={groupRef} position={[0, -0.05, 0]}>
        {/* Market Bars */}
        {MARKET_BARS.map((bar, idx) => (
          <mesh
            key={bar.x}
            ref={(el) => {
              barMeshRefs.current[idx] = el;
            }}
            geometry={barGeo}
            material={bar.isBull ? bullMat : bearMat}
            position={[bar.x, -1.2 + bar.baseHeight * 0.5, 0]}
            scale={[1, bar.baseHeight, 1]}
          />
        ))}

        {/* Floating Upward Growth Arrow */}
        <Float speed={1.8} rotationIntensity={0.05} floatIntensity={0.2}>
          <group>
            <mesh geometry={arrowGeo} material={goldMat} />
            <mesh
              geometry={arrowHeadGeo}
              material={goldMat}
              position={[1.64, 1.46, 0.5]}
              rotation={[0, 0, -0.82]}
            />
          </group>
        </Float>

        {/* Subtle Depth Grid Base */}
        <mesh position={[0, -1.24, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[4.6, 1.8]} />
          <meshStandardMaterial color="#E5EDE7" transparent opacity={0.45} roughness={0.8} />
        </mesh>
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
      pointer.current.x * 0.45,
      Math.min(1, delta * 3)
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      0.35 + pointer.current.y * 0.25,
      Math.min(1, delta * 3)
    );
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/**
 * Lightweight CSS/SVG fallback when WebGL is unavailable, on mobile, or reduced motion.
 */
function LightweightMarketFallback({ sentiment }: { sentiment: "bull" | "bear" }) {
  return (
    <div className="relative h-72 sm:h-80 w-full rounded-2xl bg-linear-to-br from-[#F0FDF4] via-white to-[#F8FAF8] border border-[#E5EDE7] flex items-end justify-center gap-3 px-8 pb-8 pt-10 overflow-hidden">
      {MARKET_BARS.map((bar, i) => {
        const heightPct = Math.min(85, Math.round(bar.baseHeight * 28));
        return (
          <div
            key={i}
            className="w-7 sm:w-8 rounded-t-lg transition-all duration-500 shadow-xs"
            style={{
              height: `${sentiment === "bull" ? heightPct : Math.max(20, 95 - heightPct)}%`,
              backgroundColor: bar.isBull ? "#39B54A" : "#E31C24",
              opacity: 0.9,
            }}
          />
        );
      })}
      <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 border border-[#E5EDE7] text-[11px] font-bold text-[#15803D]">
        <TrendingUp className="w-3.5 h-3.5 text-[#39B54A]" />
        <span>NIFTY +0.58%</span>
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
      className="relative w-full max-w-lg rounded-3xl border border-[#E5EDE7] bg-white/80 backdrop-blur-md p-4 sm:p-5 shadow-xl"
    >
      {/* Top Sentiment Toggle Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#26352D]">
          <Sparkles className="w-3.5 h-3.5 text-[#39B54A]" />
          <span>3D Market Pulse</span>
        </div>

        <div className="inline-flex rounded-xl bg-[#F8FAF8] border border-[#E5EDE7] p-0.5 text-[11px] font-bold">
          <button
            type="button"
            onClick={() => setSentiment("bull")}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
              sentiment === "bull"
                ? "bg-[#39B54A] text-white shadow-xs"
                : "text-gray-600 hover:text-[#39B54A]"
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
                ? "bg-[#E31C24] text-white shadow-xs"
                : "text-gray-600 hover:text-[#E31C24]"
            }`}
          >
            <TrendingDown className="w-3 h-3" />
            <span>Bear</span>
          </button>
        </div>
      </div>

      {/* Interactive 3D Canvas or Lightweight Fallback */}
      {canRenderWebGL ? (
        <div className="relative h-72 sm:h-80 w-full rounded-2xl overflow-hidden bg-linear-to-b from-[#F0FDF4]/60 to-[#F9F9F9] border border-[#E5EDE7]">
          <Suspense fallback={<LightweightMarketFallback sentiment={sentiment} />}>
            <Canvas
              dpr={[1, 1.5]}
              frameloop={inViewport ? "always" : "demand"}
              camera={{ position: [0, 0.35, 4.6], fov: 42 }}
              gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            >
              <CameraRig pointer={pointer} />
              <FinancialBarsAndArrow sentiment={sentiment} pointer={pointer} />
            </Canvas>
          </Suspense>
        </div>
      ) : (
        <LightweightMarketFallback sentiment={sentiment} />
      )}

      {/* Subtle Footer Caption */}
      <div className="mt-3 flex items-center justify-between text-[11px] text-[#64748B] font-tamil">
        <span>
          {sentiment === "bull"
            ? "நீண்டகால வளர்ச்சிப் போக்கு • Bullish Momentum"
            : "சந்தை திருத்தம் & வாய்ப்புகள் • Market Correction"}
        </span>
        <span className="font-mono text-[10px] text-[#15803D] font-bold">
          {canRenderWebGL ? "Interactive 3D" : "Clean Mode"}
        </span>
      </div>
    </div>
  );
}
