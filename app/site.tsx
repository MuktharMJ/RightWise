"use client";
import { isPublic, loginRoute, destination } from "./access";
import { useLanguage } from "./language";
import { LanguageMenu } from "./language";
import { plans, references } from "./protocols";
import { ProfileMenu, ProfilePage, usePreferences, Reminders } from "./profile";
import ThemeToggle from "./theme";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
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
import { Attachments } from "./attachments";
import { saveAttachments } from "./vault";
import { topics, tips, letter, fresh, type Topic, type Case } from "./topics";
type User = { id: number; name: string; email: string };
const nav = [
  ["/ask", "Ask RightWise", MessageCircle],
  ["/explore", "Explore rights", Compass],
  ["/cases", "My cases", FolderOpen],
  ["/tools", "Tools", BookOpen],
  ["/emergency", "Emergency", LifeBuoy],
] as const;
function Logo({ dashboard = false }: { dashboard?: boolean } = {}) {
  const { tr, lang } = useLanguage();
  return (
    <Link href={dashboard ? "/dashboard" : "/"} className="logo">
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
function External({ t, index }: { t: Topic; index: number }) {
  const { tr } = useLanguage();
  const [label, url] = references(t, index)[0];
  return (
    <a className="more" href={url} target="_blank" rel="noreferrer">
      {tr(label)} <ArrowUpRight />
    </a>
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
  const query = useSearchParams().toString();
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
        <button
          className="googleEntry"
          type="button"
          onClick={() =>
            E("Google sign-in is a preview. Please use email to log in.")
          }
        >
          <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.09-1.92 3.27-4.75 3.27-8.1Z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77C14.73 18.23 13.48 18.62 12 18.62c-2.86 0-5.29-1.93-6.16-4.53H2.15v2.84A11 11 0 0 0 12 23Z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.15a11 11 0 0 0 0 9.86Z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.2 1.64l3.15-3.15A10.55 10.55 0 0 0 12 1a11 11 0 0 0-9.85 6.07l3.69 2.84C6.71 7.31 9.14 5.38 12 5.38Z"
            />
          </svg>
          {tr("Continue with Google")}
        </button>
        <div className="emailRule">{tr("or use email")}</div>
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
          <Link
            className="more"
            href={(signup ? "/login" : "/signup") + (query ? "?" + query : "")}
          >
            {signup ? tr("Log in") : tr("Sign up")}
          </Link>
        </p>
      </form>
    </section>
  );
}
function Wizard({
  bucket,
  t,
  start,
  save,
}: {
  t: Topic;
  bucket: string;
  start: Case;
  save: (c: Case) => void;
}) {
  const { tr, lang } = useLanguage();
  const [c, C] = useState(start),
    [step, S] = useState(start.id ? 2 : 0),
    [changed, D] = useState(false);
  const [files, setFiles] = useState<File[]>([]),
    [working, setWorking] = useState(false),
    [failure, setFailure] = useState("");
  async function finish(form: HTMLFormElement) {
    if (working || !c.draft.trim()) return;
    if (!files.length) return save(c);
    setWorking(true);
    setFailure("");
    const id = c.id || crypto.randomUUID();
    try {
      await saveAttachments(
        bucket,
        id,
        String(new FormData(form).get("pass")),
        files,
      );
      setFiles([]);
      C({ ...c, id });
      save({ ...c, id });
    } catch (err) {
      setFailure(
        err instanceof DOMException && err.name === "QuotaExceededError"
          ? "File not saved. Check browser storage space."
          : "Cannot open this vault. Check your passphrase and browser storage.",
      );
    } finally {
      setWorking(false);
    }
  }
  const issueIndex = t.issues.indexOf(c.issue),
    plan = plans[c.issue];
  const criminal = t.key === "car" && issueIndex >= 3;
  const records = [
    ...new Set([
      plan[7],
      ...(criminal ? ["Your own observations", "Relevant details"] : t.proof),
    ]),
  ];
  const change = (patch: Partial<Case>) => {
    C({ ...c, ...patch });
    D(true);
  };
  const next = (e: FormEvent) => {
    e.preventDefault();
    if (working) return;
    if (step === 2) {
      void finish(e.currentTarget as HTMLFormElement);
      return;
    }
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
        {step === 2 && (
          <Attachments
            append={(s) =>
              change({ facts: [c.facts, s].filter(Boolean).join("\n") })
            }
            allowImport={false}
            files={files}
            setFiles={setFiles}
            busy={working}
            lock={setWorking}
          />
        )}
        {step === 0 ? (
          <>
            <h2>{tr("Tell us what happened")}</h2>
            <div className="chips">
              <Link href={"/ask/" + t.key + "/" + issueIndex}>
                {tr("Ask RightWise")}
              </Link>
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
                onChange={(e) =>
                  change({
                    issue: e.target.value,
                    proof: [],
                    goal: e.target.value === t.issues[0] ? t.goal : "",
                  })
                }
              >
                {t.issues.map((v) => (
                  <option value={v} key={v}>
                    {tr(v)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {tr(criminal ? "What happened and when?" : t.questions[0])}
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
              {tr(
                criminal
                  ? "What steps have you already taken?"
                  : t.questions[1],
              )}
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
            <p className="callout">{tr(plan[2])}</p>
            <p>
              {tr("Tick what you have for “")}
              {tr(c.issue)}
              {tr("”. Keep original files with you.")}{" "}
            </p>
            {records.map((v) => (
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
              {c.proof.length} {tr("of")} {records.length}{" "}
              {tr("records ready.")}{" "}
              {c.proof.length !== records.length
                ? tr("You can continue without the missing items.")
                : tr("Review your draft next.")}
            </p>
            <External t={t} index={issueIndex} />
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
            <External t={t} index={issueIndex} />
            {files.length > 0 && (
              <>
                <p>
                  {tr(
                    "Files and names are encrypted on this browser. Clearing site data removes them. Keep original copies and a separate passphrase. There is no recovery.",
                  )}
                </p>
                <label>
                  {tr("Vault passphrase")}
                  <input
                    required
                    type="password"
                    autoComplete="off"
                    minLength={12}
                    name="pass"
                    placeholder={tr("12 or more characters")}
                  />
                </label>
              </>
            )}
            {failure && <p role="alert">{tr(failure)}</p>}
            <div className="buttons">
              <button
                className="btn"
                type="submit"
                disabled={working || !c.draft.trim()}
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
        {step !== 2 && (
          <Attachments
            append={(s) =>
              change({ facts: [c.facts, s].filter(Boolean).join("\n") })
            }
            allowImport
            files={files}
            setFiles={setFiles}
            busy={working}
            lock={setWorking}
          />
        )}
        <div className="buttons">
          {step > 0 && (
            <button
              type="button"
              className="more"
              disabled={working}
              onClick={() => S(step - 1)}
            >
              <ArrowLeft /> {tr("Back")}{" "}
            </button>
          )}
          {step < 2 && (
            <button
              className="btn"
              disabled={working || !c.facts.trim() || !c.goal.trim()}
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
      .then((u) => U(u?.id ? u : null))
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
  if (initial && initial.issue !== t.issues[0]) initial.goal = "";
  async function logout() {
    try {
      const res = await fetch("/api/account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "logout" }),
      });
      if (!res.ok) throw Error();
      window.location.replace("/");
    } catch {
      N(tr("Could not log out. Please retry."));
    }
  }
  useEffect(() => {
    const names: Record<string, string> = {
      dashboard: "Dashboard",
      login: "Log in",
      signup: "Get started",
      ask: "Ask RightWise",
      documents: "Document reader",
      cases: "My cases",
      explore: "Explore rights",
      help: "Draft a response",
      vault: "Evidence vault",
      timeline: "Case timeline",
      tools: "Tools",
      emergency: "Emergency",
      resources: "Legal resources",
      offline: "Pocket guides",
    };
    const title =
      section === "explore" && t
        ? t.issues[Number(opt)] || t.title
        : names[section];
    if (title) document.title = tr(title) + " | RightWise";
    else if (!section) document.title = "RightWise — " + tr("Explore rights");
  }, [path, tr, section]);
  const [prefs, changePrefs] = usePreferences(bucket);
  const profile = (
    <ProfilePage
      prefs={prefs}
      change={changePrefs}
      cases={cases}
      key={bucket + path}
      settings={section === "settings"}
      user={user}
      logout={logout}
      update={U}
    />
  );
  const missing = (
    <div className="empty">
      <h2>{tr("Page unavailable")}</h2>
      <Link className="more" href="/">
        {tr("Return home")}{" "}
      </Link>
    </div>
  );
  const authRoute = section === "login" || section === "signup";
  useEffect(() => {
    if (!ready) return;
    if (authRoute && user)
      window.location.replace(destination(location.search));
    if (!user && !isPublic(path)) router.replace(loginRoute(path));
  }, [ready, user, path, authRoute, router]);
  const page =
    path === "/" ? (
      <Home />
    ) : section === "resources" ? (
      <Resources />
    ) : section === "explore" ? (
      key &&
      (!t ||
        (opt !== undefined &&
          (!/^\d+$/.test(opt) || !t.issues[Number(opt)]))) ? (
        missing
      ) : (
        <Explore
          topic={t}
          index={opt === undefined ? undefined : Number(opt)}
        />
      )
    ) : section === "help" && !key ? (
      <Library help />
    ) : !ready && !["emergency", "offline", "tools"].includes(section) ? (
      <div className="empty">{tr("Opening workspace…")}</div>
    ) : section === "dashboard" ? (
      user ? (
        <div className="dashboardPage">
          <section className="dashboardIntro">
            <div>
              <b>{tr("Dashboard")}</b>
              <h1>
                {tr("Welcome")}, {user.name.split(" ")[0]}!
              </h1>
              <p>{tr("Choose a tool to get started.")}</p>
            </div>
            <div className="buttons">
              <Link className="btn" href="/help">
                <Plus size={18} />
                {tr("New case")}
              </Link>
              <Link className="btn light" href="/cases">
                {tr("My cases")} · {cases.length}
              </Link>
            </div>
          </section>
          <Tools />
          <div className="line">
            <h2>{tr("Explore by topic")}</h2>
            <Link className="more" href="/explore">
              {tr("View all guides")} <ArrowRight />
            </Link>
          </div>
          <TopicGrid />
        </div>
      ) : null
    ) : ["profile", "settings"].includes(section) ? (
      profile
    ) : routes.includes(section) ? (
      <Workspace
        key={bucket + path}
        section={section}
        issueIndex={Number(opt)}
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
        bucket={bucket}
        key={bucket + path}
        t={t}
        start={section === "cases" && item ? item : initial}
        save={save}
      />
    ) : (
      missing
    );
  if (!isPublic(path) && !user) return null;
  if (authRoute)
    return (
      <main className="authOnly">
        <div className="authTop">
          <Logo />
          <Link className="more" href="/">
            <ArrowLeft size={18} />
            {tr("Back to home")}
          </Link>
        </div>
        {ready && !user ? page : null}
      </main>
    );
  return (
    <MotionConfig reducedMotion={prefs.reduce ? "always" : "user"}>
      <header>
        <Logo dashboard={!!user} />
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
          {!user && (
            <Link className="login" href="/login">
              {tr("Log in")}
            </Link>
          )}
          <Link className="btn" href={user ? "/help" : "/signup"}>
            {user ? tr("New case") : tr("Get started")} <ArrowUpRight />
          </Link>
          {user && (
            <ProfileMenu
              prefs={prefs}
              key={path}
              user={user}
              logout={logout}
              closeNav={() => O(false)}
            />
          )}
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
      {ready && <Reminders cases={cases} prefs={prefs} />}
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
