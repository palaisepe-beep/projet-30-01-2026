import "server-only";
import crypto from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "admin_session";
const MAX_AGE = 60 * 60 * 8; // 8 h

/**
 * Clé de signature des sessions : SESSION_SECRET si défini, sinon dérivée du mot de passe admin
 * (changer le mot de passe déconnecte alors toutes les sessions ouvertes).
 */
function secret() {
  const s = process.env.SESSION_SECRET;
  if (s && s.length >= 32) return s;
  const p = process.env.ADMIN_PASSWORD;
  if (p && p.length >= 12) return crypto.createHash("sha256").update(`run-for-clean-session:${p}`).digest("hex");
  if (process.env.NODE_ENV === "production") throw new Error("ADMIN_PASSWORD manquant ou trop court (12 caractères minimum).");
  return "dev-only-secret-do-not-use-in-production-0000";
}

export function adminConfigured() {
  const p = process.env.ADMIN_PASSWORD;
  return Boolean(p && p.length >= 12) || process.env.NODE_ENV !== "production";
}

/** En développement sans ADMIN_PASSWORD, le mot de passe est « admin-dev-local ». */
function adminPassword() {
  return process.env.ADMIN_PASSWORD || (process.env.NODE_ENV !== "production" ? "admin-dev-local" : "");
}

export function checkPassword(input: string) {
  const expected = adminPassword();
  if (!expected) return false;
  const a = crypto.createHash("sha256").update(input).digest();
  const b = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

function sign(payload: string) {
  return crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
}

export function createSessionToken() {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE;
  const nonce = crypto.randomBytes(8).toString("hex");
  const payload = `${exp}.${nonce}`;
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token?: string) {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [exp, nonce, sig] = parts;
  const expected = sign(`${exp}.${nonce}`);
  if (sig.length !== expected.length) return false;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  return Number(exp) > Date.now() / 1000;
}

export async function isAdmin() {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/",
  maxAge: MAX_AGE,
};

// Limitation simple des tentatives (mémoire du processus).
const attempts = new Map<string, { n: number; until: number }>();
export function loginRateLimited(ip: string) {
  const a = attempts.get(ip);
  return Boolean(a && a.n >= 5 && a.until > Date.now());
}
export function recordLoginFailure(ip: string) {
  const a = attempts.get(ip);
  const n = a && a.until > Date.now() ? a.n + 1 : 1;
  attempts.set(ip, { n, until: Date.now() + 15 * 60 * 1000 });
}
export function clearLoginFailures(ip: string) {
  attempts.delete(ip);
}
