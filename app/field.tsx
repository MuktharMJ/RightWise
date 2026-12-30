"use client";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

// Sample the three outlines at equal distances so each dash has a destination.
const symbols = [
  [
    "M180 53V244",
    "M166 39a14 14 0 1 0 28 0a14 14 0 1 0 -28 0",
    "M52 91Q116 95 180 66Q244 95 308 91",
    "M38 183L88 92L138 183Q88 251 38 183Z",
    "M222 183L272 92L322 183Q272 251 222 183Z",
    "M148 256Q180 244 212 256",
    "M118 277H242",
  ],
  [
    "M180 27Q225 60 289 68V138Q287 240 180 290Q73 240 71 138V68Q135 60 180 27Z",
    "M180 48Q218 74 270 85V140Q268 222 180 269Q92 222 90 140V85Q142 74 180 48Z",
    "M130 150L166 186L232 113",
  ],
  [
    "M65 48Q121 39 180 75Q239 39 295 48V234Q231 224 180 260Q129 224 65 234Z",
    "M180 75V260",
    "M45 72H32V258Q103 247 180 281Q257 247 328 258V72H315",
    "M94 99L148 114",
    "M94 134L148 149",
    "M94 169L130 179",
    "M212 114L266 99",
    "M212 149L266 134",
    "M212 184L248 174",
  ],
];
function points(paths: string[]) {
  const strokes = paths.map((d) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    return { path, len: path.getTotalLength() };
  });
  const length = strokes.reduce((s, p) => s + p.len, 0);
  return Array.from({ length: 134 }, (_, i) => {
    let distance = ((i + 0.5) * length) / 134;
    const { path, len } = strokes.find((p) => {
      if (distance < p.len) return true;
      distance -= p.len;
      return false;
    })!;
    const p = path.getPointAtLength(distance),
      a = path.getPointAtLength(Math.max(0, distance - 1)),
      b = path.getPointAtLength(Math.min(len, distance + 1));
    return {
      x: p.x,
      y: p.y,
      angle: Math.atan2(b.y - a.y, b.x - a.x),
      size: (length / 134) * 0.31,
    };
  });
}
export function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null),
    reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current,
      ctx = el.getContext("2d");
    if (!ctx) return;
    const shapes = symbols.map(points),
      start = performance.now();
    let frame = 0,
      x = 0,
      y = 0;
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      x = ((e.clientX - b.left) / b.width - 0.5) * 14;
      y = ((e.clientY - b.top) / b.height - 0.5) * 14;
    };
    const reset = () => {
      x = y = 0;
    };
    function draw(now: number) {
      const still =
        reduced || document.documentElement.dataset.reduce === "true";
      const time = still ? 0 : Math.max(0, now - start) / 1000,
        phase = Math.floor(time / 4.6) % shapes.length;
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      ctx.clearRect(0, 0, 360, 320);
      ctx.lineCap = "round";
      shapes[phase].forEach((a, i) => {
        const b = shapes[(phase + 1) % shapes.length][i],
          seed = i * 8.97;
        const t = Math.min(
            1,
            Math.max(0, ((time % 4.6) - 3.15 - 0.23 * Math.sin(seed)) / 1.15),
          ),
          mix = t * t * (3 - 2 * t),
          wave = Math.sin(mix * Math.PI);
        const u =
          a.x +
          (b.x - a.x) * mix +
          wave * 27 * Math.cos(seed) +
          x * (a.y / 320);
        const v =
          a.y +
          (b.y - a.y) * mix +
          wave * 24 * Math.sin(seed) +
          y * (a.x / 360) +
          Math.sin(time * 1.65) * 4;
        const angle =
          a.angle + (b.angle - a.angle) * mix + wave * Math.sin(seed) * 3;
        const size = a.size + (b.size - a.size) * mix;
        const dx = Math.cos(angle) * size,
          dy = Math.sin(angle) * size;
        ctx.globalAlpha = 0.98 - 0.28 * wave;
        ctx.strokeStyle = i % 8 === 0 ? "#72dfbc" : "#eafff9";
        ctx.lineWidth = 3.3 - wave;
        ctx.beginPath();
        ctx.moveTo(u - dx, v - dy);
        ctx.lineTo(u + dx, v + dy);
        ctx.stroke();
      });
      if (!still) frame = requestAnimationFrame(draw);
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
  return <canvas ref={ref} width={720} height={640} aria-hidden="true" />;
}
