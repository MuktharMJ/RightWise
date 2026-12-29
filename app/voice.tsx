"use client";
import { Mic, Square } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { useLanguage } from "./language";
type Recognition = {
  lang: string;
  start: () => void;
  abort: () => void;
  stop: () => void;
  onresult: (e: {
    results: ArrayLike<ArrayLike<{ transcript: string }>>;
  }) => void;
  onerror: () => void;
  onend: () => void;
};
type Browser = Window & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};
export function Voice({
  receive,
  disabled = false,
}: {
  receive: (s: string) => void;
  disabled?: boolean;
}) {
  const { lang, tr } = useLanguage();
  const [active, set] = useState(false),
    [error, E] = useState("");
  const live = useRef<Recognition | null>(null);
  useEffect(() => {
    set(false);
    E("");
    return () => {
      const rec = live.current;
      live.current = null;
      rec?.abort();
    };
  }, [lang]);
  function start() {
    if (live.current) {
      live.current.stop();
      return;
    }
    const w = window as Browser;
    const API = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!API) {
      E("Voice input is unavailable in this browser. You can type instead.");
      return;
    }
    if (
      !confirm(
        tr("Your browser may send speech to its voice service. Continue?"),
      )
    )
      return;
    E("");
    const rec = new API();
    live.current = rec;
    rec.lang = lang + "-IN";
    rec.onresult = (e) => {
      if (live.current === rec) receive(e.results[0][0].transcript);
    };
    rec.onend = () => {
      if (live.current === rec) {
        live.current = null;
        set(false);
      }
    };
    rec.onerror = () => {
      if (live.current === rec)
        E(
          "Could not hear you. Check microphone permissions and language support.",
        );
    };
    try {
      rec.start();
      set(true);
    } catch {
      rec.onerror();
      rec.onend();
    }
  }
  return (
    <span className="voice">
      <button
        type="button"
        className="composerTool"
        disabled={disabled && !active}
        aria-pressed={active}
        onClick={start}
        aria-label={tr(active ? "Stop listening" : "Voice input")}
        title={tr(active ? "Stop listening" : "Voice input")}
      >
        {active ? <Square size={18} /> : <Mic size={20} />}
      </button>
      {(error || active) && (
        <button
          type="button"
          className="voiceStatus"
          role="status"
          onClick={() => (active ? live.current?.stop() : E(""))}
        >
          {tr(error || "Listening…")} ×
        </button>
      )}
    </span>
  );
}
