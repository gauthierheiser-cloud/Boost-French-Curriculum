import { expect, test } from "vitest";
import { subjects, makeExercise, isCorrect, level } from "./exercises";
test("chaque générateur se corrige lui-même", () => {
  for (const [s, v] of Object.entries(subjects))
    for (const t of Object.keys(v.types))
      for (let seed = 1; seed < 500; seed++) {
        const e = makeExercise(s, t, seed)!;
        expect(Number.isFinite(e.answer)).toBe(true);
        expect(isCorrect(e, String(e.answer))).toBe(true);
        expect(isCorrect(e, String(e.answer + 1))).toBe(false);
      }
});
test("saisie et niveaux", () => {
  expect(isCorrect(makeExercise("maths", "equations", 3)!, "")).toBe(false);
  expect(level(0)).toBe("Débutant");
  expect(level(9999)).toBe("Génie scientifique");
});
