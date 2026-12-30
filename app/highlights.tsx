import { useLanguage } from "./language";
import { preservesNumbers, patterns, excerpts, sentences } from "./review";
import { CalendarDays, IndianRupee, ListChecks, Languages } from "lucide-react";
import { useState } from "react";

export function Highlights({
  initial,
  controlled,
  lines,
  summary,
}: {
  initial?: Map<string, string>;
  controlled?: boolean;
  lines: string[];
  summary: string;
}) {
  const { lang, tr } = useLanguage();
  const [expanded, set] = useState<number[]>([]),
    [busy, B] = useState(false),
    [failed, F] = useState(false),
    [translations, T] = useState<Map<string, string>>(initial ?? new Map()),
    [original, O] = useState(false);
  const rules = patterns(tr);
  const mark = new RegExp(
    "(" +
      [...rules.map((x) => x.source), "\\p{N}+(?:[.,:]\\p{N}+)*"].join("|") +
      ")",
    "giu",
  );
  function highlight(s: string) {
    return s
      .split(mark)
      .map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
  }
  const groups = rules.map((rule, i) => ({
    title: ["Dates and deadlines", "Amounts and fees", "Requested actions"][i],
    Icon: [CalendarDays, IndianRupee, ListChecks][i],
    items: excerpts(lines, rule),
  }));
  const visible = groups.map(({ items }, i) =>
    expanded.includes(i) ? items : items.slice(0, 4),
  );
  const pending = [...new Set(visible.flat())].filter(
    (x) => /[a-z]{2}/i.test(x) && !translations.has(x),
  );
  async function translate() {
    B(true);
    F(false);
    try {
      for (let i = 0; i < pending.length; i += 24) {
        const batch = pending.slice(i, i + 24);
        const res = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ lang, lines: batch }),
        });
        if (!res.ok) throw Error();
        const values: string[] = await res.json();
        const safe = batch
          .map((x, j) => [x, values[j]] as const)
          .filter(([x, y]) => preservesNumbers(x, y));
        if (safe.length < batch.length) F(true);
        T((prev) => new Map([...prev, ...safe]));
      }
      O(false);
    } catch {
      F(true);
    } finally {
      B(false);
    }
  }
  return (
    <div className="highlights">
      <p>{tr("Keyword matches from the original. These may miss details.")}</p>
      {!controlled && lang !== "en" && pending.length > 0 && (
        <>
          <button className="more" disabled={busy} onClick={translate}>
            <Languages size={18} />
            {tr(busy ? "Translating…" : "Translate highlights")}
          </button>
          <small>
            {tr(
              "Translate English excerpts on the RightWise server. Remove private details first.",
            )}
          </small>
        </>
      )}
      {failed && (
        <p role="alert">
          {tr("Translation unavailable. Showing the original wording.")}
        </p>
      )}
      {!controlled && translations.size > 0 && (
        <>
          <button className="more" onClick={() => O(!original)}>
            {tr(original ? "Show translation" : "Original wording")}
          </button>
          <small>
            {tr(
              "Machine translation. Check the English original and official sources.",
            )}
          </small>
        </>
      )}
      {summary && (
        <>
          <h3>{tr("On-device AI summary")}</h3>
          <ul>
            {sentences(summary).map((x) => (
              <li key={x} dir="auto">
                {highlight(x)}
              </li>
            ))}
          </ul>
        </>
      )}
      {groups.map(({ title, Icon, items }, i) => (
        <div className={"reviewGroup group" + i} key={title}>
          <h3>
            <Icon size={19} />
            {tr(title)} <small>{items.length}</small>
          </h3>
          {!items.length ? (
            <p>{tr("No clear match. Check the original.")}</p>
          ) : (
            <ul>
              {visible[i].map((x) => (
                <li key={x} dir="auto">
                  {highlight(original ? x : translations.get(x) || x)}
                  {!original && translations.has(x) && (
                    <details>
                      <summary>{tr("Original wording")}</summary>
                      {highlight(x)}
                    </details>
                  )}
                </li>
              ))}
            </ul>
          )}
          {items.length > 4 && (
            <button
              className="more"
              aria-expanded={expanded.includes(i)}
              onClick={() =>
                set(
                  expanded.includes(i)
                    ? expanded.filter((n) => n !== i)
                    : [...expanded, i],
                )
              }
            >
              {tr(expanded.includes(i) ? "Show less" : "Show more")}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
