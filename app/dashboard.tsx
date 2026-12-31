"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import {
  Search,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  CalendarDays,
  ChevronRight,
  Pin,
  Plus,
  FolderOpen,
  X,
} from "lucide-react";
import { useLanguage } from "./language";
import { topics, type Case } from "./topics";
import { toolkit } from "./tools";
import "./dashboard.css";

const library = topics.flatMap((t) =>
  t.issues.map((issue, i) => ({
    id: t.key + "-" + i,
    title: issue,
    group: t.title,
    href: "/explore/" + t.key + "/" + i,
  })),
);
export function PinCase({ item, change }: { item: Case; change: () => void }) {
  const { tr } = useLanguage();
  return (
    <button
      type="button"
      className="casePin"
      aria-label={tr("Pin case") + " · " + tr(item.issue)}
      title={tr("Pin case")}
      aria-pressed={!!item.pinned}
      onClick={change}
    >
      <Pin size={17} fill={item.pinned ? "currentColor" : "none"} />
    </button>
  );
}
export default function Dashboard({
  name,
  cases,
  pin,
}: {
  name: string;
  cases: Case[];
  pin: (item: Case) => void;
}) {
  const { tr, lang } = useLanguage();
  const [saved, setSaved] = useState<string[]>([]);
  const [q, setQ] = useState("");
  const search = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function read() {
      try {
        const data = JSON.parse(localStorage.getItem("rw-guides") || "[]");
        if (Array.isArray(data)) setSaved(data);
      } catch {}
    }
    function shortcut(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        search.current?.focus();
      }
    }
    read();
    window.addEventListener("storage", read);
    window.addEventListener("keydown", shortcut);
    return () => {
      window.removeEventListener("storage", read);
      window.removeEventListener("keydown", shortcut);
    };
  }, []);
  const guides = saved
    .map((id) => library.find((g) => g.id === id))
    .filter(Boolean)
    .reverse();
  const open = cases.filter((c) => !c.closed);
  const date = new Date();
  const today = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
  const due = open
    .filter((c) => c.due && c.due >= today)
    .sort((a, b) => a.due.localeCompare(b.due));
  const recent = [...cases].sort(
    (a, b) =>
      Number(!!b.pinned) - Number(!!a.pinned) ||
      Number(a.closed) - Number(b.closed),
  );
  const query = q.trim().toLowerCase();
  const results = query
    ? [
        ...recent.map((c) => ({
          title: c.issue,
          group: "My cases",
          href: "/cases/" + c.id,
        })),
        ...toolkit.map(([key, title]) => ({
          title,
          group: "Tools",
          href: "/" + key,
        })),
        ...library,
      ]
        .filter((r) =>
          [r.title, r.group, tr(r.title), tr(r.group)]
            .join(" ")
            .toLowerCase()
            .includes(query),
        )
        .slice(0, 8)
    : [];

  return (
    <div className="desk">
      <section className="deskHero">
        <div>
          <div className="deskDate">
            <CalendarDays size={16} />
            {date.toLocaleDateString(lang, {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </div>
          <h1>
            {tr("Welcome")}, {name.split(" ")[0]}!
          </h1>
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              if (results.length)
                search.current?.form?.querySelector("a")?.click();
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") setQ("");
            }}
          >
            <Search size={20} />
            <input
              ref={search}
              value={q}
              aria-label={tr("Search topics")}
              placeholder={tr("What do you need help with?")}
              onChange={(e) => setQ(e.target.value)}
            />
            {q ? (
              <button
                type="button"
                aria-label={tr("Clear search")}
                onClick={() => {
                  setQ("");
                  search.current?.focus();
                }}
              >
                <X size={18} />
              </button>
            ) : (
              <kbd>Ctrl K</kbd>
            )}
            {query && (
              <div className="deskMatches">
                {results.length ? (
                  results.map((r) => (
                    <Link key={r.href} href={r.href}>
                      <span>{tr(r.title)}</span>
                      <small>{tr(r.group)}</small>
                    </Link>
                  ))
                ) : (
                  <p>{tr("No matching text found.")}</p>
                )}
              </div>
            )}
          </form>
        </div>
        <img src="/hero.webp" alt="" />
      </section>
      <div className="deskGrid">
        <section className="deskCases">
          <div className="deskTitle">
            <FolderOpen />
            <h2>{tr("My cases")}</h2>
            <Link href="/cases">
              {tr("View all")} <ArrowUpRight size={17} />
            </Link>
          </div>
          {cases.length ? (
            <>
              <div className="deskCounts">
                {[
                  [tr("Open"), open.length],
                  [tr("Resolved"), cases.length - open.length],
                ].map(([label, n]) => (
                  <div key={label}>
                    <strong>{n}</strong> {label}
                  </div>
                ))}
              </div>
              {recent.slice(0, 4).map((c) => (
                <div className="deskRow" key={c.id}>
                  <img alt="" src={"/" + c.key + ".webp"} />
                  <Link href={"/cases/" + c.id}>
                    <strong>{tr(c.issue)}</strong>
                    <small>
                      {tr(c.closed ? "Resolved" : "Open")} · {c.date}
                    </small>
                  </Link>
                  <PinCase item={c} change={() => pin(c)} />
                </div>
              ))}
            </>
          ) : (
            <div className="deskEmpty">
              <img src="/bag.webp" alt="" />
              <h3>{tr("No saved cases yet")}</h3>
              <p>{tr("Start a guided case to build your first draft.")}</p>
              <Link className="btn" href="/help">
                <Plus size={18} />
                {tr("Start a case")}
              </Link>
            </div>
          )}
        </section>
        <div className="deskSide">
          <section>
            <div className="deskTitle">
              <CalendarDays />
              <h2>{tr("Upcoming deadlines")}</h2>
              {due.length > 3 && (
                <Link href="/timeline">
                  {tr("View all")}
                  <ArrowUpRight size={17} />
                </Link>
              )}
            </div>
            {due.length ? (
              due.slice(0, 3).map((c) => (
                <Link key={c.id} className="deskRow" href={"/timeline/" + c.id}>
                  <time dateTime={c.due}>
                    {new Date(c.due + "T12:00:00").toLocaleDateString(lang, {
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                  <strong>{tr(c.issue)}</strong>
                  <ChevronRight size={17} />
                </Link>
              ))
            ) : (
              <p>{tr("No upcoming deadlines")}</p>
            )}
          </section>
          <section>
            <div className="deskTitle">
              <Bookmark />
              <h2>{tr("Saved guides")}</h2>
              {!!guides.length && (
                <Link href="/explore?saved=1">
                  {tr("View all")} <ArrowUpRight size={17} />
                </Link>
              )}
            </div>
            {guides.length ? (
              guides.slice(0, 3).map((g) => (
                <Link key={g.id} className="deskRow" href={g.href}>
                  <strong>{tr(g.title)}</strong>
                  <ChevronRight size={17} />
                </Link>
              ))
            ) : (
              <>
                <p>{tr("No saved guides yet")}</p>
                <Link className="more" href="/explore">
                  {tr("Explore rights")} <ArrowRight size={17} />
                </Link>
              </>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
