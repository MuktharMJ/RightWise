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
      .catch(() => M("This browser does not allow local storage."));
  }, [db]);
  useEffect(() => {
    if (!session) return;
    const id = setTimeout(() => S(null), 300000);
    return () => clearTimeout(id);
  }, [session]);
  async function unlock(password: string) {
    B(true);
    M("");
    try {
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
      const meta = await Promise.all(
        v.items.map(async (item) =>
          JSON.parse(new TextDecoder().decode(await decrypt(key, item.info))),
        ),
      );
      if (!old) await set(db, v);
      E(true);
      S({ v, key, meta });
    } catch {
      M("Cannot open this vault. Check your passphrase and browser storage.");
    } finally {
      B(false);
    }
  }
  async function upload(f: File) {
    if (!f || !session) return;
    if (f.size > 10 * 1024 * 1024) return M("Choose a file under 10 MB.");
    if (!/\.(pdf|png|jpe?g|txt|webp)$/i.test(f.name))
      return M("Use a PDF, JPG, PNG, WebP or text file.");
    B(true);
    M("");
    try {
      const { key, v, meta } = session;
      const details = {
        name: f.name,
        date: new Date().toLocaleDateString("en-IN"),
        caseId: linked,
        size: f.size,
      };
      const record = {
        file: await encrypt(key, await f.arrayBuffer()),
        info: await encrypt(key, encode(JSON.stringify(details))),
      };
      const next = { ...v, items: [record, ...v.items] };
      await set(db, next);
      S({ key, v: next, meta: [details, ...meta] });
    } catch {
      M("File not saved. Check browser storage space.");
    } finally {
      B(false);
    }
  }
  async function remove(i: number) {
    if (!confirm("Remove this file from the vault?")) return;
    B(true);
    try {
      const v = {
        ...session.v,
        items: session.v.items.filter((_, j) => i !== j),
      };
      await set(db, v);
      S({ ...session, v, meta: session.meta.filter((_, j) => i !== j) });
    } catch {
      M("File could not be removed.");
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
      M("Unable to decrypt this file.");
    }
  }
  return (
    <div className="split">
      <section className="panel">
        <h2>
          {session
            ? "Add evidence"
            : exists
              ? "Unlock your vault"
              : "Create a local vault"}
        </h2>
        {session ? (
          <>
            <label>
              Link to a case
              <select value={linked} onChange={(e) => L(e.target.value)}>
                <option value="">No case</option>
                {cases.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.issue} · {c.date}
                  </option>
                ))}
              </select>
            </label>
            <label className="drop">
              <Upload />
              Select a file
              <input
                type="file"
                disabled={busy}
                accept=".jpg,.jpeg,.png,.webp,.txt,.pdf"
                onChange={(e) => {
                  upload(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </label>
            <p>
              PDF, TXT or images up to 10 MB. Deleting a case leaves its files
              here.
            </p>
            <button className="btn" disabled={busy} onClick={() => S(null)}>
              <LockKeyhole />
              Lock vault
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
              Files and names are encrypted on this browser. Clearing site data
              removes them. Keep original copies and a separate passphrase.
              There is no recovery.
            </p>
            <label>
              Vault passphrase
              <input
                type="password"
                required
                autoComplete="off"
                name="pass"
                minLength={12}
                placeholder="12 or more characters"
              />
            </label>
            <button className="btn" disabled={busy || exists === null}>
              <LockKeyhole />
              {busy ? "Opening…" : exists ? "Unlock" : "Create vault"}
            </button>
          </form>
        )}
        {msg && <p role="alert">{msg}</p>}
      </section>
      <section className="panel results">
        {session ? (
          <>
            <h2>{session.meta.length} files</h2>
            {session.meta.map((m, i) => (
              <div className="event" key={i}>
                <div>
                  <b>{m.name}</b>
                  <small>
                    {m.date} · {Math.ceil(m.size / 1024)} KB ·{" "}
                    {cases.find((c) => c.id === m.caseId)?.issue || "Unlinked"}
                  </small>
                </div>
                <button aria-label="Download file" onClick={() => retrieve(i)}>
                  <Download />
                </button>
                <button
                  disabled={busy}
                  aria-label="Delete file"
                  onClick={() => remove(i)}
                >
                  <Trash2 />
                </button>
              </div>
            ))}
            <p>
              Locks after five minutes without a file change. Downloaded copies
              are unencrypted.
            </p>
          </>
        ) : (
          <div className="empty">
            <img src="/shield.webp" alt="" width={125} />
            <h3>Private file storage</h3>
            <p>
              Only files in this vault use your passphrase. Drafts and timeline
              entries are separate.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
