"use client";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
export default function Hero() {
  const el = useRef<HTMLCanvasElement>(null),
    reduced = useReducedMotion();
  useEffect(() => {
    const c = el.current!;
    if (reduced || !c) return;
    let active = true,
      stop = () => {};
    import("./models")
      .then(({ scene }) => {
        if (!active) return;
        const world = scene(c, null);
        let x = 0,
          y = 0,
          tx = 0,
          ty = 0,
          last = 0,
          id = 0,
          visible = true;
        function move(e: PointerEvent) {
          const r = c.getBoundingClientRect();
          tx = Math.max(
            -1,
            Math.min(1, (e.clientX - r.left - r.width / 2) / 300),
          );
          ty = Math.max(
            -1,
            Math.min(1, (e.clientY - r.top - r.height / 2) / 300),
          );
        }
        const observer = new IntersectionObserver((entries) => {
          visible = entries[0].isIntersecting;
        });
        observer.observe(c);
        window.addEventListener("pointermove", move);
        function draw(t: number) {
          id = requestAnimationFrame(draw);
          if (!visible || t - last < 32) return;
          last = t;
          x += (tx - x) * 0.1;
          y += (ty - y) * 0.1;
          world.draw(t / 1000, x, y);
          c.style.opacity = "1";
          c.previousElementSibling?.setAttribute("style", "opacity:0");
        }
        draw(0);
        stop = () => {
          cancelAnimationFrame(id);
          observer.disconnect();
          window.removeEventListener("pointermove", move);
          world.destroy();
          c.style.opacity = "0";
          c.previousElementSibling?.removeAttribute("style");
        };
      })
      .catch(() => {});
    return () => {
      active = false;
      stop();
    };
  }, [reduced]);
  return (
    <div className="art" aria-hidden>
      <div className="shadow" />
      <img src="/hero.webp" alt="" />
      <canvas ref={el} />
    </div>
  );
}
