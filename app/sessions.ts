import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
let db: DatabaseSync;
export function connect() {
  if (db) return db;
  mkdirSync(".data", { recursive: true });
  db = new DatabaseSync(".data/rightwise.sqlite");
  db.exec(
    "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY,name TEXT,email TEXT UNIQUE,salt TEXT,hash BLOB);CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,uid INTEGER,expires INTEGER);",
  );
  return db;
}
export const digest = (v: string) =>
  createHash("sha256").update(v).digest("hex");

export function sessionUser(token?: string) {
  return token
    ? connect()
        .prepare(
          "SELECT id,name,email FROM users JOIN sessions ON users.id=sessions.uid WHERE token=? AND expires>?",
        )
        .get(digest(token), Date.now())
    : null;
}
