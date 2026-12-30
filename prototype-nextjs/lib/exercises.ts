export type Exercise = { question: string; hint: string; answer: number; steps: string; trap: string; choices?: string[] };
type Gen = (r: (a: number, b: number) => number) => Exercise;

export const subjects: Record<string, { name: string; color: string; types: Record<string, [string, Gen]> }> = {
  maths: { name: "Mathématiques", color: "#3046c5", types: {
    relatifs: ["Nombres relatifs", r => { const a = -r(2, 20), b = r(2, 20); return {
      question: `Calcule : (${a}) + (+${b})`, hint: "Les signes sont différents : compare les distances à zéro.", answer: a + b,
      steps: `Signes différents : on soustrait les distances à zéro (${Math.max(-a, b)} − ${Math.min(-a, b)}) et on garde le signe du nombre le plus éloigné de zéro. Résultat : ${a + b}.`,
      trap: "Additionner les distances à zéro ne marche que si les deux signes sont identiques." }; }],
    equations: ["Équations", r => { const x = r(2, 12), a = r(2, 9), b = r(1, 20); return {
      question: `Résous : ${a}x + ${b} = ${a * x + b}`, hint: `Commence par retirer ${b} des deux côtés.`, answer: x,
      steps: `${a}x = ${a * x + b} − ${b} = ${a * x}, puis x = ${a * x} ÷ ${a} = ${x}.`,
      trap: "Une égalité reste vraie seulement si on fait la même opération des deux côtés." }; }],
    pythagore: ["Théorème de Pythagore", r => { const k = r(1, 6); return {
      question: `ABC est rectangle en A, AB = ${3 * k} cm et AC = ${4 * k} cm. Combien mesure BC (en cm) ?`, hint: "BC est l’hypoténuse.", answer: 5 * k,
      steps: `BC² = AB² + AC² = ${9 * k * k} + ${16 * k * k} = ${25 * k * k}, donc BC = ${5 * k} cm.`,
      trap: "On additionne les carrés des longueurs, pas les longueurs, puis on prend la racine carrée." }; }],
    soustraction: ["Relatifs : soustraire", r => { const a = r(-15, 15), b = r(1, 15); return {
      question: `Calcule : (${a}) − (−${b})`, hint: "Soustraire un nombre, c’est ajouter son opposé.", answer: a + b,
      steps: `(${a}) − (−${b}) = (${a}) + ${b} = ${a + b}.`, trap: "Soustraire un négatif fait augmenter le résultat." }; }],
    produit: ["Relatifs : multiplier", r => { const a = r(2, 12), b = r(2, 12); return {
      question: `Calcule : (−${a}) × (−${b})`, hint: "Regarde d’abord le signe.", answer: a * b,
      steps: `Deux facteurs négatifs donnent un produit positif : ${a * b}.`, trap: "Moins par moins donne plus, pour une multiplication." }; }],
    somme_fractions: ["Fractions : additionner", r => { const b = r(2, 9), k = r(2, 5), a = r(1, 9), c = r(1, 9); return {
      question: `Calcule ${a}/${b} + ${c}/${b * k} (réponds par une fraction, ex. 3/4)`, hint: `Mets les deux fractions sur ${b * k}.`, answer: (a * k + c) / (b * k),
      steps: `${a}/${b} = ${a * k}/${b * k}, donc la somme vaut ${a * k + c}/${b * k}.`, trap: "On n’additionne jamais les dénominateurs." }; }],
    produit_fractions: ["Fractions : multiplier", r => { const a = r(1, 9), b = r(2, 9), c = r(1, 9), d = r(2, 9); return {
      question: `Calcule ${a}/${b} × ${c}/${d} (réponds par une fraction)`, hint: "Numérateurs entre eux, dénominateurs entre eux.", answer: (a * c) / (b * d),
      steps: `(${a} × ${c}) / (${b} × ${d}) = ${a * c}/${b * d}.`, trap: "Inutile de chercher un dénominateur commun pour multiplier." }; }],
    simplifier: ["Fractions : simplifier", r => { const a = r(1, 9), k = r(2, 9), b = a + r(1, 9); return {
      question: `Complète : ${a * k}/${b * k} = ?/${b}`, hint: `Par combien faut-il diviser ${b * k} pour obtenir ${b} ?`, answer: a,
      steps: `On divise le numérateur et le dénominateur par ${k} : ${a}/${b}.`, trap: "Il faut diviser en haut et en bas par le même nombre, pas soustraire." }; }],
    reduire: ["Calcul littéral : réduire", r => { const a = r(2, 12), b = r(2, 12); return {
      question: `${a}x + ${b}x = ?x. Quel nombre remplace le point d’interrogation ?`, hint: "Les deux termes contiennent x.", answer: a + b,
      steps: `${a}x + ${b}x = (${a} + ${b})x = ${a + b}x.`, trap: "On ajoute les coefficients, et x ne devient pas x²." }; }],
    developper: ["Calcul littéral : développer", r => { const k = r(2, 9), a = r(1, 9); return {
      question: `${k}(x + ${a}) = ${k}x + ?`, hint: `${k} multiplie chaque terme de la parenthèse.`, answer: k * a,
      steps: `${k} × x + ${k} × ${a} = ${k}x + ${k * a}.`, trap: "Le facteur multiplie aussi le second terme." }; }],
    reciproque: ["Pythagore : réciproque", r => { const k = r(1, 8), oui = r(0, 1) === 1, c = 5 * k + (oui ? 0 : 1); return {
      question: `Un triangle a pour côtés ${3 * k} cm, ${4 * k} cm et ${c} cm. Est-il rectangle ?`, hint: "Compare le carré du plus grand côté à la somme des deux autres carrés.",
      answer: oui ? 1 : 2, choices: ["Oui", "Non"],
      steps: `${c}² = ${c * c} et ${3 * k}² + ${4 * k}² = ${25 * k * k}. ${oui ? "Égalité : le triangle est rectangle (réciproque de Pythagore)." : "Pas d’égalité : le triangle n’est pas rectangle."}`,
      trap: "Calcule les deux membres séparément avant de conclure." }; }],
    cote: ["Pythagore : un côté de l’angle droit", r => { const k = r(1, 8); return {
      question: `DEF est rectangle en D, EF = ${13 * k} cm et DE = ${5 * k} cm. Combien mesure DF (en cm) ?`, hint: "EF est l’hypoténuse : ici on soustrait.", answer: 12 * k,
      steps: `DF² = ${169 * k * k} − ${25 * k * k} = ${144 * k * k}, donc DF = ${12 * k} cm.`, trap: "On soustrait les carrés quand on cherche un côté de l’angle droit." }; }],
  } },
  physique: { name: "Physique-Chimie", color: "#6b2fb3", types: {
    vitesse: ["Vitesse", r => { const v = r(3, 25), t = r(2, 30); return {
      question: `Un objet parcourt ${v * t} m en ${t} s à vitesse constante. Quelle est sa vitesse en m/s ?`, hint: "v = d ÷ t", answer: v,
      steps: `v = d ÷ t = ${v * t} ÷ ${t} = ${v} m/s.`, trap: "La distance se divise par la durée, et non l’inverse." }; }],
    masse: ["Masse volumique", r => { const p = r(2, 9), V = r(2, 40); return {
      question: `Un solide a une masse de ${p * V} g et un volume de ${V} cm³. Quelle est sa masse volumique en g/cm³ ?`, hint: "ρ = m ÷ V", answer: p,
      steps: `ρ = m ÷ V = ${p * V} ÷ ${V} = ${p} g/cm³.`, trap: "La masse seule ne suffit pas : il faut la rapporter au volume." }; }],
  } },
};

// Même graine = même énoncé : le serveur peut recorriger sans faire confiance au navigateur.
export function makeExercise(subject: string, type: string, seed: number): Exercise | null {
  const gen = subjects[subject]?.types[type]?.[1];
  if (!gen) return null;
  let s = seed % 2147483647 || 1;
  return gen((a, b) => { s = (s * 48271) % 2147483647; return a + (s % (b - a + 1)); });
}
const num = (v: string) => { const [a, b, c] = v.split("/"); return c !== undefined ? NaN : b === undefined ? Number(a) : Number(a) / Number(b); };
export const isCorrect = (e: Exercise, input: string) =>
  input.trim() !== "" && Math.abs(num(input.replaceAll(",", ".").replaceAll("−", "-")) - e.answer) < 1e-9;
export const levels = ["Débutant", "Explorateur", "Apprenti expert", "Expert", "Champion", "Génie scientifique"];
export const level = (xp: number) => levels[Math.min(Math.floor(xp / 100), levels.length - 1)];
