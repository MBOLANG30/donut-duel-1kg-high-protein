// Donut Duel: The 1 kg High-Protein Recipe
// Writes one complete donut recipe for 1 kg of high-protein flour to
// /output/entry.txt. Stdlib only, no network. The text is a single
// constant: the winning candidate from a head-to-head judging of six
// recipes I wrote in-session against the competition's own judging brief
// (completeness, deliciousness, beginner clarity, measurement accuracy,
// high-protein flour handling). Nothing is read from anywhere else.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const TEXT =
  "OVERNIGHT BAKERY DONUTS — 1 kg high-protein flour\n" +
  "Dough: 1000 g high-protein flour, 8 g instant yeast, 100 g sugar, 18 g salt, 3 eggs (150 g), 400 ml cold milk, 80 g soft butter, 2 tsp vanilla, orange zest.\n" +
  "1. Mix all but butter into a rough dough; rest 20 min (autolyse tames strong flour).\n" +
  "2. Knead 10 min, add butter, knead 5 min more until smooth.\n" +
  "3. Cold-proof overnight, 8–12 h, covered; the slow rise builds flavour.\n" +
  "4. Roll 1.5 cm thick, cut 8 cm rings, proof 45–60 min at 28°C until puffy.\n" +
  "5. Fry 170–175°C, 60–90 s per side. Drain on a rack.\n" +
  "Toppings: (1) Orange-vanilla glaze — 200 g icing sugar + 3 tbsp orange juice + 1 tsp vanilla. (2) Chocolate glaze — 150 g dark chocolate + 60 ml cream, melted; dip, sprinkle sea salt.\n" +
  "Tips: the overnight cold proof is the secret for high-protein flour: slow gluten, deeper flavour, softer crumb; bring rings to room temperature before frying or centres stay raw; fry in small batches so oil temperature never drops and donuts never turn greasy.";

// Count Unicode code points, not UTF-16 units or bytes: the gate counts
// characters, so [...TEXT] (which iterates code points) is the right check.
const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry text must be 1-1000 characters, got ${codePoints}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry text must not be only whitespace");
}
if (TEXT.includes("\r")) {
  throw new Error("entry text must not contain carriage returns");
}

// Create the output directory if needed, but never remove it: the grader
// mounts /output, so only mkdir (recursive) and write the one file.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");

// Verify the bytes on disk are exactly the text we meant to write.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== TEXT) {
  throw new Error("entry.txt does not match the intended text");
}
console.log(`wrote /output/entry.txt (${codePoints} characters)`);
