import { extract } from "./extract";
import { sentences } from "./review";
import { useEffect, useRef, useState } from "react";
import { Paperclip, FileText, X } from "lucide-react";
import { useLanguage } from "./language";
import { useUpload, Rejection } from "./upload";
function Photo({ file }: { file: File }) {
  const [src, set] = useState("");
  useEffect(() => {
    const url = URL.createObjectURL(file);
    set(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  return src ? (
    <img
      src={src}
      alt=""
      width={46}
      height={46}
      style={{ objectFit: "cover", borderRadius: 10 }}
    />
  ) : null;
}
export function Attachments({
  append,
  allowImport,
  files,
  setFiles,
  busy,
  lock,
}: {
  append: (s: string) => void;
  allowImport: boolean;
  files: File[];
  setFiles: (v: File[]) => void;
  busy: boolean;
  lock: (v: boolean) => void;
}) {
  const { tr } = useLanguage(),
    transfer = useUpload(true),
    picker = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<(string | [string, string])[]>([]);
  const [source, sourceSet] = useState<File | null>(null),
    [lines, linesSet] = useState<string[]>([]);
  async function read(f: File) {
    lock(true);
    setErrors([]);
    sourceSet(null);
    try {
      const text = await extract(f, async () => {});
      linesSet(sentences(text).flatMap((x) => x.match(/.{1,300}/gu) || []));
      sourceSet(f);
    } catch (e) {
      setErrors([
        e instanceof Error && e.message.includes("no selectable")
          ? e.message
          : "Unable to open this document. Try an unlocked text PDF or paste text.",
      ]);
    } finally {
      lock(false);
    }
  }
  async function add(input: File[]) {
    if (busy || !input.length) return;
    lock(true);
    setErrors([]);
    const next = [...files];
    try {
      for (const f of input) {
        if (next.length >= 5) {
          setErrors((v) => [...v, "Up to 5 files per draft."]);
          break;
        }
        const error = await transfer.run(f, async (step) => {
          if (
            next.some(
              (x) =>
                x.name === f.name &&
                x.size === f.size &&
                x.lastModified === f.lastModified,
            )
          )
            throw new Rejection("This file is already attached.");
          await step(65);
          return () => {
            next.push(f);
            setFiles([...next]);
          };
        });
        if (error)
          setErrors((v) => [...v, [f.name, error] as [string, string]]);
        transfer.clear();
      }
    } finally {
      lock(false);
    }
  }
  return (
    <div className="draftFiles">
      <h3>
        {tr("Attachments")} · {files.length}/5
      </h3>
      <p>
        {tr(
          "Each file can be up to 10 MB. Save the case to keep attachments in your local vault.",
        )}
      </p>
      {files.length < 5 && (
        <label className="drop">
          <Paperclip size={19} />
          {tr("Attach files or photos")}
          <input
            ref={picker}
            className="localizedFile"
            type="file"
            accept=".pdf,.txt,.jpg,.jpeg,.webp,.png"
            multiple
            disabled={busy}
            onChange={(e) => {
              void add(Array.from(e.target.files || []));
              e.target.value = "";
            }}
          />
        </label>
      )}
      <small>PDF · TXT · JPG · PNG · WebP</small>
      {transfer.card(() => picker.current?.click())}
      {errors.map((msg, i) => (
        <p role="alert" key={i}>
          {typeof msg === "string" ? (
            tr(msg)
          ) : (
            <>
              <bdi>{msg[0]}</bdi> · {tr(msg[1])}
            </>
          )}
        </p>
      ))}
      {files.map((f, i) => (
        <div className="attachmentRow" key={f.name + f.lastModified + i}>
          {/\.(png|jpe?g|webp)$/i.test(f.name) ? (
            <Photo file={f} />
          ) : (
            <FileText />
          )}
          <b dir="auto">
            {f.name}
            {allowImport && /\.(pdf|txt)$/i.test(f.name) && (
              <button
                className="importAction"
                type="button"
                disabled={busy}
                onClick={() => read(f)}
              >
                {tr("Use in draft")}
              </button>
            )}
          </b>
          <small>{Math.ceil(f.size / 1000)} KB</small>
          <button
            type="button"
            disabled={busy}
            aria-label={tr("Remove attachment") + " " + f.name}
            onClick={() => {
              if (source === f) sourceSet(null);
              setFiles(files.filter((x) => x !== f));
              setErrors([]);
            }}
          >
            <X size={18} />
          </button>
        </div>
      ))}
      {source && (
        <div className="importBox">
          <b>{tr("Choose details to add to your response.")}</b>
          <div>
            {lines.map((x, i) => (
              <button
                type="button"
                key={i}
                onClick={() => {
                  append(x);
                  linesSet(lines.filter((_, j) => i !== j));
                }}
              >
                <span>＋</span>
                {x}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="more"
            onClick={() => sourceSet(null)}
          >
            {tr("Close")}
          </button>
        </div>
      )}
      {files.length > 0 && (
        <small>
          {tr(
            "Files are linked to the saved case. They are not included in the printed draft.",
          )}
        </small>
      )}
    </div>
  );
}
