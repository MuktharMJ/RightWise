"use client";
import { useLanguage } from "./language";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

// Adapted from TheUncoder's Halftone transition.
function frames(width: number, radius: number) {
  const spacing = Math.max(12, width / 50);
  const ease = (v: number) =>
    v < 0.5 ? 4 * v ** 3 : 1 - (-2 * v + 2) ** 3 / 2;
  return Array.from({ length: 49 }, (_, i) => {
    const t = i / 48;
    return {
      offset: t,
      "--l1": (0.1 + 0.9 * ease(t)) * spacing * 0.72 + "px",
      "--l2": spacing + "px",
      "--l3": (1 - Math.max(0, 1 - t / 0.75) ** 3) * radius * 1.05 + "px",
      "--l4": ease(Math.max(0, (t - 0.35) / 0.65)) * radius * 1.03 + "px",
    };
  });
}

export default function ThemeToggle({ row = false }: { row?: boolean } = {}) {
  const { tr, lang } = useLanguage();
  const [dark, setDark] = useState(false);
  useEffect(() => {
    function sync() {
      setDark(document.documentElement.dataset.theme === "dark");
    }
    sync();
    window.addEventListener("rw-theme", sync);
    return () => window.removeEventListener("rw-theme", sync);
  }, []);
  async function toggle(btn: HTMLButtonElement) {
    const root = document.documentElement;
    if (root.classList.contains("vt-halftone")) return;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    function apply() {
      root.dataset.theme = next;
      window.dispatchEvent(new Event("rw-theme"));
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* Session only */
      }
    }
    if (
      root.dataset.reduce === "true" ||
      !document.startViewTransition ||
      !CSS.registerProperty ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return apply();
    const r = btn.getBoundingClientRect(),
      x = r.left + r.width / 2,
      y = r.top + r.height / 2;
    const radius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    );
    root.style.setProperty("--vt-x", x + "px");
    root.style.setProperty("--vt-y", y + "px");
    root.classList.add("vt-halftone");
    try {
      const transition = document.startViewTransition(apply);
      await transition.ready;
      root.animate(frames(innerWidth, radius), {
        pseudoElement: "::view-transition-new(root)",
        duration: 1250,
        fill: "both",
      });
      await transition.finished;
    } catch {
      apply();
    } finally {
      root.classList.remove("vt-halftone");
      root.style.removeProperty("--vt-x");
      root.style.removeProperty("--vt-y");
    }
  }
  if (row)
    return (
      <button
        className="accountRow"
        role="switch"
        aria-checked={dark}
        type="button"
        onClick={(e) => toggle(e.currentTarget)}
      >
        <Moon />
        {tr("Dark mode")}
        <i className="accountSwitch" />
      </button>
    );
  const label = dark ? tr("Switch to light mode") : tr("Switch to dark mode");
  return (
    <button
      className="theme-toggle"
      type="button"
      title={label}
      aria-label={label}
      onClick={(e) => toggle(e.currentTarget)}
    >
      <Moon className="icon-moon" />
      <Sun className="icon-sun" />
    </button>
  );
}
