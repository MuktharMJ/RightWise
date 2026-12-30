import { useUpload } from "./upload";
import { useRef } from "react";
import { useLanguage } from "./language";
import { get, set, del } from "idb-keyval";
import { useState, useEffect } from "react";
import { LockKeyhole, Download, Trash2, Upload } from "lucide-react";
import type { Case } from "./topics";
type Data = { iv: Uint8Array<ArrayBuffer>; data: ArrayBuffer };
type VaultData = {
  salt: Uint8Array<ArrayBuffer>;
  check: Data;
  items: { info: Data; file: Data }[];
};
type Details = { name: string; date: string; caseId: string; size: number };
const encode = (s: string) => new TextEncoder().encode(s);
async function encrypt(key: CryptoKey, bytes: BufferSource) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  return {
    iv,
    data: await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, bytes),
  };
}
function decrypt(key: CryptoKey, payload: Data) {
  return crypto.subtle.decrypt(
    { name: "AES-GCM", iv: payload.iv },
    key,
    payload.data,
  );
}
export function Vault({
  bucket,
  cases,
  selected,
}: {
  bucket: string;
  cases: Case[];
  selected?: string;
}) {
  const { tr, lang } = useLanguage();
  const transfer = useUpload(true),
    picker = useRef<HTMLInputElement>(null);
  const db = "files:" + bucket;
  const [exists, E] = useState<boolean | null>(null),
    [busy, B] = useState(false),
    [msg, M] = useState(""),
    [linked, L] = useState(selected || ""),
    [session, S] = useState<{
      key: CryptoKey;
      v: VaultData;
      meta: Details[];
    } | null>(null);
  useEffect(() => {
    get(db)
      .then((x) => E(!!x))
      .catch(() => M(tr("This browser does not allow local storage.")));
  }, [db]);
  useEffect(() => {
    if (!session) return;
    const id = setTimeout(() => {
      transfer.clear();
      S(null);
    }, 300000);
    return () => clearTimeout(id);
  }, [session]);
  async function unlock(password: string) {
    B(true);
    M("");
    try {
      const { v, key, old } = await openVault(db, password);
      const meta = await Promise.all(
        v.items.map(async (item) =>
          JSON.parse(new TextDecoder().decode(await decrypt(key, item.info))),
        ),
      );
      if (!old) await set(db, v);
      E(true);
      S({ v, key, meta });
    } catch {
      M(
        tr(
          "Cannot open this vault. Check your passphrase and browser storage.",
        ),
      );
    } finally {
      B(false);
    }
  }
  async function upload(f: File) {
    if (!f || !session || busy) return;
    B(true);
    M("");
    try {
      await transfer.run(f, async (step) => {
        const { key, v, meta } = session;
        const details = {
          name: f.name,
          date: new Date().toLocaleDateString("en-IN"),
          caseId: linked,
          size: f.size,
        };
        const bytes = await f.arrayBuffer();
        await step(43);
        const record = {
          file: await encrypt(key, bytes),
          info: await encrypt(key, encode(JSON.stringify(details))),
        };
        await step(78);
        const next = { ...v, items: [record, ...v.items] };
        return async () => {
          await set(db, next);
          S({ key, v: next, meta: [details, ...meta] });
        };
      });
    } finally {
      B(false);
    }
  }
  async function remove(i: number) {
    if (!confirm(tr("Remove this file from the vault?"))) return;
    transfer.clear();
    B(true);
    try {
      const v = {
        ...session.v,
        items: session.v.items.filter((_, j) => i !== j),
      };
      await set(db, v);
      S({ ...session, v, meta: session.meta.filter((_, j) => i !== j) });
    } catch {
      M(tr("File could not be removed."));
    } finally {
      B(false);
    }
  }
  async function retrieve(i: number) {
    try {
      const blob = new Blob([
        await decrypt(session.key, session.v.items[i].file),
      ]);
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = session.meta[i].name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    } catch {
      M(tr("Unable to decrypt this file."));
    }
  }
  return (
    <div className="split">
      <section className="panel">
        <h2>
          {session
            ? tr("Add evidence")
            : exists
              ? tr("Unlock your vault")
              : tr("Create a local vault")}
        </h2>
        {session ? (
          <>
            <label>
              {tr("Link to a case")}{" "}
              <select value={linked} onChange={(e) => L(e.target.value)}>
                <option value="">{tr("No case")}</option>
                {cases.map((c) => (
                  <option key={c.id} value={c.id}>
                    {tr(c.issue)} · {c.date}
                  </option>
                ))}
              </select>
            </label>
            <label className="drop">
              <Upload />
              {tr("Select a file")}{" "}
              <input
                ref={picker}
                className="localizedFile"
                type="file"
                disabled={busy}
                accept=".jpg,.jpeg,.png,.webp,.txt,.pdf"
                onChange={(e) => {
                  upload(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </label>
            {transfer.card(() => picker.current?.click())}
            <p>
              {tr(
                "PDF, TXT or images up to 10 MB. Deleting a case leaves its files here.",
              )}{" "}
            </p>
            <button
              className="btn"
              disabled={busy}
              onClick={() => {
                transfer.clear();
                S(null);
              }}
            >
              <LockKeyhole />
              {tr("Lock vault")}{" "}
            </button>
          </>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              unlock(String(new FormData(e.currentTarget).get("pass")));
              e.currentTarget.reset();
            }}
          >
            <p>
              {tr(
                "Files and names are encrypted on this browser. Clearing site data removes them. Keep original copies and a separate passphrase. There is no recovery.",
              )}{" "}
            </p>
            <label>
              {tr("Vault passphrase")}{" "}
              <input
                type="password"
                required
                autoComplete="off"
                name="pass"
                minLength={12}
                placeholder={tr("12 or more characters")}
              />
            </label>
            <button className="btn" disabled={busy || exists === null}>
              <LockKeyhole />
              {busy
                ? tr("Opening…")
                : exists
                  ? tr("Unlock")
                  : tr("Create vault")}
            </button>
          </form>
        )}
        {msg && <p role="alert">{tr(msg)}</p>}
      </section>
      <section className="panel results">
        {session ? (
          <>
            <h2>{session.meta.length}</h2>
            {session.meta.map((m, i) => (
              <div className="event" key={i}>
                <div>
                  <b>{m.name}</b>
                  <small>
                    {m.date} · {Math.ceil(m.size / 1024)} {tr("KB ·")}{" "}
                    {tr(cases.find((c) => c.id === m.caseId)?.issue || "") ||
                      tr("Unlinked")}
                  </small>
                </div>
                <button
                  aria-label={tr("Download file")}
                  onClick={() => retrieve(i)}
                >
                  <Download />
                </button>
                <button
                  disabled={busy}
                  aria-label={tr("Delete file")}
                  onClick={() => remove(i)}
                >
                  <Trash2 />
                </button>
              </div>
            ))}
            <p>
              {tr(
                "Locks after five minutes without a file change. Downloaded copies are unencrypted.",
              )}{" "}
            </p>
          </>
        ) : (
          <div className="empty">
            <img src="/shield.webp" alt="" width={125} />
            <h3>{tr("Private file storage")}</h3>
            <p>
              {tr(
                "Only files in this vault use your passphrase. Drafts and timeline entries are separate.",
              )}{" "}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

async function openVault(db: string, password: string) {
  const old: VaultData = await get(db);
  const salt = old?.salt || crypto.getRandomValues(new Uint8Array(16));
  const material = await crypto.subtle.importKey(
    "raw",
    encode(password),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  const key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: 600000 },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
  const v: VaultData = old || {
    salt,
    check: await encrypt(key, encode("RightWise")),
    items: [],
  };
  await decrypt(key, v.check);

  return { v, key, old };
}
export async function saveAttachments(
  bucket: string,
  caseId: string,
  password: string,
  files: File[],
) {
  const db = "files:" + bucket;
  const { v, key } = await openVault(db, password);
  const items = await Promise.all(
    files.map(async (f) => ({
      file: await encrypt(key, await f.arrayBuffer()),
      info: await encrypt(
        key,
        encode(
          JSON.stringify({
            caseId,
            name: f.name,
            size: f.size,
            date: new Date().toLocaleDateString("en-IN"),
          }),
        ),
      ),
    })),
  );
  await set(db, { ...v, items: [...items, ...v.items] });
}
