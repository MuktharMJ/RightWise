"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Bookmark,
  Search,
  ChevronDown,
  Download,
  Phone,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "./language";
import { Voice } from "./voice";
import { topics, tips } from "./topics";
import { guides, phases } from "./extra";

const roles = [
  "All roles",
  "Affected person",
  "Witness",
  "Parent or guardian",
  "Accused person",
];
const roleTips = [
  "",
  "",
  "Write down only what you personally saw or heard.",
  "Discuss the situation with the person concerned and gather relevant records.",
  "Check the notice and ask for the specific allegation in writing.",
];
const roleTopics = [
  [],
  [],
  ["car", "cap", "bag", "shield", "safety", "care", "book"],
  ["cap", "care", "shield", "safety", "shop", "book"],
  ["car", "cap", "bag", "shield", "house"],
];
export function Explore() {
  const { tr } = useLanguage();
  const [phase, P] = useState(0),
    [role, R] = useState(0),
    [category, C] = useState(""),
    [query, Q] = useState(""),
    [saved, S] = useState<string[]>([]),
    [only, O] = useState(false);
  useEffect(() => {
    const read = () => Q(new URLSearchParams(location.search).get("q") || "");
    read();
    try {
      S(JSON.parse(localStorage.getItem("rw-guides") || "[]"));
    } catch {}
    window.addEventListener("popstate", read);
    window.addEventListener("rw-search", read);
    return () => {
      window.removeEventListener("popstate", read);
      window.removeEventListener("rw-search", read);
    };
  }, []);
  function toggle(id: string) {
    const next = saved.includes(id)
      ? saved.filter((x) => x !== id)
      : [...saved, id];
    S(next);
    try {
      localStorage.setItem("rw-guides", JSON.stringify(next));
    } catch {}
  }
  const priority = [
    ["safety", "shield", "car", "care"],
    ["cap", "house", "bag", "book"],
    ["shop", "bank", "car", "bag"],
  ][phase];
  const list = [...topics]
    .sort((a, b) => {
      const rank = (k: string) =>
        priority.includes(k) ? priority.indexOf(k) : priority.length;
      return rank(a.key) - rank(b.key);
    })
    .flatMap((t) =>
      t.issues.map((issue, i) => ({ t, issue, i, id: t.key + "-" + i })),
    )
    .filter(({ t, issue, id, i }) => {
      const terms = [
        t.title,
        t.hint,
        issue,
        tips[t.key][i],
        ...guides[t.key],
        ...t.proof,
      ];
      const content = terms.concat(terms.map(tr)).join(" ").toLowerCase();
      return (
        (!only || saved.includes(id)) &&
        (!category || t.key === category) &&
        (!roleTopics[role].length || roleTopics[role].includes(t.key)) &&
        query
          .toLowerCase()
          .trim()
          .split(/\s+/)
          .every((w) => content.includes(w))
      );
    });
  return (
    <section className="explorer">
      <div className="sky">
        <div>
          <b>{tr("RIGHTS LIBRARY • INDIA")}</b>
          <h1>{tr("Explore your rights")}</h1>
          <p>{tr("Find help for the moment you’re in.")}</p>
        </div>
        <img src="/book.webp" alt="" />
      </div>
      <div className="scenarioBar">
        <div className="queryBox">
          <Search size={19} />
          <input
            aria-label={tr("Search guides")}
            placeholder={tr("Search topics or situations")}
            value={query}
            onChange={(e) => Q(e.target.value)}
          />
          <Voice receive={Q} />
        </div>
        <Link className="more" href="/emergency">
          <Phone size={16} />
          {tr("Emergency help")}
        </Link>
        <Link className="more" href="/offline">
          <Download size={16} />
          {tr("Save offline")}
        </Link>
      </div>
      <div className="switch">
        {phases.map((x, i) => (
          <button key={x} aria-pressed={phase === i} onClick={() => P(i)}>
            {tr(x)}
          </button>
        ))}
      </div>
      <div className="scenarioFilters">
        <select
          aria-label={tr("Select a category")}
          value={category}
          onChange={(e) => C(e.target.value)}
        >
          <option value="">{tr("All categories")}</option>
          {topics.map((t) => (
            <option key={t.key} value={t.key}>
              {tr(t.title)}
            </option>
          ))}
        </select>
        <select
          aria-label={tr("Choose your role")}
          value={role}
          onChange={(e) => R(+e.target.value)}
        >
          {roles.map((r, i) => (
            <option key={r} value={i}>
              {tr(r)}
            </option>
          ))}
        </select>
        <button
          className="more"
          aria-pressed={only}
          onClick={() => {
            if (!only) {
              C("");
              R(0);
              Q("");
            }
            O(!only);
          }}
        >
          <Bookmark fill={only ? "currentColor" : "none"} size={18} />
          {tr("Saved guides")} ({saved.length})
        </button>
      </div>
      <div className="scenarios" key={phase + "-" + role}>
        {list.map(({ t, issue, i, id }) => (
          <article key={id}>
            <div className="line">
              <Link className="more" href={"/explore/" + t.key}>
                <img
                  width="44"
                  style={{ background: t.color, borderRadius: 14 }}
                  src={"/" + t.key + ".webp"}
                  alt=""
                />
                {tr(t.title)}
              </Link>
              <button
                aria-label={tr(
                  saved.includes(id) ? "Remove bookmark" : "Save guide",
                )}
                aria-pressed={saved.includes(id)}
                onClick={() => toggle(id)}
              >
                <Bookmark
                  size={20}
                  fill={saved.includes(id) ? "currentColor" : "none"}
                />
              </button>
            </div>
            <h3>{tr(issue)}</h3>
            <p>
              {tr(
                phase === 0
                  ? tips[t.key][i]
                  : phase === 1
                    ? t.proof[i % t.proof.length]
                    : guides[t.key][2],
              )}
            </p>
            <details>
              <summary>
                {tr("View steps")} <ChevronDown size={18} />
              </summary>
              {roleTips[role] && <p>{tr(roleTips[role])}</p>}
              <ol>
                {[
                  guides[t.key][phase],
                  phase === 0 ? t.questions[0] : tips[t.key][i],
                  ...(phase === 2 ? [t.goal] : []),
                ].map((x) => (
                  <li key={x}>{tr(x)}</li>
                ))}
              </ol>
              <b>{tr("What to gather")}</b>
              <ul>
                {t.proof.map((x) => (
                  <li key={x}>{tr(x)}</li>
                ))}
              </ul>
              <a className="more" href={t.url} target="_blank" rel="noreferrer">
                {tr(t.name)} ↗
              </a>
            </details>
            <div className="links">
              <Link href={"/help/" + t.key + "/" + i}>
                {tr(phase === 1 ? "Checklist" : "Start a draft")}{" "}
                <ArrowRight size={16} />
              </Link>
              <Link href={"/ask/" + t.key}>{tr("Ask")}</Link>
            </div>
          </article>
        ))}
      </div>
      {!list.length && (
        <div className="empty">
          {tr(
            only && !saved.length
              ? "No saved guides yet"
              : "No matching guide.",
          )}{" "}
          <button
            onClick={() => {
              C("");
              Q("");
              R(0);
              O(false);
            }}
          >
            {tr("Reset search")}
          </button>
        </div>
      )}
    </section>
  );
}
