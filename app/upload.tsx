"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play, Check, X, AlertCircle, RefreshCw } from "lucide-react";
import { useLanguage } from "./language";
import "./upload.css";

const limit = 10_000_000;
const invalid =
  "Unable to open this document. Try an unlocked text PDF or paste text.";
const noText = "This file has no selectable text. Paste the wording instead.";
export class Rejection extends Error {}
export type Progress = (progress: number) => Promise<void>;
async function validate(f: File, vault: boolean) {
  const ext = f.name.split(".").pop()?.toLowerCase();
  if (
    !f.name.includes(".") ||
    !(
      vault ? ["pdf", "txt", "jpg", "jpeg", "png", "webp"] : ["pdf", "txt"]
    ).includes(ext)
  )
    throw new Rejection(
      vault
        ? "Use a PDF, JPG, PNG, WebP or text file."
        : "Use a PDF or TXT file.",
    );
  if (f.size > limit) throw new Rejection("Choose a file under 10 MB.");
  if (!f.size) throw new Rejection("Empty file");
  const head = new Uint8Array(await f.slice(0, 1024).arrayBuffer());
  const ascii = new TextDecoder().decode(head);
  if (ext === "pdf") {
    if (
      !ascii.includes("%PDF-") ||
      !(await f.slice(-4096).text()).includes("%%EOF")
    )
      throw new Rejection("Invalid file");
  } else if (ext === "txt") {
    try {
      const data = new TextDecoder("utf-8", { fatal: true }).decode(
        await f.arrayBuffer(),
      );
      if (!data.trim()) throw new Rejection("Empty file");
      if (
        data.includes("\0") ||
        ascii.startsWith("%PDF-") ||
        /[\x01-\x08\x0e-\x1f]/.test(data)
      )
        throw new Rejection("Invalid file");
    } catch (e) {
      throw e instanceof Rejection ? e : new Rejection("Invalid file");
    }
  } else {
    const signature =
      ext === "png"
        ? head[0] === 137 && ascii.slice(1, 4) === "PNG"
        : ext === "webp"
          ? ascii.startsWith("RIFF") && ascii.slice(8, 12) === "WEBP"
          : head[0] === 255 && head[1] === 216;
    if (!signature) throw new Rejection("Invalid file");
    try {
      const bitmap = await createImageBitmap(f, {
        resizeWidth: 32,
        resizeHeight: 32,
      });
      bitmap.close();
    } catch {
      throw new Rejection("Invalid file");
    }
  }
}
type State = {
  name: string;
  size: number;
  percent: number;
  paused: boolean;
  error?: string;
  id: number;
};
function format(n: number) {
  return n < 1000
    ? n + " B"
    : n < 1e6
      ? (n / 1000).toFixed(1) + " KB"
      : (n / 1e6).toFixed(2) + " MB";
}
export function useUpload(vault = false) {
  const [state, show] = useState<State | null>(null);
  const job = useRef<{
    paused: boolean;
    cancel: boolean;
    locked: boolean;
  } | null>(null);
  const reduced = useReducedMotion();
  function clear() {
    if (job.current) {
      if (job.current.locked) return;
      job.current.cancel = true;
    }
    show(null);
  }
  useEffect(
    () => () => {
      if (job.current) job.current.cancel = true;
    },
    [],
  );
  async function run(
    f: File,
    process: (step: Progress) => Promise<() => Promise<void> | void>,
  ) {
    if (job.current) return;
    const token = { paused: false, cancel: false, locked: false };
    job.current = token;
    const update = (patch: Partial<State>) =>
      show((s) => (s ? { ...s, ...patch } : s));
    show({
      name: f.name,
      size: f.size,
      percent: 0,
      paused: false,
      id: performance.now(),
    });
    let previous = 0;
    const step: Progress = async (percent) => {
      let delay = reduced ? 0 : (percent - previous) * 9;
      previous = percent;
      while (token.paused || delay > 0) {
        if (token.cancel) throw Error();
        await new Promise((r) => setTimeout(r, 25));
        if (!token.paused) delay -= 25;
      }
      if (token.cancel) throw Error();
      update({ percent });
    };
    try {
      await validate(f, vault);
      await step(16);
      const commit = await process(step);
      await step(96);
      token.locked = true;
      await commit();
      update({ percent: 100 });
    } catch (e) {
      if (!token.cancel) {
        const message =
          e instanceof Rejection
            ? e.message
            : e instanceof Error && e.message === noText
              ? noText
              : vault
                ? "File not saved. Check browser storage space."
                : invalid;
        update({ paused: false, error: message });
        return message;
      }
    } finally {
      job.current = null;
    }
  }
  function toggle() {
    const token = job.current;
    if (!token || token.locked) return;
    token.paused = !token.paused;
    show((s) => (s ? { ...s, paused: token.paused } : s));
  }
  function card(retry: () => void, remove?: () => void, disabled = false) {
    return (
      <AnimatePresence mode="wait">
        {state && (
          <UploadCard
            key={state.id}
            state={state}
            toggle={toggle}
            retry={retry}
            vault={vault}
            disabled={disabled}
            close={() => {
              if (state.percent === 100) remove?.();
              clear();
            }}
          />
        )}
      </AnimatePresence>
    );
  }
  return { run, clear, card, state };
}
function UploadCard({
  state: s,
  close,
  toggle,
  retry,
  vault,
  disabled,
}: {
  state: State;
  close: () => void;
  toggle: () => void;
  retry: () => void;
  vault: boolean;
  disabled: boolean;
}) {
  const { tr } = useLanguage();
  const done = s.percent === 100;
  const ext = s.name.split(".").pop()?.slice(0, 4).toUpperCase();
  const label =
    s.error ||
    (done
      ? vault
        ? "Saved"
        : "Document ready"
      : s.paused
        ? "Paused"
        : "Reading…");
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={
        "transfer " +
        (done ? "complete " : s.error ? "rejected " : "") +
        (s.paused ? "paused" : "")
      }
      initial={reduced ? false : { opacity: 0, y: 8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -7, scale: 0.98 }}
      transition={{ duration: reduced ? 0 : 0.18 }}
    >
      <div className="transferFace">
        <div className="fileTop">
          <div className="fileIcon" data-type={ext}>
            <i>{ext}</i>
            {(s.error || done) && <b>{done ? <Check /> : <AlertCircle />}</b>}
          </div>
          <div className="fileInfo">
            <strong dir="auto" title={s.name}>
              {s.name}
            </strong>
            <small role={s.error ? "alert" : "status"}>{tr(label)}</small>
          </div>
          {s.error ? (
            <button
              type="button"
              aria-label={tr("Choose a file")}
              onClick={retry}
            >
              <RefreshCw />
            </button>
          ) : !done && s.percent < 96 ? (
            <button
              type="button"
              aria-label={tr(s.paused ? "Continue" : "Pause")}
              onClick={toggle}
            >
              {s.paused ? <Play /> : <Pause />}
            </button>
          ) : null}
          {(s.percent < 96 || done || s.error) && (
            <button
              type="button"
              disabled={disabled && done}
              aria-label={tr(done && !vault ? "Remove document" : "Close")}
              onClick={close}
            >
              <X />
            </button>
          )}
        </div>
        <div
          className="trackFile"
          role="progressbar"
          aria-label={s.name}
          aria-valuenow={s.percent}
        >
          <i style={{ width: (s.error ? 100 : s.percent) + "%" }} />
        </div>
        <div className="fileBottom">
          <b>{s.error ? tr("File rejected") : s.percent + "%"}</b>
          <span dir="ltr">{format(s.size)} / 10 MB</span>
        </div>
      </div>
    </motion.div>
  );
}
