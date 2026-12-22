// Revision after running the entry: 112/120 verified twice, kept.
// Entry: strangest Christmas gift tag, cap 120 characters.
// DS generated eight candidates and self-ranked them;
// the fruitcake tag won on story density per character.
// Regifted 11 times since 1998 gives instant backstory.
// "Not angry" is the calm-before-negotiation twist.
// The pantry incident ending begs the follow-up question.
// Grandma as recipient makes the regifting loop believable.
// Character count is guarded in code under the cap.
// Output goes to /output/entry.txt with a newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "To: Grandma. From: The fruitcake. Regifted 11 times since 1998. Not angry. Ready to discuss the pantry incident.";
const CAP = 120;
if ([...text].length > CAP) throw new Error(`too long ${[...text].length}/${CAP}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP}`);
console.log(text);
