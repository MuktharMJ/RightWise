"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { useLanguage } from "./language";
import type { Case } from "./topics";
import { downloadReminder } from "./tools";
import "./deadlines.css";

type Entry = { id: string; date: string; title: string; caseId?: string };
const dateOf = (s: string) => new Date(s + "T12:00:00");
function iso(d: Date) {
  return [
    String(d.getFullYear()).padStart(4, "0"),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export default function Deadlines({
  cases,
  bucket,
  update,
}: {
  cases: Case[];
  bucket: string;
  update: (items: Case[]) => boolean;
}) {
  const { tr, lang } = useLanguage();
  const key = bucket + ":deadlines";
  const [notes, setNotes] = useState<Entry[]>([]);
  const [month, show] = useState(() => new Date());
  const [all, expand] = useState(false);
  const [draft, setDraft] = useState<Entry | null>(null);
  const [error, fail] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const today = iso(new Date());
  const open = cases.filter((c) => !c.closed);
  const linked = open
    .filter((c) => c.due)
    .map((c) => ({
      id: c.id,
      date: c.due,
      title: c.dueLabel || tr(c.issue),
      caseId: c.id,
    }));
  const entries: Entry[] = [...notes, ...linked].sort((a, b) =>
    a.date.localeCompare(b.date),
  );
  const upcoming = entries.filter((e) => e.date >= today);
  const y = month.getFullYear(),
    m = month.getMonth();
  const days = new Date(y, m + 1, 0).getDate();
  const first = new Date(y, m, 1).getDay();
  const selected = open.find((c) => c.id === draft?.caseId);
  useEffect(() => {
    function read() {
      try {
        const data = JSON.parse(localStorage.getItem(key) || "[]");
        if (Array.isArray(data)) setNotes(data);
      } catch {
        fail(true);
      }
    }
    read();
    window.addEventListener("storage", read);
    return () => window.removeEventListener("storage", read);
  }, [key]);
  function edit(item?: Entry, date = today) {
    fail(false);
    setDraft(item || { id: "", title: "", date });
    dialog.current.showModal();
  }
  function store(next: Entry[]) {
    localStorage.setItem(key, JSON.stringify(next));
    setNotes(next);
  }
  function save(remove = false) {
    try {
      if (draft.caseId) {
        if (!selected) return;
        if (
          !update(
            cases.map((c) =>
              c.id === selected.id
                ? {
                    ...c,
                    due: remove ? "" : draft.date,
                    dueLabel: remove
                      ? ""
                      : draft.id === c.id
                        ? c.dueLabel
                        : draft.title.trim(),
                  }
                : c,
            ),
          )
        ) {
          fail(true);
          return;
        }
        if (draft.id && !linked.some((e) => e.id === draft.id))
          store(notes.filter((e) => e.id !== draft.id));
      } else {
        const next = notes.filter((e) => e.id !== draft.id);
        if (!remove)
          next.push({
            id: draft.id || crypto.randomUUID(),
            title: draft.title.trim(),
            date: draft.date,
          });
        store(next);
      }
      show(dateOf(draft.date));
      dialog.current.close();
    } catch {
      fail(true);
    }
  }
  function row(e: Entry) {
    return (
      <div className="agendaRow" key={e.id}>
        <button onClick={() => edit(e)}>
          <time dateTime={e.date}>
            {dateOf(e.date).toLocaleDateString(lang, {
              month: "short",
              day: "numeric",
            })}
          </time>
          <strong>{e.title}</strong>
        </button>
        {e.caseId && (
          <Link href={"/timeline/" + e.caseId}>{tr("Timeline")}</Link>
        )}
        <button
          aria-label={tr("Add to calendar") + " · " + e.title}
          title={tr("Add to calendar")}
          onClick={() => downloadReminder(e.id, e.date)}
        >
          <CalendarPlus size={18} />
        </button>
      </div>
    );
  }
  return (
    <section className="agenda">
      <div className="deskTitle">
        <CalendarDays />
        <h2>{tr("Upcoming deadlines")}</h2>
        <button className="addDate" onClick={() => edit()}>
          <Plus size={16} />
          {tr("Add event")}
        </button>
      </div>
      <div className="monthNav">
        <button
          aria-label={tr("Previous")}
          onClick={() => show(new Date(y, m - 1, 1))}
        >
          <ChevronLeft size={18} />
        </button>
        <button onClick={() => show(new Date())}>
          {month.toLocaleDateString(lang, {
            month: "long",
            year: "numeric",
            calendar: "gregory",
          })}
        </button>
        <button
          aria-label={tr("Next")}
          onClick={() => show(new Date(y, m + 1, 1))}
        >
          <ChevronRight size={18} />
        </button>
      </div>
      <div className="dayGrid">
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i}>
            {new Date(2023, 0, 1 + i).toLocaleDateString(lang, {
              weekday: "short",
            })}
          </span>
        ))}
        {Array.from({ length: first }, (_, i) => (
          <i key={i} />
        ))}
        {Array.from({ length: days }, (_, i) => {
          const day = new Date(y, m, i + 1),
            date = iso(day),
            events = entries.filter((e) => e.date === date);
          return (
            <button
              key={date}
              aria-label={[
                day.toLocaleDateString(lang, { dateStyle: "long" }),
                ...events.map((e) => e.title),
              ].join(" ")}
              aria-current={date === today ? "date" : undefined}
              className={events.length ? "marked" : ""}
              onClick={() => edit(undefined, date)}
            >
              {(i + 1).toLocaleString(lang)}
            </button>
          );
        })}
      </div>
      {upcoming.length ? (
        upcoming.slice(0, all ? undefined : 3).map(row)
      ) : (
        <p>{tr("No upcoming deadlines")}</p>
      )}
      {upcoming.length > 3 && (
        <button className="more" onClick={() => expand(!all)}>
          {tr(all ? "Close" : "View all")}
        </button>
      )}
      {error && !draft && <p role="alert">{tr("Unable to save changes.")}</p>}
      <dialog
        className="deadlineDialog"
        ref={dialog}
        onClose={() => setDraft(null)}
        aria-labelledby="deadlineTitle"
      >
        {draft && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              save();
            }}
          >
            <div className="monthNav">
              <h2 id="deadlineTitle">{tr("Deadline")}</h2>
              <button
                type="button"
                aria-label={tr("Close")}
                onClick={() => dialog.current.close()}
              >
                <X />
              </button>
            </div>
            {!draft.id &&
              entries
                .filter((e) => e.date === draft.date)
                .map((e) => (
                  <button
                    key={e.id}
                    type="button"
                    className="existingDate"
                    onClick={() => setDraft(e)}
                  >
                    {e.title}
                    <ChevronRight size={16} />
                  </button>
                ))}
            <label>
              {tr("Deadline")}
              <input
                type="date"
                required
                value={draft.date}
                onChange={(e) => setDraft({ ...draft, date: e.target.value })}
              />
            </label>
            <label>
              {tr("Select case")}
              <select
                disabled={!!draft.id && linked.some((e) => e.id === draft.id)}
                value={draft.caseId || ""}
                onChange={(e) => setDraft({ ...draft, caseId: e.target.value })}
              >
                <option value="">{tr("No case")}</option>
                {open.map((c) => (
                  <option key={c.id} value={c.id}>
                    {tr(c.issue)} · {c.date} · {c.id.slice(0, 4)}
                  </option>
                ))}
              </select>
            </label>
            {selected ? (
              selected.due &&
              selected.due !== draft.date && (
                <p>
                  {tr("Next reminder")} · {selected.due} → {draft.date}
                </p>
              )
            ) : (
              <label>
                {tr("Follow-up")}
                <input
                  required
                  maxLength={100}
                  value={draft.title}
                  onChange={(e) =>
                    setDraft({ ...draft, title: e.target.value })
                  }
                />
              </label>
            )}
            {error && <p role="alert">{tr("Unable to save changes.")}</p>}
            <div className="buttons">
              {draft.id && (
                <button
                  type="button"
                  aria-label={tr("Delete event")}
                  onClick={() => {
                    if (confirm(tr("Remove this event?"))) save(true);
                  }}
                >
                  <Trash2 size={20} />
                </button>
              )}
              <button
                className="btn"
                disabled={!draft.date || (!selected && !draft.title.trim())}
              >
                {tr("Save changes")}
              </button>
            </div>
          </form>
        )}
      </dialog>
    </section>
  );
}
