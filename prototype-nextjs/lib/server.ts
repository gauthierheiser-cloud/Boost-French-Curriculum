import { PrismaClient } from "@prisma/client";
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const g = globalThis as unknown as { db?: PrismaClient };
export const db = (g.db ??= new PrismaClient());

function sign(v: string) {
  const k = process.env.SESSION_SECRET;
  if (!k || k.length < 32) throw new Error("SESSION_SECRET manquant ou trop court");
  return createHmac("sha256", k).update(v).digest("hex");
}
const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
export const hash = (p: string, salt = randomBytes(16).toString("hex")) => `${salt}:${scryptSync(p, salt, 64).toString("hex")}`;
export const verify = (p: string, stored: string) => same(hash(p, stored.split(":")[0]), stored);

export async function startSession(id: string) {
  const v = `${id}.${Date.now() + 7 * 864e5}`;
  (await cookies()).set("s", `${v}.${sign(v)}`, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 604800 });
}
export async function currentUser() {
  const [id, exp, mac] = (await cookies()).get("s")?.value.split(".") ?? [];
  if (!mac || !same(mac, sign(`${id}.${exp}`)) || Number(exp) < Date.now()) return null;
  return db.user.findUnique({ where: { id }, include: { attempts: true } });
}
