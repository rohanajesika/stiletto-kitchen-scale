// SPDX-License-Identifier: MIT
// A stiletto, weighed on a kitchen scale.
// Inspired-by kitchen perfumery recipe built only from the public
// Good Girl notes named in the bounty brief.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Note = { name: string; grams: number; layer: string };

// Floral heart leads, coffee and cacao sit in the middle, and the
// almond / tonka / vanilla trio sweetens the base. Grams are chosen
// so the concentrate sums to a round 6.00 g on a 0.01 g scale.
const notes: Note[] = [
  { name: "tuberose", grams: 1.5, layer: "heart" },
  { name: "jasmine sambac", grams: 1.2, layer: "heart" },
  { name: "coffee", grams: 0.9, layer: "middle" },
  { name: "cacao", grams: 0.7, layer: "middle" },
  { name: "almond", grams: 0.7, layer: "base" },
  { name: "tonka bean", grams: 0.5, layer: "base" },
  { name: "vanilla", grams: 0.5, layer: "base" },
];

const alcoholGrams = 24.0; // carrier, not a note
const concentrate = notes.reduce((sum, n) => sum + n.grams, 0);
const batch = concentrate + alcoholGrams;
const strength = Math.round((concentrate / batch) * 100);

if (Math.abs(concentrate - 6) > 0.001 || Math.abs(batch - 30) > 0.001) {
  throw new Error(`batch maths drifted: ${concentrate} + ${alcoholGrams}`);
}
if (strength !== 20) throw new Error(`expected 20% concentrate, got ${strength}%`);
// Every public note appears exactly once, at a weighable amount.
if (notes.length !== 7 || new Set(notes.map((n) => n.name)).size !== 7) {
  throw new Error("expected the seven public notes, each once");
}
for (const n of notes) {
  if (!(n.grams >= 0.5)) throw new Error(`${n.name} is too light to weigh well`);
}

const fmt = (g: number) => g.toFixed(2);
const weighed = notes.map((n) => `${n.name} ${fmt(n.grams)} g`).join(", ");

const lines = [
  "A stiletto, weighed on a kitchen scale.",
  "Bright tuberose and jasmine sambac heart, coffee and cacao through the middle, almond, tonka bean and vanilla sweetening the base.",
  `${fmt(batch)} g batch, ${strength}% concentrate. On a 0.01 g scale weigh fragrance oils/absolutes: ${weighed} (=${fmt(concentrate)} g), plus perfumer's alcohol ${fmt(alcoholGrams)} g.`,
  "1) In a clean glass in a ventilated spot, add tonka, vanilla, almond, cacao, coffee, then jasmine and tuberose last; stir 30 seconds. Coffee is loud\u2014do not add more.",
  "2) Pour in alcohol slowly, stir, funnel into a dark spray bottle, label with the date.",
  "3) Macerate sealed in a cool dark cupboard 14 days; shake gently daily in week 1, then leave it. Cure the full 2 weeks before wearing.",
  "Patch test: one spray on inner elbow, wait 24 hours; stop if red, itchy or burning. Keep from flame, eyes and broken skin. Inspired-by only, not the original.",
];

const entry = lines.join("\n") + "\n";
const chars = [...entry].length;
if (chars < 1 || chars > 1000) throw new Error(`entry is ${chars} characters`);
if (!entry.trim()) throw new Error("entry is only white space");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${chars} characters, ${fmt(batch)} g batch)`);
