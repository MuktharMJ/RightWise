"use client";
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
          <strong>{t.title}</strong>
          {guide && <small>{t.hint}</small>}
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
  return (
    <div className="intro">
      <b>{label}</b>
      <h1>{title}</h1>
      {desc && <p>{desc}</p>}
    </div>
  );
}
function Home() {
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
            <span className="flag" /> Made for India
          </div>
          <h1>
            Know your rights.
            <br />
            Find your <em>next step.</em>
          </h1>
          <p>
            Explore everyday legal rights, get step-by-step guidance and prepare
            a response with confidence.
          </p>
          <div className="buttons">
            <Link className="btn" href="/help">
              Get guidance <ArrowRight />
            </Link>
            <Link className="btn light" href="/ask">
              <MessageCircle /> Ask RightWise
            </Link>
          </div>
        </motion.div>
        <Hero />
      </section>
      <section className="browse">
        <div className="line">
          <h2>Explore by topic</h2>
          <Link className="more" href="/explore">
            View all guides <ArrowRight />
          </Link>
        </div>
        <TopicGrid />
      </section>
      <Tools home />
      <section className="wide">
        <img src="/paper.webp" alt="" />
        <div>
          <h2>Already have a case?</h2>
          <p>Pick up a draft or review your saved checklist.</p>
        </div>
        <Link className="btn light" href="/cases">
          My cases <ArrowRight />
        </Link>
      </section>
    </>
  );
}
function Library({ help }: { help: boolean }) {
  const [q, Q] = useState("");
  const list = topics.filter((t) =>
    [t.title, t.hint, ...t.issues]
      .join(" ")
      .toLowerCase()
      .includes(q.trim().toLowerCase()),
  );
  return (
    <>
      <Intro
        label={help ? "Guided help" : "Rights library"}
        title={help ? "What’s happening?" : "Explore your rights"}
        desc={
          help
            ? "Pick the closest situation to prepare a checklist and draft."
            : "Search for a topic or choose a guide to get started."
        }
      />
      <div className="search">
        <Search />
        <input
          aria-label="Search guides"
          placeholder="Try “refund”, “rent” or “traffic”"
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        {q && (
          <button onClick={() => Q("")} aria-label="Clear search">
            <X />
          </button>
        )}
      </div>
      {!list.length ? (
        <div className="empty">
          No matching topics.{" "}
          <button onClick={() => Q("")}>Show all guides</button>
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
                <h3>{t.title}</h3>
                <p>{t.hint}</p>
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
  return (
    <a href={t.url} target="_blank" rel="noreferrer" className="more">
      {t.name} <ArrowUpRight />
    </a>
  );
}
function Guide({ t }: { t: Topic }) {
  return (
    <div className="narrow">
      <Link className="more" href="/explore">
        <ArrowLeft />
        All topics
      </Link>
      <section className="topicHead" style={{ background: t.color }}>
        <img src={"/" + t.key + ".webp"} alt="" />
        <div>
          <h1>{t.title}</h1>
          <p>{t.hint}</p>
        </div>
      </section>
      <div className="panel">
        <h2>What do you need help with?</h2>
        {t.issues.map((v, i) => (
          <Link key={v} href={"/help/" + t.key + "/" + i} className="choice">
            <div>
              {v}
              <p className="tip">{tips[t.key][i]}</p>
            </div>
            <ChevronRight />
          </Link>
        ))}
      </div>
      <div className="panel">
        <h2>What to gather</h2>
        <Link className="more" href={"/ask/" + t.key}>
          Ask RightWise about this topic →
        </Link>
        <p>
          Keep a dated copy of what happened. These records may help you explain
          your situation.
        </p>
        {t.proof.map((v) => (
          <div key={v} className="record">
            <Check />
            {v}
          </div>
        ))}
        <hr />
        <h3>Check the official source</h3>
        <p>
          Procedures can vary. Confirm the relevant rules and deadlines before
          sending your response.
        </p>
        <External t={t} />
      </div>
    </div>
  );
}
function Resources() {
  return (
    <>
      <Intro
        label="Official directory"
        title="Find the right contact"
        desc="Open an official website to check a procedure or ask for help."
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
              <small>{t.title}</small>
              <h3>{t.name}</h3>
            </div>
            <ArrowUpRight />
          </a>
        ))}
      </div>
      <div className="wide">
        <Scale />
        <div>
          <h3>Read the legislation</h3>
          <p>Look up Indian acts and rules on India Code.</p>
        </div>
        <a
          href="https://indiacode.gov.in/"
          className="btn light"
          target="_blank"
          rel="noreferrer"
        >
          India Code <ArrowUpRight />
        </a>
      </div>
    </>
  );
}
function Auth({ signup, done }: { signup: boolean; done: (u: User) => void }) {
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
      E("Could not reach the server. Try again.");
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
        <h2>Know your rights.</h2>
        <p>Take the next step with confidence.</p>
      </div>
      <form key={signup ? "signup" : "login"} onSubmit={submit}>
        <h1>{signup ? "Create an account" : "Welcome back!"}</h1>
        <p>
          {signup
            ? "Keep your drafts organised on this browser."
            : "Log in to your RightWise workspace."}
        </p>
        {signup && (
          <label>
            Your name
            <input
              name="name"
              required
              maxLength={60}
              autoComplete="name"
              placeholder="Full name"
            />
          </label>
        )}
        <label>
          Email address
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
          />
        </label>
        <label>
          Password
          <div className="password">
            <input
              name="password"
              type={show ? "text" : "password"}
              autoComplete={signup ? "new-password" : "current-password"}
              placeholder="At least 8 characters"
              required
              minLength={8}
              maxLength={128}
            />
            <button
              type="button"
              onClick={() => S(!show)}
              aria-label={show ? "Hide password" : "Show password"}
            >
              {show ? <EyeOff /> : <Eye />}
            </button>
          </div>
        </label>
        {error && <p role="alert">{error}</p>}
        <button className="btn" disabled={busy}>
          {busy ? "Please wait…" : signup ? "Create account" : "Log in"}{" "}
          <ArrowRight />
        </button>
        <p>
          {signup ? "Already registered?" : "New to RightWise?"}{" "}
          <Link className="more" href={signup ? "/login" : "/signup"}>
            {signup ? "Log in" : "Sign up"}
          </Link>
        </p>
        <Link href="/help" className="more">
          Continue as guest <ChevronRight />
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
          "Rebuild the draft from your updated details? Cancel to keep the existing wording.",
        )
      )
        C({ ...c, draft: letter(c) });
      D(false);
    }
    S(step + 1);
    window.scrollTo(0, 0);
  };
  return (
    <div className="narrow">
      <Link className="more" href="/help">
        <ArrowLeft />
        Choose another topic
      </Link>
      <div className="line">
        <h1>{t.title}</h1>
        <img width="80" src={"/" + t.key + ".webp"} alt="" />
      </div>
      <div className="steps">
        {["Your situation", "Checklist", "Your draft"].map((v, i) => (
          <span key={v} className={i <= step ? "on" : ""}>
            {i + 1}. {v}
          </span>
        ))}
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
            <h2>Tell us what happened</h2>
            <div className="chips">
              <Link href={"/ask/" + t.key}>Ask RightWise</Link>
              <Link href="/documents">Review a document</Link>
              <Link href="/emergency">Urgent help</Link>
            </div>
            <p>
              Use general details. Leave out IDs, payment credentials and other
              sensitive information.
            </p>
            <label>
              Choose an issue
              <select
                value={c.issue}
                onChange={(e) => change({ issue: e.target.value })}
              >
                {t.issues.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <label>
              {t.questions[0]}
              <textarea
                required
                value={c.facts}
                onChange={(e) => change({ facts: e.target.value })}
                placeholder={
                  t.key === "shop"
                    ? "I paid ₹1,499 for an order that never arrived…"
                    : "Describe the events in your own words…"
                }
              />
            </label>
            <label>
              {t.questions[1]}
              <textarea
                value={c.reply}
                onChange={(e) => change({ reply: e.target.value })}
                placeholder="Add any follow-up details (optional)"
              />
            </label>
            <label>
              What outcome do you want?
              <input
                required
                value={c.goal}
                onChange={(e) => change({ goal: e.target.value })}
              />
            </label>
          </>
        ) : step === 1 ? (
          <>
            <h2>What records do you have?</h2>
            <p className="callout">{tips[t.key][t.issues.indexOf(c.issue)]}</p>
            <p>
              Tick what you have for “{c.issue}”. Keep original files with you.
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
                {v}
              </label>
            ))}
            <p>
              {c.proof.length} of {t.proof.length} records ready.{" "}
              {c.proof.length !== t.proof.length
                ? "You can continue without the missing items."
                : "Review your draft next."}
            </p>
            <External t={t} />
          </>
        ) : (
          <>
            <h2>Review your draft</h2>
            {c.id && (
              <div className="chips">
                <Link href={"/timeline/" + c.id}>Timeline & reminders</Link>
                <Link href={"/vault/" + c.id}>Add evidence</Link>
              </div>
            )}
            <p>
              This editable template uses your answers. Check the facts before
              sharing. Nothing is sent automatically.
            </p>
            <textarea
              className="draft"
              aria-label="Your draft"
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
                Save case
              </button>
              <button
                className="btn outline"
                type="button"
                disabled={!c.draft.trim()}
                onClick={() => window.print()}
              >
                <Download />
                Print / Save PDF
              </button>
            </div>
          </>
        )}
        <div className="buttons">
          {step > 0 && (
            <button type="button" className="more" onClick={() => S(step - 1)}>
              <ArrowLeft /> Back
            </button>
          )}
          {step < 2 && (
            <button
              className="btn"
              disabled={!c.facts.trim() || !c.goal.trim()}
            >
              {step ? "Create draft" : "Continue"} <ArrowRight />
            </button>
          )}
        </div>
      </motion.form>
      <small className="caption">
        <LockKeyhole /> Saved cases stay on this browser. Use a private device.
      </small>
      <div className="print">{c.draft}</div>
    </div>
  );
}

