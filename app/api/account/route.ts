import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { randomBytes, scrypt, timingSafeEqual, createHash } from "node:crypto";
import { promisify } from "node:util";
import { NextRequest, NextResponse } from "next/server";
export const runtime = "nodejs";
let db: DatabaseSync;
function connect() {
  if (db) return db;
  mkdirSync(".data", { recursive: true });
  db = new DatabaseSync(".data/rightwise.sqlite");
  db.exec(
    "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY,name TEXT,email TEXT UNIQUE,salt TEXT,hash BLOB);CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,uid INTEGER,expires INTEGER);",
  );
  return db;
}
const digest = (v: string) => createHash("sha256").update(v).digest("hex");
const key = (r: NextRequest) => digest(r.cookies.get("rwSession")?.value || "");
export function GET(req: NextRequest) {
  const user = connect()
    .prepare(
      "SELECT id,name,email FROM users JOIN sessions ON users.id=sessions.uid WHERE token=? AND expires>?",
    )
    .get(key(req), Date.now());
  return NextResponse.json(user || null, {
    headers: { "Cache-Control": "no-store" },
  });
}
const fail = (error: string) => NextResponse.json({ error }, { status: 400 });
export async function POST(req: NextRequest) {
  if (
    req.headers.get("content-type") !== "application/json" ||
    new URL(req.headers.get("origin") || req.url).host !==
      req.headers.get("host")
  )
    return fail("Invalid request.");
  const { action, name, email, password } =
    (await req.json().catch(() => ({}))) || {};
  const d = connect();
  d.prepare("DELETE FROM sessions WHERE expires<=?").run(Date.now());
  if (action === "logout") {
    d.prepare("DELETE FROM sessions WHERE token=?").run(key(req));
    const res = NextResponse.json(null);
    res.cookies.delete("rwSession");
    return res;
  }
  if (
    typeof email !== "string" ||
    email.length > 254 ||
    !/^\S+@\S+\.\S+$/.test(email) ||
    typeof password !== "string" ||
    password.length < 8 ||
    password.length > 128
  )
    return fail("Enter your email and a password of 8–128 characters.");
  const address = email.toLowerCase();
  const row = d.prepare("SELECT * FROM users WHERE email=?").get(address) as
    { id: number; name: string; salt: string; hash: Uint8Array } | undefined;
  const salt = row?.salt || randomBytes(16).toString("hex");
  const hash = (await promisify(scrypt)(password, salt, 64)) as Buffer;
  let id;
  if (action === "register") {
    if (typeof name !== "string" || !name.trim() || name.length > 60)
      return fail("Enter your name.");
    const result = d
      .prepare(
        "INSERT OR IGNORE INTO users(name,email,salt,hash) VALUES(?,?,?,?)",
      )
      .run(name.trim(), address, salt, hash);
    if (!result.changes)
      return fail("This email already has an account. Please log in.");
    id = result.lastInsertRowid;
  } else if (action === "login" && row && timingSafeEqual(hash, row.hash))
    id = row.id;
  else return fail("Check your email and password and try again.");
  const token = randomBytes(32).toString("hex");
  d.prepare("DELETE FROM sessions WHERE token=?").run(key(req));
  d.prepare("INSERT INTO sessions VALUES(?,?,?)").run(
    digest(token),
    id,
    Date.now() + 604800000,
  );
  const res = NextResponse.json({
    id,
    name: row?.name || name.trim(),
    email: address,
  });
  res.cookies.set("rwSession", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: req.nextUrl.protocol === "https:",
    path: "/",
    maxAge: 604800,
  });
  return res;
}
