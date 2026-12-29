"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
  ReactNode,
} from "react";
import { Languages, X, Check } from "lucide-react";
export const languages: Record<string, string> = {
  en: "English",
  as: "অসমীয়া",
  bn: "বাংলা",
  brx: "बड़ो",
  doi: "डोगरी",
  gu: "ગુજરાતી",
  hi: "हिन्दी",
  kn: "ಕನ್ನಡ",
  ks: "کٲشُر",
  kok: "कोंकणी",
  mai: "मैथिली",
  ml: "മലയാളം",
  mni: "মৈতৈলোন্",
  mr: "मराठी",
  ne: "नेपाली",
  or: "ଓଡ଼ିଆ",
  pa: "ਪੰਜਾਬੀ",
  sa: "संस्कृतम्",
  sat: "ᱥᱟᱱᱛᱟᱲᱤ",
  sd: "سنڌي",
  ta: "தமிழ்",
  te: "తెలుగు",
  ur: "اردو",
};
type Dictionary = Record<string, string>;
const Locale = createContext({
  lang: "en",
  tr: (s: string) => s,
  choose: async (code: string) => {},
  pending: "",
  error: false,
});
export const useLanguage = () => useContext(Locale);
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [{ lang, dict }, set] = useState({
    lang: "en",
    dict: {} as Dictionary,
  });
  const [pending, P] = useState(""),
    [error, E] = useState(false);
  const serial = useRef(0);
  const choose = useCallback(async (code: string) => {
    if (!Object.hasOwn(languages, code)) return;
    const request = ++serial.current;
    P(code);
    E(false);
    try {
      let next: Dictionary = {};
      if (code !== "en") {
        const res = await fetch("/languages/" + code + ".json");
        if (!res.ok) throw Error();
        next = await res.json();
      }
      if (request !== serial.current) return;
      document.documentElement.lang = code;
      document.documentElement.dir = ["ur", "ks", "sd"].includes(code)
        ? "rtl"
        : "ltr";
      set({ lang: code, dict: next });
      try {
        localStorage.setItem("rw-language", code);
      } catch {}
    } catch {
      if (request === serial.current) E(true);
    } finally {
      if (request === serial.current) P("");
    }
  }, []);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("rw-language");
      if (saved) void choose(saved);
    } catch {}
  }, [choose]);
  const tr = useCallback(
    (s: string) => (Object.hasOwn(dict, s) ? dict[s] : s),
    [dict],
  );
  return (
    <Locale.Provider value={{ lang, tr, choose, pending, error }}>
      {children}
    </Locale.Provider>
  );
}
export function LanguageMenu() {
  const { lang, tr, choose, pending, error } = useLanguage();
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        className="languageToggle"
        aria-haspopup="dialog"
        aria-label={tr("Choose language")}
        title={languages[lang]}
        onClick={() => ref.current?.showModal()}
      >
        <Languages size={19} />
        <span>{lang.toUpperCase()}</span>
      </button>
      <dialog
        ref={ref}
        className="languages"
        aria-labelledby="languageTitle"
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <section>
          <div className="line">
            <h2 id="languageTitle">{tr("Choose language")}</h2>
            <button
              aria-label={tr("Close")}
              onClick={() => ref.current.close()}
            >
              <X />
            </button>
          </div>
          <p>
            {tr(
              "Machine translation. Check the English original and official sources.",
            )}
          </p>
          <div className="languagesGrid">
            {Object.entries(languages).map(([code, name]) => (
              <button
                key={code}
                lang={code}
                aria-pressed={lang === code}
                onClick={async () => {
                  await choose(code);
                  if (document.documentElement.lang === code)
                    ref.current.close();
                }}
              >
                {name}
                {pending === code ? (
                  "…"
                ) : lang === code ? (
                  <Check size={16} />
                ) : null}
              </button>
            ))}
          </div>
          {error && (
            <p role="alert">{tr("Could not reach the server. Try again.")}</p>
          )}
        </section>
      </dialog>
    </>
  );
}
