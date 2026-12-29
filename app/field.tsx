"use client";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const grid = 19;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const particles = Array.from({ length: grid * grid }, (_, i) => {
  const x = ((i % grid) - 9) / 9,
    y = (Math.floor(i / grid) - 9) / 9;
  const r = Math.hypot(x, y),
    seed = i * 13.782;
  return {
    x,
    y,
    r,
    seed,
    delay: 0.32 * (1 - (x + y) / 2) + 0.09 * Math.sin(seed),
    angle: Math.atan2(y, x),
  };
});

export function ParticleField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d")!;
    if (!el || !ctx) return;
    let frame = 0,
      px = 0,
      py = 0,
      tx = 0,
      ty = 0;
    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      tx = (e.clientX - box.left) / box.width - 0.5;
      ty = (e.clientY - box.top) / box.height - 0.5;
    };
    const reset = () => {
      tx = ty = 0;
    };
    const start = performance.now();
    function draw(now: number) {
      const time = reduced ? 1.78 : (now - start) / 1000;
      const cycle = time % 3.74;
      const expanding = cycle < 1.87;
      px += (tx - px) * 0.08;
      py += (ty - py) * 0.08;
      ctx.setTransform(2, 0, 0, 2, 360, 320);
      ctx.clearRect(-180, -160, 360, 320);
      ctx.lineCap = "round";
      for (const { x, y, r, seed, delay, angle } of particles) {
        // A diagonal wave releases and gathers the grid, one row at a time.
        const progress = smooth(clamp(((cycle % 1.87) - delay + 0.1) / 1.15));
        const spread = expanding ? progress : 1 - progress;
        const turbulence = Math.sin(Math.PI * spread);
        const twist = turbulence * (0.38 * Math.sin(seed) + 0.56 * (1.2 - r));
        const size = 52 + 73 * spread;
        const depth =
          1 +
          0.17 * turbulence * Math.cos(seed + time * 5) +
          0.12 * (px * x + py * y);
        const u =
          (size * r * Math.cos(angle + twist) +
            turbulence * 15 * Math.sin(seed + time * 7)) *
          depth;
        const v =
          (size * r * Math.sin(angle + twist) +
            turbulence * 15 * Math.cos(seed + time * 6)) *
          depth;
        const direction =
          angle +
          Math.PI / 2 +
          0.32 * Math.sin(time * 3 + r * 4) +
          4 * turbulence * Math.sin(seed);
        const len = (0.44 + 3.7 * spread + 1.75 * turbulence) * depth;
        const dx = len * Math.cos(direction),
          dy = len * Math.sin(direction);
        ctx.globalAlpha =
          0.83 + 0.15 * Math.cos(seed + time * 4) - spread * 0.19;
        ctx.strokeStyle = Math.sin(seed) > 0.2 ? "#91ffdf" : "#f1fffa";
        ctx.lineWidth = (2.25 - 0.72 * spread) * depth;
        ctx.beginPath();
        ctx.moveTo(u - dx, v - dy);
        ctx.lineTo(u + dx, v + dy);
        ctx.stroke();
      }
      if (!reduced) frame = requestAnimationFrame(draw);
    }
    draw(start);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", reset);
    };
  }, [reduced]);
  return <canvas ref={canvas} width={720} height={640} aria-hidden="true" />;
}
