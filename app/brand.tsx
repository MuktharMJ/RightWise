"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { ArrowUp, ArrowRight, ShieldCheck } from "lucide-react";
export function ParticleShield() {
  const ref = useRef<HTMLCanvasElement>(null),
    reduce = useReducedMotion();
  useEffect(() => {
    const canvas = ref.current,
      ctx = canvas.getContext("2d");
    let frame = 0,
      dx = 0,
      dy = 0,
      angle = 0,
      tilt = 0,
      active = true;
    const points: number[][] = [];
    const outline = [
      [0, -115],
      [94, -80],
      [91, 5],
      [76, 46],
      [48, 82],
      [0, 116],
      [-48, 82],
      [-76, 46],
      [-91, 5],
      [-94, -80],
      [0, -115],
    ];
    for (let j = 0; j < 10; j++) {
      const a = outline[j],
        b = outline[j + 1];
      for (let i = 0; i < 100; i++) {
        const u = i / 100,
          k = 1 - Math.random() ** 3 * 0.16;
        points.push([
          (a[0] + (b[0] - a[0]) * u) * k,
          (a[1] + (b[1] - a[1]) * u) * k,
          Math.random() * 32 - 16,
          Math.random() * 7,
          0,
        ]);
      }
    }
    for (let i = 0; i < 420; i++) {
      const u = i / 420;
      points.push([
        -49 + 100 * u,
        (u < 0.36 ? u * 100 - 6 : 30 - (u - 0.36) * 106) +
          Math.random() * 12 -
          6,
        16 + Math.random() * 16,
        u * 25,
        1,
      ]);
    }
    function move(e: PointerEvent) {
      const r = canvas.getBoundingClientRect();
      dx = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / 200));
      dy = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / 180));
    }
    const observer = new IntersectionObserver(
      ([e]) => (active = e.isIntersecting),
    );
    observer.observe(canvas);
    function render(ms: number) {
      if (!reduce) frame = requestAnimationFrame(render);
      if (!active && !reduce) return;
      const t = reduce ? 0 : ms / 1000;
      angle += (dx * 0.38 + 0.42 * Math.sin(t * 0.88) - angle) * 0.07;
      tilt += (dy * 0.24 + 0.1 * Math.cos(t) - tilt) * 0.07;
      ctx.setTransform(2, 0, 0, 2, 360, 320);
      ctx.clearRect(-180, -160, 360, 320);
      for (const [x, y, z, seed, tick] of points) {
        const a = x * Math.cos(angle) + z * Math.sin(angle),
          d = z * Math.cos(angle) - x * Math.sin(angle),
          b = y * Math.cos(tilt) - d * Math.sin(tilt),
          p = 380 / (380 - d);
        const w = Math.sin(seed + t * 1.6);
        ctx.fillStyle = tick ? "#fff7c8" : seed > 3 ? "#85ffe0" : "#eefffa";
        ctx.globalAlpha = 0.67 + w * 0.29;
        ctx.beginPath();
        ctx.arc(
          a * p + w * 2,
          b * p + Math.cos(seed + t) * 2,
          Math.max(0.42, (1 + Math.sin(seed * 20) * 0.45) * p),
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
    }
    render(0);
    window.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, [reduce]);
  return <canvas width="720" height="640" ref={ref} aria-hidden="true" />;
}
const links = [
  [
    "Discover",
    ["Rights library", "/explore"],
    ["Pocket guides", "/offline"],
    ["Official sources", "/resources"],
  ],
  [
    "Tools",
    ["Ask RightWise", "/ask"],
    ["Read a document", "/documents"],
    ["Prepare a draft", "/help"],
  ],
  [
    "Workspace",
    ["My cases", "/cases"],
    ["Evidence vault", "/vault"],
    ["Timeline", "/timeline"],
  ],
  [
    "Get help",
    ["Emergency", "/emergency"],
    ["Legal aid", "https://nalsa.gov.in/"],
    ["Account", "/account"],
  ],
] as const;
export function Footer() {
  const router = useRouter(),
    [q, Q] = useState(""),
    reduce = useReducedMotion();
  return (
    <footer className="mega">
      <div className="footinside">
        <div className="footTop">
          <div>
            <h2>What’s on your mind?</h2>
            <p>Search the rights library.</p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              router.push("/explore?q=" + encodeURIComponent(q.trim()));
              Q("");
              setTimeout(
                () => window.dispatchEvent(new Event("rw-search")),
                150,
              );
              window.scrollTo(0, 0);
            }}
          >
            <input
              aria-label="Search the rights library"
              placeholder="Try “deposit” or “refund”"
              required
              value={q}
              onChange={(e) => Q(e.target.value)}
            />
            <button aria-label="Search topics">
              <ArrowRight />
            </button>
          </form>
        </div>
        <div className="bigtype">
          RightWise<span>.</span>
          {["shop", "car", "cap", "book", "shield", "safety", "bag"].map(
            (k, i) => (
              <motion.div
                key={k}
                drag
                dragSnapToOrigin
                dragMomentum={false}
                whileDrag={{ scale: 1.28, zIndex: 4 }}
                whileHover={{ scale: 1.12 }}
                className={"decal d" + i}
                animate={
                  reduce
                    ? undefined
                    : {
                        y: [0, -9, 0],
                        rotate: [-16 + i * 6, -10 + i * 6, -16 + i * 6],
                      }
                }
                transition={{
                  y: { repeat: Infinity, duration: 3 + i * 0.31 },
                  rotate: { repeat: Infinity, duration: 4 + i * 0.4 },
                }}
              >
                <img alt="" draggable="false" src={"/" + k + ".webp"} />
              </motion.div>
            ),
          )}
        </div>
        <div className="footlinks">
          {links.map(([title, ...items]) => (
            <div key={title}>
              <b>{title}</b>
              {items.map(([name, url]) => (
                <Link href={url} key={url}>
                  {name}
                </Link>
              ))}
            </div>
          ))}
          <button
            aria-label="Back to top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: reduce ? "instant" : "smooth",
              })
            }
          >
            <ArrowUp />
          </button>
        </div>
        <div className="footbase">
          <ShieldCheck /> RightWise · India{" "}
          <small>
            General information only. Consult a qualified lawyer for advice on
            your situation.
          </small>
        </div>
      </div>
    </footer>
  );
}