export default function Site() {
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
      .catch(() => N("Account service unavailable. Using guest mode."))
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
      N("Browser storage unavailable.");
    }
  }, [bucket]);
  function update(next: Case[]) {
    try {
      localStorage.setItem(bucket, JSON.stringify(next));
      A(next);
      return true;
    } catch {
      N("Unable to save. Please enable local storage.");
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
        <p>Your cases are stored in this browser only.</p>
        <div className="buttons">
          <Link href="/cases" className="btn">
            My cases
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
                N("Could not log out. Please retry.");
              }
            }}
          >
            <LogOut />
            Log out
          </button>
        </div>
      </div>
    </div>
  );
  const missing = (
    <div className="empty">
      <h2>Page unavailable</h2>
      <Link className="more" href="/">
        Return home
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
      <div className="empty">Opening workspace…</div>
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
          label={user ? user.name + "’s workspace" : "Guest workspace"}
          title="My cases"
          desc="Drafts are stored in this browser only. Delete them when you’re finished."
        />
        {cases.length ? (
          <>
            <div className="line">
              <h2>{cases.length} saved</h2>
              <Link className="btn" href="/help">
                <Plus />
                New case
              </Link>
            </div>
            {cases.map((c) => (
              <div className="row case" key={c.id}>
                <Link className="more track" href={"/timeline/" + c.id}>
                  Timeline
                </Link>
                <Link href={"/cases/" + c.id}>
                  <h3>{c.issue}</h3>
                  <p>
                    {c.closed ? "Resolved" : "Open"} · {c.date} ·{" "}
                    {c.proof.length} records checked{" "}
                    {c.due && " · Follow up " + c.due}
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
                  {c.closed ? "Reopen" : "Resolve"}
                </button>
                <button
                  aria-label="Delete case"
                  onClick={() => {
                    if (confirm("Delete this saved case from this browser?"))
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
            <h2>No saved cases yet</h2>
            <p>Start a guided case to build your first draft.</p>
            <Link href="/help" className="btn">
              <Plus />
              Start a case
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
              {name}
            </Link>
          ))}
          <Link className="mobile" href={user ? "/account" : "/login"}>
            {user ? "Account" : "Log in"}
          </Link>
        </nav>
        <div className="actions">
          <ThemeToggle />
          <Link className="quickSOS" href="/emergency">
            SOS
          </Link>
          <Link className="login" href={user ? "/account" : "/login"}>
            {user ? (
              <>
                <UserRound />
                Account
              </>
            ) : (
              "Log in"
            )}
          </Link>
          <Link className="btn" href={user ? "/help" : "/signup"}>
            {user ? "New case" : "Get started"} <ArrowUpRight />
          </Link>
          <button
            aria-expanded={open}
            aria-label="Menu"
            className="mobile"
            onClick={() => O(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      {notice && (
        <button role="alert" onClick={() => N("")}>
          {notice} ×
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
