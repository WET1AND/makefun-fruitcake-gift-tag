// Revision after running the entry: 62/120 verified, kept.
// Contest: invent the strangest possible gift tag for a Christmas present; the tag is the whole entry.
// Cap: 120 characters, checked by code-point count ([...text].length) so every visible character costs one.
// Winner vs runner-up: the sock-widow tag beat "Santa tells the box-shaker the box is empty" because it is stranger,
// not just a punchline: it implies a whole domestic tragedy and a new relationship in three short clauses.
// It beat the goldfish-dentist tag because that joke is gross-absurd but has no Christmas or gift-tag texture.
// Beat 1: "To: The other sock" starts with an ordinary pair and silently explains that one sock has vanished.
// Beat 2: "From: Your widow" recasts the surviving sock as a bereaved spouse, the first big swerve.
// Beat 3: "I'm seeing a mitten now" turns grief into a dating update, and the new partner is another thing that covers a hand.
// The To/From tag format makes the weirdness feel found in a laundry basket rather than invented for a joke.
// Tone: deadpan, domestic, slightly eerie; no exclamation marks, because a widow would not be that cheerful.
// The line is 62 characters, leaving room under the cap but no need to pad it.
import { mkdirSync, writeFileSync } from "node:fs";
const text = "To: The other sock. From: Your widow. I'm seeing a mitten now."; const CAP = 120;
if ([...text].length > CAP) {
  throw new Error(`Entry is ${[...text].length} characters, over cap ${CAP}`);
}
mkdirSync("/output", { recursive: true }); writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} — ${text}`);
