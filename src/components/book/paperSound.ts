let ctx: AudioContext | null = null;

/** Synthesised paper rustle (filtered noise burst) — no audio file needed. */
export function playPageRustle() {
  if (typeof window === "undefined") return;
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    ctx ??= new AC();
    const dur = 0.38;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) {
      const t = i / d.length;
      const env = Math.pow(Math.sin(Math.PI * t), 1.6) * (0.6 + 0.4 * Math.random());
      d[i] = (Math.random() * 2 - 1) * env;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(2400, ctx.currentTime);
    bp.frequency.linearRampToValueAtTime(5200, ctx.currentTime + dur);
    bp.Q.value = 0.7;
    const g = ctx.createGain();
    g.gain.value = 0.18;
    src.connect(bp).connect(g).connect(ctx.destination);
    src.start();
  } catch {
    /* sound is optional */
  }
}
