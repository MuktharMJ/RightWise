"use client";
import { useState, useRef, type ReactNode } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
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
  FileText,
  Paperclip,
  ShieldCheck,
  MessageCircle,
  Scale,
} from "lucide-react";
import { topics, type Topic } from "./topics";
import { protocol, roles } from "./protocols";
import { useLanguage } from "./language";
import Hero from "./hero";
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
          <img src={"/" + topic.key + ".webp"} alt="" />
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
        <b className="overline">{tr("How it works")}</b>
        <h2>{tr("A refund is overdue. What now?")}</h2>
        <Link href="/explore/shop/0" className="limeButton">
          {tr("Open guide")}
          <ArrowRight />
        </Link>
        <div className="readingTrack">
          <motion.div style={{ scaleX: still ? 1 : scrollYProgress }} />
        </div>
      </div>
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
              {tr("Turn your notes and records into a response you can edit.")}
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
export default function Landing({ reduce }: { reduce: boolean }) {
  const { tr } = useLanguage(),
    ref = useRef<HTMLElement>(null);
  const prefers = useReducedMotion(),
    still = !!(reduce || prefers);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const shrink = useTransform(scrollYProgress, [0, 0.9], [1, 0.88]);
  return (
    <div className="welcomePage">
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
      <div className="paperBand">
        <Reveal still={still}>
          <TopicRail still={still} />
        </Reveal>
      </div>
      <section id="features" className="featureShelf">
        <Reveal still={still}>
          <h2>{tr("Tools for every step.")}</h2>
        </Reveal>
        <div className="featureMosaic">
          <Link href="/ask" className="askFeature">
            <MessageCircle />
            <h3>{tr("Ask RightWise")}</h3>
            <p>{tr("Get answers with sources")}</p>
            {still ? (
              <img className="stillHero" src="/hero.webp" alt="" />
            ) : (
              <Hero />
            )}
            <ArrowUpRight />
          </Link>
          <Link href="/documents">
            <FileText />
            <h3>{tr("Document reader")}</h3>
            <p>{tr("Review dates, amounts and requests in your language.")}</p>
            <img src="/paper.webp" alt="" />
            <ArrowUpRight />
          </Link>
          <Link href="/vault">
            <ShieldCheck />
            <h3>{tr("Evidence vault")}</h3>
            <p>{tr("Store documents and photos in your local vault.")}</p>
            <img src="/shield.webp" alt="" />
            <ArrowUpRight />
          </Link>
        </div>
        <div className="shelfLinks">
          <Link href="/tools">
            {tr("All tools")}
            <ArrowUpRight />
          </Link>
          <Link href="/cases">
            <Paperclip />
            {tr("My cases")}
          </Link>
          <Link href="/resources">
            <Scale />
            {tr("Official sources")}
          </Link>
        </div>
      </section>
    </div>
  );
}
