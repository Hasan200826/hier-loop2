import { DatabaseSync } from "node:sqlite"
import fs from "node:fs"
import path from "node:path"
import crypto from "node:crypto"

export type DbUser = {
  id: number
  role: "job-seeker" | "recruiter" | "admin"
  name: string
  email: string
  password_hash: string
  created_at: string
}

type DbUserRow = {
  id: number
  role: DbUser["role"]
  name: string
  email: string
  password_hash: string
  created_at: string
}

const globalForDb = globalThis as unknown as {
  hireloopDb?: DatabaseSync
}

function getDb() {
  if (globalForDb.hireloopDb) {
    return globalForDb.hireloopDb
  }

  const dataDir = path.join(process.cwd(), "data")
  fs.mkdirSync(dataDir, { recursive: true })
  const dbPath = path.join(dataDir, "app.db")

  const db = new DatabaseSync(dbPath)
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      role TEXT NOT NULL CHECK (role IN ('job-seeker', 'recruiter', 'admin')),
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `)

  globalForDb.hireloopDb = db
  return db
}

export function hashPassword(password: string) {
  const salt = crypto.randomBytes(16).toString("hex")
  const hash = crypto.scryptSync(password, salt, 64).toString("hex")
  return `${salt}:${hash}`
}

export function verifyPassword(password: string, stored: string) {
  const [salt, hash] = stored.split(":")
  if (!salt || !hash) {
    return false
  }

  const candidate = crypto.scryptSync(password, salt, 64).toString("hex")
  const a = Buffer.from(hash, "hex")
  const b = Buffer.from(candidate, "hex")
  if (a.length !== b.length) {
    return false
  }

  return crypto.timingSafeEqual(a, b)
}

export function createUser(input: {
  role: DbUser["role"]
  name: string
  email: string
  password: string
}) {
  const db = getDb()
  const stmt = db.prepare(`
    INSERT INTO users (role, name, email, password_hash)
    VALUES (?, ?, ?, ?)
  `)

  const info = stmt.run(
    input.role,
    input.name,
    input.email.toLowerCase(),
    hashPassword(input.password)
  )

  return Number(info.lastInsertRowid)
}

export function findUserByEmail(email: string) {
  const db = getDb()
  const stmt = db.prepare(`
    SELECT id, role, name, email, password_hash, created_at
    FROM users
    WHERE email = ?
    LIMIT 1
  `)

  const row = stmt.get(email.toLowerCase()) as DbUserRow | undefined
  return row ?? null
}

export function toPublicUser(user: DbUserRow) {
  return {
    id: user.id,
    role: user.role,
    name: user.name,
    email: user.email,
    createdAt: user.created_at,
  }
}
