"use client";
import { useLanguage } from "./language";
import { LanguageMenu } from "./language";
import ThemeToggle from "./theme";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, FormEvent } from "react";
import { motion, MotionConfig } from "framer-motion";
import {
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  Search,
  Menu,
  X,
  BookOpen,
  Check,
  Eye,
  EyeOff,
  Compass,
  FolderOpen,
  Download,
  Save,
  Trash2,
  UserRound,
  LogOut,
  Plus,
  CheckCircle2,
  LifeBuoy,
  House,
  Scale,
  LockKeyhole,
  MessageCircle,
} from "lucide-react";
import { Workspace, Tools, Explore, routes } from "./tools";
import "./tools.css";
import { ParticleField } from "./field";
import { Footer } from "./brand";
import Hero from "./hero";
import { topics, tips, letter, fresh, type Topic, type Case } from "./topics";
type User = { id: number; name: string; email: string };
const nav = [
  ["/ask", "Ask RightWise", MessageCircle],
  ["/explore", "Explore rights", Compass],
  ["/cases", "My cases", FolderOpen],
  ["/tools", "Tools", BookOpen],
  ["/emergency", "Emergency", LifeBuoy],
] as const;
function Logo() {
  const { tr, lang } = useLanguage();
  return (
    <Link href="/" className="logo">
      <i>
        <ShieldCheck size={26} strokeWidth={2.6} />
      </i>
      RightWise<span>.</span>
    </Link>
  );
}
function TopicGrid({
  list = topics.slice(0, 6),
  guide = false,
}: {
  list?: Topic[];
  guide?: boolean;
}) {
  const { tr, lang } = useLanguage();
  return (
    <div className={"grid " + (guide ? "large" : "")}>
      {list.map((t) => (
        <Link
          key={t.key}
          className="tile"
          href={"/explore/" + t.key}
          style={{ background: t.color }}
        >
          <ArrowUpRight size={18} />
          <img src={"/" + t.key + ".webp"} alt="" />
          <strong>{tr(t.title)}</strong>
          {guide && <small>{tr(t.hint)}</small>}
        </Link>
      ))}
    </div>
  );
}
function Intro({
  label,
  title,
  desc,
}: {
  label: string;
  title: string;
  desc?: string;
}) {
  const { tr, lang } = useLanguage();
  return (
    <div className="intro">
      <b>{tr(label)}</b>
      <h1>{tr(title)}</h1>
      {desc && <p>{tr(desc)}</p>}
    </div>
  );
}
function Home() {
  const { tr, lang } = useLanguage();
  return (
    <>
      <section className="hero">
        <motion.div
          className="copy"
          initial={{ opacity: 0.35, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48 }}
        >
          <div className="tag">
            <span className="flag" /> {tr("Made for India")}{" "}
          </div>
          <h1>
            {tr("Know your rights.")} <br />
            {tr("Find your")} <em>{tr("next step.")}</em>
          </h1>
          <p>
            {tr(
              "Explore everyday legal rights, get step-by-step guidance and prepare a response with confidence.",
            )}{" "}
          </p>
          <div className="buttons">
            <Link className="btn" href="/help">
              {tr("Get guidance")} <ArrowRight />
            </Link>
            <Link className="btn light" href="/ask">
              <MessageCircle /> {tr("Ask RightWise")}{" "}
            </Link>
          </div>
        </motion.div>
        <Hero />
      </section>
      <section className="browse">
        <div className="line">
          <h2>{tr("Explore by topic")}</h2>
          <Link className="more" href="/explore">
            {tr("View all guides")} <ArrowRight />
          </Link>
        </div>
        <TopicGrid />
      </section>
      <Tools home />
      <section className="wide">
        <img src="/paper.webp" alt="" />
        <div>
          <h2>{tr("Already have a case?")}</h2>
          <p>{tr("Pick up a draft or review your saved checklist.")}</p>
        </div>
        <Link className="btn light" href="/cases">
          {tr("My cases")} <ArrowRight />
        </Link>
      </section>
    </>
  );
}
function Library({ help }: { help: boolean }) {
  const { tr, lang } = useLanguage();
  const [q, Q] = useState("");
  const list = topics.filter((t) =>
    [t.title, t.hint, ...t.issues, ...[t.title, t.hint, ...t.issues].map(tr)]
      .join(" ")
      .toLowerCase()
      .includes(q.trim().toLowerCase()),
  );
  return (
    <>
      <Intro
        label={help ? tr("Guided help") : tr("Rights library")}
        title={help ? tr("What’s happening?") : tr("Explore your rights")}
        desc={
          help
            ? tr("Pick the closest situation to prepare a checklist and draft.")
            : tr("Search for a topic or choose a guide to get started.")
        }
      />
      <div className="search">
        <Search />
        <input
          aria-label={tr("Search guides")}
          placeholder={tr("Try “refund”, “rent” or “traffic”")}
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        {q && (
          <button onClick={() => Q("")} aria-label={tr("Clear search")}>
            <X />
          </button>
        )}
      </div>
      {!list.length ? (
        <div className="empty">
          {tr("No matching topics.")}{" "}
          <button onClick={() => Q("")}>{tr("Show all guides")}</button>
        </div>
      ) : help ? (
        <div className="rows">
          {list.map((t) => (
            <Link className="row" key={t.key} href={"/help/" + t.key}>
              <img
                src={"/" + t.key + ".webp"}
                alt=""
                style={{ background: t.color }}
              />
              <div>
                <h3>{tr(t.title)}</h3>
                <p>{tr(t.hint)}</p>
              </div>
              <ChevronRight />
            </Link>
          ))}
        </div>
      ) : (
        <TopicGrid list={list} guide />
      )}
    </>
  );
}
function External({ t }: { t: Topic }) {
  const { tr, lang } = useLanguage();
  return (
    <a href={t.url} target="_blank" rel="noreferrer" className="more">
      {tr(t.name)} <ArrowUpRight />
    </a>
  );
}
function Guide({ t }: { t: Topic }) {
  const { tr, lang } = useLanguage();
  return (
    <div className="narrow">
      <Link className="more" href="/explore">
        <ArrowLeft />
        {tr("All topics")}{" "}
      </Link>
      <section className="topicHead" style={{ background: t.color }}>
        <img src={"/" + t.key + ".webp"} alt="" />
        <div>
          <h1>{tr(t.title)}</h1>
          <p>{tr(t.hint)}</p>
        </div>
      </section>
      <div className="panel">
        <h2>{tr("What do you need help with?")}</h2>
        {t.issues.map((v, i) => (
          <Link key={v} href={"/help/" + t.key + "/" + i} className="choice">
            <div>
              {tr(v)}
              <p className="tip">{tr(tips[t.key][i])}</p>
            </div>
            <ChevronRight />
          </Link>
        ))}
      </div>
      <div className="panel">
        <h2>{tr("What to gather")}</h2>
        <Link className="more" href={"/ask/" + t.key}>
          {tr("Ask RightWise about this topic →")}{" "}
        </Link>
        <p>
          {tr(
            "Keep a dated copy of what happened. These records may help you explain your situation.",
          )}{" "}
        </p>
        {t.proof.map((v) => (
          <div key={v} className="record">
            <Check />
            {tr(v)}
          </div>
        ))}
        <hr />
        <h3>{tr("Check the official source")}</h3>
        <p>
          {tr(
            "Procedures can vary. Confirm the relevant rules and deadlines before sending your response.",
          )}{" "}
        </p>
        <External t={t} />
      </div>
    </div>
  );
}
function Resources() {
  const { tr, lang } = useLanguage();
  return (
    <>
      <Intro
        label={tr("Official directory")}
        title={tr("Find the right contact")}
        desc={tr(
          "Open an official website to check a procedure or ask for help.",
        )}
      />
      <div className="rows">
        {topics.map((t) => (
          <a
            className="row"
            key={t.key}
            href={t.url}
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={"/" + t.key + ".webp"}
              style={{ background: t.color }}
              alt=""
            />
            <div>
              <small>{tr(t.title)}</small>
              <h3>{tr(t.name)}</h3>
            </div>
            <ArrowUpRight />
          </a>
        ))}
      </div>
      <div className="wide">
        <Scale />
        <div>
          <h3>{tr("Read the legislation")}</h3>
          <p>{tr("Look up Indian acts and rules on India Code.")}</p>
        </div>
        <a
          href="https://indiacode.gov.in/"
          className="btn light"
          target="_blank"
          rel="noreferrer"
        >
          {tr("India Code")} <ArrowUpRight />
        </a>
      </div>
    </>
  );
}
function Auth({ signup, done }: { signup: boolean; done: (u: User) => void }) {
  const { tr, lang } = useLanguage();
  const [show, S] = useState(false),
    [error, E] = useState(""),
    [busy, B] = useState(false);
  useEffect(() => {
    S(false);
    E("");
  }, [signup]);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    B(true);
    E("");
    try {
      const r = await fetch("/api/account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(new FormData(e.currentTarget)),
          action: signup ? "register" : "login",
        }),
      });
      const d = await r.json();
      if (r.ok) done(d);
      else E(d.error);
    } catch {
      E(tr("Could not reach the server. Try again."));
    } finally {
      B(false);
    }
  }
  return (
    <section className="auth">
      <div className="artpanel">
        <div className="orbit">
          <ParticleField />
        </div>
        <h2>{tr("Know your rights.")}</h2>
        <p>{tr("Take the next step with confidence.")}</p>
      </div>
      <form key={signup ? "signup" : "login"} onSubmit={submit}>
        <h1>{signup ? tr("Create an account") : tr("Welcome back!")}</h1>
        <p>
          {signup
            ? tr("Keep your drafts organised on this browser.")
            : tr("Log in to your RightWise workspace.")}
        </p>
        {signup && (
          <label>
            {tr("Your name")}{" "}
            <input
              name="name"
              required
              maxLength={60}
              autoComplete="name"
              placeholder={tr("Full name")}
            />
          </label>
        )}
        <label>
          {tr("Email address")}{" "}
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
          />
        </label>
        <label>
          {tr("Password")}{" "}
          <div className="password">
            <input
              name="password"
              type={show ? "text" : "password"}
              autoComplete={signup ? "new-password" : "current-password"}
              placeholder={tr("At least 8 characters")}
              required
              minLength={8}
              maxLength={128}
            />
            <button
              type="button"
              onClick={() => S(!show)}
              aria-label={show ? tr("Hide password") : tr("Show password")}
            >
              {show ? <EyeOff /> : <Eye />}
            </button>
          </div>
        </label>
        {error && <p role="alert">{tr(error)}</p>}
        <button className="btn" disabled={busy}>
          {busy
            ? tr("Please wait…")
            : signup
              ? tr("Create account")
              : tr("Log in")}{" "}
          <ArrowRight />
        </button>
        <p>
          {signup ? tr("Already registered?") : tr("New to RightWise?")}{" "}
          <Link className="more" href={signup ? "/login" : "/signup"}>
            {signup ? tr("Log in") : tr("Sign up")}
          </Link>
        </p>
        <Link href="/help" className="more">
          {tr("Continue as guest")} <ChevronRight />
        </Link>
      </form>
    </section>
  );
}
function Wizard({
  t,
  start,
  save,
}: {
  t: Topic;
  start: Case;
  save: (c: Case) => void;
}) {
  const { tr, lang } = useLanguage();
  const [c, C] = useState(start),
    [step, S] = useState(start.id ? 2 : 0),
    [changed, D] = useState(false);
  const change = (patch: Partial<Case>) => {
    C({ ...c, ...patch });
    D(true);
  };
  const next = (e: FormEvent) => {
    e.preventDefault();
    if (step === 1 && (!c.draft || changed)) {
      if (
        !c.draft ||
        confirm(
          tr(
            "Rebuild the draft from your updated details? Cancel to keep the existing wording.",
          ),
        )
      )
        C({ ...c, draft: letter(c, tr) });
      D(false);
    }
    S(step + 1);
    window.scrollTo(0, 0);
  };
  return (
    <div className="narrow">
      <Link className="more" href="/help">
        <ArrowLeft />
        {tr("Choose another topic")}{" "}
      </Link>
      <div className="line">
        <h1>{tr(t.title)}</h1>
        <img width="80" src={"/" + t.key + ".webp"} alt="" />
      </div>
      <div className="steps">
        {[tr("Your situation"), tr("Checklist"), tr("Your draft")].map(
          (v, i) => (
            <span key={v} className={i <= step ? "on" : ""}>
              {i + 1}. {tr(v)}
            </span>
          ),
        )}
      </div>
      <motion.form
        key={step}
        initial={{ opacity: 0.55, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="panel"
        onSubmit={next}
      >
        {step === 0 ? (
          <>
            <h2>{tr("Tell us what happened")}</h2>
            <div className="chips">
              <Link href={"/ask/" + t.key}>{tr("Ask RightWise")}</Link>
              <Link href="/documents">{tr("Review a document")}</Link>
              <Link href="/emergency">{tr("Urgent help")}</Link>
            </div>
            <p>
              {tr(
                "Use general details. Leave out IDs, payment credentials and other sensitive information.",
              )}{" "}
            </p>
            <label>
              {tr("Choose an issue")}{" "}
              <select
                value={c.issue}
                onChange={(e) => change({ issue: e.target.value })}
              >
                {t.issues.map((v) => (
                  <option value={v} key={v}>
                    {tr(v)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {tr(t.questions[0])}
              <textarea
                required
                value={c.facts}
                onChange={(e) => change({ facts: e.target.value })}
                placeholder={
                  t.key === "shop"
                    ? tr("I paid ₹1,499 for an order that never arrived…")
                    : tr("Describe the events in your own words…")
                }
              />
            </label>
            <label>
              {tr(t.questions[1])}
              <textarea
                value={c.reply}
                onChange={(e) => change({ reply: e.target.value })}
                placeholder={tr("Add any follow-up details (optional)")}
              />
            </label>
            <label>
              {tr("What outcome do you want?")}{" "}
              <input
                required
                value={c.goal === t.goal ? tr(c.goal) : c.goal}
                onChange={(e) => change({ goal: e.target.value })}
              />
            </label>
          </>
        ) : step === 1 ? (
          <>
            <h2>{tr("What records do you have?")}</h2>
            <p className="callout">
              {tr(tips[t.key][t.issues.indexOf(c.issue)])}
            </p>
            <p>
              {tr("Tick what you have for “")}
              {tr(c.issue)}
              {tr("”. Keep original files with you.")}{" "}
            </p>
            {t.proof.map((v) => (
              <label className="choice" key={v}>
                <input
                  type="checkbox"
                  checked={c.proof.includes(v)}
                  onChange={(e) =>
                    change({
                      proof: e.target.checked
                        ? [...c.proof, v]
                        : c.proof.filter((w) => w !== v),
                    })
                  }
                />
                {tr(v)}
              </label>
            ))}
            <p>
              {c.proof.length} {tr("of")} {t.proof.length}{" "}
              {tr("records ready.")}{" "}
              {c.proof.length !== t.proof.length
                ? tr("You can continue without the missing items.")
                : tr("Review your draft next.")}
            </p>
            <External t={t} />
          </>
        ) : (
          <>
            <h2>{tr("Review your draft")}</h2>
            {c.id && (
              <div className="chips">
                <Link href={"/timeline/" + c.id}>
                  {tr("Timeline & reminders")}
                </Link>
                <Link href={"/vault/" + c.id}>{tr("Add evidence")}</Link>
              </div>
            )}
            <p>
              {tr(
                "This editable template uses your answers. Check the facts before sharing. Nothing is sent automatically.",
              )}{" "}
            </p>
            <textarea
              className="draft"
              aria-label={tr("Your draft")}
              value={c.draft}
              onChange={(e) => C({ ...c, draft: e.target.value })}
            />
            <External t={t} />
            <div className="buttons">
              <button
                className="btn"
                type="button"
                disabled={!c.draft.trim()}
                onClick={() => save(c)}
              >
                <Save />
                {tr("Save case")}{" "}
              </button>
              <button
                className="btn outline"
                type="button"
                disabled={!c.draft.trim()}
                onClick={() => window.print()}
              >
                <Download />
                {tr("Print / Save PDF")}{" "}
              </button>
            </div>
          </>
        )}
        <div className="buttons">
          {step > 0 && (
            <button type="button" className="more" onClick={() => S(step - 1)}>
              <ArrowLeft /> {tr("Back")}{" "}
            </button>
          )}
          {step < 2 && (
            <button
              className="btn"
              disabled={!c.facts.trim() || !c.goal.trim()}
            >
              {step ? tr("Create draft") : tr("Continue")} <ArrowRight />
            </button>
          )}
        </div>
      </motion.form>
      <small className="caption">
        <LockKeyhole />{" "}
        {tr("Saved cases stay on this browser. Use a private device.")}{" "}
      </small>
      <div className="print">{c.draft}</div>
    </div>
  );
}

export default function Site() {
  const { tr, lang } = useLanguage();
  const path = usePathname(),
    router = useRouter(),
    [, section, key, opt] = path.split("/");
  const [user, U] = useState<User | null>(null),
    [ready, R] = useState(false),
    [open, O] = useState(false),
    [cases, A] = useState<Case[]>([]),
    [notice, N] = useState("");
  useEffect(() => {
    fetch("/api/account")
      .then((r) => r.json())
      .then((u) => U(u))
      .catch(() => N(tr("Account service unavailable. Using guest mode.")))
      .finally(() => R(true));
  }, []);
  const bucket = "rightwise:v1:" + (user?.id || "guest");
  useEffect(() => {
    O(false);
  }, [path]);
  useEffect(() => {
    try {
      A(JSON.parse(localStorage.getItem(bucket) || "[]"));
    } catch {
      A([]);
      N(tr("Browser storage unavailable."));
    }
  }, [bucket]);
  function update(next: Case[]) {
    try {
      localStorage.setItem(bucket, JSON.stringify(next));
      A(next);
      return true;
    } catch {
      N(tr("Unable to save. Please enable local storage."));
      return false;
    }
  }
  function save(c: Case) {
    const v = {
      ...c,
      id: c.id || crypto.randomUUID(),
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };
    if (update([v, ...cases.filter((a) => a.id !== c.id)]))
      router.push("/cases");
  }
  const item = cases.find((c) => c.id === key);
  const t = topics.find(
    (t) => t.key === (section === "cases" ? item?.key : key),
  );
  const initial = t ? fresh(t) : null;
  if (initial && t && opt)
    initial.issue = t.issues[Number(opt)] || initial.issue;
  const profile = (
    <div className="narrow">
      <div className="panel">
        <UserRound />
        <h1>{user?.name}</h1>
        <p>{user?.email}</p>
        <p>{tr("Your cases are stored in this browser only.")}</p>
        <div className="buttons">
          <Link href="/cases" className="btn">
            {tr("My cases")}{" "}
          </Link>
          <button
            className="btn outline"
            onClick={async () => {
              try {
                const res = await fetch("/api/account", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: '{"action":"logout"}',
                });
                if (!res.ok) throw Error();
                U(null);
                router.push("/");
              } catch {
                N(tr("Could not log out. Please retry."));
              }
            }}
          >
            <LogOut />
            {tr("Log out")}{" "}
          </button>
        </div>
      </div>
    </div>
  );
  const missing = (
    <div className="empty">
      <h2>{tr("Page unavailable")}</h2>
      <Link className="more" href="/">
        {tr("Return home")}{" "}
      </Link>
    </div>
  );
  const page =
    path === "/" ? (
      <Home />
    ) : section === "resources" ? (
      <Resources />
    ) : section === "explore" ? (
      key ? (
        t ? (
          <Guide t={t} />
        ) : (
          missing
        )
      ) : (
        <Explore />
      )
    ) : section === "help" && !key ? (
      <Library help />
    ) : !ready && !["emergency", "offline", "tools"].includes(section) ? (
      <div className="empty">{tr("Opening workspace…")}</div>
    ) : routes.includes(section) ? (
      <Workspace
        key={bucket + path}
        section={section}
        id={key}
        cases={cases}
        update={update}
        bucket={bucket}
      />
    ) : ["login", "signup", "account"].includes(section) ? (
      user ? (
        profile
      ) : (
        <Auth
          signup={section === "signup"}
          done={(u) => {
            U(u);
            router.push("/cases");
          }}
        />
      )
    ) : section === "cases" && !key ? (
      <>
        <Intro
          label={user ? user.name + tr("’s workspace") : tr("Guest workspace")}
          title={tr("My cases")}
          desc={tr(
            "Drafts are stored in this browser only. Delete them when you’re finished.",
          )}
        />
        {cases.length ? (
          <>
            <div className="line">
              <h2>
                {cases.length} {tr("Saved")}
              </h2>
              <Link className="btn" href="/help">
                <Plus />
                {tr("New case")}{" "}
              </Link>
            </div>
            {cases.map((c) => (
              <div className="row case" key={c.id}>
                <Link className="more track" href={"/timeline/" + c.id}>
                  {tr("Timeline")}{" "}
                </Link>
                <Link href={"/cases/" + c.id}>
                  <h3>{tr(c.issue)}</h3>
                  <p>
                    {c.closed ? tr("Resolved") : tr("Open")} · {c.date} ·{" "}
                    {c.proof.length} {tr("records checked")}{" "}
                    {c.due && tr("· Follow up") + c.due}
                  </p>
                </Link>
                <button
                  className="more"
                  onClick={() =>
                    update(
                      cases.map((a) =>
                        a.id === c.id ? { ...a, closed: !a.closed } : a,
                      ),
                    )
                  }
                >
                  <CheckCircle2 />
                  {c.closed ? tr("Reopen") : tr("Resolve")}
                </button>
                <button
                  aria-label={tr("Delete case")}
                  onClick={() => {
                    if (
                      confirm(tr("Delete this saved case from this browser?"))
                    )
                      update(cases.filter((a) => a.id !== c.id));
                  }}
                >
                  <Trash2 />
                </button>
              </div>
            ))}
          </>
        ) : (
          <div className="empty">
            <img width="125" src="/paper.webp" alt="" />
            <h2>{tr("No saved cases yet")}</h2>
            <p>{tr("Start a guided case to build your first draft.")}</p>
            <Link href="/help" className="btn">
              <Plus />
              {tr("Start a case")}{" "}
            </Link>
          </div>
        )}
      </>
    ) : t && initial && ["cases", "help"].includes(section) ? (
      <Wizard
        t={t}
        start={section === "cases" && item ? item : initial}
        save={save}
      />
    ) : (
      missing
    );
  return (
    <MotionConfig reducedMotion="user">
      <header>
        <Logo />
        <nav className={open ? "open" : ""}>
          {nav.map(([url, name, Icon]) => (
            <Link
              key={url}
              className={path.startsWith(url) ? "active" : ""}
              href={url}
              data-section={url}
              onClick={() => O(false)}
            >
              <Icon />
              {tr(name)}
            </Link>
          ))}
          <Link className="mobile" href={user ? "/account" : "/login"}>
            {user ? tr("Account") : tr("Log in")}
          </Link>
        </nav>
        <div className="actions">
          <LanguageMenu />
          <ThemeToggle />
          <Link className="quickSOS" href="/emergency">
            {tr("SOS")}{" "}
          </Link>
          <Link className="login" href={user ? "/account" : "/login"}>
            {user ? (
              <>
                <UserRound />
                {tr("Account")}{" "}
              </>
            ) : (
              tr("Log in")
            )}
          </Link>
          <Link className="btn" href={user ? "/help" : "/signup"}>
            {user ? tr("New case") : tr("Get started")} <ArrowUpRight />
          </Link>
          <button
            aria-expanded={open}
            aria-label={tr("Menu")}
            className="mobile"
            onClick={() => O(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      {notice && (
        <button role="alert" onClick={() => N("")}>
          {tr(notice)} ×
        </button>
      )}
      <motion.main
        key={section === "login" || section === "signup" ? "auth" : path}
        initial={{ opacity: 0.4, y: 9 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32 }}
      >
        {page}
      </motion.main>
      {path === "/" && <Footer />}
    </MotionConfig>
  );
}
