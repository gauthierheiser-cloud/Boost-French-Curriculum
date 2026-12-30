import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isCorrect, makeExercise, subjects } from "@/lib/exercises";
import { currentUser, db } from "@/lib/server";

async function answer(f: FormData) {
  "use server";
  const u = await currentUser();
  if (!u) redirect("/");
  const s = String(f.get("s")), t = String(f.get("t")), n = Number(f.get("n")), r = String(f.get("r")).slice(0, 20);
  const e = Number.isSafeInteger(n) && n > 0 ? makeExercise(s, t, n) : null;
  if (!e) redirect("/");
  // Seule la première réponse compte pour les XP.
  await db.attempt.createMany({ data: { userId: u.id, subject: s, key: `${s}:${t}:${n}`, correct: isCorrect(e, r) }, skipDuplicates: true });
  redirect(`/m/${s}?${new URLSearchParams({ t, n: String(n), r })}`);
}

export default async function Subject({ params, searchParams }: {
  params: Promise<{ s: string }>; searchParams: Promise<{ t?: string; n?: string; r?: string }> }) {
  if (!(await currentUser())) redirect("/");
  const { s } = await params, q = await searchParams, sub = subjects[s];
  if (!sub) notFound();
  const t = q.t ?? Object.keys(sub.types)[0], n = Number(q.n) || 1 + Math.floor(Math.random() * 1e6);
  const e = makeExercise(s, t, n);
  if (!e) notFound();
  const ok = q.r !== undefined && isCorrect(e, q.r);
  return <>
    <Link href="/">Retour au tableau de bord</Link>
    <h1 style={{ color: sub.color }}>{sub.name}</h1>
    <p><Link href={`/cours/${s}`}>Cours et ressources</Link></p>
    <nav>{Object.entries(sub.types).map(([id, [name]]) => <Link key={id} href={`/m/${s}?t=${id}`} style={{ marginRight: "1rem" }}>{name}</Link>)}</nav>
    <h2>{e.question}</h2>
    <details><summary>Voir un indice</summary>{e.hint}</details>
    <form action={answer}>
      <input type="hidden" name="s" value={s} /><input type="hidden" name="t" value={t} /><input type="hidden" name="n" value={n} />
      {e.choices ? e.choices.map((c, i) => <label key={`${n}-${c}`}><input type="radio" name="r" value={i + 1} required /> {c} </label>)
        : <input key={n} name="r" aria-label="Ta réponse" required />} <button>Vérifier</button>
    </form>
    {q.r !== undefined && <div role="status">
      <h3>{ok ? "Bravo, c’est juste !" : "Pas encore, tu peux réessayer."}</h3>
      {ok ? <p>{e.steps}</p> : <><p>{e.trap}</p><details><summary>Voir la correction détaillée</summary>{e.steps}</details></>}
    </div>}
    <p><Link href={`/m/${s}?t=${t}&n=${n + 1}`}>Exercice suivant</Link></p></>;
}
