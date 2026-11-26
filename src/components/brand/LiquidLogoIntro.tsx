import React, { useEffect, useRef, useState } from "react";
import { X, Sparkles } from "lucide-react";
import { usePrefersReducedMotion, useWebGLSupport } from "@/hooks/useVisualEffects";

interface LiquidLogoIntroProps {
  isOpen: boolean;
  onComplete: () => void;
  logoSrc?: string;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Fragment shader inspired by collidingScopes/liquid-logo:
// Samples the original Money Pechu logo, computes edge gradients, and applies
// flowing liquid chrome + Bull Green metallic highlights that settle cleanly into the static logo.
const FRAGMENT_SHADER = `
  precision mediump float;
  uniform sampler2D u_logo;
  uniform float u_time;
  uniform float u_progress; // 0.0 -> 1.0 transition into original static logo
  varying vec2 v_uv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    float liquidStrength = (1.0 - smoothstep(0.45, 0.98, u_progress));
    float n1 = noise(v_uv * 7.0 + vec2(u_time * 0.85, -u_time * 0.55));
    float n2 = noise(v_uv * 13.0 - vec2(u_time * 0.6, u_time * 0.7));
    vec2 warp = (vec2(n1, n2) - 0.5) * 0.045 * liquidStrength;

    vec4 tex = texture2D(u_logo, clamp(v_uv + warp, 0.0, 1.0));
    if (tex.a < 0.02) {
      gl_FragColor = vec4(0.0);
      return;
    }

    // Metallic chrome sheen sweeping across the logo
    float sweep = sin((v_uv.x * 4.5 + v_uv.y * 2.5) - u_time * 2.6) * 0.5 + 0.5;
    vec3 chrome = mix(vec3(0.75, 0.82, 0.80), vec3(1.0, 1.0, 1.0), pow(sweep, 3.0));
    vec3 bullGreenTint = vec3(0.224, 0.71, 0.29); // #39B54A
    vec3 liquidColor = mix(chrome, bullGreenTint, 0.28 + 0.2 * n1);

    // Smoothly blend from liquid chrome into the exact original static Money Pechu logo
    vec3 finalRgb = mix(liquidColor, tex.rgb, smoothstep(0.5, 1.0, u_progress));
    gl_FragColor = vec4(finalRgb, tex.a);
  }
`;

/**
 * Optional, short liquid-chrome logo reveal that smoothly settles into the original
 * static Money Pechu logo without distorting or permanently modifying it.
 */
export function LiquidLogoIntro({
  isOpen,
  onComplete,
  logoSrc = "/site-assets/311a9e9da1ba3adb.png",
}: LiquidLogoIntroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [settled, setSettled] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const webglSupported = useWebGLSupport();

  useEffect(() => {
    if (!isOpen) {
      setSettled(false);
      return;
    }

    if (reducedMotion || !webglSupported) {
      setSettled(true);
      const t = window.setTimeout(onComplete, 1100);
      return () => window.clearTimeout(t);
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false });
    if (!gl) {
      setSettled(true);
      return;
    }

    let rafId = 0;
    let disposed = false;
    let program: WebGLProgram | null = null;
    let buffer: WebGLBuffer | null = null;
    let texture: WebGLTexture | null = null;
    let vShader: WebGLShader | null = null;
    let fShader: WebGLShader | null = null;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    vShader = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    fShader = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vShader || !fShader) {
      setSettled(true);
      return;
    }

    program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vShader);
    gl.attachShader(program, fShader);
    gl.linkProgram(program);
    gl.useProgram(program);

    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTimeLoc = gl.getUniformLocation(program, "u_time");
    const uProgressLoc = gl.getUniformLocation(program, "u_progress");

    texture = gl.createTexture();
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = logoSrc;

    const startTime = performance.now();
    const DURATION_MS = 2600;

    img.onload = () => {
      if (disposed || !gl || !texture) return;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);

      const render = (now: number) => {
        if (disposed) return;
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / DURATION_MS);

        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

        gl.uniform1f(uTimeLoc, elapsed * 0.001);
        gl.uniform1f(uProgressLoc, progress);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        if (progress < 1) {
          rafId = requestAnimationFrame(render);
        } else {
          setSettled(true);
          window.setTimeout(() => {
            if (!disposed) onComplete();
          }, 500);
        }
      };

      rafId = requestAnimationFrame(render);
    };

    img.onerror = () => {
      setSettled(true);
    };

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onComplete();
    };
    window.addEventListener("keydown", handleEsc);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", handleEsc);
      if (texture) gl.deleteTexture(texture);
      if (buffer) gl.deleteBuffer(buffer);
      if (vShader) gl.deleteShader(vShader);
      if (fShader) gl.deleteShader(fShader);
      if (program) gl.deleteProgram(program);
    };
  }, [isOpen, logoSrc, onComplete, reducedMotion, webglSupported]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Money Pechu Brand Introduction"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F9F9F9]/95 backdrop-blur-xl transition-opacity duration-500 p-6"
    >
      <button
        type="button"
        onClick={onComplete}
        className="absolute top-6 right-6 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#E5EDE7] bg-white/90 text-xs font-bold text-[#26352D] hover:text-[#39B54A] shadow-xs transition-colors cursor-pointer"
      >
        <span>Skip</span>
        <X className="w-3.5 h-3.5" />
      </button>

      <div className="relative flex flex-col items-center justify-center max-w-md w-full">
        <div className="relative w-64 sm:w-72 h-28 flex items-center justify-center">
          {/* WebGL Liquid Chrome Reveal Canvas */}
          <canvas
            ref={canvasRef}
            width={560}
            height={220}
            className={`w-full h-full object-contain transition-opacity duration-500 ${
              settled ? "opacity-0" : "opacity-100"
            }`}
          />

          {/* Original Static Money Pechu Logo (Smooth Final Reveal) */}
          <img
            src={logoSrc}
            alt="Money Pechu"
            className={`absolute inset-0 m-auto h-16 sm:h-20 w-auto object-contain transition-opacity duration-500 ${
              settled ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>

        <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#15803D] text-xs font-bold font-tamil">
          <Sparkles className="w-3.5 h-3.5 text-[#39B54A]" />
          <span>நம்பிக்கை · வளர்ச்சி · செல்வம்</span>
        </div>
      </div>
    </div>
  );
}
