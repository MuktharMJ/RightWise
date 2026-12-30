import { useState, useEffect, useRef, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { languages, useLanguage } from "./language";
import ThemeToggle from "./theme";
import type { Case } from "./topics";
import {
  House,
  UserRound,
  FolderOpen,
  Bookmark,
  Settings,
  LogOut,
  LifeBuoy,
  LockKeyhole,
  ChevronRight,
  Bell,
  Mail,
  Clock,
  SlidersHorizontal,
  Palette,
  X,
  BookOpen,
  ShieldCheck,
  Download,
  FileText,
} from "lucide-react";
import "./profile.css";
type User = { name: string; email: string; id: number };
const defaults = {
  photo: "",
  guest: "",
  zone: "Asia/Kolkata",
  alerts: false,
  days: 1,
  reduce: false,
  large: false,
};
type Prefs = typeof defaults;
// Motion is a device preference and also applies to the signed-out landing page.
const motionKey = "rightwise:v1:reduce-motion";
export function usePreferences(bucket: string) {
  const [state, set] = useState({ bucket: "", prefs: defaults });
  const prefs = state.bucket === bucket ? state.prefs : defaults;
  useEffect(() => {
    try {
      const stored = JSON.parse(
        localStorage.getItem(bucket + ":prefs") || "{}",
      );
      const motion = localStorage.getItem(motionKey);
      set({
        bucket,
        prefs: {
          ...defaults,
          ...stored,
          reduce: motion === null ? !!stored?.reduce : motion === "true",
        },
      });
    } catch {
      set({ bucket, prefs: defaults });
    }
  }, [bucket]);
  useEffect(() => {
    document.documentElement.dataset.reduce = String(prefs.reduce);
    document.documentElement.dataset.large = String(prefs.large);
  }, [prefs]);
  function change(patch: Partial<Prefs>) {
    const next = { ...prefs, ...patch };
    localStorage.setItem(bucket + ":prefs", JSON.stringify(next));
    if (patch.reduce !== undefined)
      localStorage.setItem(motionKey, String(next.reduce));
    set({ bucket, prefs: next });
  }
  return [prefs, change, state.bucket === bucket] as const;
}
type Props = { user: User | null; prefs: Prefs; logout: () => void };
function Avatar({ user, prefs }: Pick<Props, "user" | "prefs">) {
  const name = user?.name || prefs.guest;
  return (
    <span className="rwAvatar">
      {prefs.photo ? (
        <img src={prefs.photo} alt="" />
      ) : name ? (
        name
          .split(/\s+/)
          .slice(0, 2)
          .map((x) => Array.from(x)[0])
          .join("")
          .toUpperCase()
      ) : (
        <UserRound size={19} />
      )}
    </span>
  );
}
function Identity({ user, prefs }: Pick<Props, "user" | "prefs">) {
  const { tr } = useLanguage();
  return (
    <Link className="identity" href="/profile">
      <Avatar user={user} prefs={prefs} />
      <span>
        <b>{user?.name || prefs.guest || tr("Guest")}</b>
        <small>{user?.email || tr("Guest workspace")}</small>
      </span>
      <ChevronRight size={16} />
    </Link>
  );
}
export function ProfileMenu({
  user,
  prefs,
  logout,
  closeNav,
}: Props & { closeNav: () => void }) {
  const { tr } = useLanguage(),
    [open, set] = useState(false),
    box = useRef<HTMLDivElement>(null),
    button = useRef<HTMLButtonElement>(null),
    reduced = useReducedMotion() || prefs.reduce;
  useEffect(() => {
    if (!open) return;
    function outside(e: Event) {
      if (!box.current?.contains(e.target as Node)) set(false);
    }
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        set(false);
        button.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  return (
    <div className="accountMenu" ref={box}>
      <button
        ref={button}
        className="accountTrigger"
        aria-expanded={open}
        aria-label={tr("Profile menu")}
        onClick={() => {
          closeNav();
          set(!open);
        }}
      >
        <Avatar user={user} prefs={prefs} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="accountFlyout"
            initial={{ opacity: 0, scale: 0.12, y: -36, borderRadius: 140 }}
            animate={{ opacity: 1, scale: 1, y: 0, borderRadius: 22 }}
            exit={{ opacity: 0, scale: 0.25, y: -28, borderRadius: 100 }}
            transition={
              reduced
                ? { duration: 0 }
                : { type: "spring", stiffness: 350, damping: 30 }
            }
            onClick={(e) => {
              if ((e.target as HTMLElement).closest("a")) set(false);
            }}
          >
            <Identity user={user} prefs={prefs} />
            <div className="menuSheet">
              {(
                [
                  [
                    user ? "/dashboard" : "/",
                    user ? "Dashboard" : "Home",
                    House,
                  ],
                  ["/cases", "My cases", FolderOpen],
                  ["/explore?saved=1", "Saved guides", Bookmark],
                  ["/documents", "Document reader", FileText],
                  ["/vault", "Evidence vault", LockKeyhole],
                ] as const
              ).map(([href, name, Icon]) => (
                <Link className="accountRow" key={href} href={href}>
                  <Icon />
                  {tr(name)}
                </Link>
              ))}
              <hr />
              <Link className="accountRow" href="/settings">
                <Settings />
                {tr("Settings")}
              </Link>
              <ThemeToggle row />
              <Link className="accountRow" href="/profile">
                <UserRound />
                {tr("My profile")}
              </Link>
              <Link className="accountRow" href="/resources">
                <LifeBuoy />
                {tr("Help and support")}
              </Link>
            </div>
            <div className="menuBase">
              {user ? (
                <button
                  onClick={() => {
                    set(false);
                    logout();
                  }}
                >
                  <LogOut size={16} />
                  {tr("Log out")}
                </button>
              ) : (
                <Link href="/login">{tr("Log in")}</Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
function upcoming(cases: Case[], prefs: Prefs) {
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: prefs.zone,
  }).format(new Date());
  return cases.filter(
    (c) =>
      c.due &&
      !c.closed &&
      c.due >= today &&
      Date.parse(c.due) - Date.parse(today) <= prefs.days * 86400000,
  );
}
export function Reminders({ cases, prefs }: { cases: Case[]; prefs: Prefs }) {
  const { tr } = useLanguage();
  return prefs.alerts ? (
    <>
      {upcoming(cases, prefs).map((c) => (
        <Link className="caseReminder" key={c.id} href={"/timeline/" + c.id}>
          <Bell size={17} />
          {tr(c.issue)} · {c.due}
        </Link>
      ))}
    </>
  ) : null;
}
const tabs = [
  ["Account", Settings],
  ["Email", Mail],
  ["Schedules", Clock],
  ["Advanced", SlidersHorizontal],
  ["Profile", UserRound],
  ["Notifications", Bell],
  ["Security", LockKeyhole],
  ["Appearance and language", Palette],
] as const;
export function ProfilePage({
  user,
  prefs,
  logout,
  update,
  settings,
  change,
  cases,
}: Props & {
  update: (user: User) => void;
  settings: boolean;
  change: (p: Partial<Prefs>) => void;
  cases: Case[];
}) {
  const { lang, tr, choose } = useLanguage();
  const [tab, set] = useState(settings ? 0 : 4),
    [msg, M] = useState(""),
    [busy, B] = useState(false),
    photo = useRef<HTMLInputElement>(null);
  const path = usePathname();
  const title = tabs[tab][0];
  useEffect(() => {
    document.title =
      tr(settings ? "Settings" : "My profile") +
      " · " +
      tr(title) +
      " | RightWise";
  }, [title, lang, path]);
  function go(i: number) {
    M("");
    set(i);
  }
  function save(patch: Partial<Prefs>) {
    try {
      change(patch);
      M("Changes saved");
    } catch {
      M("Unable to save changes.");
    }
  }
  async function picture(file: File) {
    if (!file) return;
    const error = "Choose a JPG, PNG or WebP photo under 5 MB.";
    if (
      file.size > 5000000 ||
      !["image/jpeg", "image/png", "image/webp"].includes(file.type)
    )
      return M(error);
    try {
      const image = await createImageBitmap(file);
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 180;
      const w = Math.min(image.width, image.height);
      canvas
        .getContext("2d")
        .drawImage(
          image,
          (image.width - w) / 2,
          (image.height - w) / 2,
          w,
          w,
          0,
          0,
          180,
          180,
        );
      image.close();
      save({ photo: canvas.toDataURL("image/jpeg", 0.86) });
    } catch {
      M(error);
    }
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget,
      data = Object.fromEntries(new FormData(form));
    const action = String(
      (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") ||
        "rename",
    );
    const name = [data.first, data.last].filter(Boolean).join(" ").trim();
    if (action === "rename" && (!name || name.length > 60))
      return M("Enter your name.");
    if (action === "password" && data.newPassword !== data.confirm)
      return M("Passwords do not match.");
    if (action === "rename" && !user)
      return save({ guest: name, zone: String(data.zone) });
    B(true);
    M("");
    try {
      const res = await fetch("/api/account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          name,
          email: data.email,
          password: data.password,
          newPassword: data.newPassword,
        }),
      });
      const result = await res.json();
      if (!res.ok) return M(result.error);
      if (action === "rename") {
        update({ ...user, name });
        save({ zone: String(data.zone) });
      }
      if (action === "email")
        update({ ...user, email: String(data.email).toLowerCase() });
      if (action !== "rename")
        form
          .querySelectorAll<HTMLInputElement>("input[type=password]")
          .forEach((x) => (x.value = ""));
      M("Changes saved");
    } catch {
      M("Unable to save changes.");
    } finally {
      B(false);
    }
  }
  const name = (user?.name || prefs.guest).split(" ");
  const zones = Array.from(
    new Set([
      "Asia/Kolkata",
      Intl.DateTimeFormat().resolvedOptions().timeZone,
      ...Intl.supportedValuesOf("timeZone"),
    ]),
  );
  const login = (
    <div className="buttons">
      <Link className="btn" href="/login">
        {tr("Log in")}
      </Link>
      <Link href="/signup">{tr("Get started")}</Link>
    </div>
  );
  const pass = (
    <label>
      {tr("Current password")}
      <input
        name="password"
        type="password"
        required
        autoComplete="current-password"
        maxLength={128}
      />
    </label>
  );
  const side = (indices: number[]) =>
    indices.map((i) => {
      const [label, Icon] = tabs[i];
      return (
        <button key={i} aria-pressed={tab === i} onClick={() => go(i)}>
          <Icon />
          {tr(label)}
        </button>
      );
    });
  return (
    <div className="settingsShell">
      <aside>
        <h1>{tr("Settings")}</h1>
        <select
          className="mobileSettings"
          aria-label={tr("Settings")}
          value={tab}
          onChange={(e) => go(Number(e.target.value))}
        >
          {tabs.map(([name], i) => (
            <option key={i} value={i}>
              {tr(name)}
            </option>
          ))}
        </select>
        <div className="settingsLinks">
          <small>{tr("Account")}</small>
          {side([4, 5, 6])}
          <hr />
          <small>{tr("General")}</small>
          {side([0, 1, 2, 7, 3])}
          <hr />
          <Link href="/resources">
            <BookOpen />
            {tr("Legal resources")}
          </Link>
          <Link href="/tools">
            <LifeBuoy />
            {tr("Help and support")}
          </Link>
        </div>
        <Identity user={user} prefs={prefs} />
      </aside>
      <section>
        <div className="line">
          <h2>{tr(title)}</h2>
          <Link aria-label={tr("Close")} href="/">
            <X />
          </Link>
        </div>
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {(tab === 0 || tab === 4) && (
            <>
              <p>
                {tr(
                  tab === 0
                    ? "Manage your account and login details."
                    : "Your cases are stored in this browser only.",
                )}
              </p>
              <div className="photoRow">
                <Avatar user={user} prefs={prefs} />
                <div>
                  <button onClick={() => photo.current?.click()}>
                    {tr("Change photo")}
                  </button>
                  {prefs.photo && (
                    <button onClick={() => save({ photo: "" })}>
                      {tr("Remove photo")}
                    </button>
                  )}
                  <small>{tr("This browser only")}</small>
                </div>
                <input
                  hidden
                  type="file"
                  ref={photo}
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => {
                    picture(e.target.files?.[0]);
                    e.target.value = "";
                  }}
                />
              </div>
              {tab === 0 ? (
                <>
                  <form onSubmit={submit}>
                    <div className="settingsGrid">
                      <label>
                        {tr("First name")}
                        <input
                          required
                          maxLength={60}
                          name="first"
                          autoComplete="given-name"
                          defaultValue={name[0]}
                        />
                      </label>
                      <label>
                        {tr("Last name")}
                        <input
                          maxLength={60}
                          name="last"
                          autoComplete="family-name"
                          defaultValue={name.slice(1).join(" ")}
                        />
                      </label>
                      <label>
                        {tr("Email")}
                        <input readOnly value={user?.email || tr("Guest")} />
                      </label>
                      <label>
                        {tr("Time zone")}
                        <select name="zone" defaultValue={prefs.zone}>
                          {zones.map((z) => (
                            <option key={z} value={z}>
                              {z.replaceAll("_", " ")}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                    <button className="btn" value="rename" disabled={busy}>
                      {tr("Save changes")}
                    </button>
                  </form>
                  {user && (
                    <div className="accountPassword">
                      <span>
                        {tr("Password")}
                        <br />
                        ••••••••••••
                      </span>
                      <button onClick={() => go(6)}>
                        {tr("Change password")}
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <h2>{user?.name || prefs.guest || tr("Guest")}</h2>
                  <p>{user?.email}</p>
                  <button className="btn" onClick={() => go(0)}>
                    {tr("Edit account")}
                  </button>
                  <Link className="accountRow" href="/cases">
                    <FolderOpen />
                    {tr("My cases")} · {cases.length}
                  </Link>
                  <Link className="accountRow" href="/explore?saved=1">
                    <Bookmark />
                    {tr("Saved guides")}
                  </Link>
                </>
              )}
              {!user && login}
            </>
          )}
          {(tab === 6 || tab === 1) &&
            (user ? (
              <form onSubmit={submit}>
                <p>
                  {tr(
                    tab === 1
                      ? "Use your current password to change your email."
                      : "Use your account password, not your vault passphrase.",
                  )}
                </p>
                {tab === 1 && (
                  <label>
                    {tr("Email")}
                    <input
                      required
                      type="email"
                      name="email"
                      defaultValue={user.email}
                    />
                  </label>
                )}
                {pass}
                {tab === 6 && (
                  <>
                    <label>
                      {tr("New password")}
                      <input
                        required
                        type="password"
                        autoComplete="new-password"
                        minLength={8}
                        maxLength={128}
                        name="newPassword"
                      />
                    </label>
                    <label>
                      {tr("Confirm password")}
                      <input
                        required
                        type="password"
                        autoComplete="new-password"
                        name="confirm"
                      />
                    </label>
                  </>
                )}
                <div className="buttons">
                  <button
                    className="btn"
                    disabled={busy}
                    value={tab === 1 ? "email" : "password"}
                  >
                    {tr(tab === 1 ? "Change email" : "Change password")}
                  </button>
                  {tab === 6 && (
                    <button disabled={busy} formNoValidate value="sessions">
                      {tr("Log out other sessions")}
                    </button>
                  )}
                </div>
              </form>
            ) : (
              <>
                <p>{tr("Sign in to manage your account.")}</p>
                {login}
              </>
            ))}
          {tab === 7 && (
            <>
              <label>
                {tr("Language")}
                <select value={lang} onChange={(e) => choose(e.target.value)}>
                  {Object.entries(languages).map(([v, l]) => (
                    <option key={v} value={v}>
                      {l}
                    </option>
                  ))}
                </select>
              </label>
              <ThemeToggle row />
              {(["reduce", "large"] as const).map((k) => (
                <button
                  key={k}
                  role="switch"
                  aria-checked={prefs[k]}
                  className="accountRow"
                  onClick={() => save({ [k]: !prefs[k] })}
                >
                  {tr(k === "reduce" ? "Reduce motion" : "Larger text")}
                  <i className="accountSwitch" />
                </button>
              ))}
            </>
          )}
          {(tab === 5 || tab === 2) && (
            <>
              {tab === 5 && (
                <>
                  <p>{tr("Saved on this browser")}</p>
                  <button
                    className="accountRow"
                    role="switch"
                    aria-checked={prefs.alerts}
                    onClick={() => save({ alerts: !prefs.alerts })}
                  >
                    {tr("Show upcoming deadlines when I open RightWise")}
                    <i className="accountSwitch" />
                  </button>
                  <label>
                    {tr("Reminder time")}
                    <select
                      value={prefs.days}
                      onChange={(e) => save({ days: Number(e.target.value) })}
                    >
                      {[0, 1, 3].map((v, i) => (
                        <option key={v} value={v}>
                          {tr(
                            [
                              "On the due date",
                              "One day before",
                              "Three days before",
                            ][i],
                          )}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button className="more" onClick={() => go(2)}>
                    {tr("Schedules")} <ChevronRight size={16} />
                  </button>
                </>
              )}
              {tab === 2 && (
                <>
                  <h3>{tr("Upcoming deadlines")}</h3>
                  {!cases.some((c) => c.due && !c.closed) && (
                    <p>{tr("No upcoming deadlines")}</p>
                  )}
                  {cases
                    .filter((c) => c.due && !c.closed)
                    .sort((a, b) => a.due.localeCompare(b.due))
                    .map((c) => (
                      <Link
                        className="accountRow"
                        href={"/timeline/" + c.id}
                        key={c.id}
                      >
                        {tr(c.issue)} · {c.due}
                      </Link>
                    ))}
                  <Link className="more" href="/cases">
                    {tr("My cases")}
                  </Link>
                  <button className="accountRow" onClick={() => go(5)}>
                    <Bell />
                    {tr("Notifications")}
                  </button>
                </>
              )}
            </>
          )}
          {tab === 3 && (
            <>
              <p>
                {tr("Export includes case text but excludes encrypted files.")}
              </p>
              <button
                className="accountRow"
                disabled={!cases.length}
                onClick={() => {
                  const a = document.createElement("a");
                  a.href = URL.createObjectURL(
                    new Blob([JSON.stringify(cases, null, 2)], {
                      type: "application/json",
                    }),
                  );
                  a.download = "RightWise.json";
                  a.click();
                  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
                }}
              >
                <Download />
                {tr("Export cases")} · {cases.length}
              </button>
              <Link className="accountRow" href="/vault">
                <ShieldCheck />
                {tr("Evidence vault")}
              </Link>
            </>
          )}
        </motion.div>
        <p role="status">{tr(msg)}</p>
        <div className="settingsFoot">
          {user && (
            <button onClick={logout}>
              <LogOut size={17} />
              {tr("Log out")}
            </button>
          )}
          <Link href="/">{tr("Close")}</Link>
        </div>
      </section>
    </div>
  );
}
