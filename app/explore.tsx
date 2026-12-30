"use client";
import { protections } from "./laws";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Bookmark,
  ChevronDown,
  CheckCircle2,
  AlertTriangle,
  Phone,
  Search,
  Download,
  ListChecks,
  ExternalLink,
  X,
} from "lucide-react";
import { useLanguage } from "./language";
import { Voice } from "./voice";
import { topics, type Topic } from "./topics";
import { phases } from "./extra";
import {
  availableRoles,
  protocol,
  roles,
  plans,
  references,
} from "./protocols";
import { QuickActions } from "./quickActions";
import "./protocol.css";

type Route = { topic?: Topic; index?: number };
const size = 5;
const items = topics.flatMap((t) =>
  t.issues.map((issue, i) => ({ t, i, issue, id: t.key + "-" + i })),
);
export function Explore({ topic, index }: Route) {
  const { tr } = useLanguage();
  const router = useRouter();
  const [phase, P] = useState(0),
    [role, R] = useState(0),
    [page, G] = useState(0),
    [query, Q] = useState(""),
    [saved, S] = useState<string[]>([]),
    [only, O] = useState(false),
    [all, A] = useState(false);
  const detail = topic && index !== undefined;
  function read() {
    const p = new URLSearchParams(location.search);
    const r = Number(p.get("role"));
    R(
      roles[r] && (!detail || availableRoles(topic.key, index).includes(r))
        ? r
        : 0,
    );
    const stage = Number(p.get("stage"));
    P(phases[stage] ? stage : 0);
    G(Math.max(0, parseInt(p.get("page") || "0") || 0));
    Q(p.get("q") || "");
    O(p.has("saved"));
    A(p.has("all"));
  }
  useEffect(() => {
    read();
    try {
      const v = JSON.parse(localStorage.getItem("rw-guides") || "[]");
      if (Array.isArray(v)) S(v);
    } catch {}
    window.addEventListener("popstate", read);
    window.addEventListener("rw-search", read);
    return () => {
      window.removeEventListener("popstate", read);
      window.removeEventListener("rw-search", read);
    };
  }, [topic, index]);
  function url(
    path: string,
    overrides: Record<string, string | number | boolean> = {},
  ) {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries({
      stage: phase,
      role,
      page,
      q: query,
      saved: only,
      all,
      ...overrides,
    }))
      if (v) p.set(k, String(v));
    return path + (p.size ? "?" + p : "");
  }
  function update(values: Record<string, string | number | boolean>) {
    history.replaceState(
      null,
      "",
      url(location.pathname, { page: 0, ...values }),
    );
    read();
  }
  function toggle(id: string) {
    const next = saved.includes(id)
      ? saved.filter((x) => x !== id)
      : [...saved, id];
    S(next);
    try {
      localStorage.setItem("rw-guides", JSON.stringify(next));
    } catch {}
  }
  function bookmark(id: string) {
    return (
      <button
        className="mark"
        aria-label={tr(saved.includes(id) ? "Remove bookmark" : "Save guide")}
        aria-pressed={saved.includes(id)}
        onClick={() => toggle(id)}
      >
        <Bookmark
          size={20}
          fill={saved.includes(id) ? "currentColor" : "none"}
        />
      </button>
    );
  }
  const tabs = (
    <div className="switch">
      {phases.map((s, i) => (
        <button
          key={s}
          aria-pressed={phase === i}
          onClick={() => update({ stage: i, ...(detail ? { page } : {}) })}
        >
          {tr(s)}
        </button>
      ))}
    </div>
  );
  if (detail) {
    const id = topic.key + "-" + index,
      active = role || 1;
    return (
      <section className="explorer protocols">
        <div className="line">
          <Link
            className="more"
            href={url(
              all || only || query ? "/explore" : "/explore/" + topic.key,
            )}
          >
            <ArrowLeft />
            {tr(all || only || query ? "All situations" : topic.title)}
          </Link>
          {bookmark(id)}
        </div>
        <div className="sky">
          <div>
            <b>{tr(phases[phase])}</b>
            <h1>{tr(topic.issues[index])}</h1>
            <p>
              {tr(roles[active])} ·{" "}
              {tr(protocol(topic, index, phase, active).focus)}
            </p>
          </div>
          <img src={"/" + topic.key + ".webp"} alt="" />
        </div>
        {tabs}
        <h3>{tr("Choose your role")}</h3>
        <div className="rolePills">
          {availableRoles(topic.key, index).map((r) => (
            <button
              key={r}
              aria-pressed={active === r}
              onClick={() => update({ role: r, page })}
            >
              {active === r && <CheckCircle2 size={16} />}
              {tr(roles[r])}
            </button>
          ))}
        </div>
        <Protocol
          key={id}
          topic={topic}
          index={index}
          phase={phase}
          role={active}
        />
      </section>
    );
  }
  const priority = [
    ["car", "care", "safety", "shield"],
    ["cap", "house", "bag", "book"],
    ["shop", "bank", "car", "bag"],
  ][phase];
  const rank = (k: string) =>
    priority.includes(k) ? priority.indexOf(k) : priority.length;
  const match = items
    .filter(({ t, i, id, issue }) => {
      if (
        (topic && t.key !== topic.key) ||
        (role && !availableRoles(t.key, i).includes(role)) ||
        (only && !saved.includes(id))
      )
        return false;
      const terms = [t.title, issue, ...plans[issue]];
      const haystack = terms.concat(terms.map(tr)).join(" ").toLowerCase();
      return query
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .every((w) => haystack.includes(w));
    })
    .sort((a, b) => rank(a.t.key) - rank(b.t.key));
  const browsing = !topic && !query && !only && !all;
  const last = Math.max(0, Math.ceil(match.length / size) - 1),
    current = Math.min(page, last);
  return (
    <section className="explorer protocols">
      {!browsing && (
        <Link
          className="more"
          href={url("/explore", {
            page: 0,
            q: "",
            all: false,
            saved: false,
            role: 0,
          })}
        >
          <ArrowLeft />
          {tr("Return to categories")}
        </Link>
      )}
      <div className="sky">
        <div>
          <b>{tr("RIGHTS LIBRARY • INDIA")}</b>
          <h1>{tr(topic?.title || "Explore your rights")}</h1>
          <p>
            {tr(
              topic?.key === "car"
                ? "Police and criminal procedure"
                : topic?.hint || "Find help for the moment you’re in.",
            )}
          </p>
        </div>
        <img src={"/" + (topic?.key || "book") + ".webp"} alt="" />
      </div>
      <div className="scenarioBar">
        <div className="queryBox">
          <Search size={19} />
          <input
            aria-label={tr("Search guides")}
            placeholder={tr("Search topics or situations")}
            value={query}
            onChange={(e) => update({ q: e.target.value })}
          />
          {query && (
            <button
              aria-label={tr("Clear search")}
              onClick={() => update({ q: "" })}
            >
              <X size={16} />
            </button>
          )}
          <Voice receive={(q) => update({ q })} />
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
      {tabs}
      <div className="scenarioFilters">
        <select
          aria-label={tr("Select a category")}
          value={topic?.key || ""}
          onChange={(e) => {
            router.push(
              url("/explore" + (e.target.value ? "/" + e.target.value : ""), {
                page: 0,
                all: !e.target.value,
              }),
            );
          }}
        >
          <option value="">{tr("All categories")}</option>
          {topics.map((t) => (
            <option value={t.key} key={t.key}>
              {tr(t.title)}
            </option>
          ))}
        </select>
        <select
          aria-label={tr("Choose your role")}
          value={role}
          onChange={(e) => update({ role: +e.target.value })}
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
          onClick={() => update({ saved: !only })}
        >
          <Bookmark size={18} fill={only ? "currentColor" : "none"} />
          {tr("Saved guides")} ({saved.length})
        </button>
      </div>
      <div className="line">
        <h2>{tr(browsing ? "Select a category" : "Select a situation")}</h2>
        {browsing ? (
          <button className="more" onClick={() => update({ all: true })}>
            {tr("View all situations")} ({match.length})
          </button>
        ) : (
          <b>{match.length}</b>
        )}
      </div>
      {browsing ? (
        <div className="categoryDeck">
          {[...new Set(match.map((x) => x.t))].map((t) => (
            <Link key={t.key} href={url("/explore/" + t.key, { page: 0 })}>
              <img
                style={{ background: t.color }}
                src={"/" + t.key + ".webp"}
                alt=""
              />
              <span>
                <strong>{tr(t.title)}</strong>
                <small>
                  {tr(
                    t.key === "car" ? "Police and criminal procedure" : t.hint,
                  )}
                </small>
              </span>
              <ArrowRight />
            </Link>
          ))}
        </div>
      ) : (
        <div className="encounters">
          {match
            .slice(current * size, (current + 1) * size)
            .map(({ t, i, issue, id }) => (
              <article key={id}>
                {bookmark(id)}
                <Link
                  href={url("/explore/" + t.key + "/" + i, { page: current })}
                >
                  <small>
                    {tr(t.title)} · {tr("Available roles")}{" "}
                    {availableRoles(t.key, i).length}
                  </small>
                  <h3>{tr(issue)}</h3>
                  <p>
                    {tr(protocol(t, i, phase, role).steps[0])}
                    {role > 1 && (
                      <> {tr(protocol(t, i, phase, role).steps[1])}</>
                    )}
                  </p>
                  <span className="more">
                    {tr("Open protocol")} <ArrowRight size={16} />
                  </span>
                </Link>
              </article>
            ))}
        </div>
      )}
      {!browsing && last > 0 && (
        <div className="pager">
          <button
            disabled={!current}
            onClick={() => {
              update({ page: current - 1 });
              window.scrollTo(0, 0);
            }}
          >
            {tr("Previous page")}
          </button>
          {current + 1} / {last + 1}
          <button
            disabled={current >= last}
            onClick={() => {
              update({ page: current + 1 });
              window.scrollTo(0, 0);
            }}
          >
            {tr("Next page")}
          </button>
        </div>
      )}
      {!match.length && (
        <div className="empty">
          {tr(
            only && !saved.length
              ? "No saved guides yet"
              : "No matching guide.",
          )}{" "}
          <button
            onClick={() => update({ role: 0, q: "", saved: false, all: false })}
          >
            {tr("Reset search")}
          </button>
        </div>
      )}
    </section>
  );
}
function Protocol({
  topic,
  index,
  phase,
  role,
}: {
  topic: Topic;
  index: number;
  phase: number;
  role: number;
}) {
  const { tr, lang } = useLanguage();
  const { steps, proof, caution, issue, first, second, other, current } =
    protocol(topic, index, phase, role);
  const dialog = useRef<HTMLDialogElement>(null);
  const [done, D] = useState<Record<string, boolean>>({});
  const tasks = [...new Set([...current, ...proof])];
  const key = (s: string) => phase + "-" + role + "-" + s;
  const count = tasks.filter((s) => done[key(s)]).length;

  const [english, setEnglish] = useState(false);
  const show = (s: string) => (english ? s : tr(s));
  const laws = protections(issue, phase, role);
  const visible = role === 1 ? 1 : 2;
  const lawCard = ({
    id,
    title,
    url,
    section,
    summary,
  }: (typeof laws)[number]) => (
    <article key={id}>
      <a href={url} target="_blank" rel="noreferrer">
        {title} · {section} <ExternalLink size={15} />
      </a>
      <p>{show(summary)}</p>
    </article>
  );
  const items = (list: string[], avoid = false) =>
    list.map((x, i) => {
      const stage = other[i - list.length + 2];
      const [headline, ...rest] = show(x).split(/(?<=[.!?।])\s+/u);
      return (
        <li key={x}>
          {stage !== undefined && <small>{tr(phases[stage])}</small>}
          {avoid && role > 1 && i === 2 && (
            <small>{tr("For the person affected")}</small>
          )}
          {headline}
          {rest.length > 0 && <span>{rest.join(" ")}</span>}
        </li>
      );
    });
  return (
    <>
      <QuickActions
        text={[
          issue,
          roles[role],
          phases[phase],
          ...current,
          "What to avoid",
          ...caution.slice(0, -2),
          ...laws.slice(0, visible).map((l) => l.summary),
        ]
          .map(tr)
          .join(". ")}
      />
      {lang !== "en" && (
        <button className="more" onClick={() => setEnglish(!english)}>
          {tr(english ? "Show translation" : "Show English")}
        </button>
      )}
      {role !== 1 && (
        <p className="callout">
          <b>{tr("For the person affected")} · </b>
          {show(first)} {show(second)}
        </p>
      )}
      <div className="planGrid" key={phase + "-" + role}>
        <section>
          <h2>
            <CheckCircle2 />
            {tr("Do’s")}
          </h2>
          <ol className="advice">{items(steps)}</ol>
          <h3>{tr("What to gather")}</h3>
          <ul>
            {proof.map((x) => (
              <li key={x}>{show(x)}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>
            <AlertTriangle />
            {tr("Don’ts")}
          </h2>
          <ul className="advice">{items(caution, true)}</ul>
        </section>
        <div className="lawPanel">
          <h2>{tr("Laws and protections")}</h2>
          <b>
            {tr(roles[role])} · {tr(phases[phase])}
          </b>
          {laws.slice(0, visible).map(lawCard)}
          <details>
            <summary>
              {tr("Related provisions")} ({laws.length - visible}){" "}
              <ChevronDown size={18} />
            </summary>
            {laws.slice(visible).map(lawCard)}
            <h3>{tr("Official references")}</h3>
            {references(topic, index).map(([name, url]) => (
              <a
                key={url}
                className="more"
                href={url}
                target="_blank"
                rel="noreferrer"
              >
                {tr(name)} <ExternalLink size={16} />
              </a>
            ))}
            <p>
              {tr(
                "Procedures can vary. Confirm the relevant rules and deadlines before sending your response.",
              )}
            </p>
          </details>
        </div>
      </div>
      <p className="caption">
        {tr(
          lang === "en"
            ? "General information only. Consult a qualified lawyer for advice on your situation."
            : "Machine translation. Check the English original and official sources.",
        )}
      </p>
      <div className="protocolDock">
        <Link className="more" href={"/ask/" + topic.key + "/" + index}>
          {tr("Ask RightWise")}
        </Link>
        <Link className="more" href={"/help/" + topic.key + "/" + index}>
          {tr("Start a draft")}
        </Link>
        <button className="btn" onClick={() => dialog.current?.showModal()}>
          <ListChecks />
          {tr("Checklist")} {count}/{tasks.length}
        </button>
      </div>
      <dialog
        className="planSheet"
        ref={dialog}
        aria-labelledby="planTitle"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <section>
          <div className="line">
            <h2 id="planTitle">{tr("Your checklist")}</h2>
            <button
              aria-label={tr("Close")}
              onClick={() => dialog.current.close()}
            >
              <X />
            </button>
          </div>
          <p>
            {tr(issue)} · {tr(phases[phase])} · {tr(roles[role])}
          </p>
          <progress max={tasks.length} value={count} />
          {tasks.map((x) => (
            <label key={key(x)}>
              <input
                type="checkbox"
                checked={!!done[key(x)]}
                onChange={() =>
                  D((prev) => ({ ...prev, [key(x)]: !prev[key(x)] }))
                }
              />
              {tr(x)}
            </label>
          ))}
          <button className="btn" onClick={() => dialog.current.close()}>
            {tr("Done")} · {count}/{tasks.length}
          </button>
        </section>
      </dialog>
    </>
  );
}
