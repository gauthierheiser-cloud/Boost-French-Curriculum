import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { chapters, lessons, resources } from "@/lib/content";
import { subjects } from "@/lib/exercises";
import { currentUser } from "@/lib/server";

export default async function Course({ params, searchParams }: {
  params: Promise<{ s: string }>; searchParams: Promise<{ mode?: string }> }) {
  if (!(await currentUser())) redirect("/");
  const { s } = await params, review = (await searchParams).mode === "revision";
  if (!subjects[s]) notFound();
  return <>
    <Link href={`/m/${s}`}>Retour aux exercices</Link>
    <h1 style={{ color: subjects[s].color }}>{subjects[s].name}</h1>
    <p><Link href={`/cours/${s}`}>Lecture</Link> | <Link href={`/cours/${s}?mode=revision`}>Révision rapide</Link></p>
    {lessons[s].map(l => <article key={l.title}>
      <h2>{l.title}</h2>
      {!review && l.sections.map(([h, t]) => <section key={h}><h3>{h}</h3><p>{t}</p></section>)}
      <h3>À retenir</h3><p><strong>{l.summary}</strong></p>
      <h3>Vérifie tes connaissances</h3>
      {l.check.map(([q, a]) => <details key={q}><summary>{q}</summary>{a}</details>)}
      <p><Link href={`/m/${s}?t=${l.type}`}>M’entraîner</Link></p>
    </article>)}
    <h2>Chapitres de l’année</h2>
    {Object.entries(chapters[s]).map(([theme, list]) => <section key={theme}><h3>{theme}</h3><ul>{list.map(c => <li key={c}>{c}</li>)}</ul></section>)}
    <h2>Ressources officielles</h2>
    <ul>{resources[s].map(([t, u]) => <li key={u}><a href={u} target="_blank" rel="noreferrer">{t}</a></li>)}</ul>
  </>;
}
