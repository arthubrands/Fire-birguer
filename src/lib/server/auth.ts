/**
 * Acesso ao painel da loja.
 * A senha fica SÓ na Vercel, na variável de ambiente ADMIN_PASSWORD
 * (Project → Settings → Environment Variables). Nunca no código.
 */
import { createHmac, timingSafeEqual } from "node:crypto";

const COOKIE = "fb_admin";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 dias

/** A senha pode estar em ADMIN_PASSWORD ou em admin_fire (nome usado na Vercel deste projeto). */
const adminPassword = () => process.env.ADMIN_PASSWORD || process.env.admin_fire || "";

export const adminConfigured = () => adminPassword().length >= 6;

const hmac = (key: string, data: string) => createHmac("sha256", key).update(data).digest("hex");

const safeEqual = (a: string, b: string) => {
  const A = Buffer.from(a);
  const B = Buffer.from(b);
  return A.length === B.length && timingSafeEqual(A, B);
};

/** Trocar a senha na Vercel derruba todas as sessões abertas. */
const sessionToken = () => hmac(adminPassword(), "fire-burger-painel-v1");

export function checkPassword(password: unknown) {
  if (!adminConfigured() || typeof password !== "string") return false;
  return safeEqual(hmac("fb-login", password), hmac("fb-login", adminPassword()));
}

export function isAdmin(req: Request) {
  if (!adminConfigured()) return false;
  const match = (req.headers.get("cookie") ?? "").match(/(?:^|;\s*)fb_admin=([a-f0-9]{64})/);
  return Boolean(match) && safeEqual(match![1], sessionToken());
}

export const sessionCookie = () => `${COOKIE}=${sessionToken()}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${MAX_AGE}`;
export const clearedCookie = `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;

export const json = (data: unknown, status = 200, headers: Record<string, string> = {}) =>
  Response.json(data, { status, headers: { "Cache-Control": "no-store", ...headers } });
