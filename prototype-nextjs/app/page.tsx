import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser, db, hash, startSession, verify } from "@/lib/server";
import { level, subjects } from "@/lib/exercises";

async function auth(f: FormData) {
  "use server";
  const pseudo = String(f.get("pseudo")).trim(), pw = String(f.get("pw"));
  if (pseudo.length < 3 || pseudo.length > 20 || pw.length < 8 || pw.length > 100) redirect("/?e=1");
  let u = await db.user.findUnique({ where: { pseudo } });
  if (f.get("mode") === "new") {
    if (u) redirect("/?e=1");
    u = await db.user.create({ data: { pseudo, password: hash(pw) } });
  } else if (!u || !verify(pw, u.password)) redirect("/?e=1");
  await startSession(u.id);
  redirect("/");
}

export default async function Home({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const u = await currentUser();
  if (!u) return <>
    <h1>BOOST 4ÈME</h1><p>Apprendre, comprendre, s’entraîner et réussir !</p>
    {(await searchParams).e && <p role="alert">Vérifie ton pseudo (3 à 20 caractères) et ton mot de passe (8 minimum). Le pseudo est peut-être déjà pris.</p>}
    <form action={auth}>
      <input name="pseudo" placeholder="Pseudo (pas ton vrai nom)" required /> <input name="pw" type="password" placeholder="Mot de passe" required />
      <p><button name="mode" value="in">Me connecter</button> <button name="mode" value="new">Créer mon compte</button></p>
    </form></>;
  const xp = u.attempts.filter(a => a.correct).length * 10;
  return <>
    <h1>Bonjour {u.pseudo} !</h1>
    <p>{level(xp)} : {xp} XP</p><progress value={xp % 100} max={100} />
    {Object.entries(subjects).map(([id, s]) => {
      const done = u.attempts.filter(a => a.subject === id);
      return <Link key={id} href={`/m/${id}`} className="card" style={{ background: s.color }}>
        <h2>{s.name}</h2>{done.filter(a => a.correct).length} réussites sur {done.length} exercices</Link>;
    })}</>;
}
