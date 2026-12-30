// Programme applicable en 4e en 2026-2027 : cycle 4, BO n° 31 du 30 juillet 2020.
// Nouveau programme de maths en 4e à la rentrée 2027 : à réviser alors. Le découpage en chapitres est le nôtre.
export const chapters: Record<string, Record<string, string[]>> = {
  maths: {
    "Nombres et calculs": ["Nombres relatifs", "Fractions", "Puissances", "Calcul littéral : développer et réduire", "Équations"],
    "Données et fonctions": ["Proportionnalité", "Pourcentages", "Statistiques", "Probabilités"],
    "Grandeurs et mesures": ["Grandeurs composées", "Volumes"],
    "Espace et géométrie": ["Théorème de Pythagore et réciproque", "Translations et rotations", "Géométrie plane et solides"],
    "Algorithmique et programmation": ["Programmer avec des blocs"],
  },
  physique: {
    "Organisation et transformations de la matière": ["États et changements d’état", "Mélanges et solutions", "Masse volumique", "Atomes et molécules", "Transformations chimiques"],
    "Mouvements et interactions": ["Mouvement et vitesse", "Interactions et forces"],
    "L’énergie et ses conversions": ["Formes et conversions d’énergie", "Circuits, tension et intensité", "Lois de l’électricité"],
    "Des signaux pour observer et communiquer": ["Lumière et son"],
  },
};

type Lesson = { title: string; type: string; sections: [string, string][]; summary: string; check: [string, string][] };
export const lessons: Record<string, Lesson[]> = {
  maths: [{ title: "Théorème de Pythagore", type: "pythagore",
    sections: [
      ["Objectifs", "Reconnaître l’hypoténuse et calculer une longueur dans un triangle rectangle."],
      ["Dans la vraie vie", "Une échelle est posée contre un mur vertical, sur un sol horizontal. Le mur, le sol et l’échelle forment un triangle rectangle."],
      ["Définition", "L’hypoténuse est le côté opposé à l’angle droit. C’est le plus long côté."],
      ["Formule", "Si ABC est rectangle en A, alors BC² = AB² + AC²."],
      ["Exemple pas à pas", "AB = 3 cm, AC = 4 cm. BC² = 3² + 4² = 9 + 16 = 25. Donc BC = √25 = 5 cm."],
      ["Chercher un autre côté", "Si BC = 13 cm et AB = 5 cm : AC² = 13² − 5² = 169 − 25 = 144, donc AC = 12 cm."],
      ["Erreurs fréquentes", "Écrire BC = AB + AC, oublier la racine carrée, ou appliquer le théorème sans angle droit."],
    ],
    summary: "Triangle rectangle : carré de l’hypoténuse = somme des carrés des deux autres côtés.",
    check: [["Dans DEF rectangle en E, quel côté est l’hypoténuse ?", "[DF], le côté opposé à l’angle droit."], ["Calcule l’hypoténuse si les autres côtés mesurent 6 cm et 8 cm.", "36 + 64 = 100, donc 10 cm."]] }],
  physique: [{ title: "Masse volumique", type: "masse",
    sections: [
      ["Objectifs", "Calculer une masse volumique et l’utiliser pour identifier un matériau."],
      ["Dans la vraie vie", "Un litre d’huile est plus léger qu’un litre d’eau : à volume égal, les masses diffèrent."],
      ["Définition", "La masse volumique est la masse d’une unité de volume d’une matière."],
      ["Formule", "ρ = m ÷ V, par exemple avec m en g, V en cm³ et ρ en g/cm³."],
      ["Exemple pas à pas", "Un bloc de 54 g occupe 20 cm³. ρ = 54 ÷ 20 = 2,7 g/cm³ : c’est la valeur de l’aluminium."],
      ["Mesurer un volume", "Pour un solide de forme irrégulière, on mesure la montée de l’eau dans une éprouvette graduée."],
      ["Erreurs fréquentes", "Inverser la division, confondre masse et masse volumique, ou mélanger les unités."],
    ],
    summary: "ρ = m ÷ V. L’eau liquide : environ 1 g/cm³.",
    check: [["Quelle masse ont 10 cm³ d’eau liquide ?", "Environ 10 g."], ["Un objet plein de 0,8 g/cm³ coule-t-il dans l’eau ?", "Non, il flotte : sa masse volumique est inférieure à celle de l’eau."]] }],
};

export const resources: Record<string, [string, string][]> = {
  maths: [["éduscol : ressources d’accompagnement, mathématiques cycle 4", "https://eduscol.education.gouv.fr/5736/ressources-d-accompagnement-du-programme-de-mathematiques-au-cycle-4"]],
  physique: [["éduscol : physique-chimie au collège", "https://eduscol.education.gouv.fr/31293/domaines-enseignement/physique-chimie-college"]],
};

const L = (title: string, type: string, objectif: string, vie: string, definition: string, regle: string, exemple: string, erreur: string, summary: string, q: string, a: string): Lesson =>
  ({ title, type, summary, check: [[q, a]], sections: [["Objectifs", objectif], ["Dans la vraie vie", vie], ["Définition", definition], ["Règle", regle], ["Exemple pas à pas", exemple], ["Erreurs fréquentes", erreur]] });
lessons.maths.push(
  L("Nombres relatifs", "relatifs", "Additionner, soustraire et multiplier des nombres relatifs.", "Il fait −3 °C le matin et la température monte de 8 °C : il fait alors 5 °C.",
    "Un nombre relatif a un signe (+ ou −) et une distance à zéro.", "Même signe : on ajoute les distances à zéro. Signes contraires : on les soustrait et on garde le signe de la plus grande. Soustraire, c’est ajouter l’opposé. Produit : mêmes signes donnent +, signes contraires donnent −.",
    "(−7) − (−10) = (−7) + 10 = 3.", "Appliquer la règle des signes du produit à une addition.", "Soustraire un nombre revient à ajouter son opposé.", "Calcule (−4) × 6.", "−24, car les signes sont contraires."),
  L("Fractions", "somme_fractions", "Simplifier, additionner et multiplier des fractions.", "Tu manges 1/4 d’une pizza puis 1/8 : en tout 3/8.",
    "a/b est le quotient de a par b, avec b différent de zéro.", "Pour additionner : même dénominateur, puis on ajoute les numérateurs. Pour multiplier : numérateurs entre eux et dénominateurs entre eux. Diviser, c’est multiplier par l’inverse.",
    "1/4 + 1/8 = 2/8 + 1/8 = 3/8.", "Additionner les dénominateurs.", "Addition : dénominateur commun. Multiplication : tout droit.", "Calcule 2/3 ÷ 5/7.", "2/3 × 7/5 = 14/15."),
  L("Calcul littéral", "developper", "Réduire et développer une expression, tester une égalité.", "Le prix de n cahiers à 2 € et d’un stylo à 3 € est 2n + 3.",
    "Une expression littérale contient des lettres qui représentent des nombres.", "Distributivité : k(a + b) = ka + kb. On réduit en regroupant les termes de même nature.",
    "3(x + 4) + 2x = 3x + 12 + 2x = 5x + 12.", "Écrire 3(x + 4) = 3x + 4, ou 5x + 12 = 17x.", "Le facteur multiplie chaque terme de la parenthèse.", "Développe et réduis 2(x + 5) − x.", "x + 10."));
