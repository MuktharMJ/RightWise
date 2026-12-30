"use client";
import { useEffect, useState, useRef, type ReactNode } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import {
  ArrowRight,
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Check,
  Scale,
} from "lucide-react";
import { topics, type Topic } from "./topics";
import { protocol, roles } from "./protocols";
import { useLanguage } from "./language";

import "./landing.css";

const cards = [
  ["cap", 12, -66],
  ["shop", -13, -55],
  ["book", -19, -32],
  ["car", 15, -70],
  ["house", -13, -40],
] as const;
function Snapshot({
  topic,
  index,
  progress,
  still,
}: {
  topic: Topic;
  index: number;
  progress: MotionValue<number>;
  still: boolean;
}) {
  const { tr } = useLanguage();
  const [, angle, travel] = cards[index];
  const y = useTransform(progress, [0, 1], [0, travel]);
  const tilt = useTransform(progress, [0, 1], [angle, angle * 1.85]);
  return (
    <motion.div
      className={"snapshot snap" + index}
      style={{ rotate: still ? angle : tilt, y: still ? 0 : y }}
    >
      <Link href={"/explore/" + topic.key} className="printCard">
        <div className="imageWell">
          <Film name={topic.key} paused={still} />
        </div>
        <span>{tr(topic.title)}</span>
      </Link>
    </motion.div>
  );
}
function Reveal({ children, still }: { children: ReactNode; still: boolean }) {
  return (
    <motion.div
      initial={still ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
function Example({ still }: { still: boolean }) {
  const [demo, setDemo] = useState(false);
  const { tr } = useLanguage();
  const [role, select] = useState(1),
    [checked, tick] = useState<string[]>([]);
  const topic = topics[0],
    guide = protocol(topic, 0, 0, role);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 55%", "end 65%"],
  });
  return (
    <section className="story" ref={ref} id="how">
      <div className="storyIntro">
        <Reveal still={still}>
          <b className="overline">{tr("How it works")}</b>
          <h2>{tr("A refund is overdue. What now?")}</h2>
          <p>{tr("Choose your role and see which steps apply to you.")}</p>
          <button
            className="limeButton"
            aria-expanded={demo}
            onClick={() => setDemo(!demo)}
          >
            {tr(demo ? "Close" : "Try a sample")} <ArrowRight />
          </button>
          <Link href="/explore/shop/0" className="guideLink">
            {tr("Open guide")}
            <ArrowRight />
          </Link>
        </Reveal>
        <a href="#features" className="nextSketch">
          {tr("All tools")}
          <svg
            width="70"
            height="64"
            viewBox="0 0 70 64"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M57 2Q64 46 10 47l14 -14M10 47l16 9" />
          </svg>
        </a>
        {demo && (
          <div className="readingTrack">
            <motion.div style={{ scaleX: still ? 1 : scrollYProgress }} />
          </div>
        )}
      </div>
      {!demo ? (
        <Reveal still={still}>
          <div className="studyVideo">
            <Film name="shop" paused={still} />
            <motion.div
              className="overlapPrint"
              initial={
                still ? false : { opacity: 0, scale: 0.4, x: -54, rotate: -28 }
              }
              whileInView={{ opacity: 1, scale: 1, x: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: "spring", stiffness: 130, damping: 16 }}
            >
              <Link href="/explore/shop/0" className="printCard">
                <Film name="cases" paused={still} />
                <span>{tr(topic.title)}</span>
              </Link>
            </motion.div>
          </div>
        </Reveal>
      ) : (
        <div className="scenes">
          <Reveal still={still}>
            <article>
              <small>01 / 03</small>
              <h3>{tr("Start with your situation.")}</h3>
              <div className="miniGuide">
                <img src="/shop.webp" alt="" />
                <div>
                  <small>{tr(topic.title)}</small>
                  <strong>{tr(guide.issue)}</strong>
                </div>
              </div>
              <p>{tr("Choose your role and see which steps apply to you.")}</p>
              <div className="demoRoles">
                {[1, 2, 3].map((r) => (
                  <button
                    key={r}
                    aria-pressed={role === r}
                    onClick={() => select(r)}
                  >
                    {tr(roles[r])}
                  </button>
                ))}
              </div>
            </article>
          </Reveal>
          <Reveal still={still}>
            <article>
              <small>02 / 03</small>
              <h3>{tr("See what changes for you.")}</h3>
              <b>{tr(roles[role])}</b>
              <motion.div
                key={role}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
              >
                {guide.current.map((s) => (
                  <p key={s} className="demoStep">
                    <Check />
                    {tr(s)}
                  </p>
                ))}
              </motion.div>
            </article>
          </Reveal>
          <Reveal still={still}>
            <article>
              <small>03 / 03</small>
              <h3>{tr("Take the next step.")}</h3>
              <p>
                {tr(
                  "Turn your notes and records into a response you can edit.",
                )}
              </p>
              {guide.proof.map((s) => (
                <label key={s}>
                  <input
                    type="checkbox"
                    checked={checked.includes(s)}
                    onChange={() =>
                      tick(
                        checked.includes(s)
                          ? checked.filter((x) => x !== s)
                          : [...checked, s],
                      )
                    }
                  />
                  {tr(s)}
                </label>
              ))}
              <Link className="inkLink" href="/help/shop/0">
                {tr("Start a draft")} <ArrowUpRight />
              </Link>
            </article>
          </Reveal>
        </div>
      )}
    </section>
  );
}
function TopicRail({ still }: { still: boolean }) {
  const { tr } = useLanguage(),
    ref = useRef<HTMLDivElement>(null);
  function move(direction: number) {
    const el = ref.current;
    const amount = el.firstElementChild.getBoundingClientRect().width + 18;
    el.scrollBy({
      left: direction * amount * (document.dir === "rtl" ? -1 : 1),
      behavior: still ? "instant" : "smooth",
    });
  }
  return (
    <section id="topics" className="topicRail">
      <div className="railTop">
        <h2>{tr("Explore by topic")}</h2>
        <div>
          <button aria-label={tr("Previous topic")} onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label={tr("Next topic")} onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
      <div className="topicTrack" ref={ref}>
        {topics.map((t) => (
          <Link
            key={t.key}
            className="tileLink"
            href={"/explore/" + t.key}
            style={{ background: t.color }}
          >
            <ArrowUpRight />
            <img loading="lazy" alt="" src={"/" + t.key + ".webp"} />
            <h3>{tr(t.title)}</h3>
            <p>{tr(t.hint)}</p>
          </Link>
        ))}
      </div>
      <Link href="/explore" className="inkLink">
        {tr("View all guides")} <ArrowRight />
      </Link>
    </section>
  );
}
function Film({ name, paused }: { name: string; paused: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (paused) {
      el.pause();
      return;
    }
    let visible = false;
    function sync() {
      if (visible && !document.hidden) void el.play().catch(() => {});
      else el.pause();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      el.pause();
    };
  }, [paused]);
  return (
    <video
      ref={ref}
      muted
      playsInline
      loop
      preload="none"
      aria-hidden="true"
      poster={"/reels/" + name + ".webp"}
      src={paused ? undefined : "/reels/" + name + ".mp4"}
    />
  );
}
const reels = [
  ["ask", "Ask RightWise", "book"],
  ["documents", "Document reader", "paper"],
  ["cases", "My cases", "bag"],
  ["vault", "Evidence vault", "shield"],
  ["explore", "Explore rights", "bank"],
] as const;
function Showcase({ still }: { still: boolean }) {
  const { tr } = useLanguage();
  const section = useRef<HTMLElement>(null),
    track = useRef<HTMLDivElement>(null);
  const [manual, setManual] = useState(false);
  useEffect(() => {
    const el = track.current,
      area = section.current;
    if (!el || !area || still) return;
    const panel = el.parentElement;
    function size() {
      const fits = panel.scrollHeight <= window.innerHeight + 2;
      setManual(!fits);
      area.style.setProperty(
        "--distance",
        fits ? Math.max(0, el.scrollWidth - el.clientWidth) + "px" : "0px",
      );
    }
    const observer = new ResizeObserver(size);
    observer.observe(el);
    observer.observe(panel);
    observer.observe(el.firstElementChild);
    window.addEventListener("resize", size);
    size();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", size);
      area.style.removeProperty("--distance");
    };
  }, [still]);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const offset = useRef(0),
    written = useRef(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const el = track.current;
    if (!el || manual || still) return;
    const sign = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    const max = el.scrollWidth - el.clientWidth;
    // Keep manual swipes and keyboard navigation in sync with subsequent scrolling.
    const actual = Math.abs(el.scrollLeft);
    if (p <= 0 || p >= 1) offset.current = 0;
    else if (Math.abs(written.current - actual) > 1)
      offset.current += actual - written.current;
    const target = Math.min(max, Math.max(0, p * max + offset.current));
    el.scrollLeft = sign * target;
    written.current = target;
  });
  function move(d: number) {
    const el = track.current;
    const step =
      el.firstElementChild.getBoundingClientRect().width +
      parseFloat(getComputedStyle(el).columnGap);
    if (!manual && !still) {
      const distance = el.scrollWidth - el.clientWidth;
      const left = Math.min(
        distance,
        Math.max(0, Math.abs(el.scrollLeft) + d * step),
      );
      offset.current = 0;
      written.current = Math.abs(el.scrollLeft);
      window.scrollTo({
        top:
          window.scrollY + section.current.getBoundingClientRect().top + left,
        behavior: "smooth",
      });
      return;
    }
    el.scrollBy({
      left: d * step * (getComputedStyle(el).direction === "rtl" ? -1 : 1),
      behavior: still ? "instant" : "smooth",
    });
  }
  return (
    <section
      id="features"
      ref={section}
      className={"showcase" + (manual || still ? " unpin" : "")}
    >
      <div className="showPanel">
        <div className="railTop">
          <span>02 / 03</span>
          <Reveal still={still}>
            <h2>{tr("Tools for every step.")}</h2>
          </Reveal>
          <div>
            <button aria-label={tr("Previous")} onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label={tr("Next")} onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
        <div className="filmStrip" ref={track}>
          {reels.map(([key, title, scene], i) => (
            <Link key={key} href={"/" + key} className="filmGroup">
              <div className="featurePhoto">
                <Film name={scene} paused={still} />
              </div>
              <div className="featureClip">
                <Film name={key} paused={still} />
              </div>
              <span className="filmTag">
                <img
                  src={
                    "/" +
                    ["hero", "paper", "bag", "shield", "book"][i] +
                    ".webp"
                  }
                  alt=""
                />
                <b>{tr(title)}</b>
                <ArrowUpRight size={20} />
              </span>
            </Link>
          ))}
        </div>
        <div className="shelfLinks">
          <Link href="/tools">
            {tr("All tools")}
            <ArrowUpRight />
          </Link>
          <Link href="/resources">
            {tr("Official sources")}
            <Scale />
          </Link>
        </div>
      </div>
    </section>
  );
}
// Ease wheel input without queuing an entire page of momentum after a fast flick.
function useLandingScroll(still: boolean) {
  useEffect(() => {
    if (still) return;
    let frame = 0,
      target = 0,
      position = 0,
      last = 0,
      previous = 0;
    function cancel() {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    function tick(now: number) {
      if (Math.abs(window.scrollY - previous) > 2) {
        cancel();
        return;
      }
      const elapsed = Math.max(1, Math.min(48, now - last));
      last = now;
      const done = Math.abs(target - position) < 0.75;
      position = done
        ? target
        : position + (target - position) * (1 - Math.exp(-elapsed / 78));
      window.scrollTo({ top: position, behavior: "instant" });
      previous = window.scrollY;
      frame = done ? 0 : requestAnimationFrame(tick);
    }
    function wheel(event: WheelEvent) {
      const { deltaX, deltaY } = event;
      if (
        !event.cancelable ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        Math.abs(deltaY) <= Math.abs(deltaX)
      )
        return;
      // Leave menus, dialogs and any nested vertical scroller in control.
      for (const el of event.composedPath()) {
        if (el === document.body) break;
        if (
          el instanceof HTMLElement &&
          (el.matches("select,textarea,dialog,[role=dialog]") ||
            (el.scrollHeight > el.clientHeight &&
              /auto|scroll/.test(getComputedStyle(el).overflowY)))
        )
          return;
      }
      const y = window.scrollY,
        max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const delta =
        deltaY *
        (event.deltaMode === 1
          ? 18
          : event.deltaMode === 2
            ? window.innerHeight
            : 1);
      if (
        !frame ||
        Math.abs(y - previous) > 2 ||
        (target - position) * delta < 0
      ) {
        cancel();
        position = target = previous = y;
        last = performance.now();
      }
      const limit = Math.min(320, window.innerHeight * 0.36);
      target = Math.max(
        0,
        Math.min(
          max,
          Math.max(y - limit, Math.min(y + limit, target + delta * 0.68)),
        ),
      );
      event.preventDefault();
      if (!frame) frame = requestAnimationFrame(tick);
    }
    window.addEventListener("wheel", wheel, { passive: false });
    const interrupts = [
      "keydown",
      "pointerdown",
      "touchstart",
      "hashchange",
      "blur",
    ];
    interrupts.forEach((name) => window.addEventListener(name, cancel, true));
    return () => {
      cancel();
      window.removeEventListener("wheel", wheel);
      interrupts.forEach((name) =>
        window.removeEventListener(name, cancel, true),
      );
    };
  }, [still]);
}

export default function Landing({ reduce }: { reduce: boolean }) {
  const { tr } = useLanguage(),
    ref = useRef<HTMLElement>(null);
  const prefers = useReducedMotion(),
    still = !!(reduce || prefers);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  useLandingScroll(still);
  const shrink = useTransform(scrollYProgress, [0, 0.9], [1, 0.88]);
  return (
    <div className={still ? "welcomePage" : "welcomePage moving"}>
      <section className="cover" ref={ref}>
        <div className="coverPaper">
          <svg className="watermark" viewBox="0 0 100 100" aria-hidden="true">
            <path d="M50 0Q52 48 100 50Q52 52 50 100Q48 52 0 50Q48 48 50 0Z" />
          </svg>
        </div>
        <motion.div className="coverCopy" style={{ scale: still ? 1 : shrink }}>
          <span className="indiaLabel">
            <span className="flag" />
            {tr("Made for India")}
          </span>
          <h1>
            {tr("Your rights,")}
            <br />
            {tr("made simple.")}
          </h1>
          <p>
            {tr(
              "Choose a situation, understand your rights and decide what to do next.",
            )}
          </p>
          <Link className="limeButton" href="/explore">
            {tr("Explore rights")}
            <ArrowRight />
          </Link>
        </motion.div>
        {cards.map(([key], i) => (
          <Snapshot
            key={key}
            index={i}
            topic={topics.find((t) => t.key === key)}
            progress={scrollYProgress}
            still={still}
          />
        ))}
        <a
          href="#how"
          className="scrollHint"
          aria-label={tr("See how it works")}
        >
          <ArrowDown />
        </a>
      </section>
      <Example still={still} />
      <Showcase still={still} />
      <div className="paperBand">
        <Reveal still={still}>
          <TopicRail still={still} />
        </Reveal>
      </div>
      <section className="lastCall">
        <Reveal still={still}>
          <span className="indiaLabel">{tr("Made for India")}</span>
          <h2>{tr("Know your rights.")}</h2>
          <Link className="limeButton" href="/signup">
            {tr("Get started")} <ArrowRight />
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
